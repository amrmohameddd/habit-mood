# ESP32 Sensor Connection - Complete Setup Guide

This folder contains all files needed to set up and connect your ESP32 microcontroller to the Habit-Mood backend system.

## 📁 Folder Contents

### **Arduino Sketches (.ino files)**
- **`esp32_sensor_hub.ino`** - Main firmware that reads sensors and sends data to backend
  - Reads: Temperature (LM75), Heart Rate & SpO2 (MAX30100), Motion (MPU9050)
  - Sends data every 5 seconds via HTTP POST
  - Automatic WiFi reconnection
  - Local data buffering

- **`i2c_debug_tool.ino`** - Diagnostic tool for testing sensors
  - Scan I2C bus for connected devices
  - Test individual sensor readings
  - Manual register read/write
  - Continuous monitoring mode

### **Configuration**
- **`config.h`** - Main configuration file (EDIT THIS!)
  - WiFi SSID and password
  - Backend API server URL and key
  - I2C pin configuration
  - Sensor read timing

### **Documentation**
- **`README_ESP32.md`** - Complete firmware documentation
  - Hardware setup and wiring
  - Installation instructions
  - API endpoints
  - Troubleshooting guide

- **`ESP32_BACKEND_INTEGRATION.md`** - Integration with backend
  - Step-by-step connection guide
  - How to configure backend
  - Manual testing with curl
  - Data flow diagram

---

## 🚀 Quick Start (5 minutes)

### 1. Edit `config.h`
```cpp
#define SSID "your_wifi_name"           // Your WiFi network
#define PASSWORD "your_wifi_password"   // WiFi password
#define SERVER_URL "http://192.168.1.100:5000"  // Your computer IP
#define API_KEY "your_api_key_here"     // From server/.env
```

### 2. Get Your Computer's IP
**Windows:**
```powershell
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

**Mac/Linux:**
```bash
ifconfig
```

### 3. Upload to ESP32
1. Open Arduino IDE
2. Load `esp32_sensor_hub.ino`
3. Select **Tools → Board → ESP32 Dev Module**
4. Click **Upload**
5. Open Serial Monitor (115200 baud)

### 4. Watch for Success
Serial output should show:
```
[WiFi] Connected! IP: 192.168.x.x
[I2C] Device found at 0x48 -> LM75
[Sensors] T:24.5°C HR:72bpm SpO2:98%
[API] Real-time data posted successfully
```

---

## 🔧 Typical Setup Checklist

- [ ] Edit `config.h` with WiFi credentials
- [ ] Update `SERVER_URL` with your computer's IP
- [ ] Verify `API_KEY` matches `server/.env`
- [ ] Install ArduinoJson library in Arduino IDE
- [ ] Connect sensors to ESP32 via I2C
- [ ] Upload `esp32_sensor_hub.ino` to ESP32
- [ ] Check Serial Monitor for connection messages
- [ ] Verify data appears on frontend dashboard
- [ ] (Optional) Use `i2c_debug_tool.ino` to troubleshoot sensors

---

## 📊 Hardware Connections

### ESP32 Pins
```
GPIO 22 (SCL) ──────→ I2C Clock line
GPIO 21 (SDA) ──────→ I2C Data line
3.3V ───────────────→ Sensor VCC
GND ────────────────→ Sensor GND
```

### Sensors on I2C Bus
```
LM75 Temperature Sensor  @ 0x48
MAX30100 Pulse Oximeter  @ 0x57
MPU9050 Accelerometer    @ 0x68
```

### Pull-up Resistors
Add **4.7kΩ resistors** from SCL and SDA to 3.3V (if not on breakout boards)

---

## 📱 Backend Integration

### Ensure Backend is Running
```bash
cd ../server
npm run dev
```
Should show: `MongoDB connected` + `Server running on port 5000`

### Sensor Data Flow
```
ESP32 Sensor Hub
    ↓ (HTTP POST)
Node.js Backend
    ↓ (Stores)
MongoDB Database
    ↓ (HTTP GET)
React Dashboard
    ↓ (Displays)
Browser
```

---

## 🐛 Troubleshooting

### Sensors Not Detected
- Check I2C wiring (SCL/SDA correct?)
- Verify pull-up resistors on I2C lines
- Use `i2c_debug_tool.ino` to scan bus
- Check sensor power supply (3.3V)

### WiFi Connection Issues
- Ensure 2.4GHz WiFi (not 5GHz)
- Verify SSID and password in `config.h`
- Check WiFi router signal strength
- Try rebooting router

### Backend Connection Failed
- Backend server must be running (`npm run dev`)
- Verify `SERVER_URL` has correct computer IP
- Check firewall allows port 5000
- Verify `API_KEY` matches `server/.env`

### No Data on Dashboard
- Check browser console (F12) for errors
- Verify backend `/api/sensor/latest` responds
- Check MongoDB connection in server logs
- Restart backend server

---

## 📚 File Reference

| File | Purpose | Size | Edit? |
|------|---------|------|-------|
| `esp32_sensor_hub.ino` | Main firmware | ~800 lines | Only if customizing |
| `i2c_debug_tool.ino` | Debug tool | ~600 lines | No |
| `config.h` | Configuration | ~50 lines | **YES - Required** |
| `README_ESP32.md` | Full docs | ~300 lines | Reference |
| `ESP32_BACKEND_INTEGRATION.md` | Integration guide | ~200 lines | Reference |

---

## 🔑 Key Configuration Variables

```cpp
// WiFi - MUST EDIT
#define SSID "your_wifi_ssid"
#define PASSWORD "your_wifi_password"

// Backend - MUST EDIT
#define SERVER_URL "http://192.168.1.100:5000"  // Your computer IP!
#define API_KEY "your_api_key_here"             // From server/.env

// I2C - Optional (defaults work for most setups)
#define I2C_SCL 22
#define I2C_SDA 21

// Timing - Optional
#define SENSOR_READ_INTERVAL_MS 1000   // Read every 1 second
#define POLL_INTERVAL_MS 5000          // Upload every 5 seconds
#define SUMMARY_INTERVAL_MS 60000      // Summary every 60 seconds
```

---

## 📡 Next Steps After Upload

1. **Monitor Serial Output**
   - Arduino IDE → Tools → Serial Monitor
   - Set baud rate to 115200
   - Watch for WiFi and sensor initialization

2. **Verify Backend Connection**
   - Check backend logs show incoming HTTP POST
   - Run: `curl http://localhost:5000/api/sensor/latest`

3. **View on Dashboard**
   - Open http://localhost:5174/sensor-dashboard
   - No login required!
   - Watch real-time charts update

4. **Troubleshoot if Needed**
   - See troubleshooting section above
   - Use `i2c_debug_tool.ino` for sensor tests
   - Check serial monitor for error messages

---

## 🎯 Architecture Diagram

```
┌─────────────────────────┐
│   ESP32 Microcontroller │
│   - LM75 (Temp)        │
│   - MAX30100 (HR/SpO2)  │
│   - MPU9050 (Motion)    │
└────────────┬────────────┘
             │ I2C
    ┌────────▼────────┐
    │   I2C Sensors   │
    └────────┬────────┘
             │ WiFi + HTTP
   ┌─────────▼──────────┐
   │  Node.js Backend   │
   │ Port: 5000         │
   └─────────┬──────────┘
             │ Mongoose
   ┌─────────▼──────────┐
   │  MongoDB Database  │
   │ Atlas (Cloud)      │
   └─────────┬──────────┘
             │ HTTP GET
   ┌─────────▼──────────┐
   │ React Dashboard    │
   │ http://localhost:5174/sensor-dashboard
   │ (No login required)│
   └────────────────────┘
```

---

## 📞 Support

For detailed information:
- **Firmware Details** → See `README_ESP32.md`
- **Backend Integration** → See `ESP32_BACKEND_INTEGRATION.md`
- **General Setup** → See `../SETUP_AND_RUN_GUIDE.md`

---

## ✅ Success Checklist

Your setup is working when you see:
- ✅ Serial Monitor shows "WiFi Connected" 
- ✅ Serial Monitor shows sensor device addresses (0x48, 0x57, 0x68)
- ✅ Serial Monitor shows "Real-time data posted successfully"
- ✅ Backend logs show incoming POST requests
- ✅ Dashboard displays sensor readings
- ✅ Charts update every few seconds

🎉 **When all checkmarks are complete, your sensor hub is fully operational!**

---

## 📝 Notes

- Ensure WiFi is 2.4GHz (ESP32 doesn't support 5GHz)
- Backend server must be running before ESP32 uploads data
- MongoDB connection string required in `server/.env`
- Sensor readings are NOT stored locally, only in MongoDB
- Dashboard auto-updates every 5 seconds by default

---

**Last Updated:** May 2026
**Version:** 1.0.0
