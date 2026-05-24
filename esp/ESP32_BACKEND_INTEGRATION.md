# ESP32 to Backend Integration Guide

This guide explains how to connect your ESP32 sensor hub to the Habit-Mood backend so that sensor data flows to the frontend dashboard.

## Architecture

```
ESP32 Sensor Hub
    ↓ (HTTP POST with API Key)
Backend Server (http://localhost:5000)
    ↓ (Stores in MongoDB)
MongoDB Database
    ↓ (HTTP GET)
Frontend Dashboard (http://localhost:5174/sensor-dashboard)
```

---

## Step 1: Ensure Backend Server is Running

```bash
cd server
npm run dev
```

Expected output:
```
MongoDB connected
Server running on port 5000
```

---

## Step 2: Configure ESP32 Firmware

Edit `config.h` in your Arduino project:

```cpp
// WiFi Configuration
#define SSID "your_wifi_name"
#define PASSWORD "your_wifi_password"

// Backend API Configuration
#define SERVER_URL "http://192.168.1.YOUR_IP:5000"  // Replace YOUR_IP with your computer's IP
#define API_ENDPOINT "/api/sensor/readings"
#define API_KEY "your_esp32_sensor_api_key_here"    // Must match SENSOR_API_KEY in server/.env
```

### Getting Your Computer's IP Address

**Windows:**
```powershell
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

**macOS/Linux:**
```bash
ifconfig
```
Look for `inet` address (e.g., 192.168.1.100)

---

## Step 3: Verify Backend Configuration

Check `server/.env` has these set:

```env
PORT=5000
SENSOR_API_KEY=your_esp32_sensor_api_key_here
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/habit-mood
```

The `SENSOR_API_KEY` must match the `API_KEY` in your ESP32's `config.h`.

---

## Step 4: Test Sensor Data POST (Optional)

You can manually send test data to the backend using curl or Postman:

```bash
curl -X POST http://localhost:5000/api/sensor/readings \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your_esp32_sensor_api_key_here" \
  -d '{
    "userId": "test-user-1",
    "temperature": 36.8,
    "heartRate": 72,
    "spO2": 98,
    "steps": 150,
    "accelX": 0.1,
    "accelY": 0.2,
    "accelZ": 9.8
  }'
```

**Success response (201):**
```json
{
  "_id": "...",
  "userId": "test-user-1",
  "temperature": 36.8,
  "heartRate": 72,
  "spO2": 98,
  "steps": 150,
  "timestamp": "2026-05-21T16:40:00.000Z"
}
```

---

## Step 5: View Data on Sensor Dashboard

1. **Start frontend**
   ```bash
   cd client
   npm run dev
   ```

2. **Open browser:** http://localhost:5174

3. **Click "Sensors"** in navigation (no login required!)

4. **You should see:**
   - Temperature reading
   - Heart rate
   - Blood oxygen (SpO2)
   - Step count
   - Real-time charts updating as new data arrives

---

## API Endpoints

### POST: Add Sensor Reading (from ESP32)
```
POST /api/sensor/readings
Header: X-API-Key: your_api_key
Body: {
  userId: string (required),
  temperature: number (optional),
  heartRate: number (optional),
  spO2: number (optional),
  steps: number (optional),
  accelX: number (optional),
  accelY: number (optional),
  accelZ: number (optional),
  timestamp: ISO string (optional)
}
```

### GET: Latest Reading (Public - No Auth)
```
GET /api/sensor/latest
Response: {
  _id: string,
  userId: string,
  temperature: number,
  heartRate: number,
  spO2: number,
  steps: number,
  timestamp: ISO string,
  normalRanges: {...},
  isWithinNormalRanges: {...}
}
```

### GET: Reading History (Public - No Auth)
```
GET /api/sensor/history?period=24h
Query params:
  - period: "24h" | "7d" | "30d" (default: 24h)
  - minutes: number (e.g., ?minutes=60 for last 60 minutes)

Response: {
  period: string,
  count: number,
  data: [{...}, {...}],
  statistics: {...}
}
```

---

## ESP32 Firmware Example

In your `esp32_sensor_hub.ino`, the HTTP POST should look like:

```cpp
void sendSensorDataToBackend() {
    if (!WiFi.isConnected()) return;
    
    HTTPClient http;
    String serverUrl = String(SERVER_URL) + String(API_ENDPOINT);
    
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");
    http.addHeader("X-API-Key", API_KEY);
    
    // Create JSON payload
    StaticJsonDocument<512> jsonDoc;
    jsonDoc["userId"] = "esp32-device-1";
    jsonDoc["temperature"] = readTemperature();
    jsonDoc["heartRate"] = readHeartRate();
    jsonDoc["spO2"] = readSpO2();
    jsonDoc["steps"] = stepCount;
    
    String jsonStr;
    serializeJson(jsonDoc, jsonStr);
    
    int httpCode = http.POST(jsonStr);
    if (httpCode == 201 || httpCode == 200) {
        Serial.println("✓ Data sent successfully");
    } else {
        Serial.print("✗ HTTP Error: ");
        Serial.println(httpCode);
    }
    
    http.end();
}
```

---

## Troubleshooting

### ESP32 can't connect to WiFi
- Ensure 2.4GHz WiFi (not 5GHz)
- Check SSID and password in `config.h`
- Verify router accepts device connections

### "Connection refused" error
- Backend server not running
- Check `SERVER_URL` has correct computer IP
- Firewall blocking port 5000 (allow it through)

### "401 Unauthorized" error
- `X-API-Key` header not sent or incorrect
- Verify `API_KEY` in `config.h` matches `SENSOR_API_KEY` in `server/.env`

### No data appears on dashboard
- Check Serial Monitor on Arduino IDE for errors
- Verify data was posted: curl the latest endpoint
- Check MongoDB has data: Run test curl command above

### Dashboard shows "Loading..."
- Backend not running
- Check browser console (F12) for errors
- Verify `/api/sensor/latest` endpoint is accessible

---

## Next Steps

1. ✅ Update `config.h` with your network and backend settings
2. ✅ Upload `esp32_sensor_hub.ino` to ESP32
3. ✅ Monitor Serial output (Tools → Serial Monitor, 115200 baud)
4. ✅ Verify data appears on frontend dashboard
5. ✅ Monitor sensor readings and charts update in real-time

---

## Questions?

Check the main [SETUP_AND_RUN_GUIDE.md](./SETUP_AND_RUN_GUIDE.md) for general project setup issues.
