# 🔧 MongoDB Atlas Connection Troubleshooting Guide

## ❌ Current Issue
- **Error**: MongoDB connection timeout/refused
- **Status**: Backend cannot connect to MongoDB Atlas

---

## ✅ Verification Checklist

### Step 1: Verify IP Whitelist
1. Go to: https://cloud.mongodb.com/
2. Sign in with your account
3. Click **Network Access** (in left sidebar)
4. Verify `0.0.0.0/0` is listed (allows all IPs)
   - If not, click **Add IP Address** → Select **Allow Access from Anywhere**

### Step 2: Verify Connection String
1. Go to **Databases** → Your Cluster (kush)
2. Click **Connect** button
3. Choose **Drivers** → **Node.js**
4. Copy the connection string
5. Should look like:
   ```
   mongodb+srv://sukhvindar:sukhvindar@kush.rcuoid7.mongodb.net/?appName=kush
   ```
6. Verify it's in `.env.local`

### Step 3: Verify Credentials
- **Username**: `sukhvindar`
- **Password**: `sukhvindar`
- ✅ Make sure credentials are correct in connection string
- ✅ Check for special characters (URL encode if needed)

### Step 4: Check Network
```powershell
# Test if you can reach MongoDB Atlas
ping google.com              # General internet
ipconfig /all                # View your IP address
```

### Step 5: Monitor Connection in Console
When backend starts, look for:
```
🔌 Attempting to connect to MongoDB...
Connection String: mongodb+srv://...
✅ MongoDB connected successfully!
```

---

## 🚀 Quick Fix Steps

### Option 1: Restart Everything
```bash
# Stop the app (Ctrl+C in terminal)
# Then:
npm run dev
```

The backend will:
1. Try to connect to MongoDB
2. Retry automatically on failure
3. Show detailed error messages

### Option 2: Manual MongoDB Atlas Check
```bash
# Install MongoDB Tools (optional)
npm install -g mongodb-client

# Or test with Node:
node -e "const mongoose = require('mongoose'); mongoose.connect('YOUR_CONNECTION_STRING', { serverSelectionTimeoutMS: 5000 }).then(() => console.log('✅ Connected!')).catch(e => console.log('❌ Error:', e.message))"
```

### Option 3: Add Connection Retry Logic
The app now automatically:
- ✅ Retries connection every 5 seconds
- ✅ Shows detailed error messages
- ✅ Provides retry button in UI
- ✅ Handles timeouts gracefully

---

## 📋 Common Errors & Solutions

### Error 1: "Could not connect to any servers"
**Causes:**
- MongoDB Atlas cluster paused
- IP not whitelisted
- Credentials wrong
- Network firewall blocking

**Solutions:**
```
1. Verify 0.0.0.0/0 IP whitelist
2. Check MongoDB Atlas cluster is RUNNING (not paused)
3. Verify username and password
4. Check firewall/VPN settings
5. Try from different network
```

### Error 2: "authentication failed"
**Cause:** Wrong username or password

**Solution:**
```
1. Go to Security → Database Access
2. Verify username: sukhvindar
3. If password wrong, reset it:
   - Database Access → Click user
   - Edit → Change Password
4. Update .env.local with new password
```

### Error 3: "ECONNREFUSED"
**Cause:** Backend cannot reach database server

**Solution:**
```
1. Check internet connection
2. Wait a few moments (DNS propagation)
3. Restart backend
4. Try VPN off (if using VPN, IP might be blocked)
```

### Error 4: Timeout/Slow Connection
**Cause:** Network latency or MongoDB Atlas overload

**Solution:**
```
1. Wait a few moments
2. Check MongoDB Atlas status: https://status.mongodb.com/
3. Try from different network
4. Use local MongoDB instead (if available)
```

---

## 🔄 Backend Auto-Retry Features

The updated backend now:
- ✅ Logs detailed connection info
- ✅ Shows specific error codes
- ✅ Auto-retries on failure
- ✅ Doesn't crash on connection errors
- ✅ Returns helpful error messages to frontend

### Frontend Auto-Retry Features
- ✅ Displays connection status (🔴 Offline, 🟢 Connected, 🔵 Ready)
- ✅ Retries automatically every 5 seconds if disconnected
- ✅ Manual retry button available
- ✅ Clear, specific error messages

---

## 📊 Server Console Output

When running `npm run dev:backend`, look for:

**Successful Connection:**
```
==================================================
✓ Todo App Server is running!
✓ Backend: http://localhost:5000
✓ API: http://localhost:5000/api
==================================================

🔌 Attempting to connect to MongoDB...
Connection String: mongodb+srv://...
✅ MongoDB connected successfully!
📊 Database: todoapp
🏠 Host: kush.rcuoid7.mongodb.net
```

**Connection Failed:**
```
🔌 Attempting to connect to MongoDB...
Connection String: mongodb+srv://...
❌ MongoDB connection failed!
Error Message: [specific error]
Error Code: [code]

⚠️ [Helpful troubleshooting message]
```

---

## 🔗 Useful Links

- **MongoDB Atlas Status**: https://status.mongodb.com/
- **MongoDB Atlas Documentation**: https://docs.mongodb.com/
- **Connection String Help**: https://docs.mongodb.com/manual/reference/connection-string/
- **Network Security**: https://docs.mongodb.com/manual/reference/security/

---

## 📞 Still Having Issues?

### Check These in Order:
1. ✅ MongoDB Atlas cluster is **RUNNING** (not paused/terminated)
2. ✅ IP whitelist includes `0.0.0.0/0`
3. ✅ Username: `sukhvindar`
4. ✅ Password: `sukhvindar` (correct and URL-encoded if special chars)
5. ✅ Connection string copied correctly
6. ✅ `.env.local` has the right connection string
7. ✅ Internet connection is stable
8. ✅ No VPN or firewall blocking MongoDB Atlas
9. ✅ Backend is running (`npm run dev:backend`)
10. ✅ Check console for specific error messages

---

## 🎯 Testing Steps

### 1. Check Backend Health
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "Server is running",
  "mongodb": "Connected ✅"
}
```

### 2. Create a Test Todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Todo","priority":"high"}'
```

### 3. Fetch All Todos
```bash
curl http://localhost:5000/api/todos
```

---

## ✨ Expected Behavior

Once connected:
1. ✅ Frontend shows "🟢 Connected" status
2. ✅ Can create new todos
3. ✅ Todos appear in list
4. ✅ Can edit and delete todos
5. ✅ Data persists in MongoDB Atlas
6. ✅ Refresh page shows saved todos

---

**The app will keep trying to connect. Once MongoDB Atlas is accessible, everything will work! 🚀**
