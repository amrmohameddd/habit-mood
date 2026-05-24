# ESP32 Sensor Driver Implementation Guide

Detailed I2C communication protocols and register specifications for each sensor.

## LM75 Temperature Sensor

### Specifications
- **I2C Address:** 0x48 (default)
- **Address Range:** 0x48-0x4F (configurable via A0-A2 pins)
- **Operating Voltage:** 3.3V-5.5V
- **Temperature Range:** -55°C to +125°C
- **Accuracy:** ±0.5°C
- **Clock Frequency:** 100 kHz to 400 kHz

### Register Map

| Register | Address | Read/Write | Description |
|----------|---------|-----------|-------------|
| Temperature | 0x00 | R | Current temperature (13-bit) |
| Configuration | 0x01 | R/W | Operating mode and settings |
| Hysteresis | 0x02 | R/W | Lower threshold for overtemp |
| OS Temp | 0x03 | R/W | Upper threshold for overtemp |

### Temperature Register Format

**Register 0x00** (Read-only)

```
Bit 7-4: Temperature (integer part, -55 to +125)
Bit 3-0: Fraction (0.0625°C per bit)

Example: 0x18 0x30
  MSB (0x18) = 24°C
  LSB (0x30) = 0011 0000
  Upper nibble (0011) = 3 × 0.0625 = 0.1875°C
  Total = 24.1875°C
```

### Code Implementation

```cpp
float readLM75Temperature() {
  Wire.beginTransmission(LM75_ADDRESS);
  Wire.write(0x00);  // Select temperature register
  Wire.endTransmission();
  
  // Request 2 bytes
  Wire.requestFrom(LM75_ADDRESS, 2);
  
  if (Wire.available() >= 2) {
    byte msb = Wire.read();  // Temperature (integer)
    byte lsb = Wire.read();  // Fractional part
    
    // Convert MSB to signed integer
    int8_t tempInt = (int8_t)msb;
    
    // Extract fractional part (upper 4 bits of LSB)
    float tempFrac = (lsb >> 4) * 0.0625f;
    
    float temperature = tempInt + tempFrac;
    return temperature;
  }
  return -999.0f;  // Error
}
```

### Configuration (Optional)

```cpp
void configureLM75() {
  // Read current config
  Wire.beginTransmission(LM75_ADDRESS);
  Wire.write(0x01);  // Config register
  Wire.endTransmission();
  Wire.requestFrom(LM75_ADDRESS, 1);
  byte config = Wire.read();
  
  // Bit 0: Shutdown mode (0=normal, 1=shutdown)
  // Bit 1: Compare/interrupt mode
  // Bit 2-3: Fault queue
  // Bit 4-5: Alert polarity
  // Bit 6: O.S. compare polarity
  
  // Set to normal mode (clear shutdown bit)
  config &= ~(1 << 0);
  
  Wire.beginTransmission(LM75_ADDRESS);
  Wire.write(0x01);
  Wire.write(config);
  Wire.endTransmission();
}
```

---

## MAX30100 Pulse Oximeter

### Specifications
- **I2C Address:** 0x57 (fixed)
- **Operating Voltage:** 3.0V-5.5V
- **Heart Rate Range:** 30-254 BPM
- **SpO2 Range:** 0-100%
- **Sampling Rate:** 50-3200 Hz
- **Clock Frequency:** 100 kHz to 400 kHz

### Register Map

| Register | Address | Read/Write | Description |
|----------|---------|-----------|-------------|
| Interrupt Status | 0x00 | R | Interrupt flags |
| Interrupt Enable | 0x01 | R/W | Interrupt masks |
| FIFO Write Ptr | 0x02 | R | Write pointer |
| Overflow Counter | 0x03 | R | Overflow counter |
| FIFO Read Ptr | 0x04 | R | Read pointer |
| FIFO Data | 0x05 | R | FIFO output (32-bit) |
| Mode Config | 0x06 | R/W | Operating mode |
| SpO2 Config | 0x07 | R/W | SpO2 sampling rate |
| LED Config | 0x08 | R/W | LED current |
| Temp Integer | 0x1F | R | Temperature (integer) |
| Temp Fraction | 0x20 | R | Temperature (fractional) |
| Revision ID | 0xFE | R | Revision number |
| Part ID | 0xFF | R | Part ID (should be 0x11) |

### Mode Configuration (0x06)

```
Bit 0-1: Mode
  00 = Reserved
  01 = Red LED only
  10 = Red + IR LEDs
  11 = Visible + IR LEDs
```

### SpO2 Configuration (0x07)

```
Bit 0-2: Sample rate
  000 = 50 Hz
  001 = 100 Hz
  010 = 200 Hz (default)
  011 = 400 Hz
  100 = 800 Hz
  101 = 1000 Hz
  110 = 1600 Hz
  111 = 3200 Hz

Bit 3-4: LED pulse width
  00 = 200us
  01 = 400us
  10 = 800us
  11 = 1600us
```

### Initialization Code

```cpp
void initializeMAX30100() {
  // Soft reset
  Wire.beginTransmission(MAX30100_ADDRESS);
  Wire.write(0x06);  // Mode register
  Wire.write(0x80);  // Reset bit
  Wire.endTransmission();
  delay(100);
  
  // Configure mode (Red + IR LEDs)
  Wire.beginTransmission(MAX30100_ADDRESS);
  Wire.write(0x06);  // Mode register
  Wire.write(0x02);  // Red + IR mode
  Wire.endTransmission();
  
  // Configure SpO2 settings
  Wire.beginTransmission(MAX30100_ADDRESS);
  Wire.write(0x07);  // SpO2 config
  Wire.write(0x32);  // 50Hz sample rate, 800us pulse width
  Wire.endTransmission();
  
  // Configure LED current (register 0x08)
  Wire.beginTransmission(MAX30100_ADDRESS);
  Wire.write(0x08);  // LED config
  Wire.write(0x80);  // Set LED current
  Wire.endTransmission();
}
```

### Reading Heart Rate and SpO2

```cpp
struct MAX30100Data {
  int heartRate;
  int spO2;
};

MAX30100Data readMAX30100() {
  MAX30100Data data = {0, 0};
  
  // Read from standard data registers (simplified approach)
  Wire.beginTransmission(MAX30100_ADDRESS);
  Wire.write(0x04);  // Heart rate register
  Wire.endTransmission();
  
  Wire.requestFrom(MAX30100_ADDRESS, 2);
  if (Wire.available() >= 2) {
    data.heartRate = Wire.read();   // HR in BPM
    data.spO2 = Wire.read();        // SpO2 in %
  }
  
  return data;
}
```

**Note:** Full MAX30100 implementation requires:
1. FIFO buffer management (register 0x04-0x05)
2. Interrupt handling
3. Multi-sample averaging
4. Algorithm for SpO2 calculation

For simplicity, the main sketch uses basic register reads. For production use, consider the MAX30100lib library.

---

## MPU9050 Motion Sensor

### Specifications
- **I2C Address:** 0x68 (AD0 pin at GND)
- **I2C Address (Alt):** 0x69 (AD0 pin at 3.3V)
- **Operating Voltage:** 3.0V-5.5V
- **Accelerometer Range:** ±2g, ±4g, ±8g, ±16g
- **Gyroscope Range:** ±250°/s to ±2000°/s
- **Sampling Rate:** 1 kHz internal
- **Clock Frequency:** 100 kHz to 400 kHz

### Register Map (Accelerometer)

| Register | Address | Description |
|----------|---------|-------------|
| Self-Test X | 0x0D | Self-test settings |
| Self-Test Y | 0x0E | Self-test settings |
| Self-Test Z | 0x0F | Self-test settings |
| Accel X High | 0x3B | X-axis MSB |
| Accel X Low | 0x3C | X-axis LSB |
| Accel Y High | 0x3D | Y-axis MSB |
| Accel Y Low | 0x3E | Y-axis LSB |
| Accel Z High | 0x3F | Z-axis MSB |
| Accel Z Low | 0x40 | Z-axis LSB |
| Temperature H | 0x41 | Temperature MSB |
| Temperature L | 0x42 | Temperature LSB |
| Gyro X High | 0x43 | X-axis MSB |
| Gyro X Low | 0x44 | X-axis LSB |
| ... (similar for Y, Z) | ... | ... |
| Power Management 1 | 0x6B | Clock source, sleep mode |
| Power Management 2 | 0x6C | Clock gating control |
| Accel Config | 0x1C | Accel range, filter |
| Gyro Config | 0x1B | Gyro range, filter |
| Int Config | 0x37 | Interrupt configuration |
| Device ID | 0x75 | Should read 0x68 |

### Power Management Register (0x6B)

```
Bit 0-2: Clock source select
  000 = Internal 8MHz oscillator
  001 = PLL with X Gyro reference
  010 = PLL with Y Gyro reference
  011 = PLL with Z Gyro reference
  100 = PLL with ext 32.768kHz clock
  101 = PLL with ext 19.2MHz clock
  110 = Reserved
  111 = Stops the clock and keeps the timing generator in reset

Bit 3: Temperature sensor disable
Bit 4: Reserved
Bit 5: Reset signal path
Bit 6: Sleep enable
Bit 7: Device reset
```

### Accelerometer Configuration (0x1C)

```
Bit 0-1: Reserved
Bit 2-3: Accel self-test enable
Bit 4-5: Accel full scale range
  00 = ±2g (16384 LSB/g)
  01 = ±4g (8192 LSB/g)
  10 = ±8g (4096 LSB/g)
  11 = ±16g (2048 LSB/g)

Bit 6-7: Filter bandwidth
```

### Initialization Code

```cpp
void initializeMPU9050() {
  // Wake up from sleep
  Wire.beginTransmission(MPU9050_ADDRESS);
  Wire.write(0x6B);  // PWR_MGMT_1
  Wire.write(0x00);  // Clear sleep bit
  Wire.endTransmission();
  delay(100);
  
  // Set accelerometer range to ±2g
  Wire.beginTransmission(MPU9050_ADDRESS);
  Wire.write(0x1C);  // ACCEL_CONFIG
  Wire.write(0x00);  // ±2g range
  Wire.endTransmission();
  
  // Optional: Set digital low pass filter
  Wire.beginTransmission(MPU9050_ADDRESS);
  Wire.write(0x1A);  // CONFIG
  Wire.write(0x06);  // 5Hz low pass filter
  Wire.endTransmission();
  
  delay(50);
}
```

### Reading Accelerometer Data

```cpp
struct MPU9050Accel {
  float x;  // m/s²
  float y;  // m/s²
  float z;  // m/s²
};

MPU9050Accel readMPU9050Accel() {
  MPU9050Accel accel = {0, 0, 0};
  
  Wire.beginTransmission(MPU9050_ADDRESS);
  Wire.write(0x3B);  // Start at acceleration register
  Wire.endTransmission();
  
  // Read 6 bytes (X, Y, Z accelerometers)
  Wire.requestFrom(MPU9050_ADDRESS, 6);
  
  if (Wire.available() >= 6) {
    // Each axis is 16-bit (MSB first)
    int16_t rawX = ((int16_t)Wire.read() << 8) | Wire.read();
    int16_t rawY = ((int16_t)Wire.read() << 8) | Wire.read();
    int16_t rawZ = ((int16_t)Wire.read() << 8) | Wire.read();
    
    // Convert raw values to acceleration in m/s²
    // For ±2g range: LSB = 1/16384 g
    const float LSB_TO_G = 1.0f / 16384.0f;
    const float G_TO_MS2 = 9.81f;
    const float SCALE = LSB_TO_G * G_TO_MS2;
    
    accel.x = rawX * SCALE;
    accel.y = rawY * SCALE;
    accel.z = rawZ * SCALE;
  }
  
  return accel;
}
```

### Reading Temperature

```cpp
float readMPU9050Temperature() {
  Wire.beginTransmission(MPU9050_ADDRESS);
  Wire.write(0x41);  // Temperature register
  Wire.endTransmission();
  
  Wire.requestFrom(MPU9050_ADDRESS, 2);
  
  if (Wire.available() >= 2) {
    int16_t rawTemp = ((int16_t)Wire.read() << 8) | Wire.read();
    
    // Temperature formula: Temp (°C) = (rawTemp / 340) + 36.53
    float temperature = (rawTemp / 340.0f) + 36.53f;
    return temperature;
  }
  
  return -999.0f;
}
```

### Reading Gyroscope Data (Optional)

```cpp
struct MPU9050Gyro {
  float x;  // °/s
  float y;  // °/s
  float z;  // °/s
};

MPU9050Gyro readMPU9050Gyro() {
  MPU9050Gyro gyro = {0, 0, 0};
  
  Wire.beginTransmission(MPU9050_ADDRESS);
  Wire.write(0x43);  // Start at gyro register
  Wire.endTransmission();
  
  Wire.requestFrom(MPU9050_ADDRESS, 6);
  
  if (Wire.available() >= 6) {
    int16_t rawX = ((int16_t)Wire.read() << 8) | Wire.read();
    int16_t rawY = ((int16_t)Wire.read() << 8) | Wire.read();
    int16_t rawZ = ((int16_t)Wire.read() << 8) | Wire.read();
    
    // For ±250°/s range: LSB = 1/131 °/s
    const float LSB_TO_DPS = 1.0f / 131.0f;
    
    gyro.x = rawX * LSB_TO_DPS;
    gyro.y = rawY * LSB_TO_DPS;
    gyro.z = rawZ * LSB_TO_DPS;
  }
  
  return gyro;
}
```

---

## I2C Bus Debugging

### Verify Sensor Presence

```cpp
void scanI2CBus() {
  Serial.println("Scanning I2C bus...");
  
  byte count = 0;
  for (byte i = 1; i < 127; i++) {
    Wire.beginTransmission(i);
    byte error = Wire.endTransmission();
    
    if (error == 0) {
      Serial.print("Device found at 0x");
      Serial.println(i, HEX);
      count++;
    }
  }
  
  Serial.print("Total devices: ");
  Serial.println(count);
}
```

### Read Raw Register Values

```cpp
void readRegister(byte address, byte reg) {
  Wire.beginTransmission(address);
  Wire.write(reg);
  Wire.endTransmission();
  
  Wire.requestFrom(address, 1);
  if (Wire.available()) {
    byte value = Wire.read();
    Serial.print("Register 0x");
    Serial.print(reg, HEX);
    Serial.print(" = 0x");
    Serial.println(value, HEX);
  }
}
```

### I2C Troubleshooting

**Issue:** Device not detected
- Verify power supply (3.3V)
- Check SCL/SDA connections
- Add pull-up resistors (4.7kΩ)
- Check I2C address matches datasheet

**Issue:** Incorrect readings
- Verify sensor is properly initialized
- Check register address
- Confirm data format and scaling
- Verify clock frequency (400 kHz recommended)

**Issue:** I2C bus hangs
- One device may be pulling bus low
- Check for short circuits
- Add timeout in Wire.requestFrom()
- Reset I2C bus with delay

---

## Calibration Notes

### LM75 Calibration
- No user calibration required
- Temperature accuracy depends on sensor quality

### MAX30100 Calibration
- LED current may need adjustment for different skin tones
- Baseline SpO2 reading may vary ±2-3%
- Heart rate accuracy improves with higher sampling rates

### MPU9050 Calibration
- Accelerometer zero-offset typically ±30 mg at rest
- Gyroscope zero-offset typically ±30°/hr
- Consider offset calibration at startup:
  ```cpp
  void calibrateMPU9050() {
    // Take 100 samples while stationary
    float offsetX = 0, offsetY = 0, offsetZ = 0;
    for (int i = 0; i < 100; i++) {
      float x, y, z;
      readMPU9050Accel(x, y, z);
      offsetX += x;
      offsetY += y;
      offsetZ += z;
      delay(10);
    }
    offsetX /= 100;
    offsetY /= 100;
    offsetZ /= 100;
  }
  ```
