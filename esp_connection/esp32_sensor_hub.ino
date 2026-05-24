/*
  ESP32 Multi-Sensor Hub Firmware

  Reads from LM75 (Temperature), MAX30100 (Heart Rate + SpO2), and MPU9050 (Accelerometer)
  via I2C and sends data to backend API.

  Components:
  - LM75 Temperature Sensor (I2C 0x48)
  - MAX30100 Pulse Oximeter (I2C 0x57)
  - MPU9050 Motion Sensor (I2C 0x68)

  Features:
  - Real-time sensor polling every 1-2 seconds
  - HTTP POST to backend every 5-10 seconds
  - Periodic summary upload every 60 seconds
  - WiFi reconnection handling
  - Local data buffering during network outages
  - Serial debug output
*/

#include <WiFi.h>
#include <HTTPClient.h>
#include <Wire.h>
#include <ArduinoJson.h>
#include "config.h"

// ============================================================================
// DATA STRUCTURES
// ============================================================================

struct SensorData
{
    float temperature;       // Celsius
    int heartRate;           // BPM
    int spO2;                // Percentage
    int steps;               // Step count since last reading
    float accelX;            // m/s²
    float accelY;            // m/s²
    float accelZ;            // m/s²
    unsigned long timestamp; // Unix timestamp
};

struct SensorReadings
{
    unsigned long count;
    float tempSum;
    int hrSum;
    int spO2Sum;
    int totalSteps;
    float accelXSum;
    float accelYSum;
    float accelZSum;
};

// ============================================================================
// GLOBAL VARIABLES
// ============================================================================

// Sensor data buffer
SensorData sensorBuffer[MAX_READINGS_BUFFER];
int bufferIndex = 0;

// Timing variables
unsigned long lastSensorReadTime = 0;
unsigned long lastRealTimePostTime = 0;
unsigned long lastSummaryPostTime = 0;
unsigned long lastWiFiCheckTime = 0;
unsigned long lastWiFiReconnectTime = 0;
int wifiRetries = 0;

// WiFi status
bool wifiConnected = false;
int rssi = 0;

// Sensor state
bool sensorsInitialized = false;
bool lm75Found = false;
bool max30100Found = false;
bool mpu9050Found = false;

// Step counter
float lastAccelMagnitude = 0;
int stepCount = 0;

// ============================================================================
// SENSOR COMMUNICATION FUNCTIONS
// ============================================================================

/**
   LM75 Temperature Sensor - Read temperature
   Returns temperature in Celsius
*/
float readTemperature()
{
    Wire.beginTransmission(LM75_ADDRESS);
    Wire.write(0x00); // Temperature register
    Wire.endTransmission();

    Wire.requestFrom(LM75_ADDRESS, 2);
    if (Wire.available() >= 2)
    {
        byte msb = Wire.read();
        byte lsb = Wire.read();

        // Temperature is in the MSB, fractional part in upper nibble of LSB
        float temperature = msb + (lsb >> 4) * 0.0625f;
        return temperature;
    }

    debugPrint("[LM75] Failed to read temperature");
    return -999.0f;
}

/**
   MAX30100 Pulse Oximeter - Read heart rate
   Returns heart rate in BPM
*/
int readHeartRate()
{
    Wire.beginTransmission(MAX30100_ADDRESS);
    Wire.write(0x04); // Heart rate register
    Wire.endTransmission();

    Wire.requestFrom(MAX30100_ADDRESS, 1);
    if (Wire.available())
    {
        int heartRate = Wire.read();
        if (heartRate > 0 && heartRate < 250)
        {
            return heartRate;
        }
    }

    debugPrint("[MAX30100] Failed to read heart rate");
    return 0;
}

/**
   MAX30100 Pulse Oximeter - Read SpO2
   Returns oxygen saturation percentage
*/
int readSpO2()
{
    Wire.beginTransmission(MAX30100_ADDRESS);
    Wire.write(0x05); // SpO2 register
    Wire.endTransmission();

    Wire.requestFrom(MAX30100_ADDRESS, 1);
    if (Wire.available())
    {
        int spO2 = Wire.read();
        if (spO2 > 0 && spO2 <= 100)
        {
            return spO2;
        }
    }

    debugPrint("[MAX30100] Failed to read SpO2");
    return 0;
}

/**
   MPU9050 Motion Sensor - Read accelerometer data
   Returns acceleration in m/s² for X, Y, Z axes
   Note: Reads raw values and converts using typical sensitivity
*/
void readAccelerometer(float &x, float &y, float &z)
{
    Wire.beginTransmission(MPU9050_ADDRESS);
    Wire.write(0x3B); // Acceleration register start
    Wire.endTransmission();

    Wire.requestFrom(MPU9050_ADDRESS, 6); // Read 6 bytes (2 bytes per axis)
    if (Wire.available() >= 6)
    {
        int16_t rawX = (Wire.read() << 8) | Wire.read();
        int16_t rawY = (Wire.read() << 8) | Wire.read();
        int16_t rawZ = (Wire.read() << 8) | Wire.read();

        // Convert raw values to m/s² (16-bit, ±2g range, LSB: 16384 / 2g)
        // Calibration factor for ±2g range: 16384 LSB/g, g = 9.81 m/s²
        const float LSB_TO_G = 1.0f / 16384.0f;
        const float G_TO_MS2 = 9.81f;

        x = rawX * LSB_TO_G * G_TO_MS2;
        y = rawY * LSB_TO_G * G_TO_MS2;
        z = rawZ * LSB_TO_G * G_TO_MS2;
    }
    else
    {
        debugPrint("[MPU9050] Failed to read accelerometer");
        x = y = z = 0.0f;
    }
}

/**
   Calculate acceleration magnitude and detect steps
   Uses simple threshold-based step detection from vertical acceleration
*/
int calculateSteps(float x, float y, float z)
{
    // Calculate magnitude of acceleration vector
    float accelMagnitude = sqrt(x * x + y * y + z * z);

    // Detect step: change in acceleration crosses threshold
    float accelChange = abs(accelMagnitude - lastAccelMagnitude);

    int newSteps = 0;
    if (accelChange > STEP_THRESHOLD)
    {
        newSteps = 1;
        stepCount++;
    }

    lastAccelMagnitude = accelMagnitude;
    return newSteps;
}

// ============================================================================
// WIFI FUNCTIONS
// ============================================================================

/**
   Initialize WiFi connection
*/
void setupWiFi()
{
    debugPrint("[WiFi] Starting WiFi connection...");
    debugPrint("[WiFi] SSID: " + String(SSID));

    WiFi.mode(WIFI_STA);
    WiFi.begin(SSID, PASSWORD);

    // Wait for connection with timeout
    unsigned long wifiStartTime = millis();
    while (WiFi.status() != WL_CONNECTED &&
           (millis() - wifiStartTime) < WIFI_CONNECT_TIMEOUT_MS)
    {
        delay(100);
    }

    if (WiFi.status() == WL_CONNECTED)
    {
        wifiConnected = true;
        wifiRetries = 0;
        debugPrint("[WiFi] Connected! IP: " + WiFi.localIP().toString());
        debugPrint("[WiFi] RSSI: " + String(WiFi.RSSI()) + " dBm");
    }
    else
    {
        wifiConnected = false;
        debugPrint("[WiFi] Failed to connect. Status: " + String(WiFi.status()));
    }
}

/**
   Check WiFi connection and reconnect if needed
*/
void checkWiFiConnection()
{
    unsigned long currentTime = millis();

    // Check WiFi status every 5 seconds
    if ((currentTime - lastWiFiCheckTime) >= 5000)
    {
        lastWiFiCheckTime = currentTime;
        rssi = WiFi.RSSI();

        if (WiFi.status() == WL_CONNECTED)
        {
            if (!wifiConnected)
            {
                wifiConnected = true;
                wifiRetries = 0;
                debugPrint("[WiFi] Reconnected! IP: " + WiFi.localIP().toString());
            }
        }
        else
        {
            if (wifiConnected)
            {
                wifiConnected = false;
                debugPrint("[WiFi] Connection lost. Status: " + String(WiFi.status()));
            }

            // Try to reconnect if not connected
            if ((currentTime - lastWiFiReconnectTime) >= WIFI_RECONNECT_INTERVAL_MS &&
                wifiRetries < MAX_WIFI_RETRIES)
            {
                lastWiFiReconnectTime = currentTime;
                wifiRetries++;
                debugPrint("[WiFi] Reconnect attempt " + String(wifiRetries) + "/" + String(MAX_WIFI_RETRIES));
                WiFi.reconnect();
            }
        }
    }
}

// ============================================================================
// SENSOR INITIALIZATION
// ============================================================================

/**
   Initialize I2C bus
*/
void initializeI2C()
{
    debugPrint("[I2C] Initializing I2C bus...");
    Wire.begin(I2C_SDA, I2C_SCL, I2C_FREQUENCY);
    delay(100);
    debugPrint("[I2C] I2C bus initialized (SCL: " + String(I2C_SCL) +
               ", SDA: " + String(I2C_SDA) + ")");
}

/**
   Scan I2C bus for connected devices
*/
void scanI2CBus()
{
    debugPrint("[I2C] Scanning I2C bus for devices...");

    lm75Found = false;
    max30100Found = false;
    mpu9050Found = false;

    int deviceCount = 0;

    for (byte address = 1; address < 127; address++)
    {
        Wire.beginTransmission(address);
        byte error = Wire.endTransmission();

        if (error == 0)
        {
            debugPrint("[I2C] Device found at 0x" + String(address, HEX));
            deviceCount++;

            // Identify sensors
            if (address == LM75_ADDRESS)
            {
                lm75Found = true;
                debugPrint("[I2C] -> LM75 Temperature Sensor");
            }
            else if (address == MAX30100_ADDRESS)
            {
                max30100Found = true;
                debugPrint("[I2C] -> MAX30100 Pulse Oximeter");
            }
            else if (address == MPU9050_ADDRESS)
            {
                mpu9050Found = true;
                debugPrint("[I2C] -> MPU9050 Motion Sensor");
            }
        }
    }

    debugPrint("[I2C] Total devices found: " + String(deviceCount));
}

/**
   Initialize MPU9050 sensor
*/
void initializeMPU9050()
{
    if (!mpu9050Found)
    {
        debugPrint("[MPU9050] Sensor not found!");
        return;
    }

    // Set power management: wake up from sleep
    Wire.beginTransmission(MPU9050_ADDRESS);
    Wire.write(0x6B); // PWR_MGMT_1 register
    Wire.write(0x00); // Wake up
    Wire.endTransmission();

    delay(100);

    // Set accelerometer configuration (±2g range)
    Wire.beginTransmission(MPU9050_ADDRESS);
    Wire.write(0x1C); // ACCEL_CONFIG register
    Wire.write(0x00); // ±2g range
    Wire.endTransmission();

    debugPrint("[MPU9050] Initialized successfully");
}

/**
   Initialize all sensors
*/
void initializeSensors()
{
    debugPrint("[Sensors] Initializing sensors...");

    initializeI2C();
    delay(200);

    scanI2CBus();
    delay(200);

    if (lm75Found)
    {
        debugPrint("[LM75] Temperature sensor ready");
    }
    else
    {
        debugPrint("[LM75] Temperature sensor NOT FOUND");
    }

    if (max30100Found)
    {
        debugPrint("[MAX30100] Pulse oximeter ready");
    }
    else
    {
        debugPrint("[MAX30100] Pulse oximeter NOT FOUND");
    }

    initializeMPU9050();

    sensorsInitialized = true;
    debugPrint("[Sensors] Initialization complete");
}

// ============================================================================
// DATA READING AND BUFFERING
// ============================================================================

/**
   Read all sensors and store in buffer
*/
void readAllSensors()
{
    unsigned long currentTime = millis();

    if ((currentTime - lastSensorReadTime) < SENSOR_READ_INTERVAL_MS)
    {
        return;
    }

    lastSensorReadTime = currentTime;

    SensorData currentReading;

    // Read all sensors
    currentReading.temperature = lm75Found ? readTemperature() : 0.0f;
    currentReading.heartRate = max30100Found ? readHeartRate() : 0;
    currentReading.spO2 = max30100Found ? readSpO2() : 0;

    float accelX, accelY, accelZ;
    readAccelerometer(accelX, accelY, accelZ);
    currentReading.accelX = accelX;
    currentReading.accelY = accelY;
    currentReading.accelZ = accelZ;

    currentReading.steps = calculateSteps(accelX, accelY, accelZ);
    currentReading.timestamp = getUnixTimestamp();

    // Store in circular buffer
    sensorBuffer[bufferIndex] = currentReading;
    bufferIndex = (bufferIndex + 1) % MAX_READINGS_BUFFER;

    // Print to serial
    if (DEBUG_OUTPUT)
    {
        debugPrint("[Sensors] T:" + String(currentReading.temperature, 1) + "°C " +
                   "HR:" + String(currentReading.heartRate) + "bpm " +
                   "SpO2:" + String(currentReading.spO2) + "% " +
                   "A:" + String(currentReading.accelX, 2) + "," +
                   String(currentReading.accelY, 2) + "," +
                   String(currentReading.accelZ, 2) + " " +
                   "Steps:" + String(stepCount));
    }
}

/**
   Calculate summary statistics from buffered readings
*/
SensorReadings calculateSummary()
{
    SensorReadings summary = {0, 0, 0, 0, 0, 0, 0, 0};

    for (int i = 0; i < MAX_READINGS_BUFFER; i++)
    {
        if (sensorBuffer[i].timestamp > 0)
        {
            summary.count++;
            summary.tempSum += sensorBuffer[i].temperature;
            summary.hrSum += sensorBuffer[i].heartRate;
            summary.spO2Sum += sensorBuffer[i].spO2;
            summary.totalSteps += sensorBuffer[i].steps;
            summary.accelXSum += sensorBuffer[i].accelX;
            summary.accelYSum += sensorBuffer[i].accelY;
            summary.accelZSum += sensorBuffer[i].accelZ;
        }
    }

    return summary;
}

// ============================================================================
// API COMMUNICATION FUNCTIONS
// ============================================================================

/**
   Post real-time sensor data to backend
*/
bool postRealTimeData(const SensorData &data)
{
    if (!wifiConnected)
    {
        debugPrint("[API] Not connected to WiFi, skipping POST");
        return false;
    }

    HTTPClient http;

    // Build full URL
    String url = String(SERVER_URL) + String(API_ENDPOINT);

    // Prepare JSON payload
    StaticJsonDocument<256> jsonDoc;
    jsonDoc["temperature"] = data.temperature;
    jsonDoc["heartRate"] = data.heartRate;
    jsonDoc["spO2"] = data.spO2;
    jsonDoc["steps"] = stepCount;
    jsonDoc["accelX"] = data.accelX;
    jsonDoc["accelY"] = data.accelY;
    jsonDoc["accelZ"] = data.accelZ;
    jsonDoc["timestamp"] = data.timestamp;

    String jsonString;
    serializeJson(jsonDoc, jsonString);

    // Send HTTP POST
    http.begin(url);
    http.addHeader("Content-Type", "application/json");
    http.addHeader("X-API-Key", API_KEY);

    int httpCode = http.POST(jsonString);
    bool success = false;

    if (httpCode > 0)
    {
        if (httpCode == HTTP_CODE_OK || httpCode == HTTP_CODE_CREATED)
        {
            debugPrint("[API] Real-time data posted successfully (HTTP " + String(httpCode) + ")");
            success = true;
        }
        else
        {
            debugPrint("[API] POST failed with HTTP code: " + String(httpCode));
        }
    }
    else
    {
        debugPrint("[API] POST request failed: " + http.errorToString(httpCode));
    }

    http.end();
    return success;
}

/**
   Post summary statistics to backend
*/
bool postPeriodicSummary()
{
    if (!wifiConnected)
    {
        debugPrint("[API] Not connected to WiFi, skipping summary POST");
        return false;
    }

    SensorReadings summary = calculateSummary();

    if (summary.count == 0)
    {
        debugPrint("[API] No readings to summarize");
        return false;
    }

    HTTPClient http;
    String url = String(SERVER_URL) + "/api/sensor/summary";

    // Prepare JSON payload with averages
    StaticJsonDocument<256> jsonDoc;
    jsonDoc["avgTemperature"] = summary.tempSum / summary.count;
    jsonDoc["avgHeartRate"] = summary.hrSum / summary.count;
    jsonDoc["avgSpO2"] = summary.spO2Sum / summary.count;
    jsonDoc["totalSteps"] = summary.totalSteps;
    jsonDoc["avgAccelX"] = summary.accelXSum / summary.count;
    jsonDoc["avgAccelY"] = summary.accelYSum / summary.count;
    jsonDoc["avgAccelZ"] = summary.accelZSum / summary.count;
    jsonDoc["readingCount"] = summary.count;
    jsonDoc["timestamp"] = getUnixTimestamp();

    String jsonString;
    serializeJson(jsonDoc, jsonString);

    // Send HTTP POST
    http.begin(url);
    http.addHeader("Content-Type", "application/json");
    http.addHeader("X-API-Key", API_KEY);

    int httpCode = http.POST(jsonString);
    bool success = false;

    if (httpCode > 0)
    {
        if (httpCode == HTTP_CODE_OK || httpCode == HTTP_CODE_CREATED)
        {
            debugPrint("[API] Summary posted successfully (HTTP " + String(httpCode) +
                       ", " + String(summary.count) + " readings)");
            success = true;
        }
        else
        {
            debugPrint("[API] Summary POST failed with HTTP code: " + String(httpCode));
        }
    }
    else
    {
        debugPrint("[API] Summary POST request failed: " + http.errorToString(httpCode));
    }

    http.end();
    return success;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
   Get current Unix timestamp (requires NTP sync)
   In production, synchronize time with NTP server
*/
unsigned long getUnixTimestamp()
{
    // This is a placeholder - implement NTP sync in production
    // For now, return milliseconds since boot
    return millis() / 1000;
}

/**
   Debug print with timestamp
*/
void debugPrint(String message)
{
    if (DEBUG_OUTPUT)
    {
        unsigned long timeMs = millis();
        unsigned long seconds = timeMs / 1000;
        unsigned long ms = timeMs % 1000;

        Serial.print("[");
        Serial.print(seconds);
        Serial.print(".");
        if (ms < 100)
            Serial.print("0");
        if (ms < 10)
            Serial.print("0");
        Serial.print(ms);
        Serial.print("] ");
        Serial.println(message);
    }
}

/**
   Print system status to serial
*/
void printSystemStatus()
{
    Serial.println("\n========================================");
    Serial.println("       ESP32 SENSOR HUB STATUS          ");
    Serial.println("========================================");

    Serial.print("WiFi Connection: ");
    Serial.println(wifiConnected ? "CONNECTED" : "DISCONNECTED");

    if (wifiConnected)
    {
        Serial.print("IP Address: ");
        Serial.println(WiFi.localIP());
        Serial.print("Signal Strength: ");
        Serial.print(WiFi.RSSI());
        Serial.println(" dBm");
    }

    Serial.println("\nSensor Status:");
    Serial.print("  LM75 (Temperature): ");
    Serial.println(lm75Found ? "FOUND" : "NOT FOUND");
    Serial.print("  MAX30100 (Heart Rate/SpO2): ");
    Serial.println(max30100Found ? "FOUND" : "NOT FOUND");
    Serial.print("  MPU9050 (Accelerometer): ");
    Serial.println(mpu9050Found ? "FOUND" : "NOT FOUND");

    Serial.println("\nTiming (seconds):");
    Serial.print("  Sensor Read Interval: ");
    Serial.println(SENSOR_READ_INTERVAL_MS / 1000);
    Serial.print("  Real-time Upload Interval: ");
    Serial.println(POLL_INTERVAL_MS / 1000);
    Serial.print("  Summary Upload Interval: ");
    Serial.println(SUMMARY_INTERVAL_MS / 1000);

    Serial.println("\nBuffer Status:");
    Serial.print("  Buffered Readings: ");
    Serial.println(MAX_READINGS_BUFFER);
    Serial.print("  Current Buffer Index: ");
    Serial.println(bufferIndex);

    Serial.println("========================================\n");
}

// ============================================================================
// SETUP
// ============================================================================

void setup()
{
    // Initialize Serial
    Serial.begin(SERIAL_BAUD);
    delay(1000); // Wait for serial to initialize

    Serial.println("\n\n=====================================");
    Serial.println("    ESP32 SENSOR HUB STARTING");
    Serial.println("=====================================\n");

    debugPrint("Board: ESP32");
    debugPrint("Firmware Version: 1.0.0");
    debugPrint("Build Time: " + String(__DATE__) + " " + String(__TIME__));

    // Initialize sensors
    initializeSensors();
    delay(500);

    // Initialize WiFi
    setupWiFi();
    delay(500);

    // Print status
    delay(1000);
    printSystemStatus();

    debugPrint("Setup complete. Entering main loop...");
}

// ============================================================================
// MAIN LOOP
// ============================================================================

void loop()
{
    unsigned long currentTime = millis();

    // Check WiFi connection
    checkWiFiConnection();

    // Read sensors every SENSOR_READ_INTERVAL_MS
    readAllSensors();

    // Post real-time data every POLL_INTERVAL_MS
    if ((currentTime - lastRealTimePostTime) >= POLL_INTERVAL_MS)
    {
        lastRealTimePostTime = currentTime;

        // Get the most recent reading
        int lastIndex = (bufferIndex - 1 + MAX_READINGS_BUFFER) % MAX_READINGS_BUFFER;
        if (sensorBuffer[lastIndex].timestamp > 0)
        {
            postRealTimeData(sensorBuffer[lastIndex]);
        }
    }

    // Post summary every SUMMARY_INTERVAL_MS
    if ((currentTime - lastSummaryPostTime) >= SUMMARY_INTERVAL_MS)
    {
        lastSummaryPostTime = currentTime;
        postPeriodicSummary();
    }

    // Small delay to prevent watchdog issues
    delay(10);
}
