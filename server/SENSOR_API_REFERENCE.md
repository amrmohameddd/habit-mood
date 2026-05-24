# Sensor API Reference

## Base URL
```
http://localhost:5000/api/sensor
```

---

## Endpoints

### 1. POST `/api/sensor/readings`
**Store sensor data from ESP32 device**

**Authentication:** API Key
- Header: `X-API-Key: your_sensor_api_key`

**Request Body:**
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

**Field Details:**
| Field | Type | Required | Range | Description |
|-------|------|----------|-------|-------------|
| userId | ObjectId | Yes | - | MongoDB User ID |
| temperature | Number | No | -50 to 60 | Celsius |
| heartRate | Number | No | 0 to 300 | BPM |
| spO2 | Number | No | 0 to 100 | Percentage |
| steps | Number | No | ≥ 0 | Step count |
| accelX | Number | No | Any | X acceleration |
| accelY | Number | No | Any | Y acceleration |
| accelZ | Number | No | Any | Z acceleration |
| timestamp | Date | No | - | ISO 8601 format, defaults to now |

**Success Response (201):**
```json
{
  "_id": "65a2b3c4d5e6f7g8h9i0j1k2",
  "userId": "507f1f77bcf86cd799439011",
  "temperature": 36.8,
  "heartRate": 72,
  "spO2": 98,
  "steps": 1250,
  "accelX": 0.2,
  "accelY": -0.1,
  "accelZ": 9.8,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "createdAt": "2024-01-15T10:30:05.123Z",
  "updatedAt": "2024-01-15T10:30:05.123Z"
}
```

**Error Responses:**
- **400** - Missing userId or no sensor metrics provided
```json
{ "message": "userId is required" }
```
- **401** - No API key provided
```json
{ "message": "API key is required" }
```
- **403** - Invalid API key
```json
{ "message": "Invalid API key" }
```
- **500** - Server error
```json
{ "message": "Error description" }
```

---

### 2. GET `/api/sensor/latest`
**Get the latest sensor reading for the authenticated user**

**Authentication:** JWT Token
- Header: `Authorization: Bearer <jwt_token>`

**Query Parameters:** None

**Success Response (200):**
```json
{
  "_id": "65a2b3c4d5e6f7g8h9i0j1k2",
  "userId": "507f1f77bcf86cd799439011",
  "temperature": 36.8,
  "heartRate": 72,
  "spO2": 98,
  "steps": 1250,
  "accelX": 0.2,
  "accelY": -0.1,
  "accelZ": 9.8,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "createdAt": "2024-01-15T10:30:05.123Z",
  "updatedAt": "2024-01-15T10:30:05.123Z",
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

**Error Responses:**
- **401** - No token or invalid token
```json
{ "message": "Unauthorized" }
```
- **404** - No sensor readings found
```json
{ "message": "No sensor readings found" }
```

---

### 3. GET `/api/sensor/history`
**Get historical sensor readings with statistics**

**Authentication:** JWT Token
- Header: `Authorization: Bearer <jwt_token>`

**Query Parameters:**
| Parameter | Type | Default | Allowed Values | Description |
|-----------|------|---------|-----------------|-------------|
| period | string | 24h | 24h, 7d, 30d | Time period for history |

**Example Requests:**
```
GET /api/sensor/history
GET /api/sensor/history?period=24h
GET /api/sensor/history?period=7d
GET /api/sensor/history?period=30d
```

**Success Response (200):**
```json
{
  "period": "24h",
  "count": 24,
  "startDate": "2024-01-14T10:30:00.000Z",
  "endDate": "2024-01-15T10:30:00.000Z",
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
    },
    "steps": {
      "average": 1500,
      "min": 500,
      "max": 3000,
      "count": 24
    },
    "accelX": {
      "average": 0.15,
      "min": -0.5,
      "max": 0.8,
      "count": 24
    }
  },
  "readings": [
    {
      "_id": "65a2b3c4d5e6f7g8h9i0j1k2",
      "userId": "507f1f77bcf86cd799439011",
      "temperature": 36.8,
      "heartRate": 72,
      "spO2": 98,
      "timestamp": "2024-01-15T10:30:00.000Z",
      "createdAt": "2024-01-15T10:30:05.123Z",
      "updatedAt": "2024-01-15T10:30:05.123Z"
    }
    // ... more readings sorted by timestamp (newest first)
  ]
}
```

**Empty Response (200):**
```json
{
  "message": "No sensor readings found for the last 24h",
  "data": [],
  "period": "24h",
  "count": 0
}
```

**Error Responses:**
- **400** - Invalid period parameter
```json
{ "message": "Invalid period. Use 24h, 7d, or 30d" }
```
- **401** - No token or invalid token
```json
{ "message": "Unauthorized" }
```

---

## Authentication

### API Key Authentication (for ESP32)
Used for POST `/api/sensor/readings` endpoint only.

**Header:**
```
X-API-Key: your_sensor_api_key_here
```

**Set in .env:**
```
SENSOR_API_KEY=your_esp32_sensor_api_key_here
```

### JWT Authentication (for Frontend)
Used for GET endpoints. Obtained via user login.

**Header:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**How to get JWT Token:**
1. Call `POST /api/user/login` with email and password
2. Response includes `token` field
3. Use this token in Authorization header for all sensor GET requests

---

## Examples

### cURL Examples

#### Add Sensor Reading
```bash
curl -X POST http://localhost:5000/api/sensor/readings \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your_sensor_api_key_here" \
  -d '{
    "userId": "507f1f77bcf86cd799439011",
    "temperature": 36.8,
    "heartRate": 72,
    "spO2": 98,
    "steps": 1250
  }'
```

#### Get Latest Reading
```bash
curl -X GET http://localhost:5000/api/sensor/latest \
  -H "Authorization: Bearer your_jwt_token_here"
```

#### Get 7-Day History
```bash
curl -X GET "http://localhost:5000/api/sensor/history?period=7d" \
  -H "Authorization: Bearer your_jwt_token_here"
```

### JavaScript Fetch Examples

#### Add Sensor Reading
```javascript
const response = await fetch('http://localhost:5000/api/sensor/readings', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': 'your_sensor_api_key_here'
  },
  body: JSON.stringify({
    userId: userId,
    temperature: 36.8,
    heartRate: 72,
    spO2: 98,
    steps: 1250
  })
});

if (response.ok) {
  const data = await response.json();
  console.log('Sensor reading saved:', data);
}
```

#### Get Latest Reading
```javascript
const response = await fetch('http://localhost:5000/api/sensor/latest', {
  headers: {
    'Authorization': `Bearer ${jwtToken}`
  }
});

const data = await response.json();
console.log('Latest reading:', data);
console.log('Within normal ranges:', data.isWithinNormalRanges);
```

#### Get Historical Data
```javascript
const response = await fetch('http://localhost:5000/api/sensor/history?period=7d', {
  headers: {
    'Authorization': `Bearer ${jwtToken}`
  }
});

const data = await response.json();
console.log('Statistics:', data.statistics);
console.log('Readings count:', data.count);
```

---

## HTTP Status Codes

| Code | Meaning | Common Cause |
|------|---------|-------------|
| 200 | OK | Successful GET request |
| 201 | Created | Successful POST request |
| 400 | Bad Request | Missing/invalid parameters |
| 401 | Unauthorized | Missing or invalid token/API key |
| 403 | Forbidden | Invalid API key |
| 404 | Not Found | No data found for query |
| 500 | Server Error | Server-side error |

---

## Normal Ranges

The API includes these predefined normal ranges:

| Metric | Min | Max | Unit | Description |
|--------|-----|-----|------|-------------|
| Temperature | 36.1 | 37.2 | °C | Normal body temperature |
| Heart Rate | 60 | 100 | BPM | Resting heart rate |
| SpO2 | 95 | 100 | % | Blood oxygen saturation |

These are returned in the `normalRanges` field and used to populate `isWithinNormalRanges` boolean indicators.
