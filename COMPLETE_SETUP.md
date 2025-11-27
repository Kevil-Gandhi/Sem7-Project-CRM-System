# 🚀 Complete System Recovery Guide

This guide ensures you can **completely restore** your KalpShree CRM system from GitHub.

## 📋 Prerequisites Installation

### Windows:
```bash
# Install .NET 8 SDK
winget install Microsoft.DotNet.SDK.8

# Install Node.js
winget install OpenJS.NodeJS

# Install SQL Server LocalDB
winget install Microsoft.SQLServerLocalDB
```

### Linux/Ubuntu:
```bash
# Install .NET 8
wget https://packages.microsoft.com/config/ubuntu/20.04/packages-microsoft-prod.deb -O packages-microsoft-prod.deb
sudo dpkg -i packages-microsoft-prod.deb
sudo apt-get update
sudo apt-get install -y dotnet-sdk-8.0

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install SQL Server (Docker)
sudo docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=YourStrong@Passw0rd" \
   -p 1433:1433 --name sqlserver --hostname sqlserver \
   -d mcr.microsoft.com/mssql/server:2022-latest
```

## 🔄 Complete System Recovery Steps

### 1. Clone Repository
```bash
git clone https://github.com/Kevil-Gandhi/kalpshree-crm.git
cd kalpshree-crm
```

### 2. Database Setup
```bash
# Navigate to backend
cd backend

# Restore NuGet packages
dotnet restore

# Update database connection string in appsettings.json
# Then create and migrate database
dotnet ef database update

# Run additional SQL scripts
sqlcmd -S (localdb)\mssqllocaldb -d KalpShreeCRM -i ../database-setup.sql
sqlcmd -S (localdb)\mssqllocaldb -d KalpShreeCRM -i add_emailsentat_column.sql
sqlcmd -S (localdb)\mssqllocaldb -d KalpShreeCRM -i location-data.sql
```

### 3. Backend Setup
```bash
# In backend directory
dotnet build
dotnet run
# Backend runs on http://localhost:5000
```

### 4. Frontend Setup
```bash
# Open new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
# Frontend runs on http://localhost:3000
```

## 🗄️ Database Recovery Options

### Option 1: Entity Framework Migrations (Recommended)
- All database schema is in code
- Run `dotnet ef database update` to recreate

### Option 2: SQL Scripts
- `database-setup.sql` - Complete schema
- `add_emailsentat_column.sql` - Email tracking
- `location-data.sql` - Location data

### Option 3: Backup File (if available)
```bash
# Restore from backup
sqlcmd -S (localdb)\mssqllocaldb -Q "RESTORE DATABASE KalpShreeCRM FROM DISK='backup.bak'"
```

## 📧 Email Configuration

Update `backend/appsettings.json`:
```json
{
  "EmailSettings": {
    "SmtpServer": "smtp.gmail.com",
    "SmtpPort": 587,
    "SmtpUsername": "your-email@gmail.com",
    "SmtpPassword": "your-app-password",
    "FromEmail": "your-email@gmail.com",
    "FromName": "KalpShree Investments"
  }
}
```

## 🔐 Authentication Setup

JWT settings in `appsettings.json`:
```json
{
  "JwtSettings": {
    "SecretKey": "your-super-secret-key-here-minimum-32-characters",
    "Issuer": "KalpShreeCRM",
    "Audience": "KalpShreeCRM-Users",
    "ExpirationHours": 24
  }
}
```

## 🧪 Verify Installation

### Test Backend:
```bash
curl http://localhost:5000/api/test
```

### Test Frontend:
- Open http://localhost:3000
- Login with default credentials (if seeded)

### Test Database:
```bash
dotnet ef migrations list
```

## 📁 Critical Files Included

✅ **Backend Complete**:
- All Controllers (18 files)
- All Models (15+ entities)
- All Services (Email, Auth, etc.)
- Database Context & Migrations
- Configuration files

✅ **Frontend Complete**:
- All React Components
- All Pages (20+ pages)
- API Services
- TypeScript definitions
- Styling (Tailwind CSS)

✅ **Database Complete**:
- Schema creation scripts
- Sample data scripts
- Migration files
- Backup procedures

✅ **Documentation**:
- Setup guides
- API documentation
- Feature descriptions
- Troubleshooting guides

## 🚨 Emergency Recovery

If anything fails:

1. **Check Prerequisites**: Ensure .NET 8, Node.js 18+, SQL Server installed
2. **Check Ports**: 5000 (backend), 3000 (frontend), 1433 (database)
3. **Check Logs**: `backend/logs/` or console output
4. **Reset Database**: Drop and recreate using scripts
5. **Clear Cache**: Delete `node_modules`, `bin`, `obj` folders and reinstall

## 📞 Support

- Repository: https://github.com/Kevil-Gandhi/kalpshree-crm
- Issues: Create GitHub issue for problems
- Email: kevilmgandhi@gmail.com

**This guide ensures 100% system recovery from GitHub repository!**
