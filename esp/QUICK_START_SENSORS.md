# Quick Start: Sensor Integration

## 1️⃣ Configuration

### Update `.env`
```bash
# Add this line (or generate a secure key)
SENSOR_API_KEY=your_secure_sensor_api_key_12345
```

**Generate a secure API key:**
```bash
# Option 1: Use Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Option 2: Use command line
openssl rand -hex 32
```

---

## 2️⃣ Start Server

```bash
cd server
npm run dev
```

Verify API is running:
```bash
curl http://localhost:5000/
# Response: "API is running"
```

---

## 3️⃣ Test Endpoints

### Test 1: Add Sensor Reading (ESP32)

```bash
curl -X POST http://localhost:5000/api/sensor/readings \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your_secure_sensor_api_key_12345" \
  -d '{
    "userId": "507f1f77bcf86cd799439011",
    "temperature": 36.8,
    "heartRate": 72,
    "spO2": 98,
    "steps": 1250
  }'
```

**Expected:** 201 Created with sensor reading data

### Test 2: Get Latest Reading (Authenticated User)

**First, get a JWT token:**
```bash
curl -X POST http://localhost:5000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Response:** `{ "token": "eyJhbGc...", "user": {...} }`

**Then, get latest reading:**
```bash
curl -X GET http://localhost:5000/api/sensor/latest \
  -H "Authorization: Bearer eyJhbGc..."
```

**Expected:** 200 OK with latest reading + normal ranges

### Test 3: Get History (7 Days)

```bash
curl -X GET "http://localhost:5000/api/sensor/history?period=7d" \
  -H "Authorization: Bearer eyJhbGc..."
```

**Expected:** 200 OK with statistics and readings array

---

## 4️⃣ Error Handling

### Common Errors

**❌ 401 - No API Key**
```json
{ "message": "API key is required" }
```
→ Add `X-API-Key` header

**❌ 403 - Invalid API Key**
```json
{ "message": "Invalid API key" }
```
→ Check `SENSOR_API_KEY` in .env matches header

**❌ 400 - Missing userId**
```json
{ "message": "userId is required" }
```
→ Add userId to request body

**❌ 401 - Invalid Token**
```json
{ "message": "Invalid token" }
```
→ Login again, use fresh token

**❌ 404 - No Readings**
```json
{ "message": "No sensor readings found" }
```
→ ESP32 hasn't sent data yet

**❌ 400 - Invalid Period**
```json
{ "message": "Invalid period. Use 24h, 7d, or 30d" }
```
→ Use only: 24h, 7d, or 30d

---

## 5️⃣ Integration Examples

### Python (ESP32)
```python
import requests
import json
from datetime import datetime

API_KEY = "your_secure_sensor_api_key_12345"
USER_ID = "507f1f77bcf86cd799439011"

def send_sensor_data(temperature, heartRate, spO2):
    url = "http://localhost:5000/api/sensor/readings"
    headers = {
        "Content-Type": "application/json",
        "X-API-Key": API_KEY
    }
    data = {
        "userId": USER_ID,
        "temperature": temperature,
        "heartRate": heartRate,
        "spO2": spO2,
        "timestamp": datetime.now().isoformat()
    }
    response = requests.post(url, headers=headers, json=data)
    return response.json()

# Usage
result = send_sensor_data(36.8, 72, 98)
print(result)
```

### JavaScript (Frontend)
```javascript
// After login
const token = localStorage.getItem('token');

// Get latest reading
async function getLatestReading() {
  const response = await fetch('http://localhost:5000/api/sensor/latest', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  console.log('Latest:', data);
  console.log('Within normal:', data.isWithinNormalRanges);
}

// Get 7-day history
async function getHistory() {
  const response = await fetch('http://localhost:5000/api/sensor/history?period=7d', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  console.log('Average HR:', data.statistics.heartRate.average);
  console.log('Readings:', data.readings);
}

getLatestReading();
getHistory();
```

### cURL (Testing)
```bash
# Set variables
API_KEY="your_secure_sensor_api_key_12345"
USER_ID="507f1f77bcf86cd799439011"
TOKEN="eyJhbGc..."

# Add reading
curl -X POST http://localhost:5000/api/sensor/readings \
  -H "Content-Type: application/json" \
  -H "X-API-Key: $API_KEY" \
  -d "{\"userId\":\"$USER_ID\",\"temperature\":36.8,\"heartRate\":72,\"spO2\":98}"

# Get latest
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/sensor/latest

# Get history
curl -H "Authorization: Bearer $TOKEN" \
  "http://localhost:5000/api/sensor/history?period=7d"
```

---

## 6️⃣ Data Structure

### Request Body (POST)
```javascript
{
  userId: "mongodb_user_id",           // Required
  temperature: 36.8,                   // Optional, °C (-50 to 60)
  heartRate: 72,                       // Optional, BPM (0 to 300)
  spO2: 98,                           // Optional, % (0 to 100)
  steps: 1250,                        // Optional, count (≥ 0)
  accelX: 0.2,                        // Optional, acceleration
  accelY: -0.1,                       // Optional, acceleration
  accelZ: 9.8,                        // Optional, acceleration
  timestamp: "2024-01-15T10:30:00Z"  // Optional, defaults to now
}
```

### Response (Latest Reading)
```javascript
{
  _id: "mongo_id",
  userId: "user_id",
  temperature: 36.8,
  heartRate: 72,
  spO2: 98,
  timestamp: "2024-01-15T10:30:00Z",
  normalRanges: {
    temperature: { min: 36.1, max: 37.2 },
    heartRate: { min: 60, max: 100 },
    spO2: { min: 95, max: 100 }
  },
  isWithinNormalRanges: {
    temperature: true,
    heartRate: true,
    spO2: true
  }
}
```

### Response (History)
```javascript
{
  period: "24h",
  count: 24,
  startDate: "2024-01-14T10:30:00Z",
  endDate: "2024-01-15T10:30:00Z",
  statistics: {
    temperature: {
      average: 36.9,
      min: 36.5,
      max: 37.2,
      count: 20
    },
    heartRate: {
      average: 74.5,
      min: 65,
      max: 88,
      count: 22
    }
    // ... more metrics
  },
  readings: [ /* array of readings */ ]
}
```

---

## 7️⃣ Production Checklist

- [ ] Set strong `SENSOR_API_KEY` in .env
- [ ] Use HTTPS for API calls
- [ ] Implement rate limiting on POST endpoint
- [ ] Monitor database size and set retention policies
- [ ] Add logging/monitoring for suspicious API key usage
- [ ] Test with real ESP32 device
- [ ] Verify JWT tokens are being validated
- [ ] Check MongoDB backups are running
- [ ] Document API key rotation process
- [ ] Set up alerts for abnormal readings (optional)

---

## 8️⃣ Troubleshooting

### "API key is required"
**Problem:** Missing `X-API-Key` header
**Solution:** Add header to POST request

### "Invalid API key"
**Problem:** Wrong API key in header
**Solution:** Check .env file, use correct value

### "userId is required"
**Problem:** Missing userId in request body
**Solution:** Include valid MongoDB User ID

### "No sensor readings found"
**Problem:** No data stored yet for this user
**Solution:** Send data via POST first, then GET

### "Invalid token"
**Problem:** JWT token expired or invalid
**Solution:** Login again to get fresh token

### "Invalid period"
**Problem:** Period not one of 24h, 7d, 30d
**Solution:** Use correct period values

### Server won't start
**Problem:** MongoDB not running or MONGO_URI wrong
**Solution:** Check .env MONGO_URI, verify MongoDB service

---

## 9️⃣ File Locations

```
server/
├── models/
│   └── SensorReading.js          # Sensor data model
├── controllers/
│   └── sensorController.js       # Business logic
├── routes/
│   └── sensorRoutes.js           # API endpoints
├── middleware/
│   └── apiKeyMiddleware.js       # API key validation
└── server.js                      # Main server (updated)
```

---

## 📚 More Documentation

- **ESP32_SENSOR_INTEGRATION.md** - Detailed technical docs
- **SENSOR_API_REFERENCE.md** - Complete API reference
- **IMPLEMENTATION_SUMMARY.md** - Implementation overview

---

## ✅ You're Ready!

Your ESP32 sensor integration is now live and ready to:
- ✅ Receive data from ESP32 devices
- ✅ Store readings in MongoDB
- ✅ Retrieve latest readings
- ✅ Get historical data with statistics
- ✅ Check readings against normal ranges

Start integrating your sensors! 🚀
