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

The firmware prints detailed debug information:

```
[0.000] =====================================
[0.001]     ESP32 SENSOR HUB STARTING
[0.002] =====================================

[0.100] Board: ESP32
[0.101] Firmware Version: 1.0.0
[0.102] Build Time: Sep 18 2024 14:23:45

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
[0.600] [I2C] Total devices found: 3
[0.700] [MPU9050] Initialized successfully
[0.800] [Sensors] Initialization complete

[1.000] [WiFi] Starting WiFi connection...
[1.001] [WiFi] SSID: MyNetworkName
[2.000] [WiFi] Connected! IP: 192.168.1.50
[2.001] [WiFi] RSSI: -42 dBm

[3.000] ========================================
[3.001]        ESP32 SENSOR HUB STATUS
[3.002] ========================================
[3.003] WiFi Connection: CONNECTED
[3.004] IP Address: 192.168.1.50
[3.005] Signal Strength: -42 dBm
[3.006] Sensor Status:
[3.007]   LM75 (Temperature): FOUND
[3.008]   MAX30100 (Heart Rate/SpO2): FOUND
[3.009]   MPU9050 (Accelerometer): FOUND
[3.010] ========================================

[5.000] [Sensors] T:23.5°C HR:72bpm SpO2:98% A:0.12,0.15,9.81 Steps:0
[6.000] [Sensors] T:23.4°C HR:71bpm SpO2:98% A:0.11,0.16,9.82 Steps:0
[5.123] [API] Real-time data posted successfully (HTTP 200)
```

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
5. Use `i2cdetect` utility if available

### WiFi Connection Issues

```
[WiFi] Failed to connect. Status: 1
```

**Solutions:**
1. Verify SSID and PASSWORD in `config.h`
2. Check WiFi signal strength (AP within range)
3. Verify ESP32 WiFi antenna is properly connected
4. Restart WiFi router
5. Check firewall isn't blocking ESP32 MAC address

### API Upload Failures

```
[API] POST request failed: connection refused
```

**Solutions:**
1. Verify SERVER_URL is correct and reachable
2. Check backend API is running and accepting connections
3. Verify API_KEY is correct
4. Check network connectivity with `ping`
5. Verify JSON payload format matches API spec

### High RAM Usage

If the device runs out of RAM:
1. Reduce `MAX_READINGS_BUFFER` in `config.h` (default: 60)
2. Use `DynamicJsonDocument` instead of `StaticJsonDocument` for larger payloads
3. Reduce debug output by setting `DEBUG_OUTPUT false`

## Customization

### Change I2C Pins

Edit `config.h`:
```cpp
#define I2C_SCL 22  // Change to your SCL pin
#define I2C_SDA 21  // Change to your SDA pin
```

### Change Sensor Addresses

If your sensors use different I2C addresses:
```cpp
#define LM75_ADDRESS 0x48      // Check datasheet
#define MAX30100_ADDRESS 0x57
#define MPU9050_ADDRESS 0x68
```

### Adjust Reading Frequency

```cpp
#define SENSOR_READ_INTERVAL_MS 1000   // Read every 1 second (1000ms)
#define POLL_INTERVAL_MS 5000           // Upload every 5 seconds
#define SUMMARY_INTERVAL_MS 60000       // Summary every 60 seconds
```

### Enable/Disable Debug Output

```cpp
#define DEBUG_OUTPUT true  // Set to false to disable serial logging
```

## Sensor-Specific Notes

### LM75 Temperature Sensor

- **I2C Address:** 0x48 (or configurable via A0-A2 pins)
- **Operating Voltage:** 3.0V - 5.5V
- **Temperature Register:** 0x00 (read-only)
- **Reading:** MSB = integer part, upper 4 bits of LSB = fractional (0.0625°C steps)

**Example Reading Code:**
```cpp
Wire.beginTransmission(0x48);
Wire.write(0x00);  // Temperature register
Wire.endTransmission();
Wire.requestFrom(0x48, 2);
byte msb = Wire.read();
byte lsb = Wire.read();
float temp = msb + (lsb >> 4) * 0.0625;
```

### MAX30100 Pulse Oximeter

- **I2C Address:** 0x57
- **Operating Voltage:** 3.0V - 5.5V
- **Heart Rate Register:** 0x04 (BPM)
- **SpO2 Register:** 0x05 (percentage)
- **Note:** Requires LED current configuration for full functionality

### MPU9050 Motion Sensor

- **I2C Address:** 0x68
- **Operating Voltage:** 3.0V - 5.5V
- **Acceleration Registers:** 0x3B-0x40 (X, Y, Z axes - 2 bytes each)
- **Range:** ±2g (16,384 LSB per g)
- **Conversion:** raw_value / 16384 * 9.81 = m/s²

## Power Consumption

Typical power draw:
- **WiFi Connected & Transmitting:** 150-200 mA
- **WiFi Connected & Idle:** 50-100 mA
- **WiFi Disconnected:** 20-40 mA
- **Deep Sleep Mode:** < 1 mA

For battery-powered applications, consider:
- Increasing sensor read interval
- Increasing upload interval
- Implementing sleep between uploads
- Using WiFi low power modes

## Performance

- **Sensor Read Latency:** ~50-100ms per sensor
- **HTTP POST Overhead:** ~500-1000ms (including network round-trip)
- **Memory Usage:** ~15-20 KB (excluding buffer)
- **Buffer Storage:** ~2 KB (60 readings × 34 bytes each)

## Security Considerations

⚠️ **Important for Production:**

1. **API Key Management:**
   - Store API_KEY in secure flash or EEPROM
   - Never hardcode in production code
   - Rotate keys regularly

2. **HTTPS Support:**
   - Consider using HTTPS instead of HTTP
   - Requires certificate validation on ESP32

3. **WiFi Security:**
   - Use WPA2/WPA3 encryption
   - Use strong passwords
   - Keep WiFi firmware updated

4. **Data Validation:**
   - Validate all sensor readings before upload
   - Reject out-of-range values
   - Implement rate limiting on uploads

## Version History

- **v1.0.0** (2024-09-18) - Initial release
  - Complete sensor integration
  - WiFi reconnection logic
  - Real-time and periodic uploads
  - Serial debug output
  - Step detection algorithm

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review serial debug output
3. Verify hardware connections
4. Check backend API logs
5. Test with simpler I2C scanner sketch first

## License

This firmware is provided as-is for educational and development use.
