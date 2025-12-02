# Database Setup for KalpShree CRM System

This directory contains the complete database schema and initialization scripts for the CRM system.

## Quick Start

### Linux/Mac
```bash
cd database
chmod +x init-database.sh
./init-database.sh
```

### Windows (PowerShell)
```powershell
cd database
.\init-database.ps1
```

## Files

- **setup-database.sql** - Complete database schema with all tables, relationships, and seed data
- **init-database.sh** - Automated setup script for Linux/Mac
- **init-database.ps1** - Automated setup script for Windows

## What's Included

The database setup includes:

### Tables
- Users, Clients, Meetings, Notes, Action Plans
- Schedules, Reminders, Employees, Departments
- Roles, Permissions, File Uploads
- Countries, States, Cities
- Client Types, Meeting Types

### Seed Data
- **Admin User**: email: `admin@crm.com`, password: `Admin@123`
- **Departments**: Investment Advisory, Wealth Management, Research, Operations, Compliance, HR
- **Roles & Permissions**: Complete RBAC system
- **Locations**: India with states (Gujarat, Maharashtra, etc.) and cities
- **Client Types**: New, Existing, Associate
- **Meeting Types**: Business, Follow-up, Sales, Consultation

## Manual Setup

If you prefer to set up manually:

```bash
mysql -u root -p < setup-database.sql
```

## Database Configuration

Default connection settings:
- **Host**: localhost
- **Database**: CrmSystem
- **User**: root
- **Password**: (configure in backend/appsettings.json)

## Troubleshooting

### MySQL not found
Install MySQL:
- Ubuntu/Debian: `sudo apt-get install mysql-server`
- macOS: `brew install mysql`
- Windows: Download from https://dev.mysql.com/downloads/installer/

### Permission denied
Make script executable:
```bash
chmod +x init-database.sh
```

### Database already exists
The script will prompt you to drop and recreate the database if it already exists.
