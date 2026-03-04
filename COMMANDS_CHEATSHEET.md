# ⚡ Commands Cheat Sheet

## 🚀 Quick Start Commands

### Start Everything (3 Terminal Windows)

**Terminal 1 - MongoDB:**
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Verify MongoDB is running
mongosh
```

**Terminal 2 - Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
source venv/bin/activate       # Mac/Linux
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm install
npm start
```

---

## 🐍 Backend Commands

### Virtual Environment
```bash
# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Mac/Linux)
source venv/bin/activate

# Deactivate
deactivate
```

### Django Commands
```bash
# Install dependencies
pip install -r requirements.txt

# Make migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser (for admin panel)
python manage.py createsuperuser

# Run development server
python manage.py runserver

# Run on different port
python manage.py runserver 8001

# Run Django shell
python manage.py shell

# Check for issues
python manage.py check
```

### Django Shell Commands
```python
# Open shell
python manage.py shell

# Import models
from api.models import User, Account, Transaction

# Get all users
User.objects.all()

# Get specific user
user = User.objects.get(username='testuser')

# Get user's account
account = Account.objects.get(user_id=str(user._id))

# Get transactions
Transaction.objects.filter(account_number=account.account_number)

# Decrypt user data
user.get_decrypted_data()
```

---

## 📦 Frontend Commands

### NPM Commands
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Install specific package
npm install package-name

# Update packages
npm update

# Clear cache
npm cache clean --force
```

### Fix Common Issues
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Fix permission issues (Mac/Linux)
sudo npm install

# Install Tailwind CSS (if missing)
npm install -D tailwindcss postcss autoprefixer
```

---

## 🗄️ MongoDB Commands

### Start/Stop MongoDB
```bash
# Windows - Start
net start MongoDB

# Windows - Stop
net stop MongoDB

# Mac - Start
brew services start mongodb-community

# Mac - Stop
brew services stop mongodb-community

# Linux - Start
sudo systemctl start mongod

# Linux - Stop
sudo systemctl stop mongod

# Check status
sudo systemctl status mongod
```

### MongoDB Shell (mongosh)
```bash
# Connect to MongoDB
mongosh

# Show all databases
show dbs

# Use banking_app database
use banking_app

# Show collections
show collections

# Find all users
db.users.find()

# Find all users (pretty format)
db.users.find().pretty()

# Find specific user
db.users.findOne({username: "testuser"})

# Find all accounts
db.accounts.find().pretty()

# Find all transactions
db.transactions.find().pretty()

# Count documents
db.users.countDocuments()
db.accounts.countDocuments()
db.transactions.countDocuments()

# Find transactions for specific account
db.transactions.find({account_number: "1234567890"}).pretty()

# Sort transactions by timestamp
db.transactions.find().sort({timestamp: -1})

# Limit results
db.transactions.find().limit(5)

# Delete specific user (careful!)
db.users.deleteOne({username: "testuser"})

# Delete all data (careful!)
db.users.deleteMany({})
db.accounts.deleteMany({})
db.transactions.deleteMany({})

# Drop entire database (very careful!)
db.dropDatabase()

# Exit mongosh
exit
```

---

## 🔧 Git Commands (Optional)

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Banking app"

# Create .gitignore (already created)
# Add remote repository
git remote add origin <your-repo-url>

# Push to GitHub
git push -u origin main

# Check status
git status

# View commit history
git log
```

---

## 🧪 Testing Commands

### Test API with curl

**Register:**
```bash
curl -X POST http://localhost:8000/api/register/ ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testapi\",\"password\":\"Test@123\",\"email\":\"test@api.com\",\"phone\":\"1234567890\",\"address\":\"Test Address\",\"full_name\":\"Test User\"}"
```

**Login:**
```bash
curl -X POST http://localhost:8000/api/login/ ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testapi\",\"password\":\"Test@123\"}"
```

**Get Balance (with token):**
```bash
curl -X GET http://localhost:8000/api/balance/ ^
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"
```

**Deposit:**
```bash
curl -X POST http://localhost:8000/api/deposit/ ^
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE" ^
  -H "Content-Type: application/json" ^
  -d "{\"amount\":1000}"
```

---

## 🐛 Debugging Commands

### Check if ports are in use
```bash
# Windows
netstat -ano | findstr :8000
netstat -ano | findstr :3000
netstat -ano | findstr :27017

# Mac/Linux
lsof -i :8000
lsof -i :3000
lsof -i :27017
```

### Kill process on port
```bash
# Windows
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
kill -9 <PID_NUMBER>
```

### Check Python version
```bash
python --version
python3 --version
```

### Check Node version
```bash
node --version
npm --version
```

### Check MongoDB version
```bash
mongod --version
mongosh --version
```

### View Django logs
```bash
# Backend terminal shows logs automatically
# Or check Django debug toolbar in browser
```

### View React logs
```bash
# Frontend terminal shows logs automatically
# Or open browser console (F12)
```

---

## 📝 Useful File Paths

### Backend Files
```
backend/banking_project/settings.py    # Configuration
backend/api/models.py                  # Database models
backend/api/views.py                   # API logic
backend/api/serializers.py             # Data validation
backend/api/encryption.py              # Encryption utils
backend/api/urls.py                    # API routes
backend/requirements.txt               # Python packages
```

### Frontend Files
```
frontend/src/pages/Welcome.js          # Login/Register page
frontend/src/pages/Dashboard.js        # Main dashboard
frontend/src/services/api.js           # API service
frontend/src/App.js                    # Main app
frontend/src/index.css                 # Global styles
frontend/package.json                  # Node packages
frontend/tailwind.config.js            # Tailwind config
```

---

## 🔑 Important URLs

```
Frontend:          http://localhost:3000
Backend API:       http://localhost:8000/api
Django Admin:      http://localhost:8000/admin
MongoDB:           mongodb://localhost:27017
```

---

## 💡 Pro Tips

### Speed up development:
```bash
# Backend - Auto-reload on file changes (already enabled)
python manage.py runserver

# Frontend - Auto-reload on file changes (already enabled)
npm start

# Keep all 3 terminals open during development
```

### Quick reset database:
```bash
# In mongosh
use banking_app
db.users.deleteMany({})
db.accounts.deleteMany({})
db.transactions.deleteMany({})
```

### Quick test user creation:
```python
# In Django shell
from api.models import User, Account
from api.encryption import encrypt_data

user = User(username='quicktest')
user.set_password('Test@123')
user.set_encrypted_fields('test@email.com', '1234567890', 'Test Address', 'Test User')
user.save()

account = Account(user_id=str(user._id), account_number='1234567890', balance=1000)
account.save()
```

---

## 🆘 Emergency Commands

### If everything breaks:
```bash
# 1. Stop all servers (Ctrl+C in each terminal)

# 2. Restart MongoDB
net start MongoDB

# 3. Restart Backend
cd backend
venv\Scripts\activate
python manage.py runserver

# 4. Restart Frontend
cd frontend
npm start

# 5. Clear browser cache and reload
```

### If MongoDB is corrupted:
```bash
# Backup data first!
mongodump --db banking_app --out backup/

# Drop and recreate
mongosh
use banking_app
db.dropDatabase()
exit

# Restart backend to recreate collections
python manage.py migrate
```

---

## 📚 Documentation Commands

### Generate requirements.txt
```bash
pip freeze > requirements.txt
```

### Generate package.json dependencies
```bash
npm list --depth=0
```

---

**Keep this file handy during development! 🚀**
