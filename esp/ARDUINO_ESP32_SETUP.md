# ESP32 Arduino Board Setup Instructions

This file provides step-by-step instructions for setting up the Arduino IDE to program the ESP32 microcontroller.

## Windows Installation

### 1. Download and Install Arduino IDE
- Download from: https://www.arduino.cc/en/software
- Choose "Windows Installer"
- Run the installer and follow the prompts

### 2. Add ESP32 Board Support

1. **Open Arduino IDE**
2. Go to **File → Preferences** (Windows) 
3. In the "Additional Boards Manager URLs" field, paste:
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Click **OK**

### 3. Install ESP32 Board

1. Go to **Tools → Board → Boards Manager**
2. Search for "ESP32"
3. Find "esp32 by Espressif Systems"
4. Click **Install** (wait for completion)

### 4. Select Your Board

1. Go to **Tools → Board → ESP32**
2. Select your ESP32 variant (usually "ESP32 Dev Module" or equivalent)

## macOS Installation

### 1. Download Arduino IDE
- Download from: https://www.arduino.cc/en/software
- Choose "Mac (Universal, M1/M2/M3 compatible)"

### 2. Add ESP32 Board Support

1. **Open Arduino IDE**
2. Go to **Arduino IDE → Settings** (or **Arduino IDE → Preferences**)
3. In the "Additional Boards Manager URLs" field, paste:
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Click **Save**

### 3. Install ESP32 Board
- Same as Windows steps 3-4 above

## Linux Installation

### 1. Install Arduino IDE
```bash
# Using snap (recommended)
sudo snap install arduino

# Or download from: https://www.arduino.cc/en/software
```

### 2. Add ESP32 Board Support
1. Open Arduino IDE
2. Go to **File → Preferences**
3. In "Additional Boards Manager URLs", paste:
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Click **OK**

### 3. Install ESP32 Board
- Same as other platforms

## Required Libraries

After setting up the board, install these libraries via **Tools → Manage Libraries**:

1. **ArduinoJson** (by Benoit Blanchon)
   - Used for: JSON parsing/serialization for API communication

2. **LM75 Temperature Sensor** (by various authors)
   - Used for: Reading temperature data

3. **MAX30100 Pulse Oximeter Library**
   - Used for: Reading heart rate and blood oxygen levels

4. **MPU9050/MPU6050 IMU Library**
   - Used for: Reading acceleration data for step counting

### Installation Steps:
1. Click on **Tools → Manage Libraries**
2. Search for each library name
3. Click **Install** for each one
4. Wait for installation to complete

## Connecting ESP32 to Computer

1. Use a **micro-USB cable** (data cable, not just charging)
2. Connect to your computer
3. Arduino IDE should detect the port automatically
4. Go to **Tools → Port** and verify the port is selected

## Uploading Sketch to ESP32

1. **Configure settings:**
   - Tools → Board → ESP32 (select your variant)
   - Tools → Port → Select COM port (Windows) or /dev/tty.* (Mac/Linux)
   - Tools → Upload Speed → 115200

2. **Edit config.h** with your WiFi credentials and backend URL

3. **Upload the sketch:**
   - Click the **Upload button** (arrow icon) or Sketch → Upload
   - Wait for "Leaving... Hard resetting via RTS pin" message

4. **View Serial Output:**
   - Tools → Serial Monitor
   - Set baud rate to **115200**
   - Watch for sensor data output

## Troubleshooting

### Cannot see COM port
- Ensure USB cable is connected (data cable, not just charging)
- Install USB drivers if needed: https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers
- Try different USB ports on your computer

### "Arduino.h not found" or missing include errors
- Ensure ESP32 board is installed (Tools → Board → Board Manager → Search "ESP32")
- Select correct board type: Tools → Board → ESP32 (select variant)

### Upload fails with "Failed uploading"
- Try holding the **BOOT button** on the ESP32 while uploading
- Check USB cable quality
- Try a different USB port
- Restart Arduino IDE

### No output in Serial Monitor
- Check baud rate is set to **115200**
- Ensure correct port is selected
- Verify USB connection

### Libraries not found during compile
- Go to Tools → Manage Libraries
- Search and install each required library
- Restart Arduino IDE after installation

## Next Steps

After successfully uploading:
1. Open Tools → Serial Monitor (set to 115200 baud)
2. Watch for ESP32 to connect to WiFi
3. Verify sensor data is being read and sent to backend
4. Check backend server logs to see incoming data

For more information:
- ESP32 Arduino Documentation: https://github.com/espressif/arduino-esp32/tree/master/docs
- Arduino Documentation: https://www.arduino.cc/reference/en/
