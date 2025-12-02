#!/bin/bash
# Database Initialization Script for KalpShree CRM System
# This script automatically sets up the MySQL database

set -e

echo "=========================================="
echo "KalpShree CRM - Database Setup"
echo "=========================================="
echo ""

# Configuration
DB_NAME="CrmSystem"
DB_USER="root"
DB_PASS=""
DB_HOST="localhost"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if MySQL is installed
echo "Checking MySQL installation..."
if ! command -v mysql &> /dev/null; then
    echo -e "${RED}Error: MySQL is not installed.${NC}"
    echo "Please install MySQL first:"
    echo "  Ubuntu/Debian: sudo apt-get install mysql-server"
    echo "  macOS: brew install mysql"
    exit 1
fi
echo -e "${GREEN}✓ MySQL is installed${NC}"
echo ""

# Check if MySQL service is running
echo "Checking MySQL service..."
if ! mysqladmin ping -h"$DB_HOST" --silent 2>/dev/null; then
    echo -e "${YELLOW}MySQL service is not running. Attempting to start...${NC}"
    if command -v systemctl &> /dev/null; then
        sudo systemctl start mysql
    elif command -v service &> /dev/null; then
        sudo service mysql start
    else
        echo -e "${RED}Error: Cannot start MySQL service automatically.${NC}"
        echo "Please start MySQL manually and run this script again."
        exit 1
    fi
fi
echo -e "${GREEN}✓ MySQL service is running${NC}"
echo ""

# Get database directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
SQL_FILE="$SCRIPT_DIR/setup-database.sql"

# Check if SQL file exists
if [ ! -f "$SQL_FILE" ]; then
    echo -e "${RED}Error: Database setup file not found: $SQL_FILE${NC}"
    exit 1
fi

# Check if database already exists
echo "Checking if database exists..."
if mysql -h"$DB_HOST" -u"$DB_USER" -p"$DB_PASS" -e "USE $DB_NAME" 2>/dev/null; then
    echo -e "${YELLOW}Warning: Database '$DB_NAME' already exists.${NC}"
    read -p "Do you want to drop and recreate it? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Database setup cancelled."
        exit 0
    fi
fi

# Import database
echo ""
echo "Importing database from $SQL_FILE..."
if [ -z "$DB_PASS" ]; then
    mysql -h"$DB_HOST" -u"$DB_USER" < "$SQL_FILE"
else
    mysql -h"$DB_HOST" -u"$DB_USER" -p"$DB_PASS" < "$SQL_FILE"
fi

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Database imported successfully!${NC}"
else
    echo -e "${RED}Error: Failed to import database${NC}"
    exit 1
fi

# Verify database
echo ""
echo "Verifying database setup..."
TABLE_COUNT=$(mysql -h"$DB_HOST" -u"$DB_USER" -p"$DB_PASS" -D"$DB_NAME" -se "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = '$DB_NAME'")

echo -e "${GREEN}✓ Database '$DB_NAME' created with $TABLE_COUNT tables${NC}"
echo ""
echo "=========================================="
echo "Database Setup Complete!"
echo "=========================================="
echo ""
echo "Default Admin Credentials:"
echo "  Email: admin@crm.com"
echo "  Password: Admin@123"
echo ""
echo "Database Connection:"
echo "  Host: $DB_HOST"
echo "  Database: $DB_NAME"
echo "  User: $DB_USER"
echo "  Password: (empty)"
echo ""
