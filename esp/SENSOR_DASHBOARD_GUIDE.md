# ESP32 Sensor Dashboard - Testing & Integration Guide

## Quick Start

### 1. Backend API Integration

The frontend expects these endpoints from your backend:

#### Get Latest Reading
```
GET /api/sensor/latest

Response (200 OK):
{
  "temperature": 24.5,
  "heartRate": 72,
  "spo2": 98.5,
  "steps": 5420
}
```

#### Get Reading History
```
GET /api/sensor/history?minutes=60

Response (200 OK):
{
  "data": [
    {
      "timestamp": "2024-01-15T10:30:00Z",
      "temperature": 24.2,
      "heartRate": 70,
      "spo2": 98.4,
      "steps": 5400
    },
    ...more readings
  ]
}
```

### 2. Test with Mock Data (Optional)

To test without backend, modify `src/services/sensorService.js`:

```javascript
// Replace getLatestReading function with mock:
export const getLatestReading = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return {
    temperature: 20 + Math.random() * 10,
    heartRate: 60 + Math.random() * 30,
    spo2: 95 + Math.random() * 5,
    steps: Math.floor(Math.random() * 10000)
  };
};

// Replace getReadingHistoryByMinutes with mock:
export const getReadingHistoryByMinutes = async (minutes = 60) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const data = [];
  const now = new Date();
  for (let i = 0; i < 12; i++) {
    const timestamp = new Date(now.getTime() - (i * 5 * 60000));
    data.push({
      timestamp: timestamp.toISOString(),
      temperature: 20 + Math.random() * 10,
      heartRate: 60 + Math.random() * 30,
      spo2: 95 + Math.random() * 5,
      steps: Math.floor(Math.random() * 10000)
    });
  }
  return { data: data.reverse() };
};
```

### 3. Verify Component Structure

Check that these files exist:

```
src/
  ├── services/
  │   ├── fetchClient.js
  │   └── sensorService.js
  ├── components/
  │   ├── SensorCard.jsx
  │   ├── SensorCard.css
  │   ├── SensorStatus.jsx
  │   ├── SensorStatus.css
  │   ├── SensorChart.jsx
  │   ├── SensorChart.css
  │   ├── NavbarComponents/
  │   │   └── NavbarLinks/
  │   │       └── NavbarLinks.jsx
  │   └── GlobalComponents/
  │       └── Loader/
  │           └── Loader.jsx
  ├── pages/
  │   ├── SensorDashboard.jsx
  │   └── SensorDashboard.css
  ├── routes/
  │   └── AppRoutes.jsx
  ├── hooks.js
  └── App.jsx
```

### 4. Test Locally

1. **Start development server:**
   ```bash
   cd client
   npm run dev
   ```

2. **Navigate to dashboard:**
   - Login/register first (authentication required)
   - Click "Sensors" in navbar or visit `/sensor-dashboard`
   - Should see loading state, then sensor cards

3. **Test features:**
   - ✅ Cards display current readings
   - ✅ Charts show trend lines
   - ✅ Status shows connection state
   - ✅ "Refresh Now" button works
   - ✅ Data updates every 5 seconds
   - ✅ Responsive on mobile/tablet

### 5. Status Color Indicators

| Status | Color | Trigger |
|--------|-------|---------|
| Normal | Green | Value within normal range |
| Warning | Yellow | Value outside normal range |
| Error | Red | Connection lost / No data |

**Normal Ranges:**
- Temperature: 15-35°C
- Heart Rate: 40-120 BPM
- Blood Oxygen: 95-100%
- Steps: Always green if > 0

### 6. Troubleshooting

**Issue: "Failed to fetch sensor data"**
- Check backend is running
- Verify API endpoints return correct JSON
- Check CORS headers if cross-origin
- Check network tab in browser dev tools

**Issue: Components not showing**
- Verify all imports in SensorDashboard.jsx
- Check components directory structure
- Run `npm install` to ensure dependencies

**Issue: Charts not displaying**
- Ensure Recharts is installed: `npm list recharts`
- Check history data format in console
- Verify data has at least 2 points

**Issue: Icons not showing**
- Verify react-icons is installed: `npm list react-icons`
- Check import syntax: `import { FiThermometer } from "react-icons/fi"`

### 7. Browser DevTools Debugging

1. **Check Console:**
   - Look for "Error fetching sensor data"
   - Check API response in Network tab

2. **Check Network:**
   - Verify `/api/sensor/latest` returns 200
   - Verify `/api/sensor/history?minutes=60` returns 200
   - Check response format matches expected schema

3. **Check Components:**
   - Inspect SensorCard elements
   - Verify CSS classes applied
   - Check inline styles

### 8. Performance Optimization (Optional)

**Reduce polling frequency:**
```javascript
// Change from 5000ms to 10000ms (10 seconds)
const { data } = useSensorData(10000);
```

**Optimize chart performance:**
- Limit history to last 30 minutes instead of 60
- Change line animation: `isAnimationActive={false}`

### 9. Production Checklist

- [ ] Backend API endpoints implemented and tested
- [ ] CORS configured correctly
- [ ] Error messages display properly
- [ ] Responsive design tested on mobile
- [ ] Loading states show correctly
- [ ] Data refreshes automatically
- [ ] Manual refresh button works
- [ ] No console errors or warnings
- [ ] Build completes without errors: `npm run build`

### 10. Additional Customization

**Change polling interval:**
```javascript
// In SensorDashboard.jsx, line 16
const { data, history, loading, error, lastUpdate, refetch } = useSensorData(10000); // 10 seconds
```

**Add more sensor types:**
1. Add card in SensorDashboard.jsx
2. Add chart data preparation
3. Update getSensorStatus function

**Customize colors:**
1. Edit SensorCard.css color variables
2. Edit SensorChart.jsx color props
3. Match with theme colors

## API Response Examples

### Success Response
```javascript
// GET /api/sensor/latest
{
  "temperature": 24.5,
  "heartRate": 72,
  "spo2": 98.5,
  "steps": 5420
}

// GET /api/sensor/history?minutes=60
{
  "data": [
    {
      "timestamp": "2024-01-15T10:00:00Z",
      "temperature": 23.8,
      "heartRate": 68,
      "spo2": 98.2,
      "steps": 4200
    },
    {
      "timestamp": "2024-01-15T10:05:00Z",
      "temperature": 24.1,
      "heartRate": 70,
      "spo2": 98.4,
      "steps": 4800
    }
  ]
}
```

### Error Response
```javascript
// Any failed request
{
  "message": "Sensor not connected",
  "code": "SENSOR_ERROR"
}
```

## Dependencies Used

- ✅ react (19.2.5) - Already installed
- ✅ react-icons (5.6.0) - Already installed
- ✅ recharts (3.8.1) - Already installed
- ✅ bootstrap (5.3.8) - Already installed
- ✅ react-router-dom (7.14.2) - Already installed

No additional npm packages required!

## Support

For issues or questions:
1. Check console for error messages
2. Verify backend API implementation
3. Check network requests in DevTools
4. Ensure proper data format from backend
