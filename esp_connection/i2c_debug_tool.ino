/*
  I2C Debug Tool for ESP32 Sensor Hub

  Standalone sketch for testing I2C connectivity and sensor communication
  without running the full sensor hub firmware.

  Usage:
  1. Upload this sketch to ESP32
  2. Open serial monitor at 115200 baud
  3. Follow on-screen instructions

  Commands:
  - 's' = Scan I2C bus for devices
  - 'r' = Read raw register from device
  - 't' = Read temperature from LM75
  - 'h' = Read heart rate from MAX30100
  - 'o' = Read SpO2 from MAX30100
  - 'a' = Read accelerometer from MPU9050
  - 'd' = Device ID tests
  - 'c' = Continuous sensor monitoring
  - 'q' = Quit continuous mode
*/

#include <Wire.h>

// I2C Configuration
#define I2C_SCL 22
#define I2C_SDA 21
#define I2C_FREQUENCY 400000

// Sensor Addresses
#define LM75_ADDRESS 0x48
#define MAX30100_ADDRESS 0x57
#define MPU9050_ADDRESS 0x68

boolean continuousMode = false;
unsigned long lastReadTime = 0;

void setup()
{
    Serial.begin(115200);
    delay(1000);

    Serial.println("\n\n=====================================");
    Serial.println("     ESP32 I2C DEBUG TOOL v1.0");
    Serial.println("=====================================\n");

    Serial.println("Initializing I2C bus...");
    Wire.begin(I2C_SDA, I2C_SCL, I2C_FREQUENCY);
    delay(500);
    Serial.println("I2C initialized at " + String(I2C_FREQUENCY / 1000) + " kHz\n");

    printMenu();
}

void loop()
{
    if (Serial.available())
    {
        char cmd = Serial.read();

        // Clear input buffer
        while (Serial.available())
            Serial.read();
        delay(50);

        Serial.println();

        switch (cmd)
        {
        case 's':
        case 'S':
            scanI2CBus();
            break;

        case 'r':
        case 'R':
            readRegister();
            break;

        case 't':
        case 'T':
            testLM75();
            break;

        case 'h':
        case 'H':
            testMAX30100HR();
            break;

        case 'o':
        case 'O':
            testMAX30100SpO2();
            break;

        case 'a':
        case 'A':
            testMPU9050();
            break;

        case 'd':
        case 'D':
            testDeviceIDs();
            break;

        case 'c':
        case 'C':
            continuousMode = true;
            Serial.println("Entering continuous mode (press 'q' to exit)\n");
            lastReadTime = millis();
            break;

        case 'q':
        case 'Q':
            if (continuousMode)
            {
                continuousMode = false;
                Serial.println("Exiting continuous mode\n");
                printMenu();
            }
            break;

        default:
            Serial.println("Unknown command");
            printMenu();
        }
    }

    // Continuous monitoring mode
    if (continuousMode)
    {
        if (millis() - lastReadTime >= 1000)
        {
            lastReadTime = millis();

            Serial.print("[");
            Serial.print((millis() / 1000));
            Serial.print("s] ");

            float temp = readLM75Temp();
            int hr = readMAX30100HR();
            int spo2 = readMAX30100SpO2();
            float ax, ay, az;
            readMPU9050Accel(ax, ay, az);

            Serial.print("T:" + String(temp, 1) + "°C ");
            Serial.print("HR:" + String(hr) + "bpm ");
            Serial.print("SpO2:" + String(spo2) + "% ");
            Serial.println("A:" + String(ax, 2) + "," + String(ay, 2) + "," + String(az, 2));
        }
    }
}

// ============================================================================
// Menu and Helper Functions
// ============================================================================

void printMenu()
{
    Serial.println("Commands:");
    Serial.println("  's' - Scan I2C bus");
    Serial.println("  'r' - Read raw register");
    Serial.println("  't' - Test LM75 temperature");
    Serial.println("  'h' - Test MAX30100 heart rate");
    Serial.println("  'o' - Test MAX30100 SpO2");
    Serial.println("  'a' - Test MPU9050 accelerometer");
    Serial.println("  'd' - Test device IDs");
    Serial.println("  'c' - Continuous monitoring");
    Serial.println("  'q' - Quit continuous mode");
    Serial.println();
}

// ============================================================================
// I2C Bus Scanning
// ============================================================================

void scanI2CBus()
{
    Serial.println("Scanning I2C bus (address range 0x01-0x7E)...\n");

    byte count = 0;

    for (byte addr = 1; addr < 127; addr++)
    {
        Wire.beginTransmission(addr);
        byte error = Wire.endTransmission();

        if (error == 0)
        {
            Serial.print("  0x");
            if (addr < 16)
                Serial.print("0");
            Serial.print(addr, HEX);
            Serial.print(" - ");

            // Identify known sensors
            if (addr == LM75_ADDRESS)
            {
                Serial.println("LM75 Temperature Sensor");
            }
            else if (addr == MAX30100_ADDRESS)
            {
                Serial.println("MAX30100 Pulse Oximeter");
            }
            else if (addr == MPU9050_ADDRESS)
            {
                Serial.println("MPU9050 Motion Sensor (or MPU6050)");
            }
            else
            {
                Serial.println("Unknown device");
            }

            count++;
        }
    }

    Serial.println("\nTotal devices found: " + String(count) + "\n");
}

// ============================================================================
// Manual Register Read
// ============================================================================

void readRegister()
{
    Serial.println("Manual Register Read\n");

    Serial.print("Enter I2C address (hex, e.g., 48): ");
    String addrStr = readSerialString();
    byte addr = (byte)strtol(addrStr.c_str(), NULL, 16);

    Serial.print("Enter register address (hex, e.g., 00): ");
    String regStr = readSerialString();
    byte reg = (byte)strtol(regStr.c_str(), NULL, 16);

    Serial.print("Enter number of bytes to read (1-32): ");
    String lenStr = readSerialString();
    byte len = atoi(lenStr.c_str());
    if (len < 1)
        len = 1;
    if (len > 32)
        len = 32;

    // Perform read
    Wire.beginTransmission(addr);
    Wire.write(reg);
    byte error = Wire.endTransmission();

    if (error != 0)
    {
        Serial.println("Error: Could not write to device (error " + String(error) + ")\n");
        return;
    }

    Wire.requestFrom(addr, len);

    if (Wire.available())
    {
        Serial.print("Read from 0x" + String(addr, HEX) + ", register 0x" + String(reg, HEX) + ":\n");
        Serial.print("  Hex:   ");
        for (int i = 0; i < len; i++)
        {
            byte value = Wire.read();
            if (value < 16)
                Serial.print("0");
            Serial.print(value, HEX);
            Serial.print(" ");
        }
        Serial.println();
    }
    else
    {
        Serial.println("No response from device\n");
    }
}

// ============================================================================
// LM75 Temperature Tests
// ============================================================================

void testLM75()
{
    Serial.println("Testing LM75 Temperature Sensor (0x48)\n");

    Wire.beginTransmission(LM75_ADDRESS);
    Wire.write(0x00);
    Wire.endTransmission();

    Wire.requestFrom(LM75_ADDRESS, 2);

    if (Wire.available() >= 2)
    {
        byte msb = Wire.read();
        byte lsb = Wire.read();

        float temp = (int8_t)msb + ((lsb >> 4) * 0.0625f);

        Serial.println("Raw Values:");
        Serial.print("  MSB: 0x" + String(msb, HEX));
        Serial.print(" (" + String((int8_t)msb) + "°C)\n");
        Serial.print("  LSB: 0x" + String(lsb, HEX));
        Serial.print(" (frac: " + String(((lsb >> 4) * 0.0625f), 4) + "°C)\n");

        Serial.print("\nTemperature: " + String(temp, 4) + "°C\n");
    }
    else
    {
        Serial.println("Error: No response from LM75\n");
    }
}

float readLM75Temp()
{
    Wire.beginTransmission(LM75_ADDRESS);
    Wire.write(0x00);
    Wire.endTransmission();

    Wire.requestFrom(LM75_ADDRESS, 2);

    if (Wire.available() >= 2)
    {
        byte msb = Wire.read();
        byte lsb = Wire.read();
        return (int8_t)msb + ((lsb >> 4) * 0.0625f);
    }
    return -999.0f;
}

// ============================================================================
// MAX30100 Tests
// ============================================================================

void testMAX30100HR()
{
    Serial.println("Testing MAX30100 Heart Rate (0x57)\n");

    Wire.beginTransmission(MAX30100_ADDRESS);
    Wire.write(0x04);
    Wire.endTransmission();

    Wire.requestFrom(MAX30100_ADDRESS, 1);

    if (Wire.available())
    {
        int hr = Wire.read();
        Serial.println("Heart Rate: " + String(hr) + " BPM\n");
    }
    else
    {
        Serial.println("Error: No response from MAX30100\n");
    }
}

int readMAX30100HR()
{
    Wire.beginTransmission(MAX30100_ADDRESS);
    Wire.write(0x04);
    Wire.endTransmission();

    Wire.requestFrom(MAX30100_ADDRESS, 1);

    if (Wire.available())
    {
        return Wire.read();
    }
    return 0;
}

void testMAX30100SpO2()
{
    Serial.println("Testing MAX30100 SpO2 (0x57)\n");

    Wire.beginTransmission(MAX30100_ADDRESS);
    Wire.write(0x05);
    Wire.endTransmission();

    Wire.requestFrom(MAX30100_ADDRESS, 1);

    if (Wire.available())
    {
        int spo2 = Wire.read();
        Serial.println("SpO2: " + String(spo2) + "%\n");
    }
    else
    {
        Serial.println("Error: No response from MAX30100\n");
    }
}

int readMAX30100SpO2()
{
    Wire.beginTransmission(MAX30100_ADDRESS);
    Wire.write(0x05);
    Wire.endTransmission();

    Wire.requestFrom(MAX30100_ADDRESS, 1);

    if (Wire.available())
    {
        return Wire.read();
    }
    return 0;
}

// ============================================================================
// MPU9050 Tests
// ============================================================================

void testMPU9050()
{
    Serial.println("Testing MPU9050 Accelerometer (0x68)\n");

    // Initialize
    Wire.beginTransmission(MPU9050_ADDRESS);
    Wire.write(0x6B);
    Wire.write(0x00);
    Wire.endTransmission();
    delay(100);

    // Read accelerometer
    Wire.beginTransmission(MPU9050_ADDRESS);
    Wire.write(0x3B);
    Wire.endTransmission();

    Wire.requestFrom(MPU9050_ADDRESS, 6);

    if (Wire.available() >= 6)
    {
        int16_t rawX = ((int16_t)Wire.read() << 8) | Wire.read();
        int16_t rawY = ((int16_t)Wire.read() << 8) | Wire.read();
        int16_t rawZ = ((int16_t)Wire.read() << 8) | Wire.read();

        const float LSB_TO_G = 1.0f / 16384.0f;
        const float G_TO_MS2 = 9.81f;
        const float SCALE = LSB_TO_G * G_TO_MS2;

        float accelX = rawX * SCALE;
        float accelY = rawY * SCALE;
        float accelZ = rawZ * SCALE;

        Serial.println("Raw Values:");
        Serial.print("  X: " + String(rawX) + " -> ");
        Serial.print(String(accelX, 3) + " m/s²\n");
        Serial.print("  Y: " + String(rawY) + " -> ");
        Serial.print(String(accelY, 3) + " m/s²\n");
        Serial.print("  Z: " + String(rawZ) + " -> ");
        Serial.print(String(accelZ, 3) + " m/s²\n");

        float magnitude = sqrt(accelX * accelX + accelY * accelY + accelZ * accelZ);
        Serial.print("\nMagnitude: " + String(magnitude, 3) + " m/s²\n");
    }
    else
    {
        Serial.println("Error: No response from MPU9050\n");
    }
}

void readMPU9050Accel(float &x, float &y, float &z)
{
    Wire.beginTransmission(MPU9050_ADDRESS);
    Wire.write(0x3B);
    Wire.endTransmission();

    Wire.requestFrom(MPU9050_ADDRESS, 6);

    if (Wire.available() >= 6)
    {
        int16_t rawX = ((int16_t)Wire.read() << 8) | Wire.read();
        int16_t rawY = ((int16_t)Wire.read() << 8) | Wire.read();
        int16_t rawZ = ((int16_t)Wire.read() << 8) | Wire.read();

        const float LSB_TO_G = 1.0f / 16384.0f;
        const float G_TO_MS2 = 9.81f;
        const float SCALE = LSB_TO_G * G_TO_MS2;

        x = rawX * SCALE;
        y = rawY * SCALE;
        z = rawZ * SCALE;
    }
    else
    {
        x = y = z = 0.0f;
    }
}

// ============================================================================
// Device ID Tests
// ============================================================================

void testDeviceIDs()
{
    Serial.println("Testing Device Identification\n");

    // LM75 - No explicit ID register, just try to read temp
    Serial.println("LM75 (0x48):");
    Wire.beginTransmission(LM75_ADDRESS);
    Wire.write(0x00);
    Wire.endTransmission();
    Wire.requestFrom(LM75_ADDRESS, 2);
    if (Wire.available() >= 2)
    {
        Serial.println("  ✓ Responding to temperature read");
    }
    else
    {
        Serial.println("  ✗ Not responding");
    }

    // MAX30100 - Read Part ID (register 0xFF)
    Serial.println("\nMAX30100 (0x57):");
    Wire.beginTransmission(MAX30100_ADDRESS);
    Wire.write(0xFF);
    Wire.endTransmission();
    Wire.requestFrom(MAX30100_ADDRESS, 1);
    if (Wire.available())
    {
        byte id = Wire.read();
        Serial.print("  Part ID: 0x" + String(id, HEX));
        if (id == 0x11)
        {
            Serial.println(" ✓ (Correct)");
        }
        else
        {
            Serial.println(" ? (Unexpected)");
        }
    }
    else
    {
        Serial.println("  ✗ Not responding");
    }

    // MPU9050 - Read WHO_AM_I (register 0x75)
    Serial.println("\nMPU9050 (0x68):");
    Wire.beginTransmission(MPU9050_ADDRESS);
    Wire.write(0x75);
    Wire.endTransmission();
    Wire.requestFrom(MPU9050_ADDRESS, 1);
    if (Wire.available())
    {
        byte id = Wire.read();
        Serial.print("  WHO_AM_I: 0x" + String(id, HEX));
        if (id == 0x68 || id == 0x71)
        {
            Serial.println(" ✓ (MPU6050 compatible)");
        }
        else
        {
            Serial.println(" ? (Unexpected)");
        }
    }
    else
    {
        Serial.println("  ✗ Not responding");
    }

    Serial.println();
}

// ============================================================================
// Utility Functions
// ============================================================================

String readSerialString()
{
    String result = "";
    unsigned long timeout = millis() + 5000;

    while (millis() < timeout)
    {
        if (Serial.available())
        {
            char c = Serial.read();
            if (c == '\n' || c == '\r')
            {
                Serial.println();
                return result;
            }
            result += c;
            Serial.print(c);
        }
    }

    Serial.println("\nTimeout!");
    return result;
}
