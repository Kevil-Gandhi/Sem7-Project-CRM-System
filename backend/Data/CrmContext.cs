using Microsoft.EntityFrameworkCore;
using CRM.Models;

namespace CRM.Data;

public class CrmContext : DbContext
{
    public CrmContext(DbContextOptions<CrmContext> options) : base(options) { }

    public DbSet<User> Users { get; set; }
    public DbSet<Client> Clients { get; set; }
    public DbSet<Meeting> Meetings { get; set; }
    public DbSet<Note> Notes { get; set; }
    public DbSet<ActionPlan> ActionPlans { get; set; }
    public DbSet<Schedule> Schedules { get; set; }
    public DbSet<Reminder> Reminders { get; set; }
    public DbSet<ClientType> ClientTypes { get; set; }
    public DbSet<MeetingType> MeetingTypes { get; set; }
    public DbSet<Employee> Employees { get; set; }
    public DbSet<Department> Departments { get; set; }
    public DbSet<DepartmentManager> DepartmentManagers { get; set; }
    public DbSet<DepartmentPosition> DepartmentPositions { get; set; }
    public DbSet<FileUpload> FileUploads { get; set; }
    public DbSet<Role> Roles { get; set; }
    public DbSet<Permission> Permissions { get; set; }
    public DbSet<UserRole> UserRoles { get; set; }
    public DbSet<RolePermission> RolePermissions { get; set; }
    public DbSet<Country> Countries { get; set; }
    public DbSet<State> States { get; set; }
    public DbSet<City> Cities { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        // Configure relationships
        modelBuilder.Entity<Client>()
            .HasOne(c => c.CreatedByUser)
            .WithMany()
            .HasForeignKey(c => c.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Meeting>()
            .HasOne(m => m.CreatedByUser)
            .WithMany()
            .HasForeignKey(m => m.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Note>()
            .HasOne(n => n.CreatedByUser)
            .WithMany()
            .HasForeignKey(n => n.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<ActionPlan>()
            .HasOne(a => a.CreatedByUser)
            .WithMany()
            .HasForeignKey(a => a.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<ActionPlan>()
            .HasOne(a => a.AssignedToUser)
            .WithMany()
            .HasForeignKey(a => a.AssignedToUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Schedule>()
            .HasOne(s => s.CreatedByUser)
            .WithMany()
            .HasForeignKey(s => s.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Schedule>()
            .HasOne(s => s.AssignedToUser)
            .WithMany()
            .HasForeignKey(s => s.AssignedToUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Reminder>()
            .HasOne(r => r.CreatedByUser)
            .WithMany()
            .HasForeignKey(r => r.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Reminder>()
            .HasOne(r => r.AssignedToUser)
            .WithMany()
            .HasForeignKey(r => r.AssignedToUserId)
            .OnDelete(DeleteBehavior.Restrict);

        // Employee relationships
        modelBuilder.Entity<Employee>()
            .HasOne(e => e.Manager)
            .WithMany(e => e.Subordinates)
            .HasForeignKey(e => e.ManagerId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Employee>()
            .HasOne(e => e.Department)
            .WithMany(d => d.Employees)
            .HasForeignKey(e => e.DepartmentId)
            .OnDelete(DeleteBehavior.Restrict);

        // Department Manager relationships
        modelBuilder.Entity<DepartmentManager>()
            .HasOne(dm => dm.Department)
            .WithMany(d => d.DepartmentManagers)
            .HasForeignKey(dm => dm.DepartmentId);

        modelBuilder.Entity<DepartmentManager>()
            .HasOne(dm => dm.Employee)
            .WithMany(e => e.ManagedDepartments)
            .HasForeignKey(dm => dm.EmployeeId);

        // Department Position relationships
        modelBuilder.Entity<DepartmentPosition>()
            .HasOne(dp => dp.Department)
            .WithMany()
            .HasForeignKey(dp => dp.DepartmentId);

        // FileUpload relationships
        modelBuilder.Entity<FileUpload>()
            .HasOne(f => f.Client)
            .WithMany()
            .HasForeignKey(f => f.ClientId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<FileUpload>()
            .HasOne(f => f.Meeting)
            .WithMany()
            .HasForeignKey(f => f.MeetingId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<FileUpload>()
            .HasOne(f => f.UploadedByUser)
            .WithMany()
            .HasForeignKey(f => f.UploadedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        // Role relationships
        modelBuilder.Entity<UserRole>()
            .HasKey(ur => new { ur.UserId, ur.RoleId });

        modelBuilder.Entity<UserRole>()
            .HasOne(ur => ur.User)
            .WithMany(u => u.UserRoles)
            .HasForeignKey(ur => ur.UserId);

        modelBuilder.Entity<UserRole>()
            .HasOne(ur => ur.Role)
            .WithMany(r => r.UserRoles)
            .HasForeignKey(ur => ur.RoleId);

        modelBuilder.Entity<RolePermission>()
            .HasKey(rp => new { rp.RoleId, rp.PermissionId });

        modelBuilder.Entity<RolePermission>()
            .HasOne(rp => rp.Role)
            .WithMany(r => r.RolePermissions)
            .HasForeignKey(rp => rp.RoleId);

        modelBuilder.Entity<RolePermission>()
            .HasOne(rp => rp.Permission)
            .WithMany(p => p.RolePermissions)
            .HasForeignKey(rp => rp.PermissionId);

        // Seed data
        modelBuilder.Entity<User>().HasData(
            new User
            {
                UserId = 1,
                FirstName = "Admin",
                LastName = "User",
                Email = "admin@crm.com",
                Phone = "1234567890",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
                Role = "Admin",
                IsActive = true
            }
        );

        modelBuilder.Entity<ClientType>().HasData(
            new ClientType { ClientTypeId = 1, TypeName = "New", Description = "New client" },
            new ClientType { ClientTypeId = 2, TypeName = "Existing", Description = "Existing client" },
            new ClientType { ClientTypeId = 3, TypeName = "Associate", Description = "Associate client" }
        );

        modelBuilder.Entity<MeetingType>().HasData(
            new MeetingType { MeetingTypeId = 1, TypeName = "Business", Description = "Business meeting" },
            new MeetingType { MeetingTypeId = 2, TypeName = "Follow-up", Description = "Follow-up meeting" },
            new MeetingType { MeetingTypeId = 3, TypeName = "Sales", Description = "Sales meeting" },
            new MeetingType { MeetingTypeId = 4, TypeName = "Consultation", Description = "Consultation meeting" }
        );

        modelBuilder.Entity<Department>().HasData(
            new Department { Id = 1, Name = "Investment Advisory", Description = "Investment advisory services", CreatedAt = DateTime.UtcNow },
            new Department { Id = 2, Name = "Wealth Management", Description = "Wealth management services", CreatedAt = DateTime.UtcNow },
            new Department { Id = 3, Name = "Research", Description = "Market research and analysis", CreatedAt = DateTime.UtcNow },
            new Department { Id = 4, Name = "Operations", Description = "Operations and support", CreatedAt = DateTime.UtcNow },
            new Department { Id = 5, Name = "Compliance", Description = "Regulatory compliance", CreatedAt = DateTime.UtcNow },
            new Department { Id = 6, Name = "Human Resources", Description = "HR and administration", CreatedAt = DateTime.UtcNow }
        );

        // Seed Department Positions
        modelBuilder.Entity<DepartmentPosition>().HasData(
            // Investment Advisory positions
            new DepartmentPosition { Id = 1, DepartmentId = 1, PositionName = "Investment Advisor", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 2, DepartmentId = 1, PositionName = "Senior Investment Advisor", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 3, DepartmentId = 1, PositionName = "Portfolio Manager", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 4, DepartmentId = 1, PositionName = "Relationship Manager", CreatedAt = DateTime.UtcNow },
            
            // Wealth Management positions
            new DepartmentPosition { Id = 5, DepartmentId = 2, PositionName = "Wealth Manager", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 6, DepartmentId = 2, PositionName = "Senior Wealth Manager", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 7, DepartmentId = 2, PositionName = "Financial Planner", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 8, DepartmentId = 2, PositionName = "Client Advisor", CreatedAt = DateTime.UtcNow },
            
            // Research positions
            new DepartmentPosition { Id = 9, DepartmentId = 3, PositionName = "Research Analyst", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 10, DepartmentId = 3, PositionName = "Senior Research Analyst", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 11, DepartmentId = 3, PositionName = "Quantitative Analyst", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 12, DepartmentId = 3, PositionName = "Market Strategist", CreatedAt = DateTime.UtcNow },
            
            // Operations positions
            new DepartmentPosition { Id = 13, DepartmentId = 4, PositionName = "Operations Manager", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 14, DepartmentId = 4, PositionName = "Operations Executive", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 15, DepartmentId = 4, PositionName = "Trade Settlement Officer", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 16, DepartmentId = 4, PositionName = "Client Services Executive", CreatedAt = DateTime.UtcNow },
            
            // Compliance positions
            new DepartmentPosition { Id = 17, DepartmentId = 5, PositionName = "Compliance Officer", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 18, DepartmentId = 5, PositionName = "Senior Compliance Officer", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 19, DepartmentId = 5, PositionName = "Risk Manager", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 20, DepartmentId = 5, PositionName = "Audit Executive", CreatedAt = DateTime.UtcNow },
            
            // HR positions
            new DepartmentPosition { Id = 21, DepartmentId = 6, PositionName = "HR Manager", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 22, DepartmentId = 6, PositionName = "HR Executive", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 23, DepartmentId = 6, PositionName = "Recruiter", CreatedAt = DateTime.UtcNow },
            new DepartmentPosition { Id = 24, DepartmentId = 6, PositionName = "Training Coordinator", CreatedAt = DateTime.UtcNow }
        );

        // Seed Roles
        modelBuilder.Entity<Role>().HasData(
            new Role { Id = 1, Name = "Admin", Description = "Full system access" },
            new Role { Id = 2, Name = "Manager", Description = "Department management access" },
            new Role { Id = 3, Name = "Employee", Description = "Basic user access" }
        );

        // Seed Permissions
        var permissions = new List<Permission>();
        var modules = new[] { "Clients", "Meetings", "ActionPlans", "Reports", "Users", "Files" };
        var actions = new[] { "Create", "Read", "Update", "Delete" };
        int permissionId = 1;

        foreach (var module in modules)
        {
            foreach (var action in actions)
            {
                permissions.Add(new Permission
                {
                    Id = permissionId++,
                    Name = $"{module}.{action}",
                    Module = module,
                    Action = action,
                    Description = $"{action} {module}"
                });
            }
        }
        modelBuilder.Entity<Permission>().HasData(permissions);

        // Seed Admin Role Permissions (all permissions)
        var adminRolePermissions = new List<RolePermission>();
        for (int i = 1; i <= permissions.Count; i++)
        {
            adminRolePermissions.Add(new RolePermission { RoleId = 1, PermissionId = i });
        }
        modelBuilder.Entity<RolePermission>().HasData(adminRolePermissions);

        // Seed Admin User Role
        modelBuilder.Entity<UserRole>().HasData(
            new UserRole { UserId = 1, RoleId = 1, AssignedByUserId = 1 }
        );

        // Seed Countries
        modelBuilder.Entity<Country>().HasData(
            new Country { CountryId = 1, Name = "India", Code = "IN" },
            new Country { CountryId = 2, Name = "United States", Code = "US" },
            new Country { CountryId = 3, Name = "United Kingdom", Code = "UK" }
        );

        // Seed States for India
        modelBuilder.Entity<State>().HasData(
            new State { StateId = 1, Name = "Gujarat", Code = "GJ", CountryId = 1 },
            new State { StateId = 2, Name = "Maharashtra", Code = "MH", CountryId = 1 },
            new State { StateId = 3, Name = "Karnataka", Code = "KA", CountryId = 1 },
            new State { StateId = 4, Name = "Tamil Nadu", Code = "TN", CountryId = 1 },
            new State { StateId = 5, Name = "Delhi", Code = "DL", CountryId = 1 }
        );

        // Seed Cities for Gujarat
        modelBuilder.Entity<City>().HasData(
            new City { CityId = 1, Name = "Ahmedabad", StateId = 1 },
            new City { CityId = 2, Name = "Surat", StateId = 1 },
            new City { CityId = 3, Name = "Vadodara", StateId = 1 },
            new City { CityId = 4, Name = "Rajkot", StateId = 1 },
            new City { CityId = 5, Name = "Gandhinagar", StateId = 1 }
        );

        // Seed Cities for Maharashtra
        modelBuilder.Entity<City>().HasData(
            new City { CityId = 6, Name = "Mumbai", StateId = 2 },
            new City { CityId = 7, Name = "Pune", StateId = 2 },
            new City { CityId = 8, Name = "Nagpur", StateId = 2 },
            new City { CityId = 9, Name = "Nashik", StateId = 2 },
            new City { CityId = 10, Name = "Aurangabad", StateId = 2 }
        );
    }
}
