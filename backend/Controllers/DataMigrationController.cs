using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DataMigrationController : ControllerBase
    {
        private readonly CrmContext _context;

        public DataMigrationController(CrmContext context)
        {
            _context = context;
        }

        [HttpPost("create-employee-accounts")]
        public async Task<IActionResult> CreateEmployeeAccounts()
        {
            var employees = await _context.Employees
                .Include(e => e.Department)
                .Where(e => e.Status == "Active")
                .ToListAsync();

            var createdAccounts = new List<object>();

            foreach (var employee in employees)
            {
                // Check if user already exists
                var existingUser = await _context.Users
                    .FirstOrDefaultAsync(u => u.Email == employee.Email);

                if (existingUser == null)
                {
                    // Create user account
                    var user = new User
                    {
                        FirstName = employee.FirstName,
                        LastName = employee.LastName,
                        Email = employee.Email,
                        Role = GetRoleByPosition(employee.Position),
                        PasswordHash = BCrypt.Net.BCrypt.HashPassword("Employee@123"), // Default password
                        IsActive = true,
                        CreatedAt = DateTime.UtcNow
                    };

                    _context.Users.Add(user);
                    await _context.SaveChangesAsync();

                    // Assign role based on position/department
                    var roleId = GetRoleIdByPosition(employee.Position, employee.Department?.Name);
                    if (roleId > 0)
                    {
                        var userRole = new UserRole
                        {
                            UserId = user.UserId,
                            RoleId = roleId,
                            AssignedByUserId = 1, // Admin
                            AssignedAt = DateTime.UtcNow
                        };

                        _context.UserRoles.Add(userRole);
                        await _context.SaveChangesAsync();
                    }

                    createdAccounts.Add(new
                    {
                        EmployeeId = employee.Id,
                        Name = $"{employee.FirstName} {employee.LastName}",
                        Email = employee.Email,
                        Role = user.Role,
                        DefaultPassword = "Employee@123"
                    });
                }
            }

            return Ok(new { 
                Message = $"Created {createdAccounts.Count} employee accounts",
                Accounts = createdAccounts
            });
        }

        [HttpGet("existing-data")]
        public async Task<IActionResult> GetExistingData()
        {
            var employees = await _context.Employees
                .Include(e => e.Department)
                .Select(e => new {
                    e.Id,
                    e.FirstName,
                    e.LastName,
                    e.Email,
                    e.Position,
                    Department = e.Department != null ? e.Department.Name : "Unknown",
                    e.Status
                })
                .ToListAsync();

            var users = await _context.Users
                .Where(u => u.IsActive)
                .Select(u => new {
                    u.UserId,
                    u.FirstName,
                    u.LastName,
                    u.Email,
                    u.Role
                })
                .ToListAsync();

            var roles = await _context.Roles
                .Include(r => r.RolePermissions)
                .ThenInclude(rp => rp.Permission)
                .Select(r => new {
                    r.Id,
                    r.Name,
                    r.Description,
                    Permissions = r.RolePermissions.Select(rp => new {
                        rp.Permission.Name,
                        rp.Permission.Module,
                        rp.Permission.Action
                    })
                })
                .ToListAsync();

            return Ok(new { Employees = employees, Users = users, Roles = roles });
        }

        private string GetRoleByPosition(string position)
        {
            return position.ToLower() switch
            {
                var p when p.Contains("manager") || p.Contains("head") => "Manager",
                var p when p.Contains("hr") || p.Contains("human") => "HR",
                var p when p.Contains("admin") || p.Contains("director") => "Admin",
                _ => "Employee"
            };
        }

        [HttpPost("fix-employee-departments")]
        public async Task<IActionResult> FixEmployeeDepartments()
        {
            var employees = await _context.Employees.ToListAsync();
            var departments = await _context.Departments.ToListAsync();
            
            if (!departments.Any())
            {
                return BadRequest("No departments found. Please create departments first.");
            }

            var updatedEmployees = new List<object>();

            foreach (var employee in employees)
            {
                if (employee.DepartmentId == 0 || !departments.Any(d => d.Id == employee.DepartmentId))
                {
                    // Assign department based on position
                    var department = GetDepartmentByPosition(employee.Position, departments);
                    employee.DepartmentId = department.Id;
                    
                    updatedEmployees.Add(new
                    {
                        EmployeeId = employee.Id,
                        Name = $"{employee.FirstName} {employee.LastName}",
                        Position = employee.Position,
                        AssignedDepartment = department.Name
                    });
                }
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                Message = $"Updated {updatedEmployees.Count} employee department assignments",
                UpdatedEmployees = updatedEmployees
            });
        }

        private Department GetDepartmentByPosition(string position, List<Department> departments)
        {
            var pos = position.ToLower();
            
            // Try to match by position keywords
            var hrDept = departments.FirstOrDefault(d => 
                d.Name.ToLower().Contains("hr") || 
                d.Name.ToLower().Contains("human"));
            if (hrDept != null && (pos.Contains("hr") || pos.Contains("human")))
                return hrDept;

            var itDept = departments.FirstOrDefault(d => 
                d.Name.ToLower().Contains("it") || 
                d.Name.ToLower().Contains("tech"));
            if (itDept != null && (pos.Contains("it") || pos.Contains("tech") || pos.Contains("developer")))
                return itDept;

            var salesDept = departments.FirstOrDefault(d => 
                d.Name.ToLower().Contains("sales") || 
                d.Name.ToLower().Contains("marketing"));
            if (salesDept != null && (pos.Contains("sales") || pos.Contains("marketing")))
                return salesDept;

            var financeDept = departments.FirstOrDefault(d => 
                d.Name.ToLower().Contains("finance") || 
                d.Name.ToLower().Contains("account"));
            if (financeDept != null && (pos.Contains("finance") || pos.Contains("account")))
                return financeDept;

            // Default to first department
            return departments.First();
        }

        private int GetRoleIdByPosition(string position, string? department)
        {
            var role = GetRoleByPosition(position);
            return role switch
            {
                "Admin" => 1,
                "Manager" => 2,
                "HR" => 2,
                "Employee" => 3,
                _ => 3
            };
        }
    }
}
