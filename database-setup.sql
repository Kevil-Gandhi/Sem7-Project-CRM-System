-- CRM Database Setup Script
-- This script creates the complete database schema and inserts sample data

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS CrmSystem;
USE CrmSystem;

-- Drop existing tables if they exist (in correct order to handle foreign keys)
DROP TABLE IF EXISTS RolePermissions;
DROP TABLE IF EXISTS UserRoles;
DROP TABLE IF EXISTS Permissions;
DROP TABLE IF EXISTS Roles;
DROP TABLE IF EXISTS Reminders;
DROP TABLE IF EXISTS ActionPlans;
DROP TABLE IF EXISTS Notes;
DROP TABLE IF EXISTS Meetings;
DROP TABLE IF EXISTS Schedules;
DROP TABLE IF EXISTS Clients;
DROP TABLE IF EXISTS ClientTypes;
DROP TABLE IF EXISTS MeetingTypes;
DROP TABLE IF EXISTS Employees;
DROP TABLE IF EXISTS Departments;
DROP TABLE IF EXISTS Users;

-- Create Users table
CREATE TABLE Users (
    UserId INT AUTO_INCREMENT PRIMARY KEY,
    FirstName VARCHAR(100) NOT NULL,
    MiddleName VARCHAR(100),
    LastName VARCHAR(100) NOT NULL,
    Email VARCHAR(255) UNIQUE NOT NULL,
    PasswordHash VARCHAR(255) NOT NULL,
    Phone VARCHAR(20),
    Position VARCHAR(100),
    DepartmentId INT,
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create Departments table
CREATE TABLE Departments (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Description TEXT,
    ManagerId INT,
    Status VARCHAR(50) DEFAULT 'Active',
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create Employees table
CREATE TABLE Employees (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    FirstName VARCHAR(100) NOT NULL,
    LastName VARCHAR(100) NOT NULL,
    Email VARCHAR(255) UNIQUE NOT NULL,
    Phone VARCHAR(20),
    Position VARCHAR(100),
    DepartmentId INT,
    HireDate DATE,
    Salary DECIMAL(10,2),
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (DepartmentId) REFERENCES Departments(Id)
);

-- Create ClientTypes table
CREATE TABLE ClientTypes (
    ClientTypeId INT AUTO_INCREMENT PRIMARY KEY,
    TypeName VARCHAR(100) NOT NULL,
    Description TEXT,
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create Clients table
CREATE TABLE Clients (
    ClientId INT AUTO_INCREMENT PRIMARY KEY,
    FirstName VARCHAR(100) NOT NULL,
    MiddleName VARCHAR(100),
    LastName VARCHAR(100) NOT NULL,
    Email VARCHAR(255),
    Phone VARCHAR(20),
    AddressLine1 VARCHAR(255),
    AddressLine2 VARCHAR(255),
    City VARCHAR(100),
    State VARCHAR(100),
    PostalCode VARCHAR(20),
    DateOfBirth DATE,
    Occupation VARCHAR(100),
    ClientTypeId INT,
    IsAssociate BOOLEAN DEFAULT FALSE,
    AssociateType VARCHAR(50),
    AssociationTag VARCHAR(100),
    ReferrerName VARCHAR(200),
    Relation VARCHAR(100),
    CreatedByUserId INT,
    IsActive BOOLEAN DEFAULT TRUE,
    IsDeleted BOOLEAN DEFAULT FALSE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (ClientTypeId) REFERENCES ClientTypes(ClientTypeId),
    FOREIGN KEY (CreatedByUserId) REFERENCES Users(UserId)
);

-- Create MeetingTypes table
CREATE TABLE MeetingTypes (
    MeetingTypeId INT AUTO_INCREMENT PRIMARY KEY,
    TypeName VARCHAR(100) NOT NULL,
    Description TEXT,
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create Meetings table
CREATE TABLE Meetings (
    MeetingId INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    Description TEXT,
    ClientId INT,
    MeetingTypeId INT,
    StartDateTime DATETIME NOT NULL,
    EndDateTime DATETIME NOT NULL,
    Location VARCHAR(255),
    Status VARCHAR(50) DEFAULT 'Scheduled',
    CreatedByUserId INT,
    IsDeleted BOOLEAN DEFAULT FALSE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (ClientId) REFERENCES Clients(ClientId),
    FOREIGN KEY (MeetingTypeId) REFERENCES MeetingTypes(MeetingTypeId),
    FOREIGN KEY (CreatedByUserId) REFERENCES Users(UserId)
);

-- Create Schedules table
CREATE TABLE Schedules (
    ScheduleId INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    Description TEXT,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    StartTime TIME,
    EndTime TIME,
    IsRecurring BOOLEAN DEFAULT FALSE,
    RecurrencePattern VARCHAR(50),
    CreatedByUserId INT,
    IsDeleted BOOLEAN DEFAULT FALSE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (CreatedByUserId) REFERENCES Users(UserId)
);

-- Create ActionPlans table
CREATE TABLE ActionPlans (
    ActionId INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    Description TEXT,
    ClientId INT,
    AssignedToUserId INT,
    DueDate DATETIME NOT NULL,
    Priority VARCHAR(20) DEFAULT 'Medium',
    Status VARCHAR(50) DEFAULT 'Pending',
    IsDeleted BOOLEAN DEFAULT FALSE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (ClientId) REFERENCES Clients(ClientId),
    FOREIGN KEY (AssignedToUserId) REFERENCES Users(UserId)
);

-- Create Notes table
CREATE TABLE Notes (
    NoteId INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    Content TEXT NOT NULL,
    ClientId INT,
    CreatedByUserId INT,
    CreatedByUserName VARCHAR(200),
    IsDeleted BOOLEAN DEFAULT FALSE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (ClientId) REFERENCES Clients(ClientId),
    FOREIGN KEY (CreatedByUserId) REFERENCES Users(UserId)
);

-- Create Reminders table
CREATE TABLE Reminders (
    ReminderId INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    Description TEXT,
    ReminderDateTime DATETIME NOT NULL,
    IsCompleted BOOLEAN DEFAULT FALSE,
    RelatedEntityType VARCHAR(50),
    RelatedEntityId INT,
    CreatedByUserId INT,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (CreatedByUserId) REFERENCES Users(UserId)
);

-- Create Roles table
CREATE TABLE Roles (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Description TEXT,
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create Permissions table
CREATE TABLE Permissions (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Description TEXT,
    Module VARCHAR(50) NOT NULL,
    Action VARCHAR(50) NOT NULL,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create RolePermissions table
CREATE TABLE RolePermissions (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    RoleId INT NOT NULL,
    PermissionId INT NOT NULL,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (RoleId) REFERENCES Roles(Id),
    FOREIGN KEY (PermissionId) REFERENCES Permissions(Id),
    UNIQUE KEY unique_role_permission (RoleId, PermissionId)
);

-- Create UserRoles table
CREATE TABLE UserRoles (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    UserId INT NOT NULL,
    RoleId INT NOT NULL,
    AssignedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserId) REFERENCES Users(UserId),
    FOREIGN KEY (RoleId) REFERENCES Roles(Id),
    UNIQUE KEY unique_user_role (UserId, RoleId)
);

-- Insert sample data

-- Insert Users
INSERT INTO Users (FirstName, LastName, Email, PasswordHash, Phone, Position) VALUES
('Admin', 'User', 'admin@crm.com', '$2a$11$8466', '+1-555-0001', 'System Administrator'),
('John', 'Doe', 'john.doe@crm.com', '$2a$11$8466', '+1-555-0002', 'Sales Manager'),
('Jane', 'Smith', 'jane.smith@crm.com', '$2a$11$8466', '+1-555-0003', 'Account Manager');

-- Insert Departments
INSERT INTO Departments (Name, Description, ManagerId) VALUES
('Sales', 'Sales and Business Development', 2),
('Marketing', 'Marketing and Promotions', 3),
('IT', 'Information Technology', 1),
('Finance', 'Financial Management', NULL),
('HR', 'Human Resources', NULL),
('Operations', 'Daily Operations', NULL),
('Customer Service', 'Client Support', NULL),
('Legal', 'Legal Affairs', NULL),
('Research', 'Research and Development', NULL);

-- Insert Employees
INSERT INTO Employees (FirstName, LastName, Email, Phone, Position, DepartmentId, HireDate, Salary) VALUES
('Alice', 'Johnson', 'alice.johnson@crm.com', '+1-555-1001', 'Sales Executive', 1, '2023-01-15', 55000.00),
('Bob', 'Wilson', 'bob.wilson@crm.com', '+1-555-1002', 'Marketing Specialist', 2, '2023-02-20', 50000.00),
('Carol', 'Brown', 'carol.brown@crm.com', '+1-555-1003', 'IT Support', 3, '2023-03-10', 45000.00),
('David', 'Davis', 'david.davis@crm.com', '+1-555-1004', 'Financial Analyst', 4, '2023-04-05', 60000.00),
('Eva', 'Miller', 'eva.miller@crm.com', '+1-555-1005', 'HR Coordinator', 5, '2023-05-12', 48000.00);

-- Insert Client Types
INSERT INTO ClientTypes (TypeName, Description) VALUES
('Individual', 'Individual clients'),
('Corporate', 'Corporate clients'),
('Government', 'Government entities'),
('Non-Profit', 'Non-profit organizations');

-- Insert Clients
INSERT INTO Clients (FirstName, LastName, Email, Phone, AddressLine1, City, State, PostalCode, ClientTypeId, CreatedByUserId) VALUES
('Amazon', 'Web Services', 'contact@aws.amazon.com', '555-0201', '410 Terry Ave N', 'Seattle', 'WA', '98109', 2, 1),
('Robert', 'Garcia', 'robert.garcia@gmail.com', '555-0202', '789 Sunset Blvd', 'Los Angeles', 'CA', '90028', 1, 1),
('Google LLC', 'Enterprise', 'enterprise@google.com', '555-0203', '1600 Amphitheatre Pkwy', 'Mountain View', 'CA', '94043', 2, 1),
('Department of Health', 'IT Division', 'it@health.gov', '555-0204', '200 Independence Ave SW', 'Washington', 'DC', '20201', 3, 1),
('Rajesh', 'Sharma', 'rajesh.sharma@gmail.com', '+91-9876543210', '123 MG Road', 'Mumbai', 'Maharashtra', '400001', 1, 1),
('Priya', 'Patel', 'priya.patel@yahoo.com', '+91-9876543211', '456 Brigade Road', 'Bangalore', 'Karnataka', '560001', 1, 1),
('Amit', 'Singh', 'amit.singh@hotmail.com', '+91-9876543212', '789 Connaught Place', 'New Delhi', 'Delhi', '110001', 1, 1),
('Sunita', 'Gupta', 'sunita.gupta@gmail.com', '+91-9876543213', '321 Park Street', 'Kolkata', 'West Bengal', '700001', 1, 1),
('Kevil', 'Gandhi', 'kevil@gmail.com', '9988563204', 'Manibaug Soc., 26', 'Surat', 'Gujarat', '395004', 1, 1),
('Summet', 'Patel', 'summet@gmail.com', '9985632014', 'Manibaug Soc., 26', 'Surat', 'Gujarat', '395004', 2, 1),
('Microsoft', 'Corporation', 'contact@microsoft.com', '555-0301', '1 Microsoft Way', 'Redmond', 'WA', '98052', 2, 1),
('Tesla Inc', 'Sales', 'sales@tesla.com', '555-0302', '1 Tesla Road', 'Austin', 'TX', '78725', 2, 1);

-- Insert Meeting Types
INSERT INTO MeetingTypes (TypeName, Description) VALUES
('Initial Consultation', 'First meeting with potential client'),
('Follow-up', 'Follow-up meeting'),
('Project Review', 'Project status review'),
('Contract Negotiation', 'Contract discussion and negotiation'),
('Training Session', 'Training and onboarding');

-- Insert Meetings
INSERT INTO Meetings (Title, Description, ClientId, MeetingTypeId, StartDateTime, EndDateTime, Location, Status, CreatedByUserId) VALUES
('AWS Partnership Discussion', 'Discuss cloud services partnership', 1, 1, '2025-09-30 10:00:00', '2025-09-30 11:00:00', 'Conference Room A', 'Scheduled', 1),
('Robert Garcia Consultation', 'Initial investment consultation', 2, 1, '2025-10-01 14:00:00', '2025-10-01 15:00:00', 'Office', 'Scheduled', 2),
('Google Enterprise Review', 'Quarterly business review', 3, 3, '2025-10-02 09:00:00', '2025-10-02 10:30:00', 'Virtual', 'Scheduled', 1),
('Health Dept Contract', 'Contract negotiation meeting', 4, 4, '2025-10-03 11:00:00', '2025-10-03 12:00:00', 'Government Office', 'Scheduled', 2),
('Rajesh Investment Plan', 'Investment portfolio review', 5, 2, '2025-10-04 16:00:00', '2025-10-04 17:00:00', 'Mumbai Office', 'Scheduled', 1),
('Priya Financial Planning', 'Financial planning session', 6, 1, '2025-10-05 10:30:00', '2025-10-05 11:30:00', 'Bangalore Office', 'Scheduled', 2),
('Amit Portfolio Review', 'Investment portfolio review', 7, 3, '2025-10-06 15:00:00', '2025-10-06 16:00:00', 'Delhi Office', 'Scheduled', 1),
('Sunita Consultation', 'Investment consultation', 8, 1, '2025-10-07 13:00:00', '2025-10-07 14:00:00', 'Kolkata Office', 'Scheduled', 2),
('Kevil Project Meeting', 'Project status discussion', 9, 3, '2025-10-08 11:00:00', '2025-10-08 12:00:00', 'Surat Office', 'Scheduled', 1),
('Microsoft Partnership', 'Technology partnership discussion', 11, 4, '2025-10-09 14:00:00', '2025-10-09 15:30:00', 'Microsoft Office', 'Scheduled', 1);

-- Insert Schedules
INSERT INTO Schedules (Title, Description, StartDate, EndDate, StartTime, EndTime, IsRecurring, RecurrencePattern, CreatedByUserId) VALUES
('Weekly Team Meeting', 'Weekly team sync meeting', '2025-09-30', '2025-12-31', '09:00:00', '10:00:00', TRUE, 'Weekly', 1),
('Monthly Client Review', 'Monthly client portfolio review', '2025-10-01', '2025-12-31', '14:00:00', '16:00:00', TRUE, 'Monthly', 2),
('Quarterly Business Review', 'Quarterly business performance review', '2025-10-01', '2025-12-31', '10:00:00', '12:00:00', TRUE, 'Quarterly', 1),
('Daily Standup', 'Daily team standup meeting', '2025-09-30', '2025-12-31', '08:30:00', '09:00:00', TRUE, 'Daily', 2),
('Training Session', 'Monthly training session', '2025-10-15', '2025-12-31', '13:00:00', '15:00:00', TRUE, 'Monthly', 1);

-- Insert Action Plans
INSERT INTO ActionPlans (Title, Description, ClientId, AssignedToUserId, DueDate, Priority, Status) VALUES
('AWS Contract Preparation', 'Prepare contract documents for AWS partnership', 1, 1, '2025-10-15 17:00:00', 'High', 'In Progress'),
('Robert Investment Analysis', 'Analyze investment options for Robert Garcia', 2, 2, '2025-10-10 17:00:00', 'Medium', 'Pending'),
('Google Integration Plan', 'Create integration plan for Google services', 3, 1, '2025-10-20 17:00:00', 'High', 'Pending'),
('Health Dept Compliance', 'Ensure compliance with government regulations', 4, 2, '2025-10-25 17:00:00', 'High', 'Pending'),
('Rajesh Portfolio Setup', 'Set up investment portfolio for Rajesh', 5, 1, '2025-10-12 17:00:00', 'Medium', 'In Progress'),
('Priya Financial Report', 'Generate financial report for Priya', 6, 2, '2025-10-08 17:00:00', 'Low', 'Completed'),
('Amit Risk Assessment', 'Conduct risk assessment for Amit', 7, 1, '2025-10-18 17:00:00', 'Medium', 'Pending'),
('Sunita Investment Strategy', 'Develop investment strategy for Sunita', 8, 2, '2025-10-22 17:00:00', 'Medium', 'Pending'),
('Kevil Project Delivery', 'Complete project deliverables for Kevil', 9, 1, '2025-10-30 17:00:00', 'High', 'In Progress'),
('Microsoft Tech Review', 'Technical review for Microsoft partnership', 11, 1, '2025-11-05 17:00:00', 'High', 'Pending');

-- Insert Notes
INSERT INTO Notes (Title, Content, ClientId, CreatedByUserId, CreatedByUserName) VALUES
('AWS Initial Discussion', 'Client interested in cloud migration services. Discussed pricing and timeline.', 1, 1, 'Admin User'),
('Robert Investment Goals', 'Client wants to invest $50K in diversified portfolio. Risk tolerance: Medium.', 2, 2, 'John Doe'),
('Google Partnership Terms', 'Discussed revenue sharing model and technical requirements.', 3, 1, 'Admin User'),
('Health Dept Requirements', 'Government client requires HIPAA compliance and security certifications.', 4, 2, 'John Doe'),
('Rajesh Family Planning', 'Client planning for children education and retirement. Long-term investment horizon.', 5, 1, 'Admin User'),
('Priya Startup Investment', 'Client interested in startup investments and venture capital opportunities.', 6, 2, 'John Doe'),
('Amit Real Estate', 'Client considering real estate investment in Delhi NCR region.', 7, 1, 'Admin User'),
('Sunita Mutual Funds', 'Client prefers mutual fund investments over direct equity.', 8, 2, 'John Doe'),
('Kevil Tech Project', 'CRM system development project. Phase 1 completed successfully.', 9, 1, 'Admin User'),
('Microsoft Integration', 'Discussed Office 365 integration and Azure services.', 11, 1, 'Admin User');

-- Insert Roles
INSERT INTO Roles (Name, Description) VALUES
('Administrator', 'Full system access and management'),
('Manager', 'Department management and oversight'),
('Employee', 'Standard employee access');

-- Insert Permissions
INSERT INTO Permissions (Name, Description, Module, Action) VALUES
('View Clients', 'View client information', 'Clients', 'Read'),
('Create Clients', 'Create new clients', 'Clients', 'Create'),
('Edit Clients', 'Edit client information', 'Clients', 'Update'),
('Delete Clients', 'Delete clients', 'Clients', 'Delete'),
('View Meetings', 'View meeting information', 'Meetings', 'Read'),
('Create Meetings', 'Schedule new meetings', 'Meetings', 'Create'),
('Edit Meetings', 'Edit meeting details', 'Meetings', 'Update'),
('Delete Meetings', 'Cancel meetings', 'Meetings', 'Delete'),
('View Reports', 'View system reports', 'Reports', 'Read'),
('Manage Users', 'Manage user accounts', 'Users', 'Manage'),
('View Dashboard', 'Access dashboard', 'Dashboard', 'Read'),
('Manage System', 'System administration', 'System', 'Manage');

-- Insert Role Permissions
INSERT INTO RolePermissions (RoleId, PermissionId) VALUES
-- Administrator gets all permissions
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (1, 7), (1, 8), (1, 9), (1, 10), (1, 11), (1, 12),
-- Manager gets most permissions except system management
(2, 1), (2, 2), (2, 3), (2, 5), (2, 6), (2, 7), (2, 9), (2, 11),
-- Employee gets basic permissions
(3, 1), (3, 5), (3, 11);

-- Insert User Roles
INSERT INTO UserRoles (UserId, RoleId) VALUES
(1, 1), -- Admin User -> Administrator
(2, 2), -- John Doe -> Manager
(3, 3); -- Jane Smith -> Employee

-- Insert Reminders
INSERT INTO Reminders (Title, Description, ReminderDateTime, RelatedEntityType, RelatedEntityId, CreatedByUserId) VALUES
('AWS Meeting Reminder', 'Meeting with AWS team tomorrow at 10 AM', '2025-09-29 09:00:00', 'Meeting', 1, 1),
('Robert Follow-up', 'Follow up with Robert Garcia about investment decision', '2025-09-30 15:00:00', 'Client', 2, 2),
('Contract Deadline', 'AWS contract preparation deadline approaching', '2025-10-14 09:00:00', 'ActionPlan', 1, 1),
('Monthly Report', 'Prepare monthly client report', '2025-10-01 08:00:00', 'Schedule', 2, 2),
('Priya Portfolio Review', 'Review Priya investment portfolio performance', '2025-10-07 10:00:00', 'ActionPlan', 6, 2);

-- Add foreign key constraints that reference Users table
ALTER TABLE Departments ADD FOREIGN KEY (ManagerId) REFERENCES Users(UserId);
ALTER TABLE Users ADD FOREIGN KEY (DepartmentId) REFERENCES Departments(Id);

COMMIT;

-- Display success message
SELECT 'CRM Database setup completed successfully!' as Status;
SELECT 'Database: CrmSystem' as DatabaseName;
SELECT COUNT(*) as TotalTables FROM information_schema.tables WHERE table_schema = 'CrmSystem';
