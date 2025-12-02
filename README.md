# KalpShree Investments CRM System

> **Current Version**: v2.0.0 | [Changelog](CHANGELOG.md) | [Releases](https://github.com/Kevil-Gandhi/kalpshree-crm/releases)

A comprehensive Customer Relationship Management (CRM) system built for KalpShree Investments to manage clients, employees, meetings, and business operations.

## 🚀 Quick Start

**Get started in 3 steps:**

1. **Clone & Setup Database**
   ```bash
   git clone https://github.com/Kevil-Gandhi/Sem7-Project-CRM-System.git
   cd Sem7-Project-CRM-System/database
   ./init-database.sh  # Linux/Mac
   # OR
   .\init-database.ps1  # Windows
   ```

2. **Start Backend**
   ```bash
   cd ../backend
   dotnet restore && dotnet run
   ```

3. **Start Frontend**
   ```bash
   cd ../frontend
   npm install && npm start
   ```

**Login**: admin@crm.com / Admin@123

📖 **Detailed Setup**: See [SETUP.md](SETUP.md) | **Issues?** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

## 📦 Version Information

This repository maintains multiple versions:
- **v2.0.0** (Latest) - Enhanced features, improved email system, comprehensive documentation
- **v1.0.0** - Initial stable release

### Installing Specific Versions

**Latest Version (v2.0.0)**:
```bash
git clone https://github.com/Kevil-Gandhi/kalpshree-crm.git
cd kalpshree-crm
```

**Initial Version (v1.0.0)**:
```bash
git clone --branch v1.0.0 https://github.com/Kevil-Gandhi/kalpshree-crm.git
cd kalpshree-crm
```

**Specific Version**:
```bash
git clone --branch v2.0.0 https://github.com/Kevil-Gandhi/kalpshree-crm.git
cd kalpshree-crm
```

## 🚀 Features

### Core Functionality
- **Client Management** - Complete CRUD operations for client data
- **Employee Management** - Staff onboarding, roles, and department management
- **Meeting Scheduling** - Calendar integration with automated reminders
- **Action Plans** - Task management and follow-up tracking
- **Email Templates** - Professional branded email communications
- **Reports & Analytics** - Business insights and performance metrics
- **Authentication & Authorization** - Secure login with role-based access

### Email System
- **Automated Reminders** - Meeting and follow-up notifications
- **Welcome Emails** - Client and employee onboarding
- **Birthday Wishes** - Automated birthday greetings
- **Weekly Schedules** - Staff schedule distribution
- **Professional Templates** - Branded email designs

## 🛠️ Technology Stack

### Backend (.NET 8)
- **Framework**: ASP.NET Core Web API
- **Database**: SQL Server with Entity Framework Core
- **Authentication**: JWT Bearer tokens
- **Email**: SMTP integration
- **Architecture**: Clean Architecture with Repository pattern

### Frontend (React)
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: Axios
- **UI Components**: Custom responsive components

## 📋 Prerequisites

- .NET 8 SDK
- Node.js 18+ and npm
- SQL Server (LocalDB or full instance)
- Git

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
dotnet restore
dotnet ef database update
dotnet run
```
Backend will run on `http://localhost:5000`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend will run on `http://localhost:3000`

### 3. Database Configuration
Update `appsettings.json` with your SQL Server connection string:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=KalpShreeCRM;Trusted_Connection=true;MultipleActiveResultSets=true"
  }
}
```

## 📁 Project Structure

```
KalpShree-CRM/
├── backend/                 # .NET Core Web API
│   ├── Controllers/         # API endpoints
│   ├── Models/             # Data models
│   ├── Services/           # Business logic
│   ├── Data/               # Database context
│   └── Migrations/         # EF Core migrations
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── utils/          # Utility functions
│   └── public/             # Static assets
└── Documentation/          # Project documentation
```

## 🔧 Configuration

### Email Settings
Configure SMTP settings in `appsettings.json`:
```json
{
  "EmailSettings": {
    "SmtpServer": "smtp.gmail.com",
    "SmtpPort": 587,
    "SmtpUsername": "your-email@gmail.com",
    "SmtpPassword": "your-app-password"
  }
}
```

### JWT Settings
```json
{
  "JwtSettings": {
    "SecretKey": "your-secret-key-here",
    "Issuer": "KalpShreeCRM",
    "Audience": "KalpShreeCRM-Users",
    "ExpirationHours": 24
  }
}
```

## 📊 Database Schema

The system includes the following main entities:
- **Clients** - Customer information and contact details
- **Employees** - Staff management and roles
- **Meetings** - Scheduled appointments and events
- **ActionPlans** - Tasks and follow-up items
- **Reminders** - Automated notification system
- **Departments** - Organizational structure
- **Roles** - Permission management

## 🧪 Testing

### Backend Testing
```bash
cd backend
dotnet test
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual Testing
Use the included test endpoints:
```bash
# Send test emails
curl -X POST http://localhost:5000/api/EmailTest/send-test-emails \
  -H "Content-Type: application/json" \
  -d '{"testEmail": "test@example.com"}'
```

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Token refresh

### Client Management
- `GET /api/clients` - Get all clients
- `POST /api/clients` - Create new client
- `PUT /api/clients/{id}` - Update client
- `DELETE /api/clients/{id}` - Delete client

### Meeting Management
- `GET /api/meetings` - Get all meetings
- `POST /api/meetings` - Schedule new meeting
- `PUT /api/meetings/{id}` - Update meeting
- `DELETE /api/meetings/{id}` - Cancel meeting

## 🔒 Security Features

- JWT-based authentication
- Role-based authorization
- Input validation and sanitization
- SQL injection prevention
- CORS configuration
- Secure password hashing

## 🚀 Deployment

### Backend Deployment
1. Publish the application: `dotnet publish -c Release`
2. Configure production database connection
3. Set up IIS or deploy to cloud service

### Frontend Deployment
1. Build for production: `npm run build`
2. Deploy to web server or CDN
3. Configure API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Developer**: Kevil Gandhi
- **Organization**: KalpShree Investments
- **Project Type**: College Project / Business Application

## 📞 Support

For support and questions:
- Email: kevilgandhi10@gmail.com
- Project Repository: [GitHub Link]

## 🎯 Future Enhancements

- Mobile application (React Native)
- Advanced reporting dashboard
- Integration with external APIs
- Real-time notifications
- Document management system
- Advanced analytics and insights

---

**Built with ❤️ for KalpShree Investments**
