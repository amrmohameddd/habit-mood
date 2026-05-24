// SENSOR DASHBOARD - MOCK DATA IMPLEMENTATION
// Use this file to test the dashboard without a real backend
// 
// Instructions:
// 1. Temporarily replace src/services/sensorService.js with this content for testing
// 2. Run npm run dev
// 3. Navigate to /sensor-dashboard
// 4. After testing, restore the original sensorService.js

import { fetchClient } from "./fetchClient";

// Generate mock data with realistic variations
const generateMockReading = () => {
  const now = new Date();
  
  // Generate reading with some variance
  const temperature = 22 + (Math.sin(now.getTime() / 30000) * 3); // Varies 19-25°C
  const heartRate = 70 + (Math.sin(now.getTime() / 20000) * 20); // Varies 50-90 BPM
  const spo2 = 97 + (Math.random() * 2.5); // Varies 97-99.5%
  const steps = 1000 + Math.floor(Math.random() * 9000); // Varies 1000-10000
  
  return {
    temperature: parseFloat(temperature.toFixed(1)),
    heartRate: parseFloat(heartRate.toFixed(1)),
    spo2: parseFloat(spo2.toFixed(1)),
    steps: Math.floor(steps)
  };
};

// Try real API first, fall back to mock if it fails
export const getLatestReading = async () => {
  try {
    // Try to use real API
    const data = await fetchClient("/sensor/latest");
    return data;
  } catch (error) {
    console.warn("Real API failed, using mock data:", error.message);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return generateMockReading();
  }
};

export const getReadingHistory = async (period = "24h") => {
  try {
    // Try to use real API
    const data = await fetchClient(`/sensor/history?period=${period}`);
    return data;
  } catch (error) {
    console.warn("Real API failed, using mock history:", error.message);
    return generateMockHistory(60); // Default to 60 minutes
  }
};

export const getReadingHistoryByMinutes = async (minutes = 60) => {
  try {
    // Try to use real API
    const data = await fetchClient(`/sensor/history?minutes=${minutes}`);
    return data;
  } catch (error) {
    console.warn("Real API failed, using mock history:", error.message);
    return generateMockHistory(minutes);
  }
};

// Generate mock history with realistic variations
const generateMockHistory = (minutes = 60) => {
  const data = [];
  const now = new Date();
  
  // Generate data points every 5 minutes
  const interval = 5; // minutes
  const dataPoints = Math.floor(minutes / interval);
  
  for (let i = dataPoints; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - (i * interval * 60000));
    const timeProgress = i / dataPoints;
    
    // Add some realistic patterns
    const temperature = 22 + Math.sin(timeProgress * Math.PI * 2) * 2 + (Math.random() - 0.5) * 0.5;
    const heartRate = 70 + Math.sin(timeProgress * Math.PI * 1.5) * 15 + (Math.random() - 0.5) * 3;
    const spo2 = 97 + Math.random() * 2.5 + (Math.random() - 0.5) * 0.2;
    const steps = Math.floor(1000 + Math.random() * 9000 + Math.sin(timeProgress * Math.PI) * 2000);
    
    data.push({
      timestamp: timestamp.toISOString(),
      temperature: parseFloat(temperature.toFixed(1)),
      heartRate: parseFloat(heartRate.toFixed(1)),
      spo2: parseFloat(spo2.toFixed(1)),
      steps: Math.max(0, steps)
    });
  }
  
  return { data };
};

// Example: How to use mock data directly
/*
// For testing in browser console:

import * as sensorService from './services/sensorService.js';

// Get latest reading
const latest = await sensorService.getLatestReading();
console.log('Latest:', latest);
// Output: { temperature: 24.3, heartRate: 78, spo2: 98.2, steps: 5420 }

// Get history
const history = await sensorService.getReadingHistoryByMinutes(60);
console.log('History:', history);
// Output: { data: [{timestamp, temperature, heartRate, spo2, steps}, ...] }

// Simulate sensor not connected
console.log('Mock data generated successfully!');
*/

// TESTING SCENARIOS:
// 1. Normal operation: All sensors return valid data
// 2. Connection lost: getLatestReading() throws error → shows disconnected state
// 3. Partial data: Some fields missing → shows N/A or 0
// 4. Sensor values out of range:
//    - Temperature < 15°C or > 35°C → warning
//    - Heart Rate < 40 or > 120 → warning
//    - SpO2 < 95% → warning
//    - Steps always green

// PERFORMANCE TESTING:
// - Check Network tab for API calls every 5 seconds
// - Verify charts update smoothly
// - Check memory usage with DevTools
// - Test responsiveness on different screen sizes

console.log('💡 Using mock data for testing. Replace with real API endpoint when ready.');
