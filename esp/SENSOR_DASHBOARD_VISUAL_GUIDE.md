# 📱 ESP32 Sensor Dashboard - Visual Guide

## 🎨 Dashboard Layout

### Desktop View (1024px+)
```
┌─────────────────────────────────────────────────────────────────┐
│  Logo │ Home About Analysis Dashboard [Sensors] │ Sign In       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ESP32 Sensor Dashboard                                         │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ [● Connected] Last updated: 2 minutes ago                │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────┐│
│  │ 🌡️ 24.5°C    │  │ ❤️ 72 BPM    │  │ 💧 98.5%     │  │👟5420│
│  │ Temperature  │  │ Heart Rate   │  │ Blood O2     │  │Steps │
│  │ ✓ Normal     │  │ ✓ Normal     │  │ ✓ Normal     │  │✓ Norm│
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────┘│
│                                                                   │
│  ┌─────────────────────────┐  ┌─────────────────────────┐      │
│  │ Temp Trend (Last Hour)  │  │ HR Trend (Last Hour)    │      │
│  │                         │  │                         │      │
│  │   ╱╲  ╱╲               │  │     ╱╲  ╱╲             │      │
│  │  ╱  ╲╱  ╲              │  │    ╱  ╲╱  ╲            │      │
│  │ ───────────────────────│  │ ───────────────────────│      │
│  └─────────────────────────┘  └─────────────────────────┘      │
│                                                                   │
│  ┌─────────────────────────┐  ┌─────────────────────────┐      │
│  │ SpO2 Trend (Last Hour)  │  │ Sensor Information      │      │
│  │                         │  │ ─────────────────────  │      │
│  │   ╱╲  ╱╲               │  │ Data Points: 12        │      │
│  │  ╱  ╲╱  ╲              │  │ Polling: 5 sec         │      │
│  │ ───────────────────────│  │ Last: 14:32:15         │      │
│  └─────────────────────────┘  │ Status: Connected      │      │
│                                │ [Refresh Now]          │      │
│                                └─────────────────────────┘      │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Tablet View (768px)
```
┌───────────────────────────────────────┐
│ Logo │ Home About Analysis │ [≡]     │
├───────────────────────────────────────┤
│                                        │
│ ESP32 Sensor Dashboard                │
│ ┌────────────────────────────────┐    │
│ │ [● Connected] Last: 2 min ago  │    │
│ └────────────────────────────────┘    │
│                                        │
│ ┌─────────────────┐  ┌──────────────┐ │
│ │ 🌡️ 24.5°C       │  │ ❤️ 72 BPM    │ │
│ │ Temperature     │  │ Heart Rate   │ │
│ │ ✓ Normal        │  │ ✓ Normal     │ │
│ └─────────────────┘  └──────────────┘ │
│                                        │
│ ┌─────────────────┐  ┌──────────────┐ │
│ │ 💧 98.5%        │  │ 👟 5420      │ │
│ │ Blood O2        │  │ Steps        │ │
│ │ ✓ Normal        │  │ ✓ Normal     │ │
│ └─────────────────┘  └──────────────┘ │
│                                        │
│ ┌───────────────────────────────────┐ │
│ │ Temp Trend (Last Hour)            │ │
│ │     ╱╲  ╱╲                        │ │
│ │    ╱  ╲╱  ╲                       │ │
│ └───────────────────────────────────┘ │
│                                        │
│ ┌───────────────────────────────────┐ │
│ │ HR Trend (Last Hour)              │ │
│ │     ╱╲  ╱╲                        │ │
│ │    ╱  ╲╱  ╲                       │ │
│ └───────────────────────────────────┘ │
│                                        │
└───────────────────────────────────────┘
```

### Mobile View (375px)
```
┌──────────────────────────┐
│ Logo │ ... [≡]          │
├──────────────────────────┤
│                           │
│ ESP32 Sensor Dashboard   │
│ ┌──────────────────────┐ │
│ │ [● Connected]        │ │
│ │ Last: 2 min ago      │ │
│ └──────────────────────┘ │
│                           │
│ ┌──────────────────────┐ │
│ │ 🌡️ 24.5°C            │ │
│ │ Temperature          │ │
│ │ ✓ Normal             │ │
│ └──────────────────────┘ │
│                           │
│ ┌──────────────────────┐ │
│ │ ❤️ 72 BPM            │ │
│ │ Heart Rate           │ │
│ │ ✓ Normal             │ │
│ └──────────────────────┘ │
│                           │
│ ┌──────────────────────┐ │
│ │ 💧 98.5%             │ │
│ │ Blood O2             │ │
│ │ ✓ Normal             │ │
│ └──────────────────────┘ │
│                           │
│ ┌──────────────────────┐ │
│ │ 👟 5420              │ │
│ │ Steps                │ │
│ │ ✓ Normal             │ │
│ └──────────────────────┘ │
│                           │
│ ┌──────────────────────┐ │
│ │ Temp Trend           │ │
│ │    ╱╲ ╱╲             │ │
│ │   ╱  ╲╱  ╲           │ │
│ └──────────────────────┘ │
│                           │
└──────────────────────────┘
```

## 🎨 Component States

### SensorCard States

#### Normal Status
```
┌────────────────────┐
│ Temperature ✓      │
│                    │
│ 🌡️  24.5°C        │
│                    │
│ ✓ Normal          │
└────────────────────┘
```

#### Warning Status
```
┌────────────────────┐
│ Temperature ⚠️     │
│                    │
│ 🌡️  40.2°C        │
│                    │
│ ⚠️ Warning        │
└────────────────────┘
```

#### Error Status
```
┌────────────────────┐
│ Temperature ✕      │
│                    │
│ 🌡️  N/A           │
│                    │
│ ✕ Error           │
└────────────────────┘
```

### SensorStatus States

#### Connected
```
┌──────────────────────────────────┐
│ [● Green] ESP32 Sensor Connected │
│           Last updated: 1 min ago │
└──────────────────────────────────┘
```

#### Disconnected
```
┌──────────────────────────────────┐
│ [○ Red] ESP32 Sensor Disconnected │
│          Last updated: 5 min ago  │
└──────────────────────────────────┘
```

## 📊 Chart Display

### Temperature Chart
```
100 |
 90 |
 80 |  ╱╲  ╱╲  ╱╲
 70 | ╱  ╲╱  ╲╱  ╲
 60 |╱            ╲
    └────────────────────────
    10:00 10:15 10:30 10:45
```

### Heart Rate Chart
```
100 |
 90 |    ╱╲  ╱╲
 80 |   ╱  ╲╱  ╲  ╱╲
 70 |  ╱         ╲╱  ╲
 60 | ╱                ╲
    └────────────────────────
    10:00 10:15 10:30 10:45
```

## 🎯 Color Legend

### Status Colors
| Status | Color | Icon | Example |
|--------|-------|------|---------|
| Normal | 🟢 Green | ✓ | Temperature 24.5°C |
| Warning | 🟡 Yellow | ⚠️ | Temperature 40°C |
| Error | 🔴 Red | ✕ | No connection |

### Chart Colors
| Sensor | Color | Example |
|--------|-------|---------|
| Temperature | 🔴 Red | #ff6b6b |
| Heart Rate | 🔵 Teal | #4ecdc4 |
| SpO2 | 🟢 Green | #95e1d3 |

## 📏 Responsive Breakpoints

```
Mobile (< 576px)     Tablet (576-992px)    Desktop (≥ 992px)
┌─────────┐          ┌──────────────┐     ┌─────────────────┐
│ 1 Column│          │  2 Columns   │     │   4 Columns     │
├─┐       │          ├──┬──┐        │     ├──┬──┬──┬──┐    │
│ │       │          │  │  │        │     │  │  │  │  │    │
│ │       │          │  │  │        │     │  │  │  │  │    │
│ │       │          │  │  │        │     │  │  │  │  │    │
├─┤       │          ├──┼──┤        │     ├──┼──┼──┼──┤    │
│ │       │          │  │  │        │     │  │  │  │  │    │
│ │       │          │  │  │        │     │  │  │  │  │    │
└─┘       │          └──┴──┘        │     └──┴──┴──┴──┘    │
└─────────┘          └──────────────┘     └─────────────────┘
```

## 🔄 Data Flow Visualization

```
┌──────────────┐
│  ESP32       │
│  Sensors     │
└──────┬───────┘
       │
       ▼
┌──────────────────────┐
│  Backend API         │
│  /api/sensor/latest  │
│  /api/sensor/history │
└──────┬───────────────┘
       │
       ▼
┌──────────────────┐
│  sensorService   │
│  getLatestReading│
│  getHistory      │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  useSensorData   │
│  (Hook)          │
│  Auto-polling    │
│  Error handling  │
└──────┬───────────┘
       │
       ▼
┌──────────────────────────┐
│  SensorDashboard.jsx     │
│                          │
│  ┌────────────────────┐  │
│  │ SensorStatus       │  │
│  ├─ ┬─ ┬─ ┬─┤        │  │
│  │ SensorCard × 4     │  │
│  ├─────────────────┬─┤  │
│  │ SensorChart × 3 │ │  │
│  │ InfoPanel       │ │  │
│  └────────────────────┘  │
└──────────────────────────┘
       │
       ▼
┌──────────────────────┐
│  Browser Display     │
│  Real-time Charts    │
│  Live Data Updates   │
└──────────────────────┘
```

## 🔌 API Interaction Timeline

```
T=0s    User opens /sensor-dashboard
        │
        ├─→ HTTP GET /api/sensor/latest
        │   Response: {temp, hr, spo2, steps}
        │
        ├─→ HTTP GET /api/sensor/history?minutes=60
        │   Response: {data: [{timestamp, values}, ...]}
        │
        └─→ Display data (loading → data)

T=5s    Auto-poll triggers
        │
        ├─→ HTTP GET /api/sensor/latest (updated)
        │
        ├─→ HTTP GET /api/sensor/history?minutes=60 (updated)
        │
        └─→ Update charts & cards (smooth transition)

T=10s   Auto-poll triggers again
        │
        └─→ Repeat T=5s cycle

T=∞     Until user navigates away
        │
        └─→ Cleanup interval on unmount
```

## 🎨 Color Coding Reference

### Component Border Colors
```
├─ Green (Normal)     ────────────
├─ Yellow (Warning)   ────────────
└─ Red (Error)        ────────────
```

### Icon Animation
```
Connected:     Static ● (no animation)
Disconnected:  Pulsing ○ (fade in/out)
```

### Chart Line Colors
```
Temperature: ████ (Red #ff6b6b)
Heart Rate:  ████ (Teal #4ecdc4)
SpO2:        ████ (Green #95e1d3)
```

## 📱 Touch Interactions

```
Desktop                     Mobile
─────────────────────────────────────
Hover → Tooltip             Tap → Tooltip
Click → Refresh             Tap → Refresh
Drag → (not available)      (N/A)
Scroll → Normal page scroll Normal page scroll
```

## ✨ Animation Effects

```
Component          Animation                 Duration
────────────────────────────────────────────────────
Status Dot         Pulse (fade)              2 seconds
Card Hover         Lift & shadow             0.3 seconds
Error Icon         Blink                     2 seconds
Loading Spinner    Rotate                    1 second
Chart Update       Smooth redraw             0.5 seconds
```

## 🎯 User Journey

```
1. Login Page
   │
   ▼
2. Dashboard / Home
   │
   ▼ Click "Sensors" link
3. Sensor Dashboard Loads
   │
   ├─ Show Loading State
   │  │
   │  ▼
   │ Fetch API Data
   │  │
   │  ▼
   │ Display Data
   │
   ▼
4. Real-time Monitoring
   │
   ├─ Auto-update every 5s
   ├─ View trends in charts
   ├─ Monitor connection status
   ├─ Click Refresh (optional)
   │
   ▼
5. Error Handling (if API fails)
   │
   ├─ Show error message
   ├─ Display Retry button
   ├─ User clicks Retry
   │
   ▼ Back to step 4 (if success)
      Back to step 3 (if still failing)
```

## 🎉 Visual Summary

The dashboard provides:
- **4 Sensor Cards** with color-coded status
- **3 Trend Charts** showing last 60 minutes
- **1 Status Indicator** showing connection state
- **1 Info Panel** with metadata
- **Responsive Design** for all devices
- **Real-time Updates** every 5 seconds
- **Error Recovery** with retry mechanism
- **Smooth Animations** throughout

All components use consistent styling with the project's design system.

---

**Visual Guide Version:** 1.0  
**Last Updated:** January 2024
