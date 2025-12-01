@echo off
echo ========================================
echo MySQL Database Setup for Job Seeker Platform
echo ========================================
echo.

echo Step 1: Creating database...
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS job_seeker_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to create database!
    echo Please check:
    echo 1. MySQL is installed and running
    echo 2. You entered the correct password
    echo 3. MySQL is in your system PATH
    pause
    exit /b 1
)

echo Database created successfully!
echo.

echo Step 2: Importing schema...
mysql -u root -p job_seeker_db < database\schema-mysql.sql

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to import schema!
    pause
    exit /b 1
)

echo Schema imported successfully!
echo.

echo Step 3: Verifying tables...
mysql -u root -p job_seeker_db -e "SHOW TABLES;"

echo.
echo ========================================
echo Setup Complete! ✅
echo ========================================
echo.
echo You can now:
echo 1. Start the backend: cd backend && npm start
echo 2. Start the frontend: cd frontend && npm start
echo 3. Open http://localhost:3000
echo.
pause
