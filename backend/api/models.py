from django.db import models
from django.contrib.auth.hashers import make_password, check_password
from .encryption import encrypt_data, decrypt_data
import random
import string

class User(models.Model):
    username = models.CharField(max_length=100, unique=True)
    password = models.CharField(max_length=255)
    email = models.CharField(max_length=255)
    phone = models.CharField(max_length=255)
    address = models.CharField(max_length=500)
    full_name = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'users'
    
    def set_password(self, raw_password):
        self.password = make_password(raw_password)
    
    def check_password(self, raw_password):
        return check_password(raw_password, self.password)
    
    def set_encrypted_fields(self, email, phone, address, full_name):
        self.email = encrypt_data(email)
        self.phone = encrypt_data(phone)
        self.address = encrypt_data(address)
        self.full_name = encrypt_data(full_name)
    
    def get_decrypted_data(self):
        return {
            'email': decrypt_data(self.email),
            'phone': decrypt_data(self.phone),
            'address': decrypt_data(self.address),
            'full_name': decrypt_data(self.full_name)
        }

class Account(models.Model):
    user_id = models.IntegerField()
    account_number = models.CharField(max_length=10, unique=True)
    balance = models.DecimalField(max_digits=15, decimal_places=2, default=0.00)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'accounts'
    
    @staticmethod
    def generate_account_number():
        return ''.join(random.choices(string.digits, k=10))

class Transaction(models.Model):
    account_number = models.CharField(max_length=10)
    transaction_type = models.CharField(max_length=20)
    amount = models.DecimalField(max_digits=15, decimal_places=2)
    to_account = models.CharField(max_length=10, null=True, blank=True)
    balance_after = models.DecimalField(max_digits=15, decimal_places=2)
    timestamp = models.DateTimeField(auto_now_add=True)
    description = models.CharField(max_length=255)
    
    class Meta:
        db_table = 'transactions'
        ordering = ['-timestamp']
