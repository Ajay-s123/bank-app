# 🧪 Testing Guide for Banking App

## Manual Testing Checklist

### ✅ User Registration Testing

#### Test Case 1: Successful Registration
1. Go to http://localhost:3000
2. Click "Sign Up" tab
3. Fill in all fields:
   - Username: `testuser1`
   - Password: `Test@123`
   - Full Name: `John Doe`
   - Email: `john@example.com`
   - Phone: `1234567890`
   - Address: `123 Main St, City`
4. Click "Sign Up"
5. **Expected**: Success message with 10-digit account number
6. **Verify**: Note down the account number

#### Test Case 2: Duplicate Username
1. Try registering with same username
2. **Expected**: Error message "Username already exists"

#### Test Case 3: Empty Fields
1. Leave any field empty
2. **Expected**: Browser validation error

### ✅ User Login Testing

#### Test Case 4: Successful Login
1. Click "Sign In" tab
2. Enter username: `testuser1`
3. Enter password: `Test@123`
4. Click "Sign In"
5. **Expected**: Redirect to dashboard

#### Test Case 5: Wrong Password
1. Enter correct username
2. Enter wrong password
3. **Expected**: Error message "Invalid credentials"

#### Test Case 6: Non-existent User
1. Enter username that doesn't exist
2. **Expected**: Error message "Invalid credentials"

### ✅ Deposit Testing

#### Test Case 7: Successful Deposit
1. Login to dashboard
2. Click "Deposit" in sidebar
3. Enter amount: `1000`
4. Click "Deposit"
5. **Expected**: "Deposited successfully" message
6. **Verify**: Balance should increase by 1000

#### Test Case 8: Negative Amount
1. Try entering negative amount: `-100`
2. **Expected**: Browser validation or error message

#### Test Case 9: Zero Amount
1. Try entering `0`
2. **Expected**: Error message "Amount must be positive"

#### Test Case 10: Decimal Amount
1. Enter amount: `500.50`
2. **Expected**: Should work, balance increases by 500.50

### ✅ Withdraw Testing

#### Test Case 11: Successful Withdrawal
1. Click "Withdraw" in sidebar
2. Enter amount: `200`
3. Click "Withdraw"
4. **Expected**: "Withdrawn successfully" message
5. **Verify**: Balance should decrease by 200

#### Test Case 12: Insufficient Balance
1. Try withdrawing more than current balance
2. **Expected**: Error message "Insufficient balance"

#### Test Case 13: Negative Amount
1. Try entering negative amount
2. **Expected**: Browser validation or error message

### ✅ Transfer Testing

#### Test Case 14: Successful Transfer
**Setup**: Create second user account (use incognito/different browser)
1. In first account, click "Transfer"
2. Enter recipient account number (from second account)
3. Enter amount: `300`
4. Click "Transfer"
5. **Expected**: "Transferred successfully" message
6. **Verify**: 
   - First account balance decreases by 300
   - Second account balance increases by 300

#### Test Case 15: Invalid Account Number
1. Enter non-existent account number: `9999999999`
2. Enter amount: `100`
3. **Expected**: Error message "Recipient account not found"

#### Test Case 16: Transfer to Same Account
1. Enter your own account number
2. **Expected**: Error message "Cannot transfer to same account"

#### Test Case 17: Insufficient Balance for Transfer
1. Try transferring more than current balance
2. **Expected**: Error message "Insufficient balance"

### ✅ Balance Check Testing

#### Test Case 18: View Balance
1. Click "Check Balance" in sidebar
2. **Expected**: Display current balance with account number
3. **Verify**: Balance matches after all transactions

### ✅ Transaction History Testing

#### Test Case 19: View Transaction History
1. Click "Transaction History" in sidebar
2. **Expected**: List of all transactions
3. **Verify**: 
   - Deposits show in green with + sign
   - Withdrawals show in red with - sign
   - Transfers show correctly
   - Timestamps are correct
   - Balance after each transaction is correct

#### Test Case 20: Empty Transaction History
1. Create new account
2. Check transaction history
3. **Expected**: "No transactions yet" message

### ✅ Account Details Testing

#### Test Case 21: View Account Details
1. Click "Account Details" in sidebar
2. **Expected**: Display all user information
3. **Verify**:
   - Full Name is decrypted and readable
   - Email is decrypted and readable
   - Phone is decrypted and readable
   - Address is decrypted and readable
   - Balance is correct

### ✅ Chart with Bot Testing

#### Test Case 22: View Chat Bot Section
1. Click "Chart with Bot" in sidebar
2. **Expected**: Placeholder message "Coming Soon..."

### ✅ Logout Testing

#### Test Case 23: Successful Logout
1. Click "Logout" button
2. **Expected**: Redirect to welcome page
3. **Verify**: Cannot access dashboard without login

#### Test Case 24: Protected Route
1. After logout, try accessing http://localhost:3000/dashboard
2. **Expected**: Redirect to welcome page

### ✅ Data Encryption Testing

#### Test Case 25: Verify Encryption in Database
1. Open MongoDB Compass or mongosh
2. Connect to `banking_app` database
3. View `users` collection
4. **Verify**: 
   - Email field shows encrypted text (not readable)
   - Phone field shows encrypted text
   - Address field shows encrypted text
   - Full name field shows encrypted text
   - Password field shows hashed text

```bash
# MongoDB Shell Commands
mongosh
use banking_app
db.users.find().pretty()
```

### ✅ API Testing (Using Postman or curl)

#### Test Case 26: Register API
```bash
curl -X POST http://localhost:8000/api/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "apitest",
    "password": "Test@123",
    "email": "api@test.com",
    "phone": "9876543210",
    "address": "API Test Address",
    "full_name": "API Test User"
  }'
```

#### Test Case 27: Login API
```bash
curl -X POST http://localhost:8000/api/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "apitest",
    "password": "Test@123"
  }'
```

#### Test Case 28: Protected Endpoint Without Token
```bash
curl -X GET http://localhost:8000/api/balance/
```
**Expected**: 401 Unauthorized

#### Test Case 29: Protected Endpoint With Token
```bash
curl -X GET http://localhost:8000/api/balance/ \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```
**Expected**: Balance data

## 🔄 End-to-End Testing Scenario

### Complete User Journey
1. **Register** new user → Get account number
2. **Login** with credentials → Access dashboard
3. **Deposit** ₹5000 → Balance: ₹5000
4. **Check Balance** → Verify ₹5000
5. **Withdraw** ₹1000 → Balance: ₹4000
6. **Create second account** (different browser)
7. **Deposit** ₹2000 in second account
8. **Transfer** ₹1500 from first to second account
9. **Verify** first account balance: ₹2500
10. **Verify** second account balance: ₹3500
11. **Check transaction history** in both accounts
12. **View account details** → Verify decrypted data
13. **Logout** from both accounts

## 🐛 Bug Testing

### Edge Cases to Test

1. **Very Large Numbers**: Try depositing 999999999999
2. **Special Characters**: Try username with special chars
3. **SQL Injection**: Try username: `admin' OR '1'='1`
4. **XSS Attack**: Try full name: `<script>alert('XSS')</script>`
5. **Concurrent Transfers**: Two transfers at same time
6. **Expired Token**: Wait 5+ hours and try API call
7. **Browser Refresh**: Refresh during transaction
8. **Network Error**: Disconnect internet during transaction
9. **Multiple Tabs**: Open dashboard in multiple tabs
10. **Back Button**: Use browser back button after logout

## 📊 Performance Testing

1. **Load Time**: Dashboard should load in < 2 seconds
2. **API Response**: Each API call should respond in < 500ms
3. **Multiple Users**: Test with 10+ concurrent users
4. **Large Transaction History**: Test with 100+ transactions

## ✅ Acceptance Criteria

### Must Pass:
- ✅ User can register successfully
- ✅ User can login successfully
- ✅ User can deposit money
- ✅ User can withdraw money (with sufficient balance)
- ✅ User can transfer money to valid account
- ✅ Balance updates correctly after each transaction
- ✅ Transaction history shows all transactions
- ✅ Account details display decrypted data
- ✅ User data is encrypted in database
- ✅ Passwords are hashed in database
- ✅ Cannot access dashboard without login
- ✅ Logout works correctly

### Should Pass:
- ✅ Error messages are clear and helpful
- ✅ UI is responsive and user-friendly
- ✅ No console errors in browser
- ✅ No server errors in terminal
- ✅ Validation works on all forms

## 📝 Test Report Template

```
Test Date: ___________
Tester Name: ___________

| Test Case | Status | Notes |
|-----------|--------|-------|
| Registration | ✅/❌ | |
| Login | ✅/❌ | |
| Deposit | ✅/❌ | |
| Withdraw | ✅/❌ | |
| Transfer | ✅/❌ | |
| Balance Check | ✅/❌ | |
| Transaction History | ✅/❌ | |
| Account Details | ✅/❌ | |
| Logout | ✅/❌ | |
| Data Encryption | ✅/❌ | |

Overall Status: ✅ PASS / ❌ FAIL
```

## 🎯 Demo Preparation Checklist

Before presenting to your lecturer:

- [ ] MongoDB is running
- [ ] Backend server is running (no errors)
- [ ] Frontend server is running (no errors)
- [ ] Created at least 2 test accounts
- [ ] Performed sample transactions
- [ ] Transaction history has data
- [ ] Verified encryption in database
- [ ] Tested all features at least once
- [ ] No console errors in browser
- [ ] UI looks good and professional
- [ ] Prepared to explain the code
- [ ] Know how to show encrypted data in MongoDB

---

**Good Luck with Your Internship Task! 🚀**
