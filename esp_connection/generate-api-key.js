#!/usr/bin/env node

const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

// Generate a random secure API key
const generateRandomApiKey = () => {
    return crypto.randomBytes(32).toString('hex');
};

// Generate the API key
const apiKey = generateRandomApiKey();

console.log('🔑 Generated Random Sensor API Key:');
console.log(`   ${apiKey}`);
console.log('');

// Update server/.env
const envPath = path.join(__dirname, 'server', '.env');
let envContent = '';

if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf-8');
    envContent = envContent.replace(
        /SENSOR_API_KEY=.*/,
        `SENSOR_API_KEY=${apiKey}`
    );
} else {
    console.warn('⚠️  server/.env not found. Creating with defaults...');
    envContent = `SENSOR_API_KEY=${apiKey}\nPORT=5000\nNODE_ENV=development\n`;
}

fs.writeFileSync(envPath, envContent);
console.log('✅ Updated server/.env');

// Update esp_connection/config.h
const configPath = path.join(__dirname, 'esp_connection', 'config.h');
if (fs.existsSync(configPath)) {
    let configContent = fs.readFileSync(configPath, 'utf-8');
    configContent = configContent.replace(
        /#define API_KEY ".*"/,
        `#define API_KEY "${apiKey}"`
    );
    fs.writeFileSync(configPath, configContent);
    console.log('✅ Updated esp_connection/config.h');
} else {
    console.warn('⚠️  esp_connection/config.h not found');
}

console.log('');
console.log('✨ Done! Both files now use the same API key.');
