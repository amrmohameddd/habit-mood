# ESP32 Multi-Sensor Hub Firmware

Complete Arduino firmware for ESP32 microcontroller that reads from three I2C sensors and sends real-time data to a backend API.

## Sensors

- **LM75 Temperature Sensor** (I2C 0x48)
  - Reads ambient temperature
  - Range: -55°C to +125°C
  - Accuracy: ±0.5°C

- **MAX30100 Pulse Oximeter** (I2C 0x57)
  - Reads heart rate (BPM)
  - Reads blood oxygen saturation (SpO2 %)
  - Wearable application ready

- **MPU9050 Motion Sensor** (I2C 0x68)
  - 3-axis accelerometer (±2g range)
  - Detects motion and steps
  - 16-bit ADC

## Features

✅ **Sensor Reading**
- Polls all sensors every 1-2 seconds
- Circular buffer stores last 60 readings
- Step detection using acceleration threshold

✅ **Network Communication**
- Sends real-time data every 5-10 seconds
- Sends periodic summary every 60 seconds
- Automatic WiFi reconnection with retry logic
- JSON payload with API key authentication

✅ **Reliability**
- Local data buffering during network outages
- WiFi connection monitoring
- I2C device detection and validation
- Serial debug output with timestamps
- Error handling and retry logic

✅ **Production Ready**
- No external dependencies beyond standard Arduino libraries
- Configurable via `config.h`
- Detailed serial logging
- Power-efficient timing

## Hardware Setup

### Pin Configuration (Default ESP32)

```
I2C Bus:
  SCL (Clock): GPIO 22
  SDA (Data):  GPIO 21

Sensors connected via I2C:
  LM75     -> 0x48
  MAX30100 -> 0x57
  MPU9050  -> 0x68
```

### Wiring

```
ESP32               I2C Sensors
----                -----------
3.3V        <---->  VCC (all sensors)
GND         <---->  GND (all sensors)
GPIO 22     <---->  SCL (all sensors)
GPIO 21     <---->  SDA (all sensors)

Add 4.7kΩ pull-up resistors on SCL and SDA lines
```

### I2C Pull-up Resistors

I2C requires pull-up resistors on both data and clock lines:
- **4.7kΩ resistor from SCL to 3.3V**
- **4.7kΩ resistor from SDA to 3.3V**

These can be omitted if your sensor breakout boards already have them.

## Installation

### 1. Arduino IDE Setup

1. Install Arduino IDE (https://www.arduino.cc/en/software)
2. Add ESP32 board support:
   - Go to **File → Preferences**
   - Add to "Additional Board Manager URLs":
     ```
     https://dl.espressif.com/dl/package_esp32_index.json
     ```
   - Go to **Tools → Board → Board Manager**
   - Search for "ESP32" and install "esp32" by Espressif Systems

3. Install required libraries via **Sketch → Include Library → Manage Libraries**:
   - **ArduinoJson** (by Benoit Blanchon) - for JSON serialization
   - **WiFi** (built-in with ESP32)
   - **Wire** (built-in with ESP32)
   - **HTTPClient** (built-in with ESP32)

### 2. Configure Firmware

Edit `config.h` with your settings:

```cpp
// WiFi
#define SSID "your_wifi_ssid"
#define PASSWORD "your_wifi_password"

// Backend API
#define SERVER_URL "http://192.168.1.100:5000"
#define API_KEY "your_secret_api_key"

// I2C Pins (change if using different pins)
#define I2C_SCL 22
#define I2C_SDA 21

// Timing
#define SENSOR_READ_INTERVAL_MS 1000   // Read sensors every 1 second
#define POLL_INTERVAL_MS 5000           // Upload real-time every 5 seconds
#define SUMMARY_INTERVAL_MS 60000       // Upload summary every 60 seconds
```

### 3. Upload to ESP32

1. Connect ESP32 via USB cable
2. In Arduino IDE:
   - Go to **Tools → Board → ESP32 → ESP32 Dev Module**
   - Go to **Tools → Port → COM[X]** (select your ESP32 port)
   - Set **Tools → Upload Speed → 921600**
   - Click **Upload** (or Ctrl+U)

3. Monitor serial output:
   - Go to **Tools → Serial Monitor**
   - Set baud rate to **115200**

## API Endpoints

### Real-Time Data Upload

**POST** `/api/sensor/readings`

Headers:
```
Content-Type: application/json
X-API-Key: your_api_key
```

Request Body:
```json
{
  "temperature": 23.5,
  "heartRate": 72,
  "spO2": 98,
  "steps": 1234,
  "accelX": 0.1,
  "accelY": 0.2,
  "accelZ": 9.8,
  "timestamp": 1609459200
}
```

### Periodic Summary Upload

**POST** `/api/sensor/summary`

Headers:
```
Content-Type: application/json
X-API-Key: your_api_key
```

Request Body:
```json
{
  "avgTemperature": 23.2,
  "avgHeartRate": 71,
  "avgSpO2": 97,
  "totalSteps": 1234,
  "avgAccelX": 0.15,
  "avgAccelY": 0.18,
  "avgAccelZ": 9.7,
  "readingCount": 60,
  "timestamp": 1609459200
}
```

## Serial Output

The firmware prints detailed debug information to help troubleshoot issues.

## Troubleshooting

### No Sensors Detected

```
[I2C] Scanning I2C bus for devices...
[I2C] Total devices found: 0
```

**Solutions:**
1. Check I2C wiring (SCL/SDA connected correctly)
2. Verify pull-up resistors (4.7kΩ) on SCL/SDA
3. Check sensor power supply (3.3V)
4. Verify sensor I2C addresses with `Wire.write()` tests

### WiFi Connection Issues

```
[WiFi] Failed to connect. Status: 1
```

**Solutions:**
1. Verify SSID and PASSWORD in `config.h`
2. Check WiFi signal strength
3. Verify ESP32 WiFi antenna is properly connected
4. Restart WiFi router

### API Upload Failures

```
[API] POST request failed: connection refused
```

**Solutions:**
1. Verify SERVER_URL is correct
2. Check backend API is running
3. Verify API_KEY is correct
4. Check network connectivity

## Quick Start

1. Edit `config.h` with WiFi and backend settings
2. Upload to ESP32 using Arduino IDE
3. Check Serial Monitor output at 115200 baud
4. View sensor data on frontend dashboard
