# ESP32 Sensor Integration Documentation

## Overview
This document describes the backend implementation for ESP32 sensor integration in the Habit-Mood application. The integration allows an ESP32 device to send sensor readings (temperature, heart rate, SpO2, accelerometer data, etc.) to the server via API key authentication.

## Files Created

### 1. **SensorReading Model** (`server/models/SensorReading.js`)
MongoDB schema for storing sensor readings from the ESP32.

**Fields:**
- `userId` (ObjectId, required) - Reference to the User collection
- `temperature` (Number, optional) - Temperature in Celsius (-50 to 60)
- `heartRate` (Number, optional) - Heart rate in BPM (0 to 300)
- `spO2` (Number, optional) - Blood oxygen saturation (0 to 100)
- `steps` (Number, optional) - Step count (≥ 0)
- `accelX` (Number, optional) - X-axis acceleration
- `accelY` (Number, optional) - Y-axis acceleration
- `accelZ` (Number, optional) - Z-axis acceleration
- `timestamp` (Date, required) - Reading timestamp (defaults to current time)
- `createdAt`, `updatedAt` (Automatic timestamps)

**Index:** 
- Compound index on `userId` and `timestamp` (descending) for efficient queries

**Method:**
- `isWithinNormalRanges()` - Checks if readings are within safe ranges:
  - Temperature: 36.1°C - 37.2°C
  - Heart Rate: 60 - 100 BPM
  - SpO2: 95% - 100%

### 2. **Sensor Controller** (`server/controllers/sensorController.js`)
Handles all sensor-related business logic.

**Functions:**

#### `addSensorReading(req, res)`
Stores new sensor reading from ESP32.
- **Authentication:** API Key (via `X-API-Key` header)
- **Input Validation:**
  - `userId` is required
  - At least one sensor metric must be provided
- **Response:** Created sensor reading (201 status)

#### `getLatestReading(req, res)`
Retrieves the latest sensor reading for the authenticated user.
- **Authentication:** JWT Token
- **Response:** Latest reading with normal range checks
- **Includes:**
  - Normal range thresholds
  - Boolean indicators for each metric

#### `getReadingHistory(req, res)`
Retrieves historical sensor readings with optional filtering.
- **Authentication:** JWT Token
- **Query Parameters:**
  - `period` - Time period filter:
    - `24h` - Last 24 hours (default)
    - `7d` - Last 7 days
    - `30d` - Last 30 days
- **Response:** Readings array with statistics
- **Statistics Include:**
  - Average, min, max values for each metric
  - Count of available readings per metric

### 3. **API Key Middleware** (`server/middleware/apiKeyMiddleware.js`)
Simple, lightweight middleware for API key validation.

**Validation Process:**
1. Checks for `X-API-Key` header
2. Compares with `SENSOR_API_KEY` environment variable
3. Returns appropriate error codes:
   - 401: No API key provided
   - 403: Invalid API key
   - 500: Missing environment variable configuration

**Usage:**
```javascript
router.post("/readings", apiKeyMiddleware, addSensorReading);
```

### 4. **Sensor Routes** (`server/routes/sensorRoutes.js`)
Express router defining all sensor endpoints.

**Endpoints:**

#### POST `/api/sensor/readings`
Store sensor data from ESP32.
- **Authentication:** API Key (X-API-Key header)
- **Body Example:**
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "temperature": 36.8,
  "heartRate": 72,
  "spO2": 98,
  "steps": 1250,
  "accelX": 0.2,
  "accelY": -0.1,
  "accelZ": 9.8,
  "timestamp": "2024-01-15T10:30:00Z"
}
```
- **Response:**
```json
{
  "_id": "...",
  "userId": "...",
  "temperature": 36.8,
  "heartRate": 72,
  "spO2": 98,
  "steps": 1250,
  "accelX": 0.2,
  "accelY": -0.1,
  "accelZ": 9.8,
  "timestamp": "2024-01-15T10:30:00Z",
  "createdAt": "...",
  "updatedAt": "..."
}
```

#### GET `/api/sensor/latest`
Get latest sensor reading for authenticated user.
- **Authentication:** JWT Token (Bearer token in Authorization header)
- **Response:**
```json
{
  "_id": "...",
  "userId": "...",
  "temperature": 36.8,
  "heartRate": 72,
  "spO2": 98,
  "timestamp": "...",
  "normalRanges": {
    "temperature": { "min": 36.1, "max": 37.2 },
    "heartRate": { "min": 60, "max": 100 },
    "spO2": { "min": 95, "max": 100 }
  },
  "isWithinNormalRanges": {
    "temperature": true,
    "heartRate": true,
    "spO2": true
  }
}
```

#### GET `/api/sensor/history?period=24h`
Get historical readings with statistics.
- **Authentication:** JWT Token
- **Query Parameters:**
  - `period` - One of: `24h`, `7d`, `30d` (default: `24h`)
- **Response:**
```json
{
  "period": "24h",
  "count": 24,
  "startDate": "2024-01-14T10:30:00Z",
  "endDate": "2024-01-15T10:30:00Z",
  "statistics": {
    "temperature": {
      "average": 36.9,
      "min": 36.5,
      "max": 37.2,
      "count": 20
    },
    "heartRate": {
      "average": 74.5,
      "min": 65,
      "max": 88,
      "count": 22
    },
    "spO2": {
      "average": 97.8,
      "min": 96,
      "max": 99,
      "count": 18
    }
  },
  "readings": [...]
}
```

### 5. **Updated Server Configuration** (`server/server.js`)
- Added import for `sensorRoutes`
- Registered sensor routes at `/api/sensor`

### 6. **Environment Variables** (`server/.env`)
Added new variable:
```
SENSOR_API_KEY=your_esp32_sensor_api_key_here
```

## Usage Examples

### ESP32 Sending Data
```javascript
// Using fetch or axios
const response = await fetch('http://localhost:5000/api/sensor/readings', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': process.env.SENSOR_API_KEY
  },
  body: JSON.stringify({
    userId: userId,
    temperature: 36.8,
    heartRate: 72,
    spO2: 98,
    steps: 1250
  })
});
```

### Frontend Getting Latest Reading
```javascript
const response = await fetch('http://localhost:5000/api/sensor/latest', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
const data = await response.json();
```

### Frontend Getting Historical Data
```javascript
const response = await fetch('http://localhost:5000/api/sensor/history?period=7d', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
const data = await response.json();
```

## Key Features

1. **Dual Authentication:**
   - API Key for ESP32 (POST endpoint)
   - JWT Token for frontend (GET endpoints)

2. **Flexible Sensor Data:**
   - All metrics are optional except `userId`
   - Easily extended with new metrics

3. **Data Validation:**
   - Range checking (temperature, heart rate, SpO2)
   - Ensures at least one metric is provided

4. **Efficient Querying:**
   - Compound index on userId + timestamp
   - `.lean()` queries for better performance
   - Sorting by timestamp (newest first)

5. **Statistics Calculation:**
   - Automatic average/min/max computation
   - Metric count tracking
   - Handles undefined/null values gracefully

6. **Error Handling:**
   - Comprehensive try-catch blocks
   - Proper HTTP status codes
   - Descriptive error messages
   - Console logging for debugging

## Testing Checklist

- [ ] POST to `/api/sensor/readings` with valid API key and userId
- [ ] POST to `/api/sensor/readings` fails without API key (401)
- [ ] POST to `/api/sensor/readings` fails with invalid API key (403)
- [ ] POST without userId returns 400 error
- [ ] POST without any sensor metrics returns 400 error
- [ ] GET `/api/sensor/latest` returns latest reading with normal ranges
- [ ] GET `/api/sensor/latest` fails without JWT token (401)
- [ ] GET `/api/sensor/history` returns readings for 24h period
- [ ] GET `/api/sensor/history?period=7d` returns 7-day history
- [ ] GET `/api/sensor/history?period=30d` returns 30-day history
- [ ] Invalid period parameter returns 400 error

## Future Enhancements

- Add pagination to history endpoint
- Implement data export (CSV/PDF)
- Add alert thresholds (abnormal reading notifications)
- Real-time WebSocket updates for live data
- Data retention policies
- Sensor calibration settings
- Advanced analytics and trending
