#!/bin/bash

# ============================================================================
# Habit-Mood Project - Quick Start Script (macOS/Linux)
# ============================================================================
# This script will start the backend server and frontend development server
# You will need to upload the ESP32 sketch separately using Arduino IDE

echo ""
echo "============================================================================"
echo "  Habit-Mood Project - Quick Start"
echo "============================================================================"
echo ""
echo "This script will start:"
echo "  1. Backend API Server (http://localhost:5000)"
echo "  2. Frontend React App (http://localhost:5173)"
echo ""
echo "Note: You must upload the ESP32 firmware separately using Arduino IDE"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Download Node.js from: https://nodejs.org/"
    exit 1
fi

echo "Node.js found: $(node --version)"
echo ""

# Check if .env file exists in server directory
if [ ! -f "server/.env" ]; then
    echo "ERROR: server/.env file not found"
    echo "Please create server/.env file using server/.env.example as template"
    echo "See SETUP_AND_RUN_GUIDE.md for detailed instructions"
    exit 1
fi

echo "============================================================================"
echo "Starting Backend Server..."
echo "============================================================================"
cd server
echo "Installing/updating dependencies..."
npm install

echo ""
echo "Starting server with npm run dev..."
npm run dev

# If server fails to start, exit
if [ $? -ne 0 ]; then
    echo ""
    echo "WARNING: Server failed to start. Check error messages above."
    echo "Common issues:"
    echo "  - MongoDB connection (check MONGO_URI in server/.env)"
    echo "  - Port 5000 already in use"
    echo "  - Missing Node.js dependencies"
    echo ""
    exit 1
fi
