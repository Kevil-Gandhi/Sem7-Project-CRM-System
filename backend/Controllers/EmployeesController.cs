using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;
using CRM.Services;
using System.Linq;

namespace CRM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EmployeesController : ControllerBase
{
    private readonly CrmContext _context;
    private readonly IEmailService _emailService;

    public EmployeesController(CrmContext context, IEmailService emailService)
    {
        _context = context;
        _emailService = emailService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetEmployees()
    {
        try
        {
            var employees = await _context.Employees
                .Include(e => e.Department)
                .Where(e => e.Status == "Active")
                .Select(e => new {
                    e.Id,
                    e.FirstName,
                    e.LastName,
                    e.Email,
                    e.Phone,
                    e.Position,
                    e.DepartmentId,
                    Department = e.Department != null ? new {
                        e.Department.Id,
                        e.Department.Name
                    } : null,
                    e.Salary,
                    e.HireDate,
                    e.Status,
                    e.CreatedAt
                })
                .ToListAsync();

            return Ok(employees);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetEmployee(int id)
    {
        try
        {
            var employee = await _context.Employees
                .Where(e => e.Id == id && e.Status == "Active")
                .Select(e => new {
                    e.Id,
                    e.FirstName,
                    e.LastName,
                    e.Email,
                    e.Phone,
                    e.Position,
                    e.DepartmentId,
                    e.Salary,
                    e.HireDate,
                    e.Status,
                    e.CreatedAt
                })
                .FirstOrDefaultAsync();

            if (employee == null)
                return NotFound();

            return Ok(employee);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpGet("department/{departmentId}/positions")]
    public async Task<ActionResult<IEnumerable<object>>> GetDepartmentPositions(int departmentId)
    {
        try
        {
            // Get department name first to map correctly
            var department = await _context.Departments.FindAsync(departmentId);
            if (department == null)
                return NotFound("Department not found");

            var positions = new List<object>();
            
            switch (department.Name.ToLower())
            {
                case "sales":
                    positions = new List<object>
                    {
                        new { Id = 1, PositionName = "Sales Manager", Description = "Sales team management" },
                        new { Id = 2, PositionName = "Senior Sales Executive", Description = "Senior sales role" },
                        new { Id = 3, PositionName = "Sales Executive", Description = "Sales execution" },
                        new { Id = 4, PositionName = "Sales Associate", Description = "Entry level sales" },
                        new { Id = 5, PositionName = "Business Development Manager", Description = "Business development" },
                        new { Id = 6, PositionName = "Account Manager", Description = "Client account management" }
                    };
                    break;
                case "marketing":
                    positions = new List<object>
                    {
                        new { Id = 7, PositionName = "Marketing Manager", Description = "Marketing team management" },
                        new { Id = 8, PositionName = "Digital Marketing Specialist", Description = "Digital marketing" },
                        new { Id = 9, PositionName = "Content Marketing Manager", Description = "Content strategy" },
                        new { Id = 10, PositionName = "Marketing Executive", Description = "Marketing execution" },
                        new { Id = 11, PositionName = "Brand Manager", Description = "Brand management" },
                        new { Id = 12, PositionName = "Marketing Analyst", Description = "Marketing analytics" }
                    };
                    break;
                case "it":
                    positions = new List<object>
                    {
                        new { Id = 13, PositionName = "IT Manager", Description = "IT team management" },
                        new { Id = 14, PositionName = "Software Developer", Description = "Software development" },
                        new { Id = 15, PositionName = "Senior Software Developer", Description = "Senior development role" },
                        new { Id = 16, PositionName = "System Administrator", Description = "System administration" },
                        new { Id = 17, PositionName = "Network Engineer", Description = "Network management" },
                        new { Id = 18, PositionName = "Database Administrator", Description = "Database management" },
                        new { Id = 19, PositionName = "DevOps Engineer", Description = "DevOps and deployment" },
                        new { Id = 20, PositionName = "IT Support Specialist", Description = "Technical support" }
                    };
                    break;
                case "hr":
                    positions = new List<object>
                    {
                        new { Id = 21, PositionName = "HR Manager", Description = "Human resources management" },
                        new { Id = 22, PositionName = "HR Executive", Description = "HR operations" },
                        new { Id = 23, PositionName = "Recruiter", Description = "Talent acquisition" },
                        new { Id = 24, PositionName = "Training Coordinator", Description = "Training and development" },
                        new { Id = 25, PositionName = "HR Business Partner", Description = "Strategic HR support" },
                        new { Id = 26, PositionName = "Compensation Analyst", Description = "Compensation analysis" }
                    };
                    break;
                case "finance":
                    positions = new List<object>
                    {
                        new { Id = 27, PositionName = "Finance Manager", Description = "Financial management" },
                        new { Id = 28, PositionName = "Senior Accountant", Description = "Senior accounting role" },
                        new { Id = 29, PositionName = "Accountant", Description = "General accounting" },
                        new { Id = 30, PositionName = "Financial Analyst", Description = "Financial analysis" },
                        new { Id = 31, PositionName = "Accounts Payable Specialist", Description = "AP management" },
                        new { Id = 32, PositionName = "Accounts Receivable Specialist", Description = "AR management" },
                        new { Id = 33, PositionName = "Tax Specialist", Description = "Tax compliance" }
                    };
                    break;
                case "research & development":
                    positions = new List<object>
                    {
                        new { Id = 34, PositionName = "R&D Manager", Description = "Research and development management" },
                        new { Id = 35, PositionName = "Research Scientist", Description = "Scientific research" },
                        new { Id = 36, PositionName = "Product Development Manager", Description = "Product development" },
                        new { Id = 37, PositionName = "Innovation Specialist", Description = "Innovation and new ideas" },
                        new { Id = 38, PositionName = "Technical Researcher", Description = "Technical research" },
                        new { Id = 39, PositionName = "Data Scientist", Description = "Data analysis and modeling" }
                    };
                    break;
                case "customer support":
                    positions = new List<object>
                    {
                        new { Id = 40, PositionName = "Customer Support Manager", Description = "Support team management" },
                        new { Id = 41, PositionName = "Senior Support Specialist", Description = "Senior support role" },
                        new { Id = 42, PositionName = "Customer Support Specialist", Description = "Customer support" },
                        new { Id = 43, PositionName = "Technical Support Engineer", Description = "Technical support" },
                        new { Id = 44, PositionName = "Customer Success Manager", Description = "Customer success" },
                        new { Id = 45, PositionName = "Support Analyst", Description = "Support analytics" }
                    };
                    break;
                case "legal & compliance":
                    positions = new List<object>
                    {
                        new { Id = 46, PositionName = "Legal Manager", Description = "Legal team management" },
                        new { Id = 47, PositionName = "Compliance Officer", Description = "Regulatory compliance" },
                        new { Id = 48, PositionName = "Legal Counsel", Description = "Legal advisory" },
                        new { Id = 49, PositionName = "Contract Specialist", Description = "Contract management" },
                        new { Id = 50, PositionName = "Risk Manager", Description = "Risk assessment and management" },
                        new { Id = 51, PositionName = "Paralegal", Description = "Legal support" }
                    };
                    break;
                case "business development":
                    positions = new List<object>
                    {
                        new { Id = 52, PositionName = "Business Development Manager", Description = "Business development management" },
                        new { Id = 53, PositionName = "Partnership Manager", Description = "Strategic partnerships" },
                        new { Id = 54, PositionName = "Business Analyst", Description = "Business analysis" },
                        new { Id = 55, PositionName = "Strategy Consultant", Description = "Strategic consulting" },
                        new { Id = 56, PositionName = "Market Research Analyst", Description = "Market research" },
                        new { Id = 57, PositionName = "Project Manager", Description = "Project management" }
                    };
                    break;
                default:
                    positions = new List<object>
                    {
                        new { Id = 58, PositionName = "Manager", Description = "General management" },
                        new { Id = 59, PositionName = "Executive", Description = "General executive role" },
                        new { Id = 60, PositionName = "Associate", Description = "Associate level position" },
                        new { Id = 61, PositionName = "Specialist", Description = "Subject matter specialist" }
                    };
                    break;
            }

            return Ok(positions);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpPost]
    public async Task<ActionResult<Employee>> PostEmployee(Employee employee)
    {
        try
        {
            employee.CreatedAt = DateTime.UtcNow;
            employee.UpdatedAt = DateTime.UtcNow;
            
            // Generate temporary password
            var temporaryPassword = GenerateTemporaryPassword();
            
            _context.Employees.Add(employee);
            await _context.SaveChangesAsync();

            // Get department name for email
            var department = await _context.Departments.FindAsync(employee.DepartmentId);
            var departmentName = department?.Name ?? "Unknown Department";

            // Send welcome email
            try
            {
                await _emailService.SendEmployeeWelcomeEmailAsync(
                    employee.Email,
                    $"{employee.FirstName} {employee.LastName}",
                    departmentName,
                    employee.Position,
                    temporaryPassword
                );
                Console.WriteLine($"Welcome email sent to {employee.Email}");
            }
            catch (Exception emailEx)
            {
                Console.WriteLine($"Failed to send welcome email: {emailEx.Message}");
                // Don't fail the employee creation if email fails
            }

            return CreatedAtAction(nameof(GetEmployee), new { id = employee.Id }, employee);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    private string GenerateTemporaryPassword()
    {
        // Generate a secure temporary password
        var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
        var random = new Random();
        return new string(Enumerable.Repeat(chars, 12)
            .Select(s => s[random.Next(s.Length)]).ToArray());
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutEmployee(int id, Employee employee)
    {
        try
        {
            if (id != employee.Id)
                return BadRequest(new { error = "ID mismatch" });

            // Check if employee exists
            var existingEmployee = await _context.Employees.FindAsync(id);
            if (existingEmployee == null)
                return NotFound(new { error = "Employee not found" });

            // Update fields
            existingEmployee.FirstName = employee.FirstName;
            existingEmployee.LastName = employee.LastName;
            existingEmployee.Email = employee.Email;
            existingEmployee.Phone = employee.Phone;
            existingEmployee.Address = employee.Address;
            existingEmployee.DateOfBirth = employee.DateOfBirth;
            existingEmployee.HireDate = employee.HireDate;
            existingEmployee.Position = employee.Position;
            existingEmployee.DepartmentId = employee.DepartmentId;
            existingEmployee.ManagerId = employee.ManagerId;
            existingEmployee.Salary = employee.Salary;
            existingEmployee.Status = employee.Status;
            existingEmployee.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return Ok(new { success = true, message = "Employee updated successfully" });
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!EmployeeExists(id))
                return NotFound(new { error = "Employee not found" });
            throw;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error updating employee: {ex.Message}");
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteEmployee(int id)
    {
        var employee = await _context.Employees.FindAsync(id);
        if (employee == null)
            return NotFound();

        employee.Status = "Inactive";
        employee.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool EmployeeExists(int id)
    {
        return _context.Employees.Any(e => e.Id == id);
    }
}
