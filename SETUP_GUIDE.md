# 🚀 Quick Start Guide

## Step-by-Step Setup

### 1️⃣ Install MongoDB

#### Windows:
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Complete" installation
4. Install MongoDB as a Service
5. Verify installation: Open CMD and type `mongod --version`

#### Mac:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu):
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### 2️⃣ Setup Backend

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install all dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Start server
python manage.py runserver
```

✅ Backend should now be running on http://localhost:8000

### 3️⃣ Setup Frontend

Open a NEW terminal (keep backend running):

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start React app
npm start
```

✅ Frontend should now be running on http://localhost:3000

### 4️⃣ Test the Application

1. Browser will automatically open to http://localhost:3000
2. Click "Sign Up" and create an account
3. Note your 10-digit account number
4. Login with your credentials
5. Try depositing money, checking balance, etc.

## 🔍 Verify Everything is Working

### Check MongoDB:
```bash
# Open MongoDB shell
mongosh

# List databases
show dbs

# You should see 'banking_app' database after creating a user
```

### Check Backend:
- Visit: http://localhost:8000/admin
- You should see Django admin login page

### Check Frontend:
- Visit: http://localhost:3000
- You should see the Banking App welcome page

## ⚠️ Common Issues

### Issue: MongoDB not running
**Solution:**
```bash
# Windows:
net start MongoDB

# Mac:
brew services start mongodb-community

# Linux:
sudo systemctl start mongod
```

### Issue: Port 8000 already in use
**Solution:**
```bash
# Use different port
python manage.py runserver 8001

# Update frontend API URL in src/services/api.js to http://localhost:8001/api
```

### Issue: Module not found in Python
**Solution:**
```bash
# Make sure virtual environment is activated
# Reinstall requirements
pip install -r requirements.txt
```

### Issue: npm install fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

## 📞 Need Help?

If you encounter any issues:
1. Check if MongoDB is running
2. Check if both backend and frontend servers are running
3. Check browser console for errors (F12)
4. Check terminal for error messages

---

Happy Banking! 🏦
