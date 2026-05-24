# Pre-Flight Checklist - Habit-Mood Project

Use this checklist to verify everything is correctly set up before running the project.

## Prerequisites ✓

- [ ] **Node.js installed** (v16+)
  - Check: Open terminal and run `node --version`
  
- [ ] **npm installed**
  - Check: Open terminal and run `npm --version`
  
- [ ] **Arduino IDE installed** (for ESP32 only)
  - Download: https://www.arduino.cc/en/software
  
- [ ] **MongoDB Account**
  - Create free account at: https://www.mongodb.com/cloud/atlas

---

## Backend Server Setup ✓

- [ ] **Server folder exists**
  - Location: `./server/`
  
- [ ] **package.json exists** in server folder
  - File: `./server/package.json`
  - Should contain dependencies: express, mongoose, cors, dotenv, etc.

- [ ] **Dependencies installed**
  - Check: Run `npm install` in `./server/` folder
  - Verify: `node_modules/` folder exists with many subdirectories
  
- [ ] **Database configured**
  - Edit: `./server/.env`
  - Set: `MONGO_URI` with your MongoDB connection string
  - Example: `mongodb+srv://username:password@cluster.mongodb.net/habit-mood`

- [ ] **JWT Secret configured**
  - Edit: `./server/.env`
  - Set: `JWT_SECRET` to a random secure string
  
- [ ] **Other credentials configured** (optional for basic testing)
  - `CLOUDINARY_*` keys (for image upload)
  - `GEMINI_API_KEY` (for AI features)
  - These can be placeholder values for initial testing

- [ ] **server.js is valid**
  - Check: `cat ./server/server.js` has port setup: `const PORT = process.env.PORT || 5000;`

- [ ] **All required directories exist**
  - `./server/config/` ✓
  - `./server/controllers/` ✓
  - `./server/models/` ✓
  - `./server/routes/` ✓
  - `./server/middleware/` ✓
  - `./server/services/` ✓

---

## Frontend Client Setup ✓

- [ ] **Client folder exists**
  - Location: `./client/`
  
- [ ] **package.json exists** in client folder
  - File: `./client/package.json`
  - Should contain: react, react-router-dom, @reduxjs/toolkit, vite, etc.

- [ ] **Dependencies installed**
  - Check: Run `npm install` in `./client/` folder
  - Verify: `node_modules/` folder exists
  
- [ ] **Vite config exists**
  - File: `./client/vite.config.js`
  - Should have: React plugin imported

- [ ] **Source files exist**
  - `./client/src/main.jsx` ✓
  - `./client/src/App.jsx` ✓
  - `./client/src/index.css` ✓
  - `./client/public/` folder ✓

- [ ] **Store/Redux setup exists**
  - `./client/src/store/store.js` ✓
  - Redux toolkit properly configured

- [ ] **Routes exist**
  - `./client/src/routes/AppRoutes.jsx` ✓

---

## ESP32 Arduino Setup ✓

- [ ] **ESP32 board installed in Arduino IDE**
  - Arduino IDE → Tools → Board → Board Manager
  - Search "ESP32" and install "esp32 by Espressif Systems"

- [ ] **Required libraries installed**
  - Arduino IDE → Tools → Manage Libraries
  - [ ] ArduinoJson
  - [ ] LM75 (Temperature Sensor)
  - [ ] MAX30100 (Pulse Oximeter)
  - [ ] MPU9050 (IMU)

- [ ] **ESP32 sketch exists**
  - File: `./esp32_sensor_hub.ino` ✓

- [ ] **config.h exists and configured**
  - File: `./config.h`
  - WiFi SSID set: "khalifa"
  - WiFi Password set: "khalifa1234"
  - SERVER_URL set to your computer's IP (e.g., http://192.168.1.100:5000)
  - API_KEY set to match server SENSOR_API_KEY

- [ ] **USB drivers installed** (if needed)
  - Windows: May need CH340 driver for some ESP32 boards
  - Download: https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers

---

## Quick Test Commands ✓

### Test 1: Backend Server
```bash
cd server
npm run dev
```
**Expected output:**
- "MongoDB connected"
- "Server running on port 5000"
- Visit http://localhost:5000 → see "API is running"

### Test 2: Frontend Client
```bash
cd client
npm run dev
```
**Expected output:**
- "ready in XXX ms"
- "Local: http://localhost:5173/"
- Visit http://localhost:5173 → see React app

### Test 3: ESP32 Upload
1. Open Arduino IDE
2. File → Open → `esp32_sensor_hub.ino`
3. Select Board: ESP32 Dev Module
4. Select Port: Your ESP32 COM port
5. Click Upload
6. Wait for "Leaving... Hard resetting via RTS pin"
7. Tools → Serial Monitor (115200 baud)
8. Watch for WiFi connection and sensor data

---

## Troubleshooting Quick Reference

| Issue | Solution |
|-------|----------|
| "Cannot find module" in server | Run `cd server && npm install` |
| "Cannot find module" in client | Run `cd client && npm install` |
| MongoDB connection error | Check MONGO_URI in .env file |
| Port 5000 already in use | Kill process: `netstat -ano \| findstr :5000` then `taskkill /PID <PID> /F` |
| Arduino "#include not found" | Install ESP32 board support in Board Manager |
| ESP32 won't upload | Hold BOOT button during upload attempt |
| No sensor data in Serial Monitor | Check I2C connections and sensor addresses in config.h |

---

## Files Created/Updated for Easy Setup

New helper files created:

1. **SETUP_AND_RUN_GUIDE.md** - Comprehensive setup guide (read this first!)
2. **ARDUINO_ESP32_SETUP.md** - Detailed Arduino IDE configuration
3. **START_SERVER.bat** - Windows quick start for backend
4. **START_FRONTEND.bat** - Windows quick start for frontend
5. **start-server.sh** - macOS/Linux quick start for backend
6. **start-frontend.sh** - macOS/Linux quick start for frontend
7. **.env.example** - Template for environment variables
8. **config.h** - Updated with better comments

---

## Next Steps

1. **Read** [SETUP_AND_RUN_GUIDE.md](./SETUP_AND_RUN_GUIDE.md) for detailed instructions
2. **Configure** your `.env` file with actual credentials
3. **Install** Arduino IDE and ESP32 board support (see [ARDUINO_ESP32_SETUP.md](./ARDUINO_ESP32_SETUP.md))
4. **Run** tests from "Quick Test Commands" section above
5. **Debug** any issues using the troubleshooting table

---

## Support Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Arduino Documentation](https://www.arduino.cc/reference/en/)
- [ESP32 Arduino GitHub](https://github.com/espressif/arduino-esp32)

---

**Last Updated:** 2024
**Status:** Ready for Setup
