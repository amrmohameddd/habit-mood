# ESP32 Sensor Hub - Quick Integration Guide

Fast-track setup and deployment for the ESP32 sensor firmware.

## Pre-Flight Checklist

- [ ] ESP32 DevKit board with USB cable
- [ ] LM75 temperature sensor breakout board
- [ ] MAX30100 pulse oximeter breakout board
- [ ] MPU9050 accelerometer/gyroscope breakout board
- [ ] 4x 4.7kΩ resistors (for I2C pull-ups)
- [ ] Breadboard and jumper wires
- [ ] Arduino IDE installed
- [ ] Soldering iron (optional, for direct connections)
- [ ] WiFi network credentials (SSID + password)
- [ ] Backend API endpoint and API key

## Hardware Assembly - 5 Minutes

### Step 1: I2C Pull-up Resistors

```
3.3V
  |
  ├─ [4.7kΩ] ─ SCL (GPIO 22)
  |
  └─ [4.7kΩ] ─ SDA (GPIO 21)
```

**On breadboard:**
1. Connect two 4.7kΩ resistors from power rail to I2C pins
2. This enables proper I2C communication

### Step 2: Connect Sensors

```
ESP32 Pinout:
  VCC (3.3V)  ──┬──> LM75 VCC
                ├──> MAX30100 VCC
                └──> MPU9050 VCC

  GND         ──┬──> LM75 GND
                ├──> MAX30100 GND
                └──> MPU9050 GND

  GPIO 22     ──┬──> LM75 SCL
  (SCL)       ├──> MAX30100 SCL
                └──> MPU9050 SCL

  GPIO 21     ──┬──> LM75 SDA
  (SDA)       ├──> MAX30100 SDA
                └──> MPU9050 SDA
```

### Step 3: Verify Connections

- [ ] All VCC pins connected to 3.3V
- [ ] All GND pins connected to GND
- [ ] SCL pins connected to GPIO 22
- [ ] SDA pins connected to GPIO 21
- [ ] Pull-up resistors present on SCL/SDA
- [ ] No loose wires
- [ ] USB cable connected to ESP32

## Software Setup - 10 Minutes

### Step 1: Install Arduino IDE

Download: https://www.arduino.cc/en/software

### Step 2: Add ESP32 Board Support

1. **File → Preferences**
2. Add to "Additional Board Manager URLs":
   ```
   https://dl.espressif.com/dl/package_esp32_index.json
   ```
3. **Tools → Board → Board Manager**
4. Search: "esp32"
5. Install "esp32" by Espressif Systems
6. Wait for installation (2-3 minutes)

### Step 3: Install Libraries

Go to **Sketch → Include Library → Manage Libraries**

Search and install:
1. **ArduinoJson** by Benoit Blanchon (v6.x or v7.x)
   - Used for JSON serialization
2. Other libraries are built-in

### Step 4: Copy Firmware Files

1. Create new Arduino sketch folder: `Documents/Arduino/esp32_sensor_hub/`
2. Copy these files into the folder:
   - `esp32_sensor_hub.ino`
   - `config.h`

## Configuration - 2 Minutes

Edit `config.h` with your settings:

```cpp
// WiFi - CHANGE THESE
#define SSID "MyHomeWiFi"           // Your WiFi name
#define PASSWORD "MyWiFiPassword"   // Your WiFi password

// Backend API - CHANGE THESE
#define SERVER_URL "http://192.168.1.100:5000"
#define API_KEY "your_secret_api_key_here"

// Optional: Customize timing (milliseconds)
#define SENSOR_READ_INTERVAL_MS 1000   // Read sensors every 1 sec
#define POLL_INTERVAL_MS 5000           // Upload every 5 secs
#define SUMMARY_INTERVAL_MS 60000       // Summary every 60 secs

// Optional: Customize I2C pins (if different)
#define I2C_SCL 22
#define I2C_SDA 21
```

## Upload Firmware - 3 Minutes

### Step 1: Select Board and Port

In Arduino IDE:
- **Tools → Board → ESP32 → ESP32 Dev Module**
- **Tools → Port → COM[X]** (select your ESP32)
- **Tools → Upload Speed → 921600**
- **Tools → Flash Size → 4MB**

### Step 2: Compile and Upload

- Click **Upload** button (or Ctrl+U)
- Wait for "Uploading..." to complete
- Watch for confirmation: "Hard resetting via RTS pin..."

### Step 3: Monitor Serial Output

- **Tools → Serial Monitor**
- Set baud rate to **115200** (bottom right)
- Click to connect
- Watch for startup messages

## Expected Output

### Successful Startup

```
=====================================
    ESP32 SENSOR HUB STARTING
=====================================

[0.100] Board: ESP32
[0.101] Firmware Version: 1.0.0
[0.200] [Sensors] Initializing sensors...
[0.300] [I2C] Initializing I2C bus...
[0.301] [I2C] I2C bus initialized (SCL: 22, SDA: 21)
[0.400] [I2C] Scanning I2C bus for devices...
[0.450] [I2C] Device found at 0x48
[0.451] [I2C] -> LM75 Temperature Sensor
[0.500] [I2C] Device found at 0x57
[0.501] [I2C] -> MAX30100 Pulse Oximeter
[0.550] [I2C] Device found at 0x68
[0.551] [I2C] -> MPU9050 Motion Sensor
[0.700] [Sensors] Initialization complete

[1.000] [WiFi] Starting WiFi connection...
[1.001] [WiFi] SSID: MyHomeWiFi
[2.000] [WiFi] Connected! IP: 192.168.1.50
[2.001] [WiFi] RSSI: -42 dBm

[5.000] [Sensors] T:23.5°C HR:72bpm SpO2:98% A:0.12,0.15,9.81 Steps:0
[5.123] [API] Real-time data posted successfully (HTTP 200)
```

## Troubleshooting Quick Fixes

### "No devices found" / Sensors Not Detected

**Problem:** `[I2C] Total devices found: 0`

**Quick Fixes:**
1. Recheck I2C wiring (SCL = GPIO22, SDA = GPIO21)
2. Verify pull-up resistors (4.7kΩ) are installed
3. Check 3.3V power supply to sensors
4. Try different sensors (swap with known good)
5. Check I2C addresses with this sketch:

```cpp
void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);  // SDA, SCL
  for (int i = 1; i < 127; i++) {
    Wire.beginTransmission(i);
    if (Wire.endTransmission() == 0) {
      Serial.print("Device at 0x");
      Serial.println(i, HEX);
    }
  }
}
void loop() {}
```

### "Failed to connect" / WiFi Issues

**Problem:** `[WiFi] Failed to connect. Status: 1`

**Quick Fixes:**
1. Verify SSID and PASSWORD in config.h (case-sensitive!)
2. Check WiFi signal strength (move closer to router)
3. Restart WiFi router
4. Create a simple test sketch:

```cpp
#include <WiFi.h>

void setup() {
  Serial.begin(115200);
  WiFi.begin("YOUR_SSID", "YOUR_PASSWORD");
  
  int count = 0;
  while (WiFi.status() != WL_CONNECTED && count < 20) {
    delay(500);
    Serial.print(".");
    count++;
  }
  
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\nConnected!");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("\nFailed!");
  }
}

void loop() {}
```

### "POST failed" / API Connection Issues

**Problem:** `[API] POST request failed: connection refused`

**Quick Fixes:**
1. Verify SERVER_URL is correct:
   ```cpp
   // Good examples:
   #define SERVER_URL "http://192.168.1.100:5000"
   #define SERVER_URL "http://api.example.com"
   
   // Bad examples:
   #define SERVER_URL "http://192.168.1.100:5000/"  // No trailing slash!
   #define SERVER_URL "https://..."  // HTTPS may need cert, use HTTP first
   ```

2. Test backend connectivity:
   ```bash
   # From your computer, ping the backend:
   ping 192.168.1.100
   curl http://192.168.1.100:5000/api/sensor/readings \
     -H "X-API-Key: your_api_key" \
     -H "Content-Type: application/json"
   ```

3. Check API_KEY is correct

## Data Format Verification

### Check Real-Time Data Format

What the firmware sends every 5 seconds:

```json
{
  "temperature": 23.5,
  "heartRate": 72,
  "spO2": 98,
  "steps": 1234,
  "accelX": 0.12,
  "accelY": 0.15,
  "accelZ": 9.81,
  "timestamp": 12345
}
```

### Check Summary Format

What the firmware sends every 60 seconds:

```json
{
  "avgTemperature": 23.4,
  "avgHeartRate": 71,
  "avgSpO2": 97,
  "totalSteps": 1234,
  "avgAccelX": 0.13,
  "avgAccelY": 0.16,
  "avgAccelZ": 9.80,
  "readingCount": 60,
  "timestamp": 12345
}
```

## Performance Tuning

### Reduce Power Consumption

If running on battery:

```cpp
// In config.h, increase intervals:
#define SENSOR_READ_INTERVAL_MS 2000   // Read every 2 seconds
#define POLL_INTERVAL_MS 10000         // Upload every 10 seconds
#define SUMMARY_INTERVAL_MS 120000     // Summary every 2 minutes

// Reduces WiFi transmission overhead by 50%
```

### Improve Accuracy

For more accurate readings:

```cpp
// In config.h, increase frequency:
#define SENSOR_READ_INTERVAL_MS 500    // Read every 0.5 seconds
#define POLL_INTERVAL_MS 3000          // Upload every 3 seconds
#define SUMMARY_INTERVAL_MS 30000      // Summary every 30 seconds

// Increases data frequency by 50%
```

### Reduce Buffer Size

If RAM is limited:

```cpp
// In config.h, reduce buffer:
#define MAX_READINGS_BUFFER 30  // Keep 30 readings instead of 60

// Saves ~1KB of RAM
```

## Testing Checklist

- [ ] Firmware uploads without errors
- [ ] Serial monitor shows startup messages
- [ ] All 3 sensors detected
- [ ] WiFi connects successfully
- [ ] Temperature readings are reasonable (15-30°C)
- [ ] Heart rate readings appear (should be 40-120 BPM)
- [ ] SpO2 readings appear (should be 90-100%)
- [ ] Acceleration values change with movement
- [ ] API POST succeeds (HTTP 200)
- [ ] Backend receives data with correct format

## Monitoring in Real-Time

Watch sensor readings in Arduino IDE serial monitor:

```
[5.000] [Sensors] T:23.5°C HR:72bpm SpO2:98% A:0.12,0.15,9.81 Steps:0
[6.000] [Sensors] T:23.4°C HR:71bpm SpO2:98% A:0.11,0.16,9.82 Steps:0
[7.000] [Sensors] T:23.5°C HR:73bpm SpO2:98% A:0.13,0.14,9.81 Steps:1
[5.123] [API] Real-time data posted successfully (HTTP 200)
```

Read as:
- **T:** Temperature in Celsius
- **HR:** Heart rate in BPM
- **SpO2:** Oxygen saturation %
- **A:** Acceleration (X, Y, Z in m/s²)
- **Steps:** Cumulative step count

## Production Deployment

### Before Going Live

1. **Test data retention:** Run for 24+ hours, verify data integrity
2. **Test reconnection:** Temporarily disable WiFi, verify reconnection works
3. **Test API fallback:** Stop backend, verify device buffers data
4. **Calibrate sensors:** Set baseline readings for your environment
5. **Set appropriate timeouts:** Increase for unreliable networks
6. **Secure API key:** Move to secure storage (EEPROM/flash)
7. **Enable HTTPS:** Use signed certificates in production

### Monitoring

Set up alerts for:
- Temperature out of range (< 10°C or > 40°C)
- Heart rate anomalies (< 30 or > 200 BPM)
- WiFi disconnections
- API failures
- Power supply issues

### Maintenance

Regular checks:
- Monitor free RAM (watch for creeping growth)
- Check WiFi signal strength (move AP if weak)
- Verify sensor calibration monthly
- Update firmware as new versions available
- Check backend logs for errors

## Support Resources

1. **Datasheet Links:**
   - LM75: http://www.ti.com/lit/ds/symlink/lm75.pdf
   - MAX30100: https://datasheets.maximintegrated.com/en/ds/MAX30100.pdf
   - MPU9050: https://invensense.tdk.com/wp-content/uploads/2015/02/MPU-9050-Register-Map-and-Descriptions-Rev-4-0.pdf

2. **Arduino Resources:**
   - Arduino Official: https://www.arduino.cc/
   - ESP32 Documentation: https://docs.espressif.com/projects/esp-idf/en/latest/
   - Wire Library: https://www.arduino.cc/reference/en/language/functions/communication/wire/

3. **Problem Solving:**
   - Read SENSOR_DRIVERS.md for detailed register information
   - Check README_ESP32.md for complete documentation
   - Review this guide's troubleshooting section

## Next Steps

1. ✅ Assemble hardware (5 min)
2. ✅ Setup Arduino IDE (10 min)
3. ✅ Configure firmware (2 min)
4. ✅ Upload and test (3 min)
5. ✅ Monitor data (ongoing)
6. ✅ Deploy to production (after testing)

**Total setup time: ~30 minutes from unboxing to first data transmission**

---

For detailed information, see:
- `esp32_sensor_hub.ino` - Main firmware
- `config.h` - Configuration options
- `README_ESP32.md` - Complete documentation
- `SENSOR_DRIVERS.md` - Register-level details
