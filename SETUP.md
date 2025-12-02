# KalpShree CRM System - Complete Setup Guide

This guide will help you set up the CRM system on any machine with minimal configuration.

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software
- **MySQL 8.0+** - Database server
- **.NET 8 SDK** - Backend runtime
- **Node.js 18+** and **npm** - Frontend runtime
- **Git** - Version control

### Installation Links
- MySQL: https://dev.mysql.com/downloads/installer/
- .NET 8: https://dotnet.microsoft.com/download/dotnet/8.0
- Node.js: https://nodejs.org/

## Quick Start (3 Steps)

### Step 1: Clone the Repository
```bash
git clone https://github.com/Kevil-Gandhi/Sem7-Project-CRM-System.git
cd Sem7-Project-CRM-System
```

### Step 2: Setup Database
**Linux/Mac:**
```bash
cd database
chmod +x init-database.sh
./init-database.sh
cd ..
```

**Windows (PowerShell as Administrator):**
```powershell
cd database
.\init-database.ps1
cd ..
```

### Step 3: Configure and Run

**Backend:**
```bash
cd backend
# Update appsettings.json with your MySQL password if needed
dotnet restore
dotnet ef database update  # (if migrations needed)
dotnet run
```
Backend will run on `http://localhost:5000`

**Frontend (in new terminal):**
```bash
cd frontend
npm install
npm start
```
Frontend will run on `http://localhost:3000`

## Detailed Setup Instructions

### 1. Database Setup

The `database/` folder contains everything needed:
- `setup-database.sql` - Complete schema with seed data
- `init-database.sh` - Automated setup for Linux/Mac
- `init-database.ps1` - Automated setup for Windows

**What's included in the database:**
- Admin user (email: `admin@crm.com`, password: `Admin@123`)
- 6 Departments with 24 positions
- Complete role-based access control (RBAC)
- Location data (Countries, States, Cities)
- Client and meeting types

**Manual database setup:**
```bash
mysql -u root -p < database/setup-database.sql
```

### 2. Backend Configuration

Edit `backend/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=CrmSystem;Uid=root;Pwd=YOUR_PASSWORD;"
  }
}
```

**Email Configuration (Optional):**
- For development: Set `"Mode": "Development"` (emails logged to console)
- For production: Set `"Mode": "Production"` and configure SMTP settings

### 3. Frontend Configuration

The frontend is pre-configured to connect to `http://localhost:5000`.

If your backend runs on a different port, update `frontend/src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://localhost:YOUR_PORT';
```

## Default Credentials

After setup, login with:
- **Email**: admin@crm.com
- **Password**: Admin@123

## Project Structure

```
Sem7-Project-CRM-System/
├── backend/                 # .NET 8 Web API
│   ├── Controllers/         # API endpoints
│   ├── Models/             # Data models
│   ├── Services/           # Business logic
│   ├── Data/               # Database context
│   └── appsettings.json    # Configuration
├── frontend/               # React TypeScript app
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Page components
│   │   └── services/       # API services
│   └── package.json
├── database/               # Database setup
│   ├── setup-database.sql  # Complete schema
│   ├── init-database.sh    # Linux/Mac setup
│   └── init-database.ps1   # Windows setup
└── Documentation/          # Project docs
```

## Common Issues & Solutions

### MySQL Connection Error
**Problem**: `Unable to connect to MySQL server`
**Solution**: 
1. Ensure MySQL service is running
2. Check username/password in `appsettings.json`
3. Verify database `CrmSystem` exists

### Port Already in Use
**Problem**: `Port 5000 is already in use`
**Solution**: 
- Backend: Change port in `backend/Properties/launchSettings.json`
- Frontend: Set `PORT=3001 npm start`

### Database Migration Error
**Problem**: `Pending migrations`
**Solution**:
```bash
cd backend
dotnet ef database update
```

### npm Install Fails
**Problem**: Package installation errors
**Solution**:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Running in Production

### Backend
```bash
cd backend
dotnet publish -c Release
# Deploy to IIS, Azure, or your preferred host
```

### Frontend
```bash
cd frontend
npm run build
# Deploy the 'build' folder to web server or CDN
```

## Features

- ✅ Client Management (CRUD operations)
- ✅ Employee Management with departments
- ✅ Meeting Scheduling with calendar
- ✅ Action Plans & Task tracking
- ✅ Automated Email Notifications
- ✅ Role-Based Access Control (RBAC)
- ✅ File Upload Management
- ✅ Dashboard & Analytics
- ✅ Reminders & Notifications

## Support

For issues or questions:
- Check the [TROUBLESHOOTING.md](TROUBLESHOOTING.md) guide
- Review [Documentation](Documentation/) folder
- Email: kevilgandhi10@gmail.com

## Version Information

- **Current Version**: v2.0.0
- **Database Version**: Included in repository
- **Initial Setup Time**: ~5-10 minutes

---

**Built for KalpShree Investments**  
Academic Project - Semester 7
