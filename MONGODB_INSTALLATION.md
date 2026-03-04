# 🗄️ MongoDB Installation Guide

## ⚠️ MongoDB is NOT installed on your system

You have 2 options:

---

## ✅ **Option 1: Install MongoDB Locally (Recommended for Learning)**

### Step 1: Download MongoDB
1. Go to: https://www.mongodb.com/try/download/community
2. Select:
   - Version: Latest (7.0 or higher)
   - Platform: Windows
   - Package: MSI
3. Click "Download"

### Step 2: Install MongoDB
1. Run the downloaded `.msi` file
2. Choose "Complete" installation
3. **IMPORTANT:** Check "Install MongoDB as a Service"
4. **IMPORTANT:** Check "Install MongoDB Compass" (GUI tool)
5. Click "Next" and "Install"
6. Wait for installation to complete

### Step 3: Verify Installation
Open Command Prompt and run:
```bash
mongod --version
```

You should see MongoDB version information.

### Step 4: Start MongoDB Service
```bash
# Check service name
sc query type= service state= all | findstr /i "mongo"

# Start service (try these names)
net start MongoDB
# OR
net start "MongoDB Server"
# OR
net start "MongoDB"
```

### Step 5: Verify MongoDB is Running
```bash
mongosh
```

If it connects, MongoDB is running! Type `exit` to quit.

---

## ✅ **Option 2: Use MongoDB Atlas (Cloud - FREE & FASTER)**

This is easier and doesn't require local installation!

### Step 1: Create Free Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google
3. Choose "FREE" tier (M0 Sandbox)

### Step 2: Create Cluster
1. Click "Build a Database"
2. Choose "FREE" (M0)
3. Select cloud provider (AWS recommended)
4. Choose region closest to you
5. Click "Create Cluster" (takes 3-5 minutes)

### Step 3: Create Database User
1. Click "Database Access" in left menu
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `bankingapp`
5. Password: `Banking123` (or your choice)
6. User Privileges: "Read and write to any database"
7. Click "Add User"

### Step 4: Allow Network Access
1. Click "Network Access" in left menu
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### Step 5: Get Connection String
1. Click "Database" in left menu
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://bankingapp:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password

### Step 6: Update Django Settings
1. Open `backend/banking_project/settings.py`
2. Find the DATABASES section
3. Comment out local MongoDB config
4. Uncomment MongoDB Atlas config
5. Paste your connection string

```python
DATABASES = {
    'default': {
        'ENGINE': 'djongo',
        'NAME': 'banking_app',
        'CLIENT': {
            'host': 'mongodb+srv://bankingapp:Banking123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority',
        }
    }
}
```

---

## 🚀 After MongoDB is Ready

Continue with backend setup:

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

---

## 🆘 Troubleshooting

### Local MongoDB Issues:
- **Service won't start**: Run Command Prompt as Administrator
- **mongod not found**: Add MongoDB to PATH: `C:\Program Files\MongoDB\Server\7.0\bin`
- **Port 27017 in use**: Another MongoDB instance is running

### MongoDB Atlas Issues:
- **Connection timeout**: Check Network Access settings
- **Authentication failed**: Verify username and password
- **Can't connect**: Make sure IP is whitelisted (0.0.0.0/0 for development)

---

## 💡 Recommendation

**For your internship demo, I recommend MongoDB Atlas because:**
- ✅ No installation needed
- ✅ Works immediately
- ✅ Free forever (for small projects)
- ✅ Can access from anywhere
- ✅ Professional cloud solution
- ✅ No local setup issues

**For learning MongoDB deeply, install locally because:**
- ✅ Learn MongoDB administration
- ✅ Works offline
- ✅ Full control
- ✅ Faster for development

---

## 📞 Need Help?

Choose one option and follow the steps. Both work perfectly with your banking app!

**Quick Start with Atlas:** 15 minutes  
**Install Local MongoDB:** 30 minutes

---

**After MongoDB is ready, come back and continue with the backend setup!**
