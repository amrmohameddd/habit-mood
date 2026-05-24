# Complete Setup & Run Guide

This guide will help you get the entire Habit-Mood project running (Backend API, Frontend React app, and ESP32 Sensor Hub).

---

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Server Setup](#backend-server-setup)
3. [Frontend React Client Setup](#frontend-react-client-setup)
4. [ESP32 Sensor Hub Setup](#esp32-sensor-hub-setup)
5. [Quick Start Commands](#quick-start-commands)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

- **Node.js** (v16+) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **Arduino IDE** (v2.0+) - [Download](https://www.arduino.cc/en/software)
- **MongoDB** - Either local instance or MongoDB Atlas cloud
- **Git** (optional)

---

## Backend Server Setup

### Step 1: Install Dependencies
```bash
cd server
npm install
```

### Step 2: Configure Environment Variables
Create/Update `.env` file in the `server/` directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database (MongoDB)
MONGO_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/habit-mood?retryWrites=true&w=majority

# Security
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Image Upload (Cloudinary)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# AI Services
GEMINI_API_KEY=your_google_gemini_api_key

# ESP32 Sensor Integration
SENSOR_API_KEY=your_esp32_sensor_api_key_here
```

**Getting the Required Credentials:**

1. **MongoDB URI**: 
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Get connection string from "Connect" button

2. **Cloudinary** (for image uploads):
   - Go to [Cloudinary](https://cloudinary.com/)
   - Sign up for free
   - Get credentials from Dashboard

3. **Gemini API Key**:
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create API key

### Step 3: Test Server Connection
```bash
# In the server directory
npm run dev
```

Expected output:
```
MongoDB connected
Server running on port 5000
```

Visit: http://localhost:5000 (should see "API is running")
Visit API Docs: http://localhost:5000/api-docs

---

## Frontend React Client Setup

### Step 1: Install Dependencies
```bash
cd client
npm install
```

### Step 2: Configure Backend URL
If using a different server URL, update in `client/src/services/` API files to point to your backend.

### Step 3: Start Development Server
```bash
npm run dev
```

Expected output:
```
  VITE v8.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Visit: http://localhost:5173

### Step 4: Build for Production
```bash
npm run build
```

---

## ESP32 Sensor Hub Setup

### Step 1: Install Arduino IDE Board Support

1. **Open Arduino IDE**
2. Go to **File → Preferences** (or Arduino IDE → Preferences on macOS)
3. Add this URL to "Additional Boards Manager URLs":
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Go to **Tools → Board → Board Manager**
5. Search for "ESP32" and install "esp32 by Espressif Systems"
6. Select your board: **Tools → Board → ESP32 → ESP32 (or your specific variant)**

### Step 2: Install Required Libraries

In Arduino IDE, go to **Tools → Manage Libraries** and install:

1. **ArduinoJson** - Search "ArduinoJson", install by Benoit Blanchon
2. **LM75 Temperature Sensor** - Search "LM75"
3. **MAX30100 Library** - Search "MAX30100"
4. **MPU9050 Library** - Search "MPU9050"

### Step 3: Configure Arduino Sketch

Open `esp32_sensor_hub.ino` in Arduino IDE.

Edit `config.h` with your settings:

```cpp
// WiFi Configuration
#define SSID "your_wifi_ssid"
#define PASSWORD "your_wifi_password"

// Backend API Configuration
#define SERVER_URL "http://your_computer_ip:5000"
#define API_ENDPOINT "/api/sensor/readings"
#define API_KEY "your_sensor_api_key"
```

**Important:** Replace `your_computer_ip` with your computer's local IP address.
- Windows: Open Command Prompt and type `ipconfig` (look for IPv4 Address)
- Mac/Linux: Open Terminal and type `ifconfig`

### Step 4: Upload to ESP32

1. **Connect ESP32** via USB cable
2. **Tools → Port** → Select the COM port (Windows) or /dev/tty.* (Mac/Linux)
3. Click **Upload** (arrow button) or **Sketch → Upload**
4. Wait for upload to complete
5. Open **Tools → Serial Monitor** and set baud to 115200 to see debug output

---

## Quick Start Commands

### Start Everything (in separate terminals):

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend Client:**
```bash
cd client
npm run dev
```

**Terminal 3 - Upload to ESP32:**
- Open `esp32_sensor_hub.ino` in Arduino IDE
- Select your board and port
- Click Upload

---

## Project Structure

```
Habit-Mood/
├── server/                 # Node.js Express backend
│   ├── .env               # Environment variables (create this)
│   ├── config/            # Database & config files
│   ├── controllers/       # Route controllers
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   └── server.js          # Entry point
│
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service calls
│   │   ├── store/         # Redux store
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   └── index.html
│
├── esp32_sensor_hub.ino   # Arduino firmware for ESP32
├── config.h               # ESP32 configuration
└── README.md
```

---

## Verification Checklist

- [ ] Backend server running on http://localhost:5000
- [ ] Frontend available on http://localhost:5173
- [ ] MongoDB connection successful
- [ ] Arduino IDE has ESP32 board support installed
- [ ] ESP32 firmware uploaded and running
- [ ] Serial monitor shows sensor data from ESP32

---

## Troubleshooting

### Backend Issues

**"Cannot find module" errors:**
```bash
cd server
rm -rf node_modules
npm install
```

**MongoDB connection error:**
- Verify MONGO_URI in `.env` is correct
- Check internet connection
- Ensure MongoDB cluster is created

**Port 5000 already in use:**
```bash
# Windows: Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

### Frontend Issues

**"Cannot find module" errors:**
```bash
cd client
rm -rf node_modules
npm install
```

**Vite dev server not starting:**
- Check if port 5173 is available
- Try: `npm run dev -- --port 5174`

### ESP32 Issues

**"Arduino.h not found" or include errors:**
- Ensure ESP32 board is properly installed in Board Manager
- Select correct board: Tools → Board → ESP32 → [Your variant]

**Upload fails:**
- Check USB cable connection
- Verify correct COM port selected
- Hold BOOT button during upload if prompted

**No sensor data in serial monitor:**
- Check I2C connections (SCL=GPIO22, SDA=GPIO21)
- Verify sensor addresses match wiring
- Check 3.3V power supply to sensors

**Cannot connect to WiFi:**
- Verify SSID and PASSWORD in config.h
- Ensure 2.4GHz WiFi (not 5GHz)
- Check firewall allows ESP32 connection

---

## Additional Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://react.dev/)
- [ESP32 Arduino Documentation](https://github.com/espressif/arduino-esp32)
- [MongoDB Atlas Guide](https://docs.atlas.mongodb.com/)

---

## Support

If issues persist:
1. Check the terminal output for specific error messages
2. Review the relevant documentation section above
3. Check that all credentials are correctly entered in `.env` and `config.h`
4. Ensure all dependencies are installed
