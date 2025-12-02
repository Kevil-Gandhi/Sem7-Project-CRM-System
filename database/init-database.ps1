# Database Initialization Script for KalpShree CRM System (Windows)
# This script automatically sets up the MySQL database

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "KalpShree CRM - Database Setup" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Configuration
$DB_NAME = "CrmSystem"
$DB_USER = "root"
$DB_PASS = ""
$DB_HOST = "localhost"

# Check if MySQL is installed
Write-Host "Checking MySQL installation..." -ForegroundColor Yellow
$mysqlPath = Get-Command mysql -ErrorAction SilentlyContinue
if (-not $mysqlPath) {
    Write-Host "Error: MySQL is not installed." -ForegroundColor Red
    Write-Host "Please install MySQL first from: https://dev.mysql.com/downloads/installer/"
    exit 1
}
Write-Host "✓ MySQL is installed" -ForegroundColor Green
Write-Host ""

# Check if MySQL service is running
Write-Host "Checking MySQL service..." -ForegroundColor Yellow
$mysqlService = Get-Service -Name "MySQL*" -ErrorAction SilentlyContinue | Where-Object {$_.Status -eq 'Running'}
if (-not $mysqlService) {
    Write-Host "MySQL service is not running. Attempting to start..." -ForegroundColor Yellow
    $mysqlService = Get-Service -Name "MySQL*" -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($mysqlService) {
        Start-Service $mysqlService.Name
        Write-Host "✓ MySQL service started" -ForegroundColor Green
    } else {
        Write-Host "Error: Cannot find MySQL service." -ForegroundColor Red
        Write-Host "Please start MySQL manually and run this script again."
        exit 1
    }
} else {
    Write-Host "✓ MySQL service is running" -ForegroundColor Green
}
Write-Host ""

# Get database directory
$SCRIPT_DIR = Split-Path -Parent $MyInvocation.MyCommand.Path
$SQL_FILE = Join-Path $SCRIPT_DIR "setup-database.sql"

# Check if SQL file exists
if (-not (Test-Path $SQL_FILE)) {
    Write-Host "Error: Database setup file not found: $SQL_FILE" -ForegroundColor Red
    exit 1
}

# Check if database already exists
Write-Host "Checking if database exists..." -ForegroundColor Yellow
$dbExists = $false
try {
    if ($DB_PASS) {
        $result = mysql -h $DB_HOST -u $DB_USER -p$DB_PASS -e "USE $DB_NAME" 2>&1
    } else {
        $result = mysql -h $DB_HOST -u $DB_USER -e "USE $DB_NAME" 2>&1
    }
    if ($LASTEXITCODE -eq 0) {
        $dbExists = $true
    }
} catch {
    $dbExists = $false
}

if ($dbExists) {
    Write-Host "Warning: Database '$DB_NAME' already exists." -ForegroundColor Yellow
    $response = Read-Host "Do you want to drop and recreate it? (y/N)"
    if ($response -ne 'y' -and $response -ne 'Y') {
        Write-Host "Database setup cancelled."
        exit 0
    }
}

# Import database
Write-Host ""
Write-Host "Importing database from $SQL_FILE..." -ForegroundColor Yellow
try {
    if ($DB_PASS) {
        Get-Content $SQL_FILE | mysql -h $DB_HOST -u $DB_USER -p$DB_PASS
    } else {
        Get-Content $SQL_FILE | mysql -h $DB_HOST -u $DB_USER
    }
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Database imported successfully!" -ForegroundColor Green
    } else {
        Write-Host "Error: Failed to import database" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "Error: Failed to import database - $_" -ForegroundColor Red
    exit 1
}

# Verify database
Write-Host ""
Write-Host "Verifying database setup..." -ForegroundColor Yellow
if ($DB_PASS) {
    $tableCount = mysql -h $DB_HOST -u $DB_USER -p$DB_PASS -D $DB_NAME -se "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = '$DB_NAME'"
} else {
    $tableCount = mysql -h $DB_HOST -u $DB_USER -D $DB_NAME -se "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = '$DB_NAME'"
}

Write-Host "✓ Database '$DB_NAME' created with $tableCount tables" -ForegroundColor Green
Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "Database Setup Complete!" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Default Admin Credentials:"
Write-Host "  Email: admin@crm.com"
Write-Host "  Password: Admin@123"
Write-Host ""
Write-Host "Database Connection:"
Write-Host "  Host: $DB_HOST"
Write-Host "  Database: $DB_NAME"
Write-Host "  User: $DB_USER"
Write-Host "  Password: (empty)"
Write-Host ""
