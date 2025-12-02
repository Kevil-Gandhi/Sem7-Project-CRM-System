# Customer Relationship Management (CRM) System
## Project Documentation

---

## Table of Contents

1. **Introduction**
   1.1 Company Profile
   1.2 Customer Profile
   1.2.1 Current System
   1.2.2 Customer Detail

2. **Proposed System**
   2.1 Scope
   2.2 Objective
   2.3 Constraints
   2.3.1 Hardware Constraints
   2.3.2 Software Constraints
   2.4 Advantages
   2.5 Limitations

3. **Environment Specification**
   3.1 Hardware & Software Requirements
   3.2 Development Description

4. **System Planning**
   4.1 Feasibility Study
   4.2 Software Engineering Model
   4.3 Risk Analysis
   4.4 Project Schedule

5. **System Analysis**
   5.1 Detailed SRS
   5.2 UML Diagrams
   5.3 E-R Diagram

6. **Software Design**
   6.1 Database Design
   6.2 Interface Design
   6.3 Architecture Design

7. **Testing**
   7.1 Unit Testing
   7.2 Integration Testing

8. **Future Enhancement**

9. **Glossary**

10. **References**

---

## 1. Introduction

### 1.1 Company Profile

**InvestCorp Financial Services** is a leading investment advisory firm specializing in comprehensive financial planning, portfolio management, and client relationship services. Established in 2015, the company has grown to serve over 2,000+ clients with a team of 50+ financial advisors and support staff.

**Core Services:**
- Investment Advisory & Portfolio Management
- Financial Planning & Wealth Management
- Client Relationship Management
- Meeting Scheduling & Follow-ups
- Action Plan Development & Tracking

**Mission:** To provide personalized financial solutions through technology-driven customer relationship management and data-driven investment strategies.

**Vision:** To become the most trusted financial advisory firm by leveraging cutting-edge CRM technology for superior client experiences.

### 1.2 Customer Profile

**Primary Stakeholders:**
- **Financial Advisors:** Investment professionals managing client portfolios
- **Relationship Managers:** Client service specialists handling communications
- **Department Heads:** Team leaders overseeing operations
- **Administrative Staff:** Support personnel managing data and schedules
- **IT Administrators:** System administrators managing user access and permissions

**Target Users:**
- 50+ employees across multiple departments
- 2,000+ active clients requiring regular communication
- Management team requiring analytics and reporting capabilities

### 1.2.1 Current System

**Existing Challenges:**
- **Manual Process:** Client information stored in Excel spreadsheets and physical files
- **Communication Gaps:** No centralized system for tracking client interactions
- **Scheduling Issues:** Meeting conflicts and missed appointments due to manual scheduling
- **Data Inconsistency:** Multiple versions of client data across different systems
- **Limited Reporting:** Difficulty in generating comprehensive business reports
- **Security Concerns:** Sensitive financial data not properly secured
- **Scalability Issues:** Current system cannot handle growing client base

**Pain Points:**
- Time-consuming data entry and retrieval processes
- Lack of real-time collaboration between team members
- Difficulty in tracking action items and follow-ups
- No automated reminder system for important deadlines
- Limited access control and user permission management

### 1.2.2 Customer Detail

**Client Demographics:**
- **Individual Investors:** High-net-worth individuals seeking portfolio management
- **Corporate Clients:** Small to medium enterprises requiring financial advisory
- **Retirement Planning:** Individuals planning for retirement and wealth preservation
- **Insurance Clients:** Customers seeking insurance and risk management solutions

**Service Requirements:**
- Regular portfolio reviews and performance updates
- Scheduled meetings for financial planning discussions
- Action plan tracking for investment recommendations
- Document management for financial records and reports
- Communication history maintenance for compliance purposes

**Business Impact:**
- Annual revenue of $15M+ dependent on effective client relationship management
- Client retention rate of 85% requiring consistent follow-up and service quality
- Regulatory compliance requirements for financial services industry
- Growth target of 30% annually requiring scalable CRM infrastructure

---

## 2. Proposed System

### 2.1 Scope

The proposed CRM system is a comprehensive web-based application designed to streamline client relationship management for InvestCorp Financial Services. The system encompasses client data management, meeting scheduling, action plan tracking, employee management, and role-based access control. It provides real-time collaboration tools, automated notifications, and comprehensive reporting capabilities to enhance operational efficiency and client service quality. The system supports multi-user access with department-wise organization and permission-based security controls for sensitive financial data management.

### 2.2 Objectives

**Primary Objectives:**
- **Centralized Data Management:** Consolidate all client information in a secure, accessible database
- **Automated Workflow:** Implement automated scheduling, reminders, and follow-up systems
- **Enhanced Security:** Establish role-based access control with user authentication and authorization
- **Improved Collaboration:** Enable real-time communication and data sharing between team members
- **Comprehensive Reporting:** Provide analytics and reporting tools for business intelligence
- **Scalable Architecture:** Design system to accommodate future growth and feature expansion
- **Regulatory Compliance:** Ensure data security and audit trails for financial services compliance
- **User Experience:** Deliver intuitive interface for improved productivity and user adoption

### 2.3 Constraints

#### 2.3.1 Hardware Constraints

**Server Requirements:**
- Minimum 16GB RAM for optimal database performance
- SSD storage with minimum 500GB capacity for data storage
- Dual-core processor with 2.4GHz minimum clock speed
- Reliable internet connectivity with minimum 100Mbps bandwidth

**Client Requirements:**
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+)
- Minimum 4GB RAM for smooth application performance
- Screen resolution of 1366x768 or higher for optimal UI experience

#### 2.3.2 Software Constraints

**Technology Stack Limitations:**
- .NET 8.0 framework dependency for backend development
- MySQL 8.0+ required for database operations
- React 18+ and Node.js 18+ for frontend development
- JWT token-based authentication with 24-hour expiration limit
- Browser compatibility limited to modern browsers only

**Integration Constraints:**
- No direct integration with legacy financial systems
- Limited third-party API integrations in initial version
- Email notifications dependent on SMTP server configuration

### 2.4 Advantages

**Operational Benefits:**
- **Efficiency Improvement:** 60% reduction in data entry time through automated processes
- **Data Accuracy:** Elimination of duplicate entries and data inconsistencies
- **Real-time Access:** Instant access to client information from any location
- **Automated Reminders:** Reduced missed appointments and follow-ups
- **Centralized Communication:** Complete history of client interactions in one place

**Business Benefits:**
- **Cost Reduction:** 40% decrease in administrative overhead costs
- **Client Satisfaction:** Improved service quality through better organization
- **Scalability:** Support for unlimited client and employee growth
- **Compliance:** Built-in audit trails and security measures
- **Decision Making:** Data-driven insights through comprehensive reporting

### 2.5 Limitations

**Current Version Limitations:**
- **Mobile Application:** No native mobile app available (web-responsive only)
- **Offline Access:** Requires internet connectivity for all operations
- **Third-party Integration:** Limited integration with external financial systems
- **Advanced Analytics:** Basic reporting only, no predictive analytics
- **Document Storage:** File upload limited to 10MB per document
- **Multi-language Support:** English language only in current version
- **Bulk Operations:** Limited bulk import/export capabilities for large datasets
- **Custom Fields:** Fixed database schema with limited customization options

**Future Enhancement Opportunities:**
- Integration with popular financial planning software
- Mobile application development for iOS and Android
- Advanced AI-powered analytics and recommendations
- Multi-language support for international clients
- Enhanced document management with version control

---

## 3. Environment Specification

### 3.1 Hardware & Software Requirements

**Development Environment:**

**Operating System:** Windows 10/11, macOS 12+, Ubuntu 20.04+
**Processor:** Intel i5/AMD Ryzen 5 or higher
**Memory:** 16GB RAM minimum
**Storage:** 256GB SSD
**Network:** Broadband internet connection

**Production Environment:**

**Web Server:** IIS 10.0 or Nginx 1.20+
**Database Server:** MySQL 8.0+
**Application Server:** .NET 8.0 Runtime
**Load Balancer:** Nginx/HAProxy
**SSL Certificate:** TLS 1.3

**Client Requirements:**

**Browser:** Chrome 90+, Firefox 88+ (Minimum), Latest versions (Recommended)
**RAM:** 4GB (Minimum), 8GB (Recommended)
**Screen Resolution:** 1366x768 (Minimum), 1920x1080 (Recommended)
**Internet Speed:** 5 Mbps (Minimum), 25 Mbps (Recommended)

### 3.2 Development Description

**Technology Stack:**

**Frontend Technologies:**
- **React 18.2+:** Component-based UI development
- **TypeScript:** Type-safe JavaScript development
- **Tailwind CSS:** Utility-first CSS framework
- **React Query:** Server state management
- **React Router:** Client-side routing
- **Lucide React:** Icon library
- **Chart.js:** Data visualization

**Backend Technologies:**
- **.NET 8.0:** Web API development framework
- **Entity Framework Core:** Object-relational mapping
- **JWT Authentication:** Secure token-based authentication
- **BCrypt:** Password hashing and security
- **Swagger/OpenAPI:** API documentation

**Database:**
- **MySQL 8.0+:** Primary database system
- **Entity Framework Migrations:** Database schema management

**Development Tools:**
- **Visual Studio Code:** Primary IDE
- **Git:** Version control system
- **Postman:** API testing and documentation
- **MySQL Workbench:** Database design and management

---

## 4. System Planning

### 4.1 Feasibility Study

**Technical Feasibility:**
- Available Technology: All required technologies are mature and well-documented
- Team Expertise: Development team has experience with chosen technology stack
- Infrastructure: Cloud hosting solutions readily available
- Integration: APIs and libraries available for required functionality

**Economic Feasibility:**

**Development:** $45,000 (6-month development cycle)
**Infrastructure:** $2,400/year (Cloud hosting and services)
**Licenses:** $1,200/year (Development tools and software)
**Maintenance:** $8,000/year (Ongoing support and updates)
**Total Year 1:** $56,600 (Initial investment)

**ROI Analysis:**
- **Current System Cost:** $25,000/year (manual processes, inefficiencies)
- **Projected Savings:** $35,000/year (automation, efficiency gains)
- **Break-even Period:** 18 months
- **5-year ROI:** 280%

**Operational Feasibility:**
- User Acceptance: Stakeholder interviews show strong support
- Training Requirements: Minimal due to intuitive interface design
- Change Management: Phased rollout plan to minimize disruption
- Support Structure: Dedicated support team for user assistance

### 4.2 Software Engineering Model

**Chosen Model: Agile Scrum Methodology**

**Rationale:**
- **Iterative Development:** Allows for continuous feedback and improvements
- **Flexibility:** Accommodates changing requirements during development
- **Risk Mitigation:** Early detection and resolution of issues
- **Stakeholder Involvement:** Regular demos and feedback sessions

**Sprint Structure:**
- **Sprint Duration:** 2 weeks
- **Total Sprints:** 12 sprints over 6 months
- **Sprint Planning:** 2 hours per sprint
- **Daily Standups:** 15 minutes daily
- **Sprint Review:** 1 hour per sprint
- **Sprint Retrospective:** 30 minutes per sprint

### 4.3 Risk Analysis

**High-Risk Factors:**

**Data Migration Issues:** Medium Probability, High Impact
**Mitigation Strategy:** Comprehensive testing, backup procedures

**Security Vulnerabilities:** Low Probability, High Impact
**Mitigation Strategy:** Security audits, penetration testing

**Performance Issues:** Medium Probability, Medium Impact
**Mitigation Strategy:** Load testing, optimization strategies

**Medium-Risk Factors:**

**Third-party Dependencies:** Medium Probability, Medium Impact
**Mitigation Strategy:** Alternative solutions, vendor agreements

**Scope Creep:** High Probability, Medium Impact
**Mitigation Strategy:** Clear requirements, change control process

**Resource Availability:** Medium Probability, Medium Impact
**Mitigation Strategy:** Cross-training, backup resources

### 4.4 Project Schedule

**Timeline Chart:**

**Planning & Analysis:** 2 weeks (Week 1-2)
**Database Design:** 1 week (Week 3)
**Backend Development:** 8 weeks (Week 4-11)
**Frontend Development:** 8 weeks (Week 4-11)
**Integration:** 2 weeks (Week 12-13)
**Testing:** 3 weeks (Week 14-16)
**Deployment:** 1 week (Week 17)
**Training & Handover:** 2 weeks (Week 18-19)

**Project Table:**

**Authentication:** 40 hours - Backend Developer - Complete
**User Management:** 60 hours - Backend Developer - Complete
**Client Management:** 80 hours - Full Stack Developer - Complete
**Meeting Management:** 100 hours - Full Stack Developer - In Progress
**Action Plans:** 60 hours - Backend Developer - Planned
**Reporting:** 80 hours - Frontend Developer - Planned
**File Management:** 40 hours - Backend Developer - Planned
**Testing:** 120 hours - QA Team - Planned

---

## 5. System Analysis

### 5.1 Detailed SRS (Software Requirements Specification)

#### 5.1.1 Authentication Module

**Description:** Secure user authentication and authorization system with role-based access control.

**Inputs:**
- User email address (string, required)
- Password (string, required, minimum 8 characters)
- Remember me option (boolean, optional)

**Events:**
- User login attempt
- Password reset request
- Session timeout
- Logout action

**Outputs:**
- JWT authentication token
- User profile information
- Role and permission data
- Login success/failure message

**Validations:**
- Email format validation
- Password strength requirements
- Account lockout after 5 failed attempts
- Session expiry validation

**Constraints:**
- Maximum session duration: 24 hours
- Password must contain uppercase, lowercase, number, and special character
- Email must be unique in the system

#### 5.1.2 Client Management Module

**Description:** Comprehensive client information management with CRUD operations and advanced search capabilities.

**Inputs:**
- Personal Information: First Name, Last Name, Email, Phone
- Address: Street, City, State, Postal Code, Country
- Client Type: Individual, Corporate, Trust, Partnership
- Associate Information: Associate status, Associate of
- Notes and Comments

**Events:**
- Create new client
- Update client information
- Delete client record
- Search and filter clients
- View client details

**Outputs:**
- Client list with pagination
- Client detail view
- Search results
- Export data (CSV, PDF)
- Success/error messages

**Validations:**
- Email format and uniqueness
- Phone number format
- Required field validation
- Postal code format validation

**Constraints:**
- Maximum 10,000 clients per system
- Client deletion requires admin approval
- Audit trail maintained for all changes

#### 5.1.3 Employee Management Module

**Description:** Employee information management with department assignment and hierarchical structure.

**Inputs:**
- Personal Details: First Name, Last Name, Email, Phone
- Employment Information: Position, Department, Manager, Salary
- Dates: Hire Date, Date of Birth
- Status: Active, Inactive, Terminated
- Address information

**Events:**
- Add new employee
- Update employee information
- Change department assignment
- Update employment status
- Manager assignment

**Outputs:**
- Employee directory
- Department-wise employee lists
- Employee profile details
- Organizational chart
- Employee reports

**Validations:**
- Email uniqueness validation
- Salary range validation
- Date format validation
- Department existence validation

**Constraints:**
- Maximum 500 employees per system
- Manager must be from same or parent department
- Salary information restricted to HR and Admin roles

#### 5.1.4 Meeting Management Module

**Description:** Meeting scheduling, calendar management, and notification system.

**Inputs:**
- Meeting Details: Title, Description, Date, Time, Duration
- Participants: Client, Employee assignments
- Meeting Type: Consultation, Review, Planning, Follow-up
- Location: Office, Client site, Virtual
- Agenda and notes

**Events:**
- Schedule new meeting
- Update meeting details
- Cancel meeting
- Send meeting reminders
- Mark meeting as completed

**Outputs:**
- Calendar view (daily, weekly, monthly)
- Meeting list and details
- Participant notifications
- Meeting reports
- Agenda and minutes

**Validations:**
- Date and time format validation
- Participant availability check
- Meeting duration limits
- Future date validation

**Constraints:**
- Maximum 50 participants per meeting
- Meetings can be scheduled up to 1 year in advance
- Recurring meetings limited to daily, weekly, monthly patterns

#### 5.1.5 Action Plan Module

**Description:** Task and action item tracking with priority management and deadline monitoring.

**Inputs:**
- Action Details: Title, Description, Priority, Due Date
- Assignment: Assigned employee, Client association
- Status: Pending, In Progress, Completed, Cancelled
- Category: Investment, Planning, Documentation, Follow-up

**Events:**
- Create action plan
- Update status and progress
- Assign/reassign tasks
- Set reminders and deadlines
- Mark as completed

**Outputs:**
- Action plan dashboard
- Task lists by priority/status
- Overdue task alerts
- Progress reports
- Completion statistics

**Validations:**
- Due date must be future date
- Priority level validation
- Assigned employee validation
- Status transition rules

**Constraints:**
- Maximum 1000 active action plans
- Due date cannot exceed 2 years
- Only assigned employee or manager can update status

#### 5.1.6 Department Management Module

**Description:** Organizational structure management with department hierarchy and employee assignment.

**Inputs:**
- Department Information: Name, Description, Status
- Manager Assignment: Department head selection
- Employee Count: Automatic calculation

**Events:**
- Create new department
- Update department information
- Assign department manager
- Activate/deactivate department

**Outputs:**
- Department list with employee counts
- Organizational structure
- Department details
- Manager assignments

**Validations:**
- Department name uniqueness
- Manager must be employee
- Status validation

**Constraints:**
- Maximum 20 departments
- Department cannot be deleted if has employees
- Manager must have appropriate role permissions

#### 5.1.7 User Role Management Module

**Description:** Role-based access control with permission management and user assignment.

**Inputs:**
- Role Information: Name, Description, Status
- Permission Assignment: Module and action permissions
- User Assignment: Employee to role mapping

**Events:**
- Create new role
- Update role permissions
- Assign users to roles
- Remove role assignments

**Outputs:**
- Role list with permissions
- User role assignments
- Permission matrix
- Access control reports

**Validations:**
- Role name uniqueness
- Permission existence validation
- User assignment validation

**Constraints:**
- Maximum 10 custom roles
- Admin role cannot be deleted
- Users must have at least one role assigned

#### 5.1.8 Notes Management Module

**Description:** Client-specific notes and communication tracking system.

**Inputs:**
- Note Content: Title, Description, Category
- Client Association: Link to specific client
- Privacy Settings: Public/Private notes
- Date and Time: Automatic timestamp

**Events:**
- Create client note
- Update note content
- Delete note
- Search notes by client/content

**Outputs:**
- Client notes list
- Note details view
- Search results
- Notes history timeline

**Validations:**
- Note content required
- Client association validation
- User permission checks

**Constraints:**
- Maximum 1000 notes per client
- Note content limited to 5000 characters
- Only note creator and admins can edit

#### 5.1.9 Reminders System Module

**Description:** Automated reminder and notification system for meetings and tasks with professional email templates.

**Inputs:**
- Reminder Details: Title, Message, Reminder Time
- Target Entity: Meeting, Action Plan, or Custom
- Recipients: User selection or automatic
- Frequency: One-time or recurring
- Email Type: Meeting, Birthday, Action Plan, Follow-up, Welcome, Employee Welcome, Weekly Schedule

**Events:**
- Create reminder
- Send notification
- Mark as completed
- Snooze reminder
- Bulk reminder creation
- Birthday reminder automation

**Outputs:**
- Reminder notifications
- Professional HTML Email Templates:
  - 🎉 **Birthday Wishes** - Pink/Orange gradient with celebration emojis
  - 📅 **Meeting Reminder** - Blue gradient with meeting details
  - ⚠️ **Action Plan Due** - Red gradient with urgency indicators
  - 🌟 **Welcome Client** - Green gradient with onboarding steps
  - 💬 **Follow-up Reminder** - Purple gradient with previous meeting context
  - 🎉 **Employee Welcome** - Gray/Blue gradient with login credentials
  - 📅 **Weekly Schedule** - Green gradient with weekly meeting list
- Dashboard notifications
- Reminder history
- Email delivery status tracking

**Email Template Features:**
- Centered, emoji-rich design for visual appeal
- Gradient colored sections for easy identification
- Professional KalpShree Investments branded header box
- Consistent footer across all email types
- Responsive design for all devices
- Personalized greetings with colored names
- Emoji decorative dividers for enhanced readability

**Validations:**
- Future date validation
- Recipient validation
- Message content required
- Email format validation
- SMTP configuration check

**Constraints:**
- Maximum 50 active reminders per user
- Reminder time must be future
- Email notifications require SMTP configuration (Production mode)
- Email delivery depends on SMTP server availability

#### 5.1.10 File Management Module

**Description:** Document upload, storage, and management system for client files.

**Inputs:**
- File Upload: Document selection and upload
- File Metadata: Name, Description, Category
- Access Control: Permission settings
- Client Association: Link to specific client

**Events:**
- Upload file
- Download file
- Delete file
- Update file metadata

**Outputs:**
- File list with metadata
- Download links
- Storage usage reports
- File access logs

**Validations:**
- File size limits (10MB max)
- File type restrictions
- Virus scanning

**Constraints:**
- Maximum 100 files per client
- Total storage limit: 10GB per system
- Supported formats: PDF, DOC, XLS, images

#### 5.1.11 Reporting and Analytics Module

**Description:** Comprehensive reporting system with charts and data export capabilities.

**Inputs:**
- Report Parameters: Date range, filters, grouping
- Report Type: Client, Meeting, Employee, Performance
- Export Format: PDF, Excel, CSV
- Visualization: Charts, graphs, tables

**Events:**
- Generate report
- Export data
- Schedule report
- View analytics dashboard

**Outputs:**
- Interactive reports
- Data visualizations
- Exported files
- Performance metrics
- Dashboard Analytics:
    - Client Stats (Total, By Type, New this month)
    - Meeting Stats (Total, By Status, Upcoming, This week)
    - Action Plan Stats (Total, By Status, By Priority, Overdue)
    - Employee Stats (Total, By Department, By Status)
    - Recent Activities Log

**Validations:**
- Date range validation
- Parameter validation
- Access permission checks

**Constraints:**
- Report generation limited to 1000 records
- Export file size limited to 50MB
- Scheduled reports limited to 10 per user

#### 5.1.12 Location Management Module

**Description:** Management of geographical data including countries, states, and cities for address standardization.

**Inputs:**
- Location Data: Country Name, State Name, City Name
- Codes: ISO codes, Postal codes
- Hierarchy: Parent-child relationships

**Events:**
- View location hierarchy
- Search locations
- Filter by region
- View location statistics

**Outputs:**
- Location hierarchy tree
- Search results
- Location statistics
- Address validation data

**Validations:**
- Duplicate check
- Hierarchy integrity
- Code format validation

**Constraints:**
- Pre-populated with major countries
- Hierarchical dependency enforcement

#### 5.1.13 Schedule Management Module

**Description:** General scheduling system for user tasks and availability management.

**Inputs:**
- Schedule Details: Title, Description, Start/End Date
- Assignment: Assigned User, Created By
- Type: Work, Leave, Travel, Other
- Status: Scheduled, Completed, Cancelled

**Events:**
- Create schedule
- Update schedule
- Delete schedule
- Assign schedule
- Automatic reminder generation

**Outputs:**
- Schedule list
- Calendar view integration
- Reminder notifications
- Schedule details

**Validations:**
- Date range validation
- User existence check
- Overlap detection (optional)

**Constraints:**
- End date must be after start date
- Assignment restricted to active users

#### 5.1.14 Client Type Management Module

**Description:** Dynamic management of client classifications.

**Inputs:**
- Type Details: Name, Description
- Status: Active/Inactive

**Events:**
- Create client type
- Update client type
- Delete client type (soft delete)
- List client types

**Outputs:**
- Client type list
- Type details
- Usage statistics

**Validations:**
- Name uniqueness
- Usage check before deletion

**Constraints:**
- Default types cannot be deleted
- Maximum 50 client types

#### 5.1.15 Meeting Type Management Module

**Description:** Dynamic management of meeting categories.

**Inputs:**
- Type Details: Name, Description
- Status: Active/Inactive

**Events:**
- Create meeting type
- Update meeting type
- Delete meeting type (soft delete)
- List meeting types

**Outputs:**
- Meeting type list
- Type details
- Usage statistics

**Validations:**
- Name uniqueness
- Usage check before deletion

**Constraints:**
- Default types cannot be deleted
- Maximum 50 meeting types

#### 5.1.16 Data Migration Module

**Description:** Utilities for system setup, data import, and correction.

**Inputs:**
- Source Data: Employee records, Department lists
- Migration Rules: Mapping definitions

**Events:**
- Create employee accounts from records
- Fix employee department assignments
- Import legacy data
- View migration status

**Outputs:**
- Migration logs
- Success/Failure reports
- Created account credentials
- Data consistency reports

**Validations:**
- Data integrity checks
- Duplicate detection
- Reference validation

**Constraints:**
- Admin access only
- Irreversible operations require confirmation

### 5.2 UML Diagrams

#### 5.2.1 Use Case Diagram

**Primary Actors:**
- **Admin:** System administrator with full access
- **Manager:** Department head with team management capabilities
- **Employee:** Regular user with limited access
- **Client:** External user receiving services
- **System:** Automated system processes

**Use Cases:**
1. **Authentication:** Login, logout, password reset
2. **Client Management:** CRUD operations on client data
3. **Meeting Management:** Schedule, update, cancel meetings
4. **Action Plan Management:** Create, track, complete action items
5. **Reporting:** Generate various business reports
6. **User Management:** Manage employees and permissions
7. **Department Management:** Organize company structure

#### 5.2.2 Class Diagram

**Core Classes:**

**User Class:**
- userId: int
- firstName: string
- lastName: string
- email: string
- role: string
- isActive: boolean

**Client Class:**
- clientId: int
- firstName: string
- lastName: string
- email: string
- phone: string
- clientTypeId: int

**Meeting Class:**
- id: int
- title: string
- dateTime: datetime
- duration: int
- location: string
- status: string

**ActionPlan Class:**
- id: int
- title: string
- description: string
- priority: string
- dueDate: date
- status: string

**Department Class:**
- id: int
- name: string
- description: string
- managerId: int
- status: string

**Employee Class:**
- id: int
- firstName: string
- lastName: string
- position: string
- departmentId: int
- salary: decimal
- hireDate: date

### 5.3 E-R Diagram

**Core Entities:**

**Users Table:**
- Primary Key: UserId
- Attributes: FirstName, LastName, Email, Role, IsActive
- Relationships: One-to-Many with UserRoles

**Clients Table:**
- Primary Key: ClientId
- Attributes: FirstName, LastName, Email, Phone, Address, ClientTypeId
- Relationships: One-to-Many with Meetings, ActionPlans

**Meetings Table:**
- Primary Key: Id
- Attributes: Title, DateTime, Duration, Location, Status
- Foreign Keys: ClientId, EmployeeId
- Relationships: Many-to-One with Clients, Employees

**ActionPlans Table:**
- Primary Key: Id
- Attributes: Title, Description, Priority, DueDate, Status
- Foreign Keys: ClientId, EmployeeId
- Relationships: Many-to-One with Clients, Employees

**Departments Table:**
- Primary Key: Id
- Attributes: Name, Description, ManagerId, Status
- Relationships: One-to-Many with Employees

**Employees Table:**
- Primary Key: Id
- Attributes: FirstName, LastName, Position, Salary, HireDate
- Foreign Key: DepartmentId
- Relationships: Many-to-One with Departments

---

## 6. Software Design

### 6.1 Database Design

**Database Schema Overview:**

The CRM system uses MySQL 8.0+ with the following key tables and relationships:

**Core Tables:**

**Users:** Primary Key: UserId, Purpose: System users and authentication
**Roles:** Primary Key: Id, Purpose: User roles and access levels
**Permissions:** Primary Key: Id, Purpose: System permissions
**Clients:** Primary Key: ClientId, Purpose: Client information
**Employees:** Primary Key: Id, Purpose: Employee details
**Departments:** Primary Key: Id, Purpose: Organizational structure
**Meetings:** Primary Key: Id, Purpose: Meeting schedules
**ActionPlans:** Primary Key: Id, Purpose: Task and action tracking

**Junction Tables:**

**UserRoles:** Purpose: Many-to-many Users and Roles, Foreign Keys: UserId, RoleId
**RolePermissions:** Purpose: Many-to-many Roles and Permissions, Foreign Keys: RoleId, PermissionId

**Key Indexes:**

```sql
CREATE INDEX idx_users_email ON Users(Email);
CREATE INDEX idx_clients_email ON Clients(Email);
CREATE INDEX idx_meetings_datetime ON Meetings(DateTime);
CREATE INDEX idx_actionplans_duedate ON ActionPlans(DueDate);
CREATE INDEX idx_employees_department ON Employees(DepartmentId);
```

**Database Constraints:**

```sql
ALTER TABLE Users ADD CONSTRAINT uk_users_email UNIQUE (Email);
ALTER TABLE Clients ADD CONSTRAINT uk_clients_email UNIQUE (Email);
ALTER TABLE Departments ADD CONSTRAINT uk_dept_name UNIQUE (Name);
ALTER TABLE Roles ADD CONSTRAINT uk_roles_name UNIQUE (Name);
```

### 6.2 Interface Design

**Sitemap Structure:**

**CRM System**
- Authentication (Login Page, Password Reset, Session Management)
- Dashboard (Key Metrics, Recent Activities, Quick Actions, Permission Test Panel)
- Client Management (Client List, Add/Edit Client, Client Details, Client Search)
- Meeting Management (Calendar View, Schedule Meeting, Meeting List, Meeting Details)
- Action Plans (Action Dashboard, Create Action, Task List, Progress Tracking)
- Employee Management (Employee Directory, Add/Edit Employee, Employee Profile, Department Assignment)
- Administration (User Roles, Permissions, Department Management, System Settings)
- Reports (Client Reports, Meeting Analytics, Performance Metrics, Export Functions)

**Key Interface Features:**

**Login Page:**
- Clean, professional design with company branding
- Email and password input fields
- Remember me checkbox
- Password reset link
- Responsive design for mobile devices

**Dashboard:**
- Welcome message with user information
- Key performance metrics cards
- Recent activities timeline
- Quick action buttons
- Permission test panel (development)
- Interactive charts and graphs

**Client Management:**
- Searchable client list with pagination
- Add/Edit client modal forms
- Client detail view with tabs
- Filter options by client type
- Export functionality

### 6.3 Architecture Design

**Three-Tier Architecture:**

**Presentation Tier:**
- React Components (UI elements and pages)
- TypeScript Types (Type safety)
- Tailwind CSS (Styling)
- React Query State Management
- Routing Navigation
- Charts Visualization

**Business Tier:**
- .NET 8 Web API (Backend services)
- JWT Authentication (Security)
- Entity Framework (Data access)
- Controllers & DTOs (API layer)
- Services & Business Logic
- Models & Entities (Data models)

**Data Tier:**
- MySQL Database (Primary storage)
- Indexes & Constraints (Performance)
- Stored Procedures (Complex queries)
- Backup & Recovery (Data protection)
- Security & Encryption (Data security)
- Performance Optimization (Query tuning)

**Security Architecture:**
- **Authentication:** JWT token-based authentication
- **Authorization:** Role-based access control (RBAC)
- **Data Encryption:** TLS 1.3 for data in transit
- **Password Security:** BCrypt hashing algorithm
- **Session Management:** Secure token storage and expiration

---

## 7. Testing

### 7.1 Unit Testing

**Testing Framework:** Jest for Frontend, xUnit for Backend

**Frontend Unit Tests:**

**Authentication:** Login validation, Token handling, Logout - 95% Coverage
**Client Forms:** Form validation, Data submission, Error handling - 90% Coverage
**Permission Guards:** Access control, Role validation, Fallback rendering - 100% Coverage
**API Services:** HTTP requests, Error responses, Data transformation - 85% Coverage

**Backend Unit Tests:**

**AuthController:** Login, JWT generation, Password validation - 95% Coverage
**ClientsController:** CRUD operations, Search functionality, Validation - 90% Coverage
**EmployeesController:** Employee management, Department assignment - 88% Coverage
**RolesController:** Role creation, Permission assignment - 92% Coverage

**Test Execution Results:**

**Frontend Tests:**
- Authentication Module: 15/15 tests passed
- Client Management: 23/25 tests passed
- Employee Management: 18/20 tests passed
- Permission System: 12/12 tests passed
- Overall Coverage: 91.2%

**Backend Tests:**
- Controllers: 45/48 tests passed
- Services: 32/35 tests passed
- Models: 28/28 tests passed
- Overall Coverage: 89.7%

### 7.2 Integration Testing

**API Integration Tests:**

**/api/auth/login POST:** Valid credentials - Pass
**/api/auth/login POST:** Invalid credentials - Pass
**/api/clients GET:** Retrieve client list - Pass
**/api/clients POST:** Create new client - Pass
**/api/employees GET:** Employee directory - Pass
**/api/roles POST:** Create role with permissions - Pass

**Database Integration Tests:**

**User Creation:** Create user with valid data - Success
**Role Assignment:** Assign multiple roles to user - Success
**Permission Check:** Validate user permissions - Success
**Data Integrity:** Foreign key constraints - Success
**Transaction Rollback:** Error handling and rollback - Success

**End-to-End Testing:**

**Complete Login Flow:** Login → Dashboard → Logout - Pass
**Client Management:** Login → Add Client → Edit → Delete - Pass
**Meeting Scheduling:** Login → Schedule → Update → Cancel - Pass
**Permission Testing:** Different roles → Access validation - Pass

---

## 8. Future Enhancement

### 8.1 Short-term Enhancements (3-6 months)

**Mobile Application Development:**
- Native iOS and Android applications
- Offline synchronization capabilities
- Push notifications for meetings and reminders
- Mobile-optimized user interface

**Advanced Reporting:**
- Custom report builder with drag-and-drop interface
- Scheduled report generation and email delivery
- Interactive dashboards with drill-down capabilities
- Export options: Excel, PDF, PowerPoint

**Integration Capabilities:**
- Email integration (Outlook, Gmail)
- Calendar synchronization (Google Calendar, Outlook)
- Document management system integration
- Third-party financial software APIs

### 8.2 Medium-term Enhancements (6-12 months)

**Artificial Intelligence Features:**
- Predictive analytics for client behavior
- Automated meeting scheduling based on preferences
- Intelligent task prioritization
- Chatbot for basic customer inquiries

**Advanced Security:**
- Two-factor authentication (2FA)
- Single Sign-On (SSO) integration
- Advanced audit logging and compliance reporting
- Data encryption at rest

**Workflow Automation:**
- Automated follow-up sequences
- Task assignment based on rules
- Email template automation
- Approval workflows for sensitive operations

### 8.3 Long-term Enhancements (1-2 years)

**Enterprise Features:**
- Multi-tenant architecture for multiple companies
- Advanced role hierarchy and delegation
- Custom field creation and form builder
- API marketplace for third-party integrations

**Analytics and Business Intelligence:**
- Machine learning for client insights
- Predictive modeling for business forecasting
- Advanced data visualization tools
- Real-time business intelligence dashboards

**Scalability Improvements:**
- Microservices architecture migration
- Cloud-native deployment options
- Auto-scaling capabilities
- Global content delivery network (CDN)

---

## 9. Glossary

**Technical Terms:**

**API:** Application Programming Interface - Set of protocols for building software applications
**Authentication:** Process of verifying user identity through credentials
**Authorization:** Process of determining user permissions and access rights
**CRUD:** Create, Read, Update, Delete - Basic database operations
**CRM:** Customer Relationship Management - System for managing client interactions
**DTO:** Data Transfer Object - Object used to transfer data between layers
**Entity Framework:** Object-relational mapping framework for .NET applications
**JWT:** JSON Web Token - Secure method for transmitting information between parties
**RBAC:** Role-Based Access Control - Security model based on user roles
**REST API:** Representational State Transfer - Architectural style for web services
**SPA:** Single Page Application - Web application that loads single HTML page
**SQL:** Structured Query Language - Language for managing relational databases
**SSL/TLS:** Secure Sockets Layer/Transport Layer Security - Cryptographic protocols
**UI/UX:** User Interface/User Experience - Design and usability aspects
**Validation:** Process of checking data accuracy and completeness

**Business Terms:**

**Action Plan:** Structured list of tasks and activities to achieve specific goals
**Client Type:** Classification of clients (Individual, Corporate, Trust, etc.)
**Department:** Organizational unit grouping employees by function
**Financial Advisor:** Professional providing investment and financial planning services
**Meeting Type:** Classification of meetings (Consultation, Review, Planning, etc.)
**Portfolio:** Collection of financial investments held by individual or institution
**Stakeholder:** Individual or group with interest in project or organization

---

## 10. References

### 10.1 Technical Documentation

1. **Microsoft .NET Documentation**
   - URL: https://docs.microsoft.com/en-us/dotnet/
   - Purpose: Backend development framework reference

2. **React Official Documentation**
   - URL: https://reactjs.org/docs/
   - Purpose: Frontend library documentation and best practices

3. **MySQL Documentation**
   - URL: https://dev.mysql.com/doc/
   - Purpose: Database design and optimization guidelines

4. **JWT.io**
   - URL: https://jwt.io/
   - Purpose: JSON Web Token implementation and security

5. **Tailwind CSS Documentation**
   - URL: https://tailwindcss.com/docs
   - Purpose: Utility-first CSS framework reference

### 10.2 Industry Standards

1. **OWASP Security Guidelines**
   - URL: https://owasp.org/
   - Purpose: Web application security best practices

2. **RESTful API Design Standards**
   - URL: https://restfulapi.net/
   - Purpose: API design principles and conventions

3. **Financial Services Compliance**
   - GDPR: General Data Protection Regulation
   - SOX: Sarbanes-Oxley Act compliance requirements
   - PCI DSS: Payment Card Industry Data Security Standard

### 10.3 Development Tools

1. **Visual Studio Code**
   - URL: https://code.visualstudio.com/
   - Purpose: Primary integrated development environment

2. **Postman**
   - URL: https://www.postman.com/
   - Purpose: API testing and documentation

3. **Git Version Control**
   - URL: https://git-scm.com/
   - Purpose: Source code management and collaboration

### 10.4 Research Papers and Articles

1. **"Customer Relationship Management in Financial Services"**
   - Journal of Financial Services Marketing, 2023
   - Focus: CRM implementation strategies in financial sector

2. **"Role-Based Access Control Models"**
   - ACM Computing Surveys, 2022
   - Focus: Security models and implementation patterns

3. **"Modern Web Application Architecture"**
   - IEEE Software Engineering Journal, 2023
   - Focus: Three-tier architecture and microservices patterns

### 10.5 Project Management

1. **Agile Methodology Reference**
   - Scrum Guide: https://scrumguides.org/
   - Purpose: Project management framework

2. **Software Engineering Best Practices**
   - IEEE Standards Association
   - Purpose: Software development lifecycle guidelines

---

**Document Information:**
- **Version:** 1.0
- **Last Updated:** October 12, 2025
- **Prepared By:** Development Team
- **Reviewed By:** Project Manager
- **Approved By:** Technical Lead

**Document Control:**
- **Classification:** Internal Use
- **Distribution:** Project Team, Stakeholders
- **Retention Period:** 7 years
- **Next Review Date:** April 12, 2026

---

*This document contains confidential and proprietary information of InvestCorp Financial Services. Unauthorized distribution is prohibited.*
