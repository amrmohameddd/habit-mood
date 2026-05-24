# MongoDB Setup - Quick Guide

Your backend needs a MongoDB database to store sensor readings. Here's how to set it up:

## Option 1: Free MongoDB Atlas (Recommended)

### Step 1: Create MongoDB Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Sign up with your email

### Step 2: Create a Cluster
1. After signing up, click "Create" to create a new project
2. Click "Create a Deployment" 
3. Choose "Free" (M0 Sandbox)
4. Select your preferred region (closest to you)
5. Click "Create Deployment"
6. Wait 1-3 minutes for cluster to be created

### Step 3: Get Connection String
1. Click "Drivers" or go to "Connect" button
2. Choose "Node.js" driver
3. Copy the connection string
4. Format: `mongodb+srv://username:password@cluster.mongodb.net/habit-mood?retryWrites=true&w=majority`

### Step 4: Create Database User
1. Go to "Database Access"
2. Click "Add New Database User"
3. Create username and password (save these!)
4. Choose "Built-in Role" → "Atlas Admin"
5. Click "Add User"

### Step 5: Update `.env` File
Edit `server/.env`:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/habit-mood?retryWrites=true&w=majority
```

Replace:
- `username` with your database user
- `password` with your password
- Keep the rest as-is

### Step 6: Network Access
1. Go to "Network Access" in Atlas
2. Click "Add IP Address"
3. Choose "Allow Access from Anywhere" (for development)
4. Confirm

### Step 7: Restart Server
```bash
cd server
npm run dev
```

You should see:
```
MongoDB connected
Server running on port 5000
```

---

## Option 2: Local MongoDB

### Windows:
1. Download MongoDB Community: https://www.mongodb.com/try/download/community
2. Install with default settings
3. Update `.env`:
```env
MONGO_URI=mongodb://localhost:27017/habit-mood
```

### macOS:
```bash
brew install mongodb-community
brew services start mongodb-community
```

Update `.env`:
```env
MONGO_URI=mongodb://localhost:27017/habit-mood
```

### Linux:
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

Update `.env`:
```env
MONGO_URI=mongodb://localhost:27017/habit-mood
```

---

## Testing the Connection

After updating `.env`, restart the server:

```bash
cd server
npm run dev
```

### If it works:
```
✓ MongoDB connected
✓ Server running on port 5000
```

### If it fails:
1. Check connection string in `.env`
2. Verify username/password are correct
3. For Atlas: check IP whitelist in Network Access
4. For Local: ensure MongoDB service is running

---

## Next Steps

1. Update `server/.env` with your MongoDB connection string
2. Restart backend: `npm run dev`
3. Send test data to populate dashboard:

```bash
# In a new terminal (Windows PowerShell)
$body = @{
    userId="test-esp32"
    temperature=36.8
    heartRate=72
    spO2=98
    steps=150
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/sensor/readings" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"; "X-API-Key"="your_esp32_sensor_api_key_here"} `
  -Body $body
```

4. Refresh sensor dashboard: http://localhost:5174/sensor-dashboard

---

## Troubleshooting

| Error | Solution |
|-------|----------|
| `querySrv ENOTFOUND _mongodb._tcp...` | Connection string format is wrong or MongoDB Atlas not configured |
| `Authentication failed` | Username/password incorrect |
| `connect ECONNREFUSED 127.0.0.1:27017` | Local MongoDB not running |
| `IP whitelist error` | Add your IP to MongoDB Atlas Network Access |

---

Need help? Check [ESP32_BACKEND_INTEGRATION.md](./ESP32_BACKEND_INTEGRATION.md) for more details.
