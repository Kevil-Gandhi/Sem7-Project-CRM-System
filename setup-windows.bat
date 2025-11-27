@echo off
echo ========================================
echo    CRM System Setup for Windows
echo ========================================
echo.

:: Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    echo Minimum version required: 18.x
    pause
    exit /b 1
)

:: Check if .NET is installed
dotnet --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: .NET 8.0 is not installed!
    echo Please download and install .NET 8.0 from: https://dotnet.microsoft.com/download
    pause
    exit /b 1
)

:: Check if MySQL is installed
mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: MySQL is not installed!
    echo Please download and install MySQL from: https://dev.mysql.com/downloads/mysql/
    echo Make sure to note down your root password during installation
    pause
    exit /b 1
)

echo ✅ All prerequisites are installed!
echo.

:: Get MySQL credentials
set /p MYSQL_USER="Enter MySQL username (default: root): "
if "%MYSQL_USER%"=="" set MYSQL_USER=root

set /p MYSQL_PASSWORD="Enter MySQL password: "
if "%MYSQL_PASSWORD%"=="" (
    echo ERROR: MySQL password is required!
    pause
    exit /b 1
)

set /p MYSQL_PORT="Enter MySQL port (default: 3306): "
if "%MYSQL_PORT%"=="" set MYSQL_PORT=3306

echo.
echo 🔧 Setting up database...

:: Create database and tables
mysql -u %MYSQL_USER% -p%MYSQL_PASSWORD% -P %MYSQL_PORT% < database-setup.sql
if %errorlevel% neq 0 (
    echo ERROR: Failed to setup database!
    echo Please check your MySQL credentials and try again.
    pause
    exit /b 1
)

echo ✅ Database setup completed!
echo.

:: Update backend connection string
echo 🔧 Configuring backend...
cd backend
if not exist appsettings.json (
    echo ERROR: Backend appsettings.json not found!
    pause
    exit /b 1
)

:: Create backup of original appsettings.json
copy appsettings.json appsettings.json.backup >nul

:: Update connection string using PowerShell
powershell -Command "(Get-Content appsettings.json) -replace 'Server=localhost;Database=CrmSystem;User=root;Password=.*?;', 'Server=localhost;Database=CrmSystem;User=%MYSQL_USER%;Password=%MYSQL_PASSWORD%;Port=%MYSQL_PORT%;' | Set-Content appsettings.json"

echo ✅ Backend configuration updated!
echo.

:: Install backend dependencies and build
echo 🔧 Installing backend dependencies...
dotnet restore
if %errorlevel% neq 0 (
    echo ERROR: Failed to restore backend dependencies!
    pause
    exit /b 1
)

dotnet build
if %errorlevel% neq 0 (
    echo ERROR: Failed to build backend!
    pause
    exit /b 1
)

echo ✅ Backend setup completed!
echo.

:: Setup frontend
echo 🔧 Setting up frontend...
cd ..\frontend

:: Install frontend dependencies
echo Installing frontend dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies!
    pause
    exit /b 1
)

echo ✅ Frontend setup completed!
echo.

:: Create start scripts
echo 🔧 Creating start scripts...
cd ..

:: Create backend start script
echo @echo off > start-backend.bat
echo echo Starting CRM Backend... >> start-backend.bat
echo cd backend >> start-backend.bat
echo dotnet run >> start-backend.bat

:: Create frontend start script
echo @echo off > start-frontend.bat
echo echo Starting CRM Frontend... >> start-frontend.bat
echo cd frontend >> start-frontend.bat
echo npm run dev >> start-frontend.bat

:: Create combined start script
echo @echo off > start-crm.bat
echo echo ======================================== >> start-crm.bat
echo echo    Starting CRM System >> start-crm.bat
echo echo ======================================== >> start-crm.bat
echo echo. >> start-crm.bat
echo echo Starting Backend... >> start-crm.bat
echo start "CRM Backend" cmd /k "cd backend && dotnet run" >> start-crm.bat
echo timeout /t 10 /nobreak ^>nul >> start-crm.bat
echo echo Starting Frontend... >> start-crm.bat
echo start "CRM Frontend" cmd /k "cd frontend && npm run dev" >> start-crm.bat
echo echo. >> start-crm.bat
echo echo ✅ CRM System is starting! >> start-crm.bat
echo echo Backend will be available at: http://localhost:5000 >> start-crm.bat
echo echo Frontend will be available at: http://localhost:3000 >> start-crm.bat
echo echo. >> start-crm.bat
echo echo Press any key to exit... >> start-crm.bat
echo pause ^>nul >> start-crm.bat

echo.
echo ========================================
echo    🎉 SETUP COMPLETED SUCCESSFULLY!
echo ========================================
echo.
echo Your CRM system is now ready to use!
echo.
echo 🚀 To start the system:
echo    Double-click: start-crm.bat
echo.
echo 🔧 To start components separately:
echo    Backend only: start-backend.bat
echo    Frontend only: start-frontend.bat
echo.
echo 🌐 Access URLs:
echo    Frontend: http://localhost:3000
echo    Backend API: http://localhost:5000
echo.
echo 👤 Default Login:
echo    Email: admin@crm.com
echo    Password: 8466
echo.
echo 📁 Project Structure:
echo    /backend - .NET Core API
echo    /frontend - React Application
echo    /database-setup.sql - Database Schema
echo.
echo Press any key to exit...
pause >nul
