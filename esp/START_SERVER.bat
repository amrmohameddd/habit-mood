@echo off
REM ============================================================================
REM Habit-Mood Project - Quick Start Script (Windows)
REM ============================================================================
REM This script will start the backend server
REM You will need to upload the ESP32 sketch separately using Arduino IDE

echo.
echo ============================================================================
echo  Habit-Mood Project - Backend Server Start
echo ============================================================================
echo.
echo This script will start:
echo  1. Backend API Server (http://localhost:5000)
echo.
echo Note: You must upload the ESP32 firmware separately using Arduino IDE
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Download Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found
echo.

REM Get the parent directory (project root)
cd /d "%~dp0.."

REM Check if .env file exists in server directory
if not exist "server\.env" (
    echo ERROR: server\.env file not found
    echo Please create server\.env file using server\.env.example as template
    echo See SETUP_AND_RUN_GUIDE.md for detailed instructions
    pause
    exit /b 1
)

echo ============================================================================
echo Starting Backend Server...
echo ============================================================================
cd /d "%cd%\server"
echo Installing/updating dependencies...
call npm install

echo.
echo Starting server with npm start...
call npm start

pause
