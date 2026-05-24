# Habit_mood_watch_project
A website that reads the temperature , Heart rate , Blood Oxygen and Steps from esp32 and send it to backend and save it in database then appears in the frontend
# Habit Mood Website + ESP32 Sensor Dashboard

This project contains a React frontend, Node.js/Express backend, MongoDB database, and ESP32 sensor integration.

The system flow is:

```text
ESP32 Sensor → Backend API → MongoDB → React Frontend Dashboard
```

The ESP32 sends sensor readings to the backend. The backend saves the readings in MongoDB. The frontend reads the latest data and displays it in the Sensor Dashboard.

---

## 1. Project Structure

```text
Habit-Mood-main/
├── client/              # React frontend
├── server/              # Node.js / Express backend
└── README.md
```

---

## 2. Requirements

Install these before running the project:

```text
Node.js
npm
MongoDB Atlas account
ngrok
Arduino IDE
ESP32 board package
```

Recommended ports:

```text
Frontend: 5173
Backend: 5000
```

---

## 3. Backend Setup

Open PowerShell or terminal.

Go to the backend folder:

```powershell
cd server
```

Install backend packages:

```powershell
npm install
```

Create or check the `.env` file inside the `server` folder:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
SENSOR_API_KEY=123456
```

Start the backend:

```powershell
npm run dev
```

Expected result:

```text
Server running on port 5000
MongoDB connected
```

Test backend in browser:

```text
http://localhost:5000/api/sensor/latest
```

If no sensor readings exist yet, you may see:

```json
{
  "message": "No sensor readings found"
}
```

That is normal.

---

## 4. Frontend Setup

Open another PowerShell or terminal.

Go to the frontend folder:

```powershell
cd client
```

Install frontend packages:

```powershell
npm install
```

Start the frontend:

```powershell
npm run dev
```

Open the website:

```text
http://localhost:5173
```

Open the sensor dashboard:

```text
http://localhost:5173/sensor-dashboard
```

If the route is protected, login first, then open the sensor dashboard.

---

## 5. Sensor Dashboard Logic

The frontend does not read the ESP32 directly.

The frontend reads from the backend:

```text
GET /api/sensor/latest
GET /api/sensor/history
```

The ESP32 sends data to the backend:

```text
POST /api/sensor/readings
```

The data flow is:

```text
ESP32 sends reading
↓
Backend receives reading
↓
Backend saves reading in MongoDB
↓
Frontend asks backend for latest reading
↓
Sensor dashboard updates
```

The frontend refreshes automatically every 5 seconds.

The Refresh Now button only asks the backend again for the latest saved data. It does not force the ESP32 to take a new reading.

---

## 6. Backend Sensor API

### Send sensor reading

```http
POST /api/sensor/readings
```

Headers:

```http
Content-Type: application/json
X-API-Key: 123456
```

Example body:

```json
{
  "deviceId": "real-esp32-001",
  "temperature": 36.8,
  "heartRate": 88,
  "spO2": 97,
  "steps": 40,
  "accelX": 0.2,
  "accelY": -0.1,
  "accelZ": 9.8
}
```

### Get latest reading

```http
GET /api/sensor/latest
```

### Get history

```http
GET /api/sensor/history
```

---

## 7. Manual Backend Test

Before connecting ESP32, test the backend manually.

Run this in PowerShell:

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/sensor/readings" -Method POST -Headers @{"Content-Type"="application/json"; "X-API-Key"="123456"} -Body '{"deviceId":"manual-test","temperature":36.8,"heartRate":88,"spO2":97,"steps":40,"accelX":0.2,"accelY":-0.1,"accelZ":9.8}'
```

Then open:

```text
http://localhost:5000/api/sensor/latest
```

You should see the saved reading.

---

## 8. Connect ESP32 Using ngrok

The real ESP32 cannot send data to:

```text
http://localhost:5000
```

because `localhost` means the ESP32 itself.

Use ngrok to expose your local backend.

Start backend first:

```powershell
cd server
npm run dev
```

Open another terminal and run:

```powershell
ngrok http 5000
```

ngrok will show a public URL like:

```text
https://example-name.ngrok-free.dev
```

Your ESP32 server URL becomes:

```text
https://example-name.ngrok-free.dev/api/sensor/readings
```

Important: every time ngrok restarts, the public URL may change. Update the ESP32 code with the current ngrok URL.

---

## 9. ESP32 Wiring

This code uses analog sensor inputs:

```cpp
#define PIN_HEART 34
#define PIN_OXY 35
#define PIN_TEMP 32
#define PIN_STEPS 33
```

Connect sensors like this:

| Sensor | ESP32 Pin |
|---|---|
| Heart sensor OUT | GPIO 34 |
| Oxygen sensor OUT | GPIO 35 |
| Temperature sensor OUT | GPIO 32 |
| Steps sensor OUT | GPIO 33 |
| Sensor VCC | 3.3V |
| Sensor GND | GND |

Important: ESP32 analog pins support maximum 3.3V. Do not connect a 5V sensor signal directly to ESP32 analog pins.

---

## 10. ESP32 Code

Upload this to your ESP32 using Arduino IDE.

Change:

```cpp
YOUR_WIFI_NAME
YOUR_WIFI_PASSWORD
YOUR_NGROK_LINK
```

to your real values.

```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <WiFiClientSecure.h>

const char* WIFI_NAME = "YOUR_WIFI_NAME";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";

const char* SERVER_URL = "https://YOUR_NGROK_LINK.ngrok-free.dev/api/sensor/readings";
const char* API_KEY = "123456";

#define PIN_HEART 34
#define PIN_OXY 35
#define PIN_TEMP 32
#define PIN_STEPS 33

int heartRate = 0;
int spO2 = 0;
float temperature = 0;
int steps = 0;

float accelX = 0;
float accelY = 0;
float accelZ = 0;

void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println("Starting real ESP32...");
  Serial.print("Connecting to WiFi: ");
  Serial.println(WIFI_NAME);

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_NAME, WIFI_PASSWORD);

  int attempts = 0;

  while (WiFi.status() != WL_CONNECTED && attempts < 40) {
    delay(500);
    Serial.print(".");
    attempts++;
  }

  Serial.println();

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("WiFi connected!");
    Serial.print("ESP32 IP: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("WiFi failed!");
    Serial.println("Check WiFi name/password. ESP32 usually needs 2.4GHz WiFi.");
  }
}

void loop() {
  readSensors();
  sendDataToBackend();
  delay(5000);
}

void readSensors() {
  int rawHeart = analogRead(PIN_HEART);
  int rawOxy = analogRead(PIN_OXY);
  int rawTemp = analogRead(PIN_TEMP);
  int rawSteps = analogRead(PIN_STEPS);

  Serial.println("========== RAW VALUES ==========");
  Serial.print("Raw Heart: ");
  Serial.println(rawHeart);
  Serial.print("Raw SpO2: ");
  Serial.println(rawOxy);
  Serial.print("Raw Temp: ");
  Serial.println(rawTemp);
  Serial.print("Raw Steps: ");
  Serial.println(rawSteps);

  heartRate = map(rawHeart, 0, 4095, 60, 120);
  spO2 = map(rawOxy, 0, 4095, 90, 100);
  temperature = 35.0 + (rawTemp / 4095.0) * 5.0;
  steps = map(rawSteps, 0, 4095, 0, 10000);

  accelX = 0;
  accelY = 0;
  accelZ = 0;
}

void sendDataToBackend() {
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("WiFi disconnected. Reconnecting...");
    WiFi.begin(WIFI_NAME, WIFI_PASSWORD);
    return;
  }

  WiFiClientSecure client;
  client.setInsecure();

  HTTPClient http;

  http.begin(client, SERVER_URL);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("X-API-Key", API_KEY);
  http.addHeader("ngrok-skip-browser-warning", "true");

  String jsonData = "{";
  jsonData += "\"deviceId\":\"real-esp32-001\",";
  jsonData += "\"temperature\":" + String(temperature, 1) + ",";
  jsonData += "\"heartRate\":" + String(heartRate) + ",";
  jsonData += "\"spO2\":" + String(spO2) + ",";
  jsonData += "\"steps\":" + String(steps) + ",";
  jsonData += "\"accelX\":" + String(accelX, 2) + ",";
  jsonData += "\"accelY\":" + String(accelY, 2) + ",";
  jsonData += "\"accelZ\":" + String(accelZ, 2);
  jsonData += "}";

  Serial.println("Sending data:");
  Serial.println(jsonData);

  int responseCode = http.POST(jsonData);

  Serial.print("Server response code: ");
  Serial.println(responseCode);

  if (responseCode > 0) {
    Serial.println("Server response:");
    Serial.println(http.getString());
  } else {
    Serial.print("HTTP error: ");
    Serial.println(http.errorToString(responseCode));
  }

  http.end();
}
```

---

## 11. Upload ESP32 Code

In Arduino IDE:

```text
Tools → Board → ESP32 Dev Module
Tools → Port → Select ESP32 COM port
Upload
```

Open Serial Monitor:

```text
Baud rate: 115200
```

Expected result:

```text
WiFi connected!
ESP32 IP: ...
Sending data:
Server response code: 201
```

If you get `Server response code: 201`, the ESP32 data was saved successfully.

---

## 12. Confirm ESP32 Data

Open:

```text
http://localhost:5000/api/sensor/latest
```

You should see:

```json
"deviceId": "real-esp32-001"
```

If it still says:

```json
"deviceId": "manual-test"
```

then the ESP32 is not sending data successfully yet.

---

## 13. Open the Sensor Dashboard

Open frontend:

```text
http://localhost:5173/sensor-dashboard
```

If the sensor page is protected, login first.

The dashboard should show:

```text
Temperature
Heart Rate
Blood Oxygen
Steps
Charts
Device ID
Connection Status
```

If the ESP32 stops sending for more than 15 seconds, the dashboard can show:

```text
Disconnected
Showing last saved reading from database
```

This is normal because MongoDB still contains the last saved reading.

---

## 14. Common Errors and Fixes

### Invalid API key

Backend response:

```json
{
  "message": "Invalid API key"
}
```

Fix:

Make sure ESP32 code has:

```cpp
const char* API_KEY = "123456";
```

and `server/.env` has:

```env
SENSOR_API_KEY=123456
```

Restart backend after changing `.env`.

### userId is required

Backend response:

```json
{
  "message": "userId is required"
}
```

Fix:

Make `userId` optional in `SensorReading.js`, and remove the check from `sensorController.js`.

### Connection refused

ESP32 output:

```text
HTTP error: connection refused
```

Fix:

Check:

```text
1. Backend is running on port 5000
2. ngrok is running with ngrok http 5000
3. ESP32 has the current ngrok URL
4. URL spelling is correct: ngrok-free.dev
```

### Frontend shows old data

This is normal if ESP32 is not sending.

The frontend displays the last saved reading from MongoDB.

Check:

```text
http://localhost:5000/api/sensor/latest
```

If `deviceId` is `manual-test`, ESP32 has not saved a newer reading yet.

### ESP32 WiFi not connecting

Fix:

```text
1. Use 2.4GHz WiFi
2. Check WiFi name and password
3. Do not use Wokwi-GUEST on real ESP32
```

---

## 15. Daily Operating Steps

Use these steps every time you want to run the full system:

1. Start backend:

```powershell
cd server
npm run dev
```

2. Start ngrok:

```powershell
ngrok http 5000
```

3. Copy the current ngrok URL into ESP32 code.

4. Upload code to ESP32 if the URL changed.

5. Start frontend:

```powershell
cd client
npm run dev
```

6. Open website:

```text
http://localhost:5173
```

7. Open sensor dashboard:

```text
http://localhost:5173/sensor-dashboard
```

8. Check ESP32 Serial Monitor for:

```text
Server response code: 201
```

---

## 16. Notes for Final Deployment

ngrok is good for testing, but it is temporary.

For a final project, deploy the backend online using a platform like Railway, Render, or a VPS.

Then use the permanent backend URL in ESP32 code:

```cpp
const char* SERVER_URL = "https://your-backend-domain.com/api/sensor/readings";
```

This avoids changing the ESP32 code every time ngrok restarts.
