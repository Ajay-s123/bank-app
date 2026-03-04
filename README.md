# 🏦 Banking Simulation App

A full-stack banking simulation application with React.js frontend, Django backend, and MongoDB database.

## 🚀 Features

- **User Authentication**: Secure Sign Up and Sign In with encrypted credentials
- **Encrypted User Data**: All sensitive information (email, phone, address) is encrypted in the database
- **Banking Operations**:
  - Deposit Money
  - Withdraw Money
  - Transfer Money (by 10-digit account number)
  - Check Balance
  - View Transaction History
  - View Account Details
- **Chart with Bot**: Placeholder for future chatbot feature
- **Beautiful UI**: Modern design with Tailwind CSS and left sidebar navigation

## 🛠️ Tech Stack

### Frontend
- React.js 18
- React Router DOM
- Axios
- Tailwind CSS

### Backend
- Python 3.x
- Django 4.2
- Django REST Framework
- JWT Authentication
- Cryptography (for data encryption)

### Database
- MongoDB

## 📋 Prerequisites

Before running this application, make sure you have:

1. **Python 3.8+** installed
2. **Node.js 16+** and npm installed
3. **MongoDB** installed and running on `localhost:27017`

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
cd "d:\web projects\BankApp"
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser (optional, for admin panel)
python manage.py createsuperuser

# Start Django server
python manage.py runserver
```

Backend will run on: `http://localhost:8000`

### 3. Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start React development server
npm start
```

Frontend will run on: `http://localhost:3000`

### 4. MongoDB Setup

Make sure MongoDB is running:

```bash
# Start MongoDB service
# On Windows (if installed as service):
net start MongoDB

# On Mac:
brew services start mongodb-community

# On Linux:
sudo systemctl start mongod
```

## 🎯 Usage

1. **Open your browser** and go to `http://localhost:3000`

2. **Sign Up**:
   - Click "Sign Up" tab
   - Fill in all details (username, password, full name, email, phone, address)
   - You'll receive a 10-digit account number
   - All personal data is encrypted in the database

3. **Sign In**:
   - Use your username and password
   - You'll be redirected to the dashboard

4. **Dashboard Features**:
   - **Check Balance**: View your current balance
   - **Deposit**: Add money to your account
   - **Withdraw**: Remove money from your account
   - **Transfer**: Send money to another account using their 10-digit account number
   - **Transaction History**: View all your past transactions
   - **Account Details**: View your encrypted personal information (decrypted for display)
   - **Chart with Bot**: Placeholder for future feature
   - **Logout**: Sign out of your account

## 🔐 Security Features

- **Password Hashing**: User passwords are hashed using Django's built-in password hashers
- **Data Encryption**: Email, phone, address, and full name are encrypted using Fernet encryption
- **JWT Authentication**: Secure token-based authentication for API requests
- **Admin Cannot View**: Even database administrators cannot see actual user details without the encryption key

## 📁 Project Structure

```
BankApp/
├── backend/
│   ├── banking_project/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── api/
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── encryption.py
│   │   └── admin.py
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Welcome.js
│   │   │   └── Dashboard.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 🌐 API Endpoints

### Authentication
- `POST /api/register/` - Register new user
- `POST /api/login/` - Login user

### Banking Operations (Requires Authentication)
- `GET /api/account/` - Get account details
- `GET /api/balance/` - Get current balance
- `POST /api/deposit/` - Deposit money
- `POST /api/withdraw/` - Withdraw money
- `POST /api/transfer/` - Transfer money
- `GET /api/transactions/` - Get transaction history

## 🧪 Testing

### Test User Registration
1. Go to Sign Up page
2. Create a new account
3. Note your 10-digit account number

### Test Transactions
1. Login with your account
2. Deposit some money (e.g., 1000)
3. Check your balance
4. Create another account (use different browser/incognito)
5. Transfer money between accounts using account numbers
6. View transaction history

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod --version`
- Check if MongoDB service is active
- Verify connection string in `backend/banking_project/settings.py`

### Port Already in Use
- Backend: Change port in `python manage.py runserver 8001`
- Frontend: Change port when prompted or set in package.json

### Module Not Found Errors
- Backend: Ensure virtual environment is activated and dependencies installed
- Frontend: Run `npm install` again

## 📝 Notes

- This is a **simulation app** - no real money is involved
- All transactions are dummy operations that update database balances
- Account numbers are randomly generated 10-digit numbers
- Data encryption uses a fixed key (change in production)

## 👨‍💻 Development

This project was created as an internship task demonstrating:
- Full-stack development skills
- Secure authentication and data encryption
- RESTful API design
- Modern React development
- Database integration
- Professional UI/UX design

## 📄 License

This project is for educational purposes.

---

**Developed with ❤️ for Banking Simulation**
