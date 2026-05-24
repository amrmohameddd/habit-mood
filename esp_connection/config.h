#ifndef CONFIG_H
#define CONFIG_H

// ============================================================================
// WiFi Configuration
// ============================================================================
// Replace with your WiFi SSID and password
// Make sure your WiFi is 2.4GHz (not 5GHz)
#define SSID "khalifa"
#define PASSWORD "khalifa1234"

// ============================================================================
// Backend API Configuration
// ============================================================================
// SERVER_URL: Replace 'your_computer_ip' with your computer's local IP
//   - Windows: Run "ipconfig" in Command Prompt → look for "IPv4 Address"
//   - Mac/Linux: Run "ifconfig" in Terminal
//   - Example: "http://192.168.1.100:5000"
#define SERVER_URL "http://10.10.0.2:5000"
#define API_ENDPOINT "/api/sensor/readings"
#define API_KEY "55785fae3f469f4a987e7b2cb51391f47c5103a1fa357ce9b97bb96a13bc8b88" // Must match SENSOR_API_KEY in server/.env

// I2C Pin Configuration (ESP32 defaults)
#define I2C_SCL 22
#define I2C_SDA 21
#define I2C_FREQUENCY 400000 // Standard I2C frequency

// I2C Sensor Addresses
#define LM75_ADDRESS 0x48
#define MAX30100_ADDRESS 0x57
#define MPU9050_ADDRESS 0x68

// Timing Configuration
#define POLL_INTERVAL_MS 5000        // Real-time data upload interval
#define SUMMARY_INTERVAL_MS 60000    // Periodic summary interval
#define SENSOR_READ_INTERVAL_MS 1000 // Sensor read interval
#define MAX_READINGS_BUFFER 60       // Keep last 60 readings for summary

// Serial Configuration
#define SERIAL_BAUD 115200
#define DEBUG_OUTPUT true

// WiFi Reconnection
#define WIFI_CONNECT_TIMEOUT_MS 10000
#define WIFI_RECONNECT_INTERVAL_MS 5000
#define MAX_WIFI_RETRIES 5

// Sensor Configuration
#define STEP_THRESHOLD 0.5f // Acceleration threshold for step detection (m/s²)
#define ACCEL_SAMPLE_SIZE 3 // Samples to average

#endif // CONFIG_H
