# ESP32 Sensor Hub - Integration Checklist & Wiring Guide

## 🔌 Hardware Wiring Diagram

### ESP32 Pin Layout (Top View)

```
┌─────────────────────────────────────────────────┐
│                 ESP32 DEV BOARD                  │
├─────────────────────────────────────────────────┤
│  GND   TX0   RX0  GPIO5  GPIO17  GPIO16  GPIO4   │
│                                                   │
│  VCC   GPIO23 GPIO22 GPIO21 GPIO19 GPIO18 GPIO5  │
│                                                   │
│  EN    GPIO35 GPIO34 GPIO39 GPIO36 GPIO35 GPIO14 │
│                                                   │
│  SVP   GPIO32 GPIO33 GPIO25 GPIO26 GPIO27 GPIO13 │
│                                                   │
│  GPIO12 GPIO11 GPIO10 GPIO9 GPIO8 GPIO7 GPIO6    │
│                                                   │
│  GPIO15 GPIO2 GPIO0 GPIO4 GPIO2 GPIO15 GND       │
└─────────────────────────────────────────────────┘

KEY PINS FOR SENSOR HUB:
  GPIO 22 (SCL) - I2C Clock
  GPIO 21 (SDA) - I2C Data
  GPIO 5V+ - Power (or 3.3V)
  GND - Ground
```

### I2C Sensor Connection Diagram

```
        ┌─────────────────────────────────────────┐
        │         I2C BUS (400 kHz)               │
        │                                          │
        │  ┌──────────────────────────────────┐   │
        │  │   Pull-up Resistors (4.7kΩ)     │   │
        │  │  SCL─┤R├─┬─────┐                │   │
        │  │      └──┤ 3.3V │                │   │
        │  │  SDA─┤R├─┤     │                │   │
        │  │      └──┴─────┘                │   │
        │  └──────────────────────────────────┘   │
        │              ▲                           │
        │              │                           │
        └──────────────┼───────────────────────────┘
                       │
          ┌────────────┼────────────┐
          │            │            │
      ┌───▼─────┐  ┌───▼─────┐  ┌──▼──────┐
      │  LM75   │  │ MAX30100│  │ MPU9050 │
      │  (0x48) │  │ (0x57)  │  │ (0x68)  │
      │         │  │         │  │         │
      │ VCC─────┼──┼─────────┼──┤ VCC     │
      │ GND─────┼──┼─────────┼──┤ GND     │
      │ SCL─────┼──┼─────────┼──┤ SCL     │
      │ SDA─────┼──┼─────────┼──┤ SDA     │
      └─────────┘  └─────────┘  └─────────┘
         TEMP        HEART RATE    MOTION
       SENSOR        + SpO2        SENSOR
```

### Breadboard Wiring Example

```
BREADBOARD LAYOUT:

Power Rail:
  Position A1-A5: 3.3V (from ESP32)
  Position A6-A10: GND (from ESP32)

I2C Pull-ups:
  Position B1: 4.7kΩ resistor from A1 to C1 (SCL pull-up)
  Position B2: 4.7kΩ resistor from A2 to C2 (SDA pull-up)

Sensor Connections:
  Row 10:  SCL from ESP32.22 → C1 → C10 (all SCL lines)
  Row 11:  SDA from ESP32.21 → C2 → C11 (all SDA lines)
  Row 12:  VCC (3.3V) → C12 → all VCC lines
  Row 13:  GND → C13 → all GND lines

LM75 (Temperature):
  Pin 1 (VCC) → Row 12
  Pin 2 (SCL) → Row 10
  Pin 3 (SDA) → Row 11
  Pin 4 (GND) → Row 13

MAX30100 (Heart Rate):
  Pin 1 (VCC) → Row 12
  Pin 2 (SCL) → Row 10
  Pin 3 (SDA) → Row 11
  Pin 4 (GND) → Row 13

MPU9050 (Motion):
  Pin 1 (VCC) → Row 12
  Pin 2 (SCL) → Row 10
  Pin 3 (SDA) → Row 11
  Pin 4 (GND) → Row 13
```

### Detailed Pin Connections

| Component | Pin Name | ESP32 Pin | Signal |
|-----------|----------|-----------|--------|
| **LM75** | VCC | 3.3V | Power |
| | GND | GND | Ground |
| | SCL | GPIO 22 | I2C Clock |
| | SDA | GPIO 21 | I2C Data |
| **MAX30100** | VCC | 3.3V | Power |
| | GND | GND | Ground |
| | SCL | GPIO 22 | I2C Clock |
| | SDA | GPIO 21 | I2C Data |
| **MPU9050** | VCC | 3.3V | Power |
| | GND | GND | Ground |
| | SCL | GPIO 22 | I2C Clock |
| | SDA | GPIO 21 | I2C Data |
| **Pull-ups** | R1 (SCL) | 3.3V to GPIO 22 | 4.7kΩ |
| | R2 (SDA) | 3.3V to GPIO 21 | 4.7kΩ |

---

## ✅ Pre-Assembly Checklist

### Hardware Components
- [ ] ESP32 Development Board
- [ ] LM75 Temperature Sensor breakout board
- [ ] MAX30100 Pulse Oximeter breakout board
- [ ] MPU9050 Motion Sensor breakout board
- [ ] Breadboard (830-point or larger)
- [ ] 40x male-to-male jumper wires
- [ ] 2x 4.7kΩ resistors (I2C pull-ups)
- [ ] USB Micro-B cable (for ESP32 programming)
- [ ] USB power adapter (5V, 1A minimum)

### Tools & Software
- [ ] Soldering iron (optional, for direct connections)
- [ ] Solder and flux (if soldering)
- [ ] Arduino IDE (installed)
- [ ] ESP32 Board Package (installed in Arduino IDE)
- [ ] ArduinoJson Library (installed)
- [ ] Multimeter (for continuity testing)
- [ ] Computer with USB port

---

## 🔧 Assembly Instructions

### Step 1: Prepare Breadboard

```
1. Place breadboard on flat surface
2. Identify power rails (usually marked with + and -)
3. Connect 3.3V from ESP32 to positive rail
4. Connect GND from ESP32 to negative rail
5. Verify continuity with multimeter if desired
```

### Step 2: Install Pull-up Resistors

```
1. Insert first 4.7kΩ resistor:
   - One leg in 3.3V rail (top)
   - Other leg in SCL column (GPIO 22)

2. Insert second 4.7kΩ resistor:
   - One leg in 3.3V rail (top)
   - Other leg in SDA column (GPIO 21)

3. Verify resistors are seated firmly
```

### Step 3: Connect ESP32

```
1. Place ESP32 with USB port facing you
2. Insert pins into breadboard rows:
   - Left side pins in columns A-E
   - Right side pins in columns K-O
3. Align carefully (tight connections are key)
4. Do NOT connect USB yet
```

### Step 4: Connect LM75 Sensor

```
1. Get LM75 breakout board
2. Connect 4 wires:
   - VCC (red) → 3.3V rail
   - GND (black) → GND rail
   - SCL (yellow) → GPIO 22 column
   - SDA (blue) → GPIO 21 column
3. Leave A0, A1, A2 pins unconnected (address 0x48)
```

### Step 5: Connect MAX30100 Sensor

```
1. Get MAX30100 breakout board
2. Connect 4 wires:
   - VCC (red) → 3.3V rail
   - GND (black) → GND rail
   - SCL (yellow) → GPIO 22 column
   - SDA (blue) → GPIO 21 column
3. Note: Address is fixed at 0x57
```

### Step 6: Connect MPU9050 Sensor

```
1. Get MPU9050 breakout board
2. Connect 4 wires:
   - VCC (red) → 3.3V rail
   - GND (black) → GND rail
   - SCL (yellow) → GPIO 22 column
   - SDA (blue) → GPIO 21 column
3. Leave AD0 pin unconnected (address 0x68)
```

### Step 7: Verify Connections

```
Physical Verification:
□ All wires firmly inserted
□ No bent pins
□ I2C clock and data lines separated
□ Power and ground properly distributed
□ Sensors not overlapping or touching

Electrical Verification (Multimeter):
□ 3.3V rail at correct voltage
□ GND rail at 0V (reference)
□ Continuity from ESP32 3.3V to pull-up resistors
□ Continuity from ESP32 GND to all GND connections
□ No short circuits between SCL/SDA and GND
```

### Step 8: Connect USB Power

```
1. Connect USB Micro-B to ESP32
2. Connect USB power adapter to computer or wall
3. Blue LED on ESP32 should light up
4. Do NOT connect sensors to USB power directly
```

---

## 🧪 Connection Testing

### Test 1: Visual Inspection
```
Checklist:
□ All LED indicators lighting up
□ No loose wires
□ No bent pins
□ Sensors aligned properly
□ Pull-up resistors visible and secure
□ Wire colors consistent
□ No solder bridges (if soldered)
```

### Test 2: Continuity Testing (Multimeter)

**Test SCL Line:**
```
1. Set multimeter to continuity mode (beeper symbol)
2. Probe from ESP32 GPIO 22 pin
3. Probe to SCL pin on each sensor
4. Should beep for each sensor (continuity exists)
5. Should NOT beep from SCL to GND (short circuit test)
```

**Test SDA Line:**
```
1. Set multimeter to continuity mode
2. Probe from ESP32 GPIO 21 pin
3. Probe to SDA pin on each sensor
4. Should beep for each sensor
5. Should NOT beep from SDA to GND
```

**Test Power:**
```
1. Set multimeter to DC voltage mode
2. Probe 3.3V line: should read +3.0 to +3.5V
3. Probe GND line: should read 0V
4. Probe VCC on each sensor: should read +3.0 to +3.5V
```

### Test 3: I2C Scanner Test

```
1. Upload i2c_debug_tool.ino to ESP32
2. Open Serial Monitor (115200 baud)
3. Send command: 's' (scan I2C bus)
4. Expected output:
   
   Device found at 0x48
   Device found at 0x57
   Device found at 0x68
   Total devices found: 3
```

**If devices not found:**
1. Check wire connections physically
2. Use multimeter to verify continuity
3. Check pull-up resistors installed
4. Try swapping SCL/SDA wires (might be reversed)
5. Test one sensor at a time

---

## 📋 Software Installation Checklist

### Arduino IDE Setup
- [ ] Arduino IDE downloaded and installed
- [ ] Arduino IDE can be opened
- [ ] Internet connection available

### ESP32 Board Support
- [ ] Preferences → Additional Board Manager URLs configured
- [ ] Board Manager opened
- [ ] "esp32" package found
- [ ] "esp32" package installed (v2.0.0+)
- [ ] Board selection: Tools → Board → ESP32 → ESP32 Dev Module
- [ ] Port selection: Tools → Port → COM[X]
- [ ] Upload speed: Tools → Upload Speed → 921600

### Required Libraries
- [ ] Sketch → Include Library → Manage Libraries opened
- [ ] "ArduinoJson" searched and found
- [ ] ArduinoJson installed (v6.x or v7.x)
- [ ] Serial.begin() test compilation successful

### Firmware Files
- [ ] esp32_sensor_hub.ino copied to sketch folder
- [ ] config.h copied to same folder
- [ ] Sketch can be opened in Arduino IDE
- [ ] Sketch shows no syntax errors

---

## 🚀 First Boot Sequence

### Startup Procedure
```
1. Open Arduino IDE
2. File → Open → esp32_sensor_hub.ino
3. Edit config.h (set WiFi SSID, password, API endpoint)
4. Click Upload button (Ctrl+U)
5. Wait for "Hard resetting via RTS pin..." message
6. Tools → Serial Monitor
7. Set baud rate to 115200
8. Watch for startup sequence
```

### Expected Startup Output (First 10 seconds)

```
[0.000] =====================================
[0.001]     ESP32 SENSOR HUB STARTING
[0.002] =====================================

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
[0.600] [I2C] Total devices found: 3

[0.700] [MPU9050] Initialized successfully
[0.800] [Sensors] Initialization complete

[1.000] [WiFi] Starting WiFi connection...
[1.001] [WiFi] SSID: YourWiFiNetwork
[2.000] [WiFi] Connected! IP: 192.168.1.50
[2.001] [WiFi] RSSI: -42 dBm

[5.000] [Sensors] T:23.5°C HR:72bpm SpO2:98% A:0.12,0.15,9.81 Steps:0
[6.000] [Sensors] T:23.4°C HR:71bpm SpO2:98% A:0.11,0.16,9.82 Steps:0
[5.123] [API] Real-time data posted successfully (HTTP 200)
```

### Startup Verification

| Check | Expected | Status |
|-------|----------|--------|
| Serial output appears | Yes | ✓ / ✗ |
| Startup banner visible | Yes | ✓ / ✗ |
| 3 sensors detected | Yes | ✓ / ✗ |
| Sensor readings display | Yes | ✓ / ✗ |
| Temperature reasonable | 15-30°C | ✓ / ✗ |
| Heart rate visible | 40-120 BPM | ✓ / ✗ |
| SpO2 visible | 90-100% | ✓ / ✗ |
| Acceleration changes | With movement | ✓ / ✗ |
| WiFi connects | Yes | ✓ / ✗ |
| API posts | HTTP 200 | ✓ / ✗ |

---

## 🔍 Troubleshooting During Assembly

### Problem: "No devices found"

**Check 1: Power**
- [ ] 3.3V LED on ESP32 lit?
- [ ] Multimeter shows 3.3V on power rail?
- [ ] Each sensor has power?

**Check 2: Wiring**
- [ ] All 4 wires connected to each sensor?
- [ ] Wires not loose in breadboard?
- [ ] Pull-up resistors installed?

**Check 3: Connections**
- [ ] SCL line connected to GPIO 22?
- [ ] SDA line connected to GPIO 21?
- [ ] Use multimeter to verify continuity

**Check 4: Sensors**
- [ ] Try removing one sensor at a time
- [ ] Test with working I2C device
- [ ] Verify sensor breakout boards intact

### Problem: "Sensors detected but readings are wrong"

**Check Temperature (LM75):**
- [ ] Reading should be 15-30°C
- [ ] If reading -999°C, sensor not responding
- [ ] If reading way too high/low, address mismatch

**Check Heart Rate (MAX30100):**
- [ ] Reading should be 0-254 BPM
- [ ] If always 0, sensor not detecting
- [ ] May need finger placement for detection

**Check Accelerometer (MPU9050):**
- [ ] Z-axis should be ~9.8 m/s² at rest
- [ ] If near 0, sensor not powered
- [ ] If constant high value, sensor not initialized

### Problem: "WiFi won't connect"

**Check 1: Credentials**
- [ ] SSID matches exactly (case-sensitive)
- [ ] Password correct (copy-paste, no spaces)
- [ ] No special characters in SSID/password

**Check 2: Network**
- [ ] WiFi AP reachable (signal strength > -80 dBm)
- [ ] 2.4GHz band enabled (ESP32 doesn't support 5GHz)
- [ ] DHCP enabled on AP
- [ ] WPA2/WPA3 encryption (not WEP)

**Check 3: Firmware**
- [ ] Internet connectivity before deploying
- [ ] Try WiFi password reset
- [ ] Check firewall allows ESP32 MAC address

### Problem: "API post fails"

**Check 1: Backend**
- [ ] Backend server running?
- [ ] API endpoint reachable from computer?
- [ ] API key correct?

**Check 2: Network**
- [ ] ESP32 WiFi connected?
- [ ] Can ping backend from computer?
- [ ] Firewall allows outgoing HTTP?

**Check 3: Configuration**
- [ ] SERVER_URL correct (no trailing slash)
- [ ] Using HTTP not HTTPS (initially)
- [ ] API_KEY matches backend

---

## 📊 System Verification Matrix

Complete this table after successful assembly:

| Component | Detected | Reading | Range | Status |
|-----------|----------|---------|-------|--------|
| **LM75** | ✓/✗ | ___°C | 15-30 | ✓/✗ |
| **MAX30100-HR** | ✓/✗ | ___ BPM | 40-120 | ✓/✗ |
| **MAX30100-SpO2** | ✓/✗ | ___% | 90-100 | ✓/✗ |
| **MPU9050-X** | ✓/✗ | ___ m/s² | ±0.2 | ✓/✗ |
| **MPU9050-Y** | ✓/✗ | ___ m/s² | ±0.2 | ✓/✗ |
| **MPU9050-Z** | ✓/✗ | ___ m/s² | 9.5-10.0 | ✓/✗ |
| **WiFi** | ✓/✗ | ___dBm | >-70 | ✓/✗ |
| **API** | ✓/✗ | HTTP ___ | 200-201 | ✓/✗ |

---

## 🎯 Success Criteria

✅ **System is working when:**

1. All 3 sensors detected on I2C bus
2. Temperature readings realistic (15-30°C)
3. Heart rate shows 0 or valid BPM when sensor ready
4. SpO2 shows 0 or 90-100% when sensor ready
5. Acceleration shows ~9.8 m/s² on Z-axis at rest
6. WiFi connects within 5 seconds
7. API POST receives HTTP 200 response
8. Serial output shows real-time sensor updates
9. Data persists in backend database

🚀 **Ready to deploy when all criteria met!**

---

**Assembly Time:** 20-30 minutes  
**Testing Time:** 10-15 minutes  
**Total:** 30-45 minutes to fully functional system
