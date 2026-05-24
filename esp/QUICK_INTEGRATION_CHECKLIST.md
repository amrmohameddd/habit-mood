# ⚡ Quick Integration Checklist

## For Backend Developers

### Step 1: Verify Endpoints Exist
- [ ] `/api/sensor/latest` endpoint created
- [ ] `/api/sensor/history?minutes=60` endpoint created
- [ ] Both endpoints return correct JSON format
- [ ] Authentication tokens validated
- [ ] CORS headers configured

### Step 2: Test API Responses
```javascript
// Expected response for /api/sensor/latest
{
  "temperature": 24.5,
  "heartRate": 72,
  "spo2": 98.5,
  "steps": 5420
}

// Expected response for /api/sensor/history
{
  "data": [
    {
      "timestamp": "2024-01-15T10:00:00Z",
      "temperature": 24.2,
      "heartRate": 70,
      "spo2": 98.4,
      "steps": 5400
    },
    ...more readings
  ]
}
```

### Step 3: Configuration
- [ ] Check VITE_API_URL matches backend URL
- [ ] Test in development environment
- [ ] Verify token handling in fetchClient
- [ ] Check CORS error messages (if any)

### Step 4: Error Testing
- [ ] Test with invalid token
- [ ] Test with sensor not connected
- [ ] Test with empty data
- [ ] Test with network error

---

## For Frontend Developers

### Step 1: Verify Files Present
```bash
cd client
ls -la src/components/SensorCard.jsx
ls -la src/components/SensorStatus.jsx
ls -la src/components/SensorChart.jsx
ls -la src/pages/SensorDashboard.jsx
ls -la src/hooks.js
ls -la src/services/sensorService.js
```

### Step 2: Install Dependencies
```bash
npm install
# All dependencies should already be present
npm list react react-router-dom recharts react-icons
```

### Step 3: Start Development
```bash
npm run dev
# Server should start at http://localhost:5173
```

### Step 4: Test Navigation
- [ ] Login/Register successfully
- [ ] Click "Sensors" in navbar
- [ ] Dashboard loads without errors
- [ ] Sensor cards display (may show loading or mock data)

### Step 5: Test Features
- [ ] Data updates every 5 seconds
- [ ] Charts show trend lines
- [ ] Refresh button works
- [ ] Status indicator changes
- [ ] Responsive on mobile (resize browser)

### Step 6: Debug Tips
```javascript
// In browser console, check:
console.log('API calls in Network tab');
// Should see GET /api/sensor/latest every 5 seconds
// Should see GET /api/sensor/history?minutes=60 every 5 seconds
```

### Step 7: Common Issues & Solutions

**Issue: "Failed to fetch sensor data"**
```javascript
// Check:
1. Backend API running
2. CORS configured
3. Endpoints return correct format
4. Authentication token valid
```

**Issue: Blank cards**
```javascript
// Check:
1. API response has correct fields
2. Data types are correct (numbers for sensor values)
3. No null/undefined values
```

**Issue: Charts not showing**
```javascript
// Check:
1. History data has at least 2 points
2. Timestamps are ISO format strings
3. Data fields match dataKey names
```

---

## For QA/Testers

### Test Case 1: Initial Load
- [ ] Navigate to /sensor-dashboard
- [ ] See "Loading sensor data..." message
- [ ] Data loads after ~2-3 seconds
- [ ] No error messages shown

### Test Case 2: Real-Time Updates
- [ ] Open dashboard
- [ ] Note sensor values
- [ ] Wait 5 seconds
- [ ] Values change (if backend data changes)
- [ ] Last update time updates

### Test Case 3: Status Colors
- [ ] Normal: Green (value in range)
- [ ] Warning: Yellow (value out of range)
- [ ] Error: Red (no connection)

### Test Case 4: Charts
- [ ] 3 charts display (Temp, HR, SpO2)
- [ ] Charts have trend lines
- [ ] Hover shows tooltip
- [ ] Charts update with new data

### Test Case 5: Mobile Responsive
- [ ] View on mobile (375px)
- [ ] View on tablet (768px)
- [ ] View on desktop (1024px)
- [ ] All elements visible and usable

### Test Case 6: Error Handling
- [ ] Stop backend API
- [ ] See error message on dashboard
- [ ] Click "Retry" button
- [ ] Dashboard recovers when API restarts

### Test Case 7: Navigation
- [ ] "Sensors" link visible in navbar
- [ ] Link takes to /sensor-dashboard
- [ ] Back/Forward navigation works
- [ ] Logout and login again

### Test Case 8: Performance
- [ ] Dashboard loads in < 3 seconds
- [ ] No lag when data updates
- [ ] Charts render smoothly
- [ ] No browser freezing

---

## Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] No console errors or warnings
- [ ] API endpoints tested
- [ ] Mock data removed from production
- [ ] Environment variables configured

### Build
```bash
npm run build
# Output should be in dist/
# No build errors
```

### Verify Build
```bash
npm run preview
# Should run production build locally
# Test dashboard with npm run preview
```

### Post-Deployment
- [ ] Dashboard accessible at /sensor-dashboard
- [ ] Real data displays correctly
- [ ] Auto-polling works
- [ ] Charts update smoothly
- [ ] Error handling functional
- [ ] Mobile responsive

---

## Quick Reference Commands

```bash
# Development
npm run dev               # Start dev server

# Build
npm run build             # Build for production
npm run preview           # Preview production build

# Validation
node validate-sensor-dashboard.js  # Check files

# Linting
npm run lint              # Check code style
```

---

## File Locations Quick Map

| What | Where |
|------|-------|
| Main Dashboard | `client/src/pages/SensorDashboard.jsx` |
| Sensor Cards | `client/src/components/SensorCard.jsx` |
| Status Indicator | `client/src/components/SensorStatus.jsx` |
| Charts | `client/src/components/SensorChart.jsx` |
| API Service | `client/src/services/sensorService.js` |
| Data Hook | `client/src/hooks.js` |
| Routes | `client/src/routes/AppRoutes.jsx` |
| Navigation | `client/src/components/NavbarComponents/NavbarLinks/NavbarLinks.jsx` |

---

## API Response Validation

### Valid Response
```javascript
{
  "temperature": 24.5,
  "heartRate": 72,
  "spo2": 98.5,
  "steps": 5420
}
// ✅ All fields present
// ✅ All values are numbers
// ✅ Temperature reasonable (15-35°C)
// ✅ Heart rate reasonable (40-120 BPM)
// ✅ SpO2 reasonable (95-100%)
```

### Invalid Response
```javascript
// ❌ Missing fields
{ "temperature": 24.5 }

// ❌ Wrong data types
{ "temperature": "24.5", ... }

// ❌ Out of range values
{ "temperature": 100, "spo2": 200, ... }

// ❌ Null/undefined
{ "temperature": null, ... }
```

---

## Expected Behavior

### Normal Operation
1. User logs in ✅
2. Clicks "Sensors" in navbar ✅
3. Dashboard loads with data ✅
4. Data updates every 5 seconds ✅
5. Charts show smooth trends ✅
6. Status shows "Connected" ✅

### Error Scenario
1. Backend API down ✅
2. Error message displays ✅
3. "Retry" button appears ✅
4. User clicks retry ✅
5. Dashboard recovers when API restarts ✅

### Mobile Experience
1. Single column layout ✅
2. All elements visible ✅
3. Touch friendly ✅
4. No horizontal scroll ✅
5. Icons display correctly ✅

---

## Success Metrics

- ✅ Zero console errors
- ✅ Zero warnings in console
- ✅ API calls every 5 seconds
- ✅ Data displays correctly
- ✅ Responsive on all devices
- ✅ Error recovery works
- ✅ Performance acceptable
- ✅ All tests passing

---

## Troubleshooting Flow

```
Issue Occurs
    ↓
Check Console
    ↓
Check Network Tab (API calls)
    ↓
Check API Response Format
    ↓
Check Backend Logs
    ↓
Verify Endpoints Exist
    ↓
Check Authentication Token
    ↓
Verify CORS Headers
    ↓
Still Issues? → See SENSOR_DASHBOARD_GUIDE.md
```

---

## Contact & Support

For detailed information:
- Technical: SENSOR_DASHBOARD_README.md
- Integration: SENSOR_DASHBOARD_GUIDE.md
- Issues: SENSOR_DASHBOARD_GUIDE.md (Troubleshooting)
- Overview: SENSOR_DASHBOARD_FINAL_SUMMARY.md

---

**Total Integration Time:** 30-45 minutes (excluding backend implementation)

🎉 **Ready to go!**
