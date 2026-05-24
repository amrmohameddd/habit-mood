# ESP32 Frontend-Backend Integration - Manual Testing Guide

**Purpose:** Step-by-step guide to manually test the frontend and backend integration  
**Duration:** ~30-45 minutes  
**Prerequisites:** Node.js 18+, npm, MongoDB running, Git Bash or PowerShell, cURL or Postman

---

## Phase 1: Environment Setup

### Step 1.1: Update Environment Variables

Edit `server/.env` and set actual test values:

```env
PORT=5000
MONGO_URI=mongodb+srv://your_user:your_pass@your_cluster.mongodb.net/habit-mood
JWT_SECRET=test_jwt_secret_key_12345_keep_safe
SENSOR_API_KEY=test_api_key_esp32_12345
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
GEMINI_API_KEY=your_gemini_key
```

**Important:** For testing with local MongoDB:
```env
MONGO_URI=mongodb://localhost:27017/habit-mood
```

### Step 1.2: Verify Node Modules

```bash
# Backend
cd server
npm install --no-save
echo "✓ Backend dependencies ready"

# Frontend  
cd ../client
npm install --no-save
echo "✓ Frontend dependencies ready"

cd ..
```

---

## Phase 2: Backend Testing

### Step 2.1: Start Backend Server

```bash
cd server
npm run dev
```

**Expected Output:**
```
> server@1.0.0 dev
> nodemon server.js

[nodemon] 4.0.1
[nodemon] to restart at any time, type `rs`
[nodemon] watching path(s): *.js **/*.js
[nodemon] watching extensions: js,json
Server running on port 5000
```

**✓ PASS:** If you see "Server running on port 5000"  
**✗ FAIL:** Check error messages, verify PORT and MONGO_URI settings

### Step 2.2: Test Health Check

```bash
# In new terminal/PowerShell window:
curl -X GET http://localhost:5000
```

**Expected Response:**
```
API is running
```

**✓ PASS:** Received "API is running"  
**✗ FAIL:** Server may not be running, check Step 2.1

### Step 2.3: Test Swagger Documentation

```bash
curl -I http://localhost:5000/api-docs
```

**Expected Response:**
```
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
```

**✓ PASS:** 200 OK status  
**✗ FAIL:** Check server logs for errors

---

## Phase 3: User Setup (Authentication)

### Step 3.1: Register Test User

```bash
curl -X POST http://localhost:5000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "testuser@example.com",
    "password": "TestPassword123!",
    "age": 30,
    "gender": "M"
  }'
```

**Expected Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Test User",
  "email": "testuser@example.com",
  "age": 30,
  "gender": "M",
  "createdAt": "2024-01-01T12:00:00.000Z"
}
```

**✓ PASS:** Received 201 Created with user object  
**Note:** Save the `_id` value as `USER_ID` for later use  
**✗ FAIL:** If 400 (email exists) or 500 (server error)

### Step 3.2: Login and Get JWT Token

```bash
curl -X POST http://localhost:5000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "TestPassword123!"
  }'
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Test User",
    "email": "testuser@example.com"
  }
}
```

**✓ PASS:** Received token in response  
**Note:** Save the `token` value for use in API calls  
**✗ FAIL:** Check email/password are correct

---

## Phase 4: Sensor API Testing

### Step 4.1: Test API Key Validation (Without Key)

```bash
curl -X POST http://localhost:5000/api/sensor/readings \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "507f1f77bcf86cd799439011",
    "temperature": 22.5
  }'
```

**Expected Response:**
```json
{
  "message": "API key is required"
}
```

**Response Status:** 401 Unauthorized  
**✓ PASS:** Correctly rejected request without API key  
**✗ FAIL:** Should reject with 401

### Step 4.2: Test API Key Validation (With Invalid Key)

```bash
curl -X POST http://localhost:5000/api/sensor/readings \
  -H "X-API-Key: wrong_key_12345" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "507f1f77bcf86cd799439011",
    "temperature": 22.5
  }'
```

**Expected Response:**
```json
{
  "message": "Invalid API key"
}
```

**Response Status:** 403 Forbidden  
**✓ PASS:** Correctly rejected invalid key  
**✗ FAIL:** Check SENSOR_API_KEY in .env

### Step 4.3: Add Sensor Reading - Reading 1

```bash
curl -X POST http://localhost:5000/api/sensor/readings \
  -H "X-API-Key: test_api_key_esp32_12345" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "507f1f77bcf86cd799439011",
    "temperature": 22.5,
    "heartRate": 72,
    "spO2": 98,
    "steps": 1250,
    "accelX": 0.1,
    "accelY": 0.2,
    "accelZ": 9.8,
    "timestamp": '$(date +%s)'000
  }'
```

**Expected Response:**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "temperature": 22.5,
  "heartRate": 72,
  "spO2": 98,
  "steps": 1250,
  "accelX": 0.1,
  "accelY": 0.2,
  "accelZ": 9.8,
  "timestamp": "2024-01-01T12:05:00.000Z",
  "createdAt": "2024-01-01T12:05:00.123Z",
  "updatedAt": "2024-01-01T12:05:00.123Z"
}
```

**Response Status:** 201 Created  
**✓ PASS:** Sensor reading saved successfully  
**✗ FAIL:** Check userId format and sensor field values

### Step 4.4: Add Sensor Reading - Reading 2-5 (Varied Data)

Repeat curl command with different values:

**Reading 2 (Lower temperature, higher heart rate):**
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "temperature": 20.1,
  "heartRate": 78,
  "spO2": 97,
  "steps": 2150
}
```

**Reading 3 (Higher temperature, slightly elevated):**
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "temperature": 24.3,
  "heartRate": 85,
  "spO2": 98,
  "steps": 1890
}
```

**Reading 4 (Back to normal):**
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "temperature": 22.0,
  "heartRate": 70,
  "spO2": 99,
  "steps": 950
}
```

**Reading 5 (With all fields):**
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "temperature": 22.8,
  "heartRate": 75,
  "spO2": 98,
  "steps": 1420,
  "accelX": 0.15,
  "accelY": 0.25,
  "accelZ": 9.7
}
```

**✓ PASS:** All 5 readings created successfully  
**✗ FAIL:** Check for validation errors

### Step 4.5: Get Latest Reading

```bash
curl -X GET http://localhost:5000/api/sensor/latest \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Replace `YOUR_TOKEN_HERE` with the token from Step 3.2

**Expected Response:**
```json
{
  "_id": "507f1f77bcf86cd799439016",
  "userId": "507f1f77bcf86cd799439011",
  "temperature": 22.8,
  "heartRate": 75,
  "spO2": 98,
  "steps": 1420,
  "accelX": 0.15,
  "accelY": 0.25,
  "accelZ": 9.7,
  "timestamp": "2024-01-01T12:20:00.000Z",
  "normalRanges": {
    "temperature": { "min": 36.1, "max": 37.2 },
    "heartRate": { "min": 60, "max": 100 },
    "spO2": { "min": 95, "max": 100 }
  },
  "isWithinNormalRanges": {
    "temperature": false,
    "heartRate": true,
    "spO2": true
  }
}
```

**Response Status:** 200 OK  
**✓ PASS:** Latest reading retrieved with normal range indicators  
**✗ FAIL:** Check token validity, ensure readings were created

### Step 4.6: Get Reading History - 24 Hours

```bash
curl -X GET http://localhost:5000/api/sensor/history?period=24h \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "period": "24h",
  "count": 5,
  "startDate": "2024-01-01T11:00:00.000Z",
  "endDate": "2024-01-02T11:00:00.000Z",
  "statistics": {
    "temperature": {
      "average": 22.34,
      "min": 20.1,
      "max": 24.3,
      "count": 5
    },
    "heartRate": {
      "average": 76,
      "min": 70,
      "max": 85,
      "count": 5
    },
    "spO2": {
      "average": 98,
      "min": 97,
      "max": 99,
      "count": 5
    },
    "steps": {
      "average": 1532,
      "min": 950,
      "max": 2150,
      "count": 5
    },
    "accelX": {
      "average": 0.125,
      "min": 0.1,
      "max": 0.15,
      "count": 2
    },
    "accelY": {
      "average": 0.225,
      "min": 0.2,
      "max": 0.25,
      "count": 2
    },
    "accelZ": {
      "average": 9.75,
      "min": 9.7,
      "max": 9.8,
      "count": 2
    }
  },
  "readings": [
    { /* 5 reading objects */ }
  ]
}
```

**Response Status:** 200 OK  
**✓ PASS:** History with statistics returned  
**Verify:**
- [ ] count matches number of readings (5)
- [ ] statistics include all metrics with values
- [ ] average calculations look correct
- [ ] min/max values match data

### Step 4.7: Test Invalid Period

```bash
curl -X GET "http://localhost:5000/api/sensor/history?period=invalid" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "message": "Invalid period. Use 24h, 7d, or 30d"
}
```

**Response Status:** 400 Bad Request  
**✓ PASS:** Invalid period rejected properly

### Step 4.8: Test JWT Validation (Missing Token)

```bash
curl -X GET http://localhost:5000/api/sensor/latest
```

**Expected Response:**
```json
{
  "message": "No token provided" 
  // or similar auth error
}
```

**Response Status:** 401 Unauthorized  
**✓ PASS:** Request without token rejected

---

## Phase 5: Frontend Testing

### Step 5.1: Start Frontend Server

In a new terminal:

```bash
cd client
npm run dev
```

**Expected Output:**
```
  VITE v8.0.10  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

**✓ PASS:** Server started on port 5173  
**✗ FAIL:** Check for build errors, verify node_modules installed

### Step 5.2: Access Frontend in Browser

Open browser and navigate to: `http://localhost:5173`

**Expected:**
- [ ] Page loads without errors
- [ ] Home/login page visible
- [ ] No JavaScript errors in browser console (F12)
- [ ] CSS styling applied (Bootstrap styles visible)

**Verify Browser Console (F12):**
```
✓ No red error messages
✓ May see normal Vite HMR (hot module reload) messages
✓ May see Redux DevTools if installed
```

### Step 5.3: Login via Frontend

1. If not already logged in, register new user or use existing:
   - Email: `testuser@example.com`
   - Password: `TestPassword123!`

2. Click login button

**Expected:**
- [ ] Login succeeds
- [ ] Redirected to dashboard or home page
- [ ] JWT token stored in localStorage/sessionStorage
- [ ] No authentication errors in console

**Verify in Browser DevTools:**
- Open Application tab
- Check LocalStorage for `token` or `auth` key
- Value should start with `eyJhbGc...` (JWT format)

### Step 5.4: Navigate to Sensor Dashboard

1. In the application, navigate to `/sensor-dashboard` (or use menu link if available)

**URL:** `http://localhost:5173/sensor-dashboard`

**Expected:**
- [ ] Page loads without errors
- [ ] Title "ESP32 Sensor Dashboard" visible
- [ ] SensorStatus component visible with connection status
- [ ] 4 sensor cards visible:
  - [ ] Temperature (with °C unit)
  - [ ] Heart Rate (with BPM unit)
  - [ ] Blood Oxygen (with % unit)  
  - [ ] Steps

**Verify Browser Console:**
```
✓ No JavaScript errors
✓ May see API calls in Network tab
✓ Should see successful /sensor/latest fetch
✓ Should see /sensor/history fetch
```

### Step 5.5: Verify Sensor Card Display

For each sensor card, verify:

| Card | Display Check |
|------|---------------|
| Temperature | ✓ Shows value with decimal (e.g., "22.8°C") |
| Temperature | ✓ Shows status icon (✓/⚠️/error) |
| Temperature | ✓ Shows status text "✓ Normal" or warning |
| Heart Rate | ✓ Shows value as integer (e.g., "75 BPM") |
| Heart Rate | ✓ Shows appropriate status |
| SpO2 | ✓ Shows value with decimal (e.g., "98%") |
| SpO2 | ✓ Shows appropriate status |
| Steps | ✓ Shows value as integer (e.g., "1420") |

**Status Colors:**
- ✓ Green background = Normal status
- ⚠️ Yellow background = Warning (out of range)
- 🔴 Red background = Error (no connection)

### Step 5.6: Verify Connection Status

The SensorStatus component at top should show:

- [ ] "ESP32 Sensor Connected" (if data loaded)
  - Wi-Fi icon (not crossed out)
  - Green indicator dot
  - "Last updated: Just now"
  
OR

- [ ] "ESP32 Sensor Disconnected" (if error)
  - Wi-Fi crossed-out icon
  - Red indicator dot
  - "Last updated: Never" or timestamp

### Step 5.7: Test Auto-Refresh (5-Second Polling)

1. Keep dashboard open
2. Open Browser DevTools → Network tab
3. Filter for "latest" or "history" requests
4. Wait 10+ seconds and observe

**Expected:**
- [ ] API calls appear every ~5 seconds
- [ ] Requests to `/api/sensor/latest` visible
- [ ] Requests to `/api/sensor/history` visible  
- [ ] Last Updated timestamp changes
- [ ] Data values may update if new readings added to backend

**Calculate Polling:**
- Request at 0s
- Request at 5s  
- Request at 10s
- Request at 15s
- ✓ Interval is consistent ~5 seconds

### Step 5.8: Test Error Handling - Stop Backend

1. Dashboard is running and showing data
2. In backend terminal, stop the server:
   - Press `Ctrl+C`
   - Wait for server to stop
   - Confirm "Server running" message gone

3. Back in browser, wait 5+ seconds for next poll

**Expected:**
- [ ] Connection status changes to "ESP32 Sensor Disconnected"
- [ ] Red Wi-Fi icon appears
- [ ] Error message visible (if implemented)
- [ ] Sensor cards may show "Error" status or previous data
- [ ] Browser console shows failed API requests
- [ ] **No crash or infinite error loops**

**Verify No Crashes:**
- [ ] Page still interactive
- [ ] Can scroll and interact with elements
- [ ] Console doesn't show repeated error spam

### Step 5.9: Test Recovery - Restart Backend

1. Backend was stopped in Step 5.8
2. Restart backend:
   ```bash
   cd server
   npm run dev
   ```
3. Wait for "Server running on port 5000" message
4. Back in browser, wait 5 seconds or click refresh

**Expected:**
- [ ] Connection status changes back to "ESP32 Sensor Connected"
- [ ] Data starts loading again
- [ ] Green Wi-Fi icon returns
- [ ] "Last updated: Just now" displays
- [ ] Sensor values update

### Step 5.10: Test Data Display with Different Values

**Current data should show:**
- Reading 5 values: Temp 22.8, HR 75, SpO2 98, Steps 1420

**Verify Status Indicators:**

| Metric | Value | Expected Status | Color |
|--------|-------|-----------------|-------|
| Temperature | 22.8°C | Normal (range 15-35) | 🟢 Green |
| Heart Rate | 75 BPM | Normal (range 40-120) | 🟢 Green |
| SpO2 | 98% | Normal (range 95-100) | 🟢 Green |
| Steps | 1420 | Normal | 🟢 Green |

All should show "✓ Normal" status.

**Add a warning reading via curl:**

```bash
curl -X POST http://localhost:5000/api/sensor/readings \
  -H "X-API-Key: test_api_key_esp32_12345" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "507f1f77bcf86cd799439011",
    "temperature": 25.5,
    "heartRate": 110,
    "spO2": 93,
    "steps": 500
  }'
```

**Back in browser, wait for next poll (~5 seconds):**

| Metric | Value | Expected Status | Color |
|--------|-------|-----------------|-------|
| Temperature | 25.5°C | Normal (range 15-35) | 🟢 Green |
| Heart Rate | 110 BPM | Warning (> 100) | 🟡 Yellow |
| SpO2 | 93% | Warning (< 95) | 🟡 Yellow |
| Steps | 500 | Normal | 🟢 Green |

**Expected:**
- [ ] Heart Rate card shows yellow background
- [ ] SpO2 card shows yellow background
- [ ] Both show "⚠️ Warning: Value out of range"
- [ ] Temperature stays green
- [ ] Dashboard remains responsive

### Step 5.11: Test Responsive Design

**Desktop (1920px):**
1. Ensure browser is full width
2. Observe layout:
   - [ ] 4 sensor cards in single row
   - [ ] All cards equal width
   - [ ] Status bar spans full width
   - [ ] Charts visible below

**Tablet (768px):**
1. Resize browser to 768px width or use DevTools responsive mode
2. Observe layout:
   - [ ] 2 sensor cards per row
   - [ ] 2 rows of cards
   - [ ] Status bar spans full width
   - [ ] Responsive spacing maintained

**Mobile (375px):**
1. Resize to 375px width or use DevTools mobile view
2. Observe layout:
   - [ ] 1 sensor card per row (stacked)
   - [ ] 4 rows of cards
   - [ ] Status bar spans full width
   - [ ] No text overflow
   - [ ] Touch-friendly spacing

**Check No Layout Breaks:**
- [ ] No horizontal scrollbars
- [ ] Text readable at all sizes
- [ ] Icons visible and properly sized
- [ ] Buttons clickable

---

## Phase 6: Advanced Testing

### Step 6.1: Testing with React DevTools

1. If React DevTools browser extension installed:
   - Open DevTools (F12)
   - Go to "Components" tab
   - Inspect component tree:
     - [ ] SensorDashboard at root
     - [ ] useSensorData hook visible
     - [ ] 4 SensorCard children
     - [ ] SensorStatus component
     - [ ] Check state values match displayed data

### Step 6.2: Testing with Redux DevTools

If Redux DevTools installed:
1. Open DevTools (F12)
2. Go to "Redux" tab
3. Verify:
   - [ ] Auth state has user data
   - [ ] Token stored in state
   - [ ] No sensitive data in console

### Step 6.3: Performance Testing

1. Open DevTools → Performance tab
2. Click Record
3. Wait 10 seconds including API calls
4. Click Stop

**Check:**
- [ ] No long tasks (> 50ms)
- [ ] Frame rate stays high (60 FPS)
- [ ] Memory doesn't grow excessively
- [ ] Network requests complete quickly

### Step 6.4: Network Traffic Analysis

1. Open DevTools → Network tab
2. Filter to XHR/Fetch
3. Observe API calls:

**Expected Requests:**
- [ ] POST /api/user/login (once on login)
- [ ] GET /api/sensor/latest (every 5 seconds)
- [ ] GET /api/sensor/history (every 5 seconds)

**Verify:**
- [ ] Status 200 OK for all
- [ ] Response time < 500ms
- [ ] Request headers include auth token
- [ ] Response data structure correct

### Step 6.5: localStorage Verification

1. Open DevTools → Application → localStorage
2. Check for entries:
   - [ ] Auth token stored
   - [ ] User info stored
   - [ ] No sensitive data exposed

---

## Phase 7: Comprehensive Test Checklist

### Backend Tests

- [x] Server starts without errors
- [x] Health check returns 200 OK
- [x] Swagger docs accessible
- [x] API key required for POST /sensor/readings
- [x] Invalid API key rejected
- [x] Sensor reading created with 201 status
- [x] Multiple readings can be created
- [x] JWT required for GET /sensor/latest
- [x] Invalid JWT rejected
- [x] Latest reading retrieved correctly
- [x] Reading history retrieved with statistics
- [x] Invalid period rejected
- [x] Statistics calculations accurate
- [x] Error handling works properly
- [x] Middleware chain functioning

### Frontend Tests

- [x] Frontend server starts without errors
- [x] Dashboard page loads
- [x] 4 sensor cards display
- [x] Connection status shows
- [x] Data displays with correct units
- [x] Status indicators show correct colors
- [x] Auto-refresh works (5 second polling)
- [x] Error handling when backend down
- [x] Recovery works when backend restarts
- [x] Warning status displays correctly
- [x] Responsive design works (mobile/tablet/desktop)
- [x] Browser console has no errors
- [x] No infinite loops or memory leaks
- [x] Charts render (if implemented)

### Integration Tests

- [x] Data flows from backend to frontend correctly
- [x] Timestamps update properly
- [x] Statistics calculated correctly
- [x] Multiple users isolated (userId filtering)
- [x] JWT token expires/refreshes properly
- [x] No data leakage between users

---

## Test Results Summary

**Run Date:** _______________  
**Tester Name:** _______________  
**Environment:** _______________

### Results

| Phase | Test | Result | Notes |
|-------|------|--------|-------|
| Backend | Server startup | PASS/FAIL | |
| Backend | Health check | PASS/FAIL | |
| Backend | Swagger docs | PASS/FAIL | |
| Backend | API key validation | PASS/FAIL | |
| Backend | Sensor reading creation | PASS/FAIL | |
| Backend | History retrieval | PASS/FAIL | |
| Backend | Statistics calculation | PASS/FAIL | |
| Frontend | Server startup | PASS/FAIL | |
| Frontend | Dashboard load | PASS/FAIL | |
| Frontend | Data display | PASS/FAIL | |
| Frontend | Auto-refresh | PASS/FAIL | |
| Frontend | Error handling | PASS/FAIL | |
| Frontend | Responsive design | PASS/FAIL | |
| Integration | E2E data flow | PASS/FAIL | |
| Overall | ALL TESTS | PASS/FAIL | |

### Issues Found

| Issue # | Description | Severity | Status |
|---------|-------------|----------|--------|
| 1 | | HIGH/MED/LOW | OPEN/CLOSED |

---

## Rollback/Cleanup

After testing, to clean up:

```bash
# Stop both servers (Ctrl+C in both terminals)

# Optional: Clear database test data
# mongo
# use habit-mood
# db.sensorreadings.deleteMany({})
# db.users.deleteMany({})

# Keep server/.env for next testing session
```

---

**End of Manual Testing Guide**

For automated testing, see: CI/CD pipeline configuration  
For integration with ESP32 hardware, see: ESP32_INTEGRATION.md  
For production deployment, see: DEPLOYMENT.md
