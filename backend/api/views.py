from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from django.db import transaction as db_transaction
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from .models import User, Account, Transaction
from .serializers import *
from decimal import Decimal

@method_decorator(csrf_exempt, name='dispatch')
class RegisterView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    
    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data['username']
            
            if User.objects.filter(username=username).exists():
                return Response({'error': 'Username already exists'}, status=status.HTTP_400_BAD_REQUEST)
            
            user = User(username=username)
            user.set_password(serializer.validated_data['password'])
            user.set_encrypted_fields(
                serializer.validated_data['email'],
                serializer.validated_data['phone'],
                serializer.validated_data['address'],
                serializer.validated_data['full_name']
            )
            user.save()
            
            account = Account(
                user_id=user.id,
                account_number=Account.generate_account_number(),
                balance=Decimal('0.00')
            )
            account.save()
            
            return Response({
                'message': 'User registered successfully',
                'account_number': account.account_number
            }, status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@method_decorator(csrf_exempt, name='dispatch')
class LoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    
    def post(self, request):
        serializer = UserLoginSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data['username']
            password = serializer.validated_data['password']
            
            try:
                user = User.objects.get(username=username)
                if user.check_password(password):
                    account = Account.objects.get(user_id=user.id)
                    refresh = RefreshToken()
                    refresh['user_id'] = user.id
                    refresh['username'] = user.username
                    
                    return Response({
                        'message': 'Login successful',
                        'access': str(refresh.access_token),
                        'refresh': str(refresh),
                        'user': {
                            'username': user.username,
                            'account_number': account.account_number
                        }
                    }, status=status.HTTP_200_OK)
                else:
                    return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
            except User.DoesNotExist:
                return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class AccountDetailsView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        user_id = request.user.payload.get('user_id')
        try:
            user = User.objects.get(id=user_id)
            account = Account.objects.get(user_id=user_id)
            decrypted_data = user.get_decrypted_data()
            
            return Response({
                'username': user.username,
                'account_number': account.account_number,
                'full_name': decrypted_data['full_name'],
                'email': decrypted_data['email'],
                'phone': decrypted_data['phone'],
                'address': decrypted_data['address'],
                'balance': str(account.balance)
            }, status=status.HTTP_200_OK)
        except (User.DoesNotExist, Account.DoesNotExist):
            return Response({'error': 'Account not found'}, status=status.HTTP_404_NOT_FOUND)

class BalanceView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        user_id = request.user.payload.get('user_id')
        try:
            account = Account.objects.get(user_id=user_id)
            return Response({
                'balance': str(account.balance),
                'account_number': account.account_number
            }, status=status.HTTP_200_OK)
        except Account.DoesNotExist:
            return Response({'error': 'Account not found'}, status=status.HTTP_404_NOT_FOUND)

class DepositView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        serializer = DepositSerializer(data=request.data)
        if serializer.is_valid():
            amount = serializer.validated_data['amount']
            
            if amount <= 0:
                return Response({'error': 'Amount must be positive'}, status=status.HTTP_400_BAD_REQUEST)
            
            user_id = request.user.payload.get('user_id')
            
            with db_transaction.atomic():
                account = Account.objects.select_for_update().get(user_id=user_id)
                account.balance += amount
                account.save()
                
                Transaction.objects.create(
                    account_number=account.account_number,
                    transaction_type='DEPOSIT',
                    amount=amount,
                    balance_after=account.balance,
                    description='Deposit to account'
                )
            
            return Response({
                'message': 'Deposited successfully',
                'balance': str(account.balance)
            }, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class WithdrawView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        serializer = WithdrawSerializer(data=request.data)
        if serializer.is_valid():
            amount = serializer.validated_data['amount']
            
            if amount <= 0:
                return Response({'error': 'Amount must be positive'}, status=status.HTTP_400_BAD_REQUEST)
            
            user_id = request.user.payload.get('user_id')
            
            with db_transaction.atomic():
                account = Account.objects.select_for_update().get(user_id=user_id)
                
                if account.balance < amount:
                    return Response({'error': 'Insufficient balance'}, status=status.HTTP_400_BAD_REQUEST)
                
                account.balance -= amount
                account.save()
                
                Transaction.objects.create(
                    account_number=account.account_number,
                    transaction_type='WITHDRAW',
                    amount=amount,
                    balance_after=account.balance,
                    description='Withdrawal from account'
                )
            
            return Response({
                'message': 'Withdrawn successfully',
                'balance': str(account.balance)
            }, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class TransferView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        serializer = TransferSerializer(data=request.data)
        if serializer.is_valid():
            to_account_number = serializer.validated_data['to_account']
            amount = serializer.validated_data['amount']
            
            if amount <= 0:
                return Response({'error': 'Amount must be positive'}, status=status.HTTP_400_BAD_REQUEST)
            
            user_id = request.user.payload.get('user_id')
            
            with db_transaction.atomic():
                from_account = Account.objects.select_for_update().get(user_id=user_id)
                
                if from_account.account_number == to_account_number:
                    return Response({'error': 'Cannot transfer to same account'}, status=status.HTTP_400_BAD_REQUEST)
                
                try:
                    to_account = Account.objects.select_for_update().get(account_number=to_account_number)
                except Account.DoesNotExist:
                    return Response({'error': 'Recipient account not found'}, status=status.HTTP_404_NOT_FOUND)
                
                if from_account.balance < amount:
                    return Response({'error': 'Insufficient balance'}, status=status.HTTP_400_BAD_REQUEST)
                
                from_account.balance -= amount
                from_account.save()
                
                to_account.balance += amount
                to_account.save()
                
                Transaction.objects.create(
                    account_number=from_account.account_number,
                    transaction_type='TRANSFER_OUT',
                    amount=amount,
                    to_account=to_account_number,
                    balance_after=from_account.balance,
                    description=f'Transfer to {to_account_number}'
                )
                
                Transaction.objects.create(
                    account_number=to_account.account_number,
                    transaction_type='TRANSFER_IN',
                    amount=amount,
                    to_account=from_account.account_number,
                    balance_after=to_account.balance,
                    description=f'Transfer from {from_account.account_number}'
                )
            
            return Response({
                'message': 'Transferred successfully',
                'balance': str(from_account.balance)
            }, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class TransactionHistoryView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        user_id = request.user.payload.get('user_id')
        try:
            account = Account.objects.get(user_id=user_id)
            transactions = Transaction.objects.filter(account_number=account.account_number)
            serializer = TransactionSerializer(transactions, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Account.DoesNotExist:
            return Response({'error': 'Account not found'}, status=status.HTTP_404_NOT_FOUND)
