#!/bin/bash

# ============================================================================
# Habit-Mood Project - Frontend Quick Start Script (macOS/Linux)
# ============================================================================
# This script will start the frontend React development server

echo ""
echo "============================================================================"
echo "  Habit-Mood Project - Frontend Start"
echo "============================================================================"
echo ""
echo "Starting React Frontend (http://localhost:5173)"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Download Node.js from: https://nodejs.org/"
    exit 1
fi

cd client
echo "Installing/updating dependencies..."
npm install

echo ""
echo "Starting frontend with npm run dev..."
npm run dev
