@echo off
REM ============================================================================
REM Habit-Mood Project - Frontend Quick Start Script (Windows)
REM ============================================================================
REM This script will start the frontend React development server

echo.
echo ============================================================================
echo  Habit-Mood Project - Frontend Start
echo ============================================================================
echo.
echo Starting React Frontend (http://localhost:5173)
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Download Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

REM Get the parent directory (project root)
cd /d "%~dp0.."

REM Navigate to client folder
cd /d "%cd%\client"

echo Installing/updating dependencies...
call npm install

echo.
echo Starting frontend with npm run dev...
call npm run dev

pause
