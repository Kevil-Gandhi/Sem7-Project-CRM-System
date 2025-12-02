# Troubleshooting Guide

Common issues and their solutions for the KalpShree CRM System.

## Database Issues

### 1. MySQL Not Found
**Error**: `mysql: command not found` or `MySQL is not installed`

**Solution**:
- **Ubuntu/Debian**: `sudo apt-get install mysql-server`
- **macOS**: `brew install mysql`
- **Windows**: Download from https://dev.mysql.com/downloads/installer/

### 2. MySQL Service Not Running
**Error**: `Can't connect to MySQL server`

**Solution**:
- **Linux**: `sudo systemctl start mysql` or `sudo service mysql start`
- **macOS**: `brew services start mysql`
- **Windows**: Start "MySQL" service from Services app

### 3. Access Denied for User
**Error**: `Access denied for user 'root'@'localhost'`

**Solution**:
1. Update password in `backend/appsettings.json`
2. Or reset MySQL root password:
```bash
sudo mysql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'your_password';
FLUSH PRIVILEGES;
```

### 4. Database Already Exists
**Error**: `Database 'CrmSystem' already exists`

**Solution**:
The init script will prompt you to drop and recreate. Or manually:
```bash
mysql -u root -p -e "DROP DATABASE CrmSystem;"
./database/init-database.sh
```

## Backend Issues

### 1. .NET SDK Not Found
**Error**: `dotnet: command not found`

**Solution**:
Download and install .NET 8 SDK from:
https://dotnet.microsoft.com/download/dotnet/8.0

### 2. Port 5000 Already in Use
**Error**: `Address already in use`

**Solution**:
Edit `backend/Properties/launchSettings.json` and change the port:
```json
"applicationUrl": "http://localhost:5001"
```

### 3. Migration Pending
**Error**: `Pending model changes`

**Solution**:
```bash
cd backend
dotnet ef database update
```

### 4. Package Restore Failed
**Error**: `Unable to restore packages`

**Solution**:
```bash
cd backend
dotnet clean
dotnet restore
```

## Frontend Issues

### 1. Node.js Not Found
**Error**: `node: command not found`

**Solution**:
Download and install Node.js 18+ from:
https://nodejs.org/

### 2. npm Install Fails
**Error**: `npm ERR! code ERESOLVE`

**Solution**:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### 3. Port 3000 Already in Use
**Error**: `Port 3000 is already in use`

**Solution**:
```bash
PORT=3001 npm start
```

### 4. API Connection Error
**Error**: `Network Error` or `Failed to fetch`

**Solution**:
1. Ensure backend is running on port 5000
2. Check `frontend/src/services/api.ts` for correct API URL
3. Disable browser CORS extensions temporarily

## Email Issues

### 1. Emails Not Sending
**Problem**: Emails not being sent

**Solution**:
1. Check `appsettings.json` Email configuration
2. For development, set `"Mode": "Development"` (logs to console)
3. For production, verify SMTP credentials

### 2. SMTP Authentication Failed
**Error**: `SMTP authentication error`

**Solution**:
1. Verify SMTP username and password
2. Enable "Less secure app access" for Gmail
3. Use app-specific password for Gmail

## Permission Issues

### 1. Permission Denied (Linux/Mac)
**Error**: `Permission denied` when running scripts

**Solution**:
```bash
chmod +x database/init-database.sh
chmod +x backend/start-backend.sh
```

### 2. Execution Policy (Windows)
**Error**: `cannot be loaded because running scripts is disabled`

**Solution**:
Run PowerShell as Administrator:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Build Issues

### 1. Backend Build Failed
**Error**: Build errors in .NET project

**Solution**:
```bash
cd backend
dotnet clean
dotnet restore
dotnet build
```

### 2. Frontend Build Failed
**Error**: TypeScript or React build errors

**Solution**:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run build
```

## Runtime Issues

### 1. 404 Not Found on API Calls
**Problem**: API endpoints returning 404

**Solution**:
1. Ensure backend is running
2. Check API base URL in frontend
3. Verify controller routes in backend

### 2. CORS Error
**Error**: `CORS policy: No 'Access-Control-Allow-Origin' header`

**Solution**:
Backend `Program.cs` should have CORS configured (already included)

### 3. JWT Token Invalid
**Error**: `Unauthorized` or `Invalid token`

**Solution**:
1. Clear browser localStorage
2. Login again
3. Check JWT secret key in `appsettings.json`

## Performance Issues

### 1. Slow Database Queries
**Problem**: Queries taking too long

**Solution**:
1. Check database indexes
2. Optimize queries in controllers
3. Enable query logging to identify slow queries

### 2. Frontend Slow to Load
**Problem**: React app loading slowly

**Solution**:
1. Build production version: `npm run build`
2. Enable code splitting
3. Check browser console for errors

## Getting Help

If you're still experiencing issues:

1. **Check Logs**:
   - Backend: `backend/backend.log`
   - Frontend: Browser console (F12)
   - MySQL: `/var/log/mysql/error.log`

2. **Verify Prerequisites**:
   - MySQL 8.0+
   - .NET 8 SDK
   - Node.js 18+

3. **Contact Support**:
   - Email: kevilgandhi10@gmail.com
   - Include error messages and logs

## Quick Diagnostic Commands

```bash
# Check versions
mysql --version
dotnet --version
node --version
npm --version

# Check services
systemctl status mysql  # Linux
brew services list       # macOS

# Check ports
netstat -an | grep 5000  # Backend
netstat -an | grep 3000  # Frontend

# Test database connection
mysql -u root -p -e "SHOW DATABASES;"
```
