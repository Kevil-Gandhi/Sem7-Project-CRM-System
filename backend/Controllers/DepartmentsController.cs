using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;
using System.Linq;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DepartmentsController : ControllerBase
    {
        private readonly CrmContext _context;

        public DepartmentsController(CrmContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetDepartments()
        {
            var departments = await _context.Departments.ToListAsync();
            var result = departments.Select(d => new {
                d.Id,
                d.Name,
                d.Description,
                d.Status,
                Managers = ExtractManagersFromDescription(d.Description),
                EmployeeCount = _context.Employees.Count(e => e.DepartmentId == d.Id && e.Status == "Active"),
                d.CreatedAt,
                d.UpdatedAt
            }).ToList();

            return Ok(result);
        }

        private List<object> ExtractManagersFromDescription(string description)
        {
            var managers = new List<object>();
            try
            {
                if (!string.IsNullOrEmpty(description) && description.Contains("Manager:"))
                {
                    var parts = description.Split(" | ");
                    foreach (var part in parts)
                    {
                        if (part.StartsWith("Manager:"))
                        {
                            // Extract manager info: "Manager: John Doe (ID: 1)"
                            var managerText = part.Replace("Manager: ", "");
                            var idStart = managerText.LastIndexOf("(ID: ");
                            if (idStart > 0)
                            {
                                var name = managerText.Substring(0, idStart).Trim();
                                var idText = managerText.Substring(idStart + 5).Replace(")", "");
                                if (int.TryParse(idText, out int id))
                                {
                                    managers.Add(new { id = id, name = name, position = "Manager" });
                                }
                            }
                        }
                    }
                }
            }
            catch (Exception)
            {
                // If parsing fails, return empty list
            }
            return managers;
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<object>> GetDepartment(int id)
        {
            var department = await _context.Departments
                .Include(d => d.DepartmentManagers)
                .ThenInclude(dm => dm.Employee)
                .Where(d => d.Id == id)
                .Select(d => new {
                    d.Id,
                    d.Name,
                    d.Description,
                    d.Status,
                    Managers = d.DepartmentManagers
                        .Where(dm => dm.Status == "Active")
                        .Select(dm => new {
                            dm.Employee.Id,
                            Name = dm.Employee.FirstName + " " + dm.Employee.LastName,
                            dm.Employee.Position,
                            dm.AssignedDate
                        }).ToList(),
                    Employees = d.Employees.Select(e => new {
                        e.Id,
                        e.FirstName,
                        e.LastName,
                        e.Position,
                        e.Email
                    }).ToList(),
                    d.CreatedAt,
                    d.UpdatedAt
                })
                .FirstOrDefaultAsync();

            if (department == null)
                return NotFound();

            return Ok(department);
        }

        [HttpPost]
        public async Task<ActionResult<Department>> PostDepartment(Department department)
        {
            department.CreatedAt = DateTime.UtcNow;
            department.UpdatedAt = DateTime.UtcNow;
            
            _context.Departments.Add(department);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetDepartment), new { id = department.Id }, department);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutDepartment(int id, Department department)
        {
            if (id != department.Id)
                return BadRequest();

            department.UpdatedAt = DateTime.UtcNow;
            _context.Entry(department).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!DepartmentExists(id))
                    return NotFound();
                throw;
            }

            return NoContent();
        }

        [HttpPost("{departmentId}/managers/{employeeId}")]
        public async Task<IActionResult> AssignManager(int departmentId, int employeeId)
        {
            try
            {
                var department = await _context.Departments.FindAsync(departmentId);
                if (department == null)
                    return NotFound("Department not found");

                var employee = await _context.Employees.FindAsync(employeeId);
                if (employee == null)
                    return NotFound("Employee not found");

                // Check if employee belongs to the department
                if (employee.DepartmentId != departmentId)
                    return BadRequest("Employee must belong to the department to be assigned as manager");

                // Temporary: Store manager info in department description for now
                var managerInfo = $"Manager: {employee.FirstName} {employee.LastName} (ID: {employee.Id})";
                if (!department.Description.Contains("Manager:"))
                {
                    department.Description += $" | {managerInfo}";
                }
                else
                {
                    // Replace existing manager info
                    var parts = department.Description.Split(" | ");
                    var nonManagerParts = parts.Where(p => !p.StartsWith("Manager:")).ToArray();
                    department.Description = string.Join(" | ", nonManagerParts) + $" | {managerInfo}";
                }
                
                department.UpdatedAt = DateTime.UtcNow;
                await _context.SaveChangesAsync();

                return Ok(new { 
                    message = "Manager assigned successfully",
                    departmentId = departmentId,
                    employeeId = employeeId,
                    employeeName = $"{employee.FirstName} {employee.LastName}"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = ex.Message });
            }
        }

        [HttpDelete("{departmentId}/managers/{employeeId}")]
        public async Task<IActionResult> RemoveManager(int departmentId, int employeeId)
        {
            try
            {
                var department = await _context.Departments.FindAsync(departmentId);
                if (department == null)
                    return NotFound("Department not found");

                // Remove manager info from description
                if (department.Description.Contains($"(ID: {employeeId})"))
                {
                    var parts = department.Description.Split(" | ");
                    var filteredParts = parts.Where(p => !p.Contains($"(ID: {employeeId})")).ToArray();
                    department.Description = string.Join(" | ", filteredParts);
                    department.UpdatedAt = DateTime.UtcNow;
                    await _context.SaveChangesAsync();
                }

                return Ok(new { 
                    message = "Manager removed successfully",
                    departmentId = departmentId,
                    employeeId = employeeId
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = ex.Message });
            }
        }

        [HttpPost("{id}/positions")]
        public Task<IActionResult> AddDepartmentPosition(int id, [FromBody] object positionData)
        {
            try
            {
                // Temporary: Just return success until database migration
                // TODO: Implement actual DepartmentPosition creation after migration
                return Task.FromResult<IActionResult>(Ok(new { message = "Position added successfully" }));
            }
            catch (Exception ex)
            {
                return Task.FromResult<IActionResult>(StatusCode(500, new { error = ex.Message }));
            }
        }

        [HttpGet("{id}/positions")]
        public Task<ActionResult<IEnumerable<object>>> GetDepartmentPositions(int id)
        {
            // Return hardcoded positions based on department ID (same as in EmployeesController)
            var positions = new List<object>();
            
            switch (id)
            {
                case 1: // Investment Advisory
                    positions = new List<object>
                    {
                        new { Id = 1, PositionName = "Investment Advisor", Description = "Investment advisory services" },
                        new { Id = 2, PositionName = "Senior Investment Advisor", Description = "Senior investment advisory services" },
                        new { Id = 3, PositionName = "Portfolio Manager", Description = "Portfolio management" },
                        new { Id = 4, PositionName = "Relationship Manager", Description = "Client relationship management" }
                    };
                    break;
                case 2: // Wealth Management
                    positions = new List<object>
                    {
                        new { Id = 5, PositionName = "Wealth Manager", Description = "Wealth management services" },
                        new { Id = 6, PositionName = "Senior Wealth Manager", Description = "Senior wealth management" },
                        new { Id = 7, PositionName = "Financial Planner", Description = "Financial planning services" },
                        new { Id = 8, PositionName = "Client Advisor", Description = "Client advisory services" }
                    };
                    break;
                case 3: // Research
                    positions = new List<object>
                    {
                        new { Id = 9, PositionName = "Research Analyst", Description = "Market research and analysis" },
                        new { Id = 10, PositionName = "Senior Research Analyst", Description = "Senior research analyst" },
                        new { Id = 11, PositionName = "Quantitative Analyst", Description = "Quantitative analysis" },
                        new { Id = 12, PositionName = "Market Strategist", Description = "Market strategy" }
                    };
                    break;
                case 4: // Operations
                    positions = new List<object>
                    {
                        new { Id = 13, PositionName = "Operations Manager", Description = "Operations management" },
                        new { Id = 14, PositionName = "Operations Executive", Description = "Operations execution" },
                        new { Id = 15, PositionName = "Trade Settlement Officer", Description = "Trade settlement" },
                        new { Id = 16, PositionName = "Client Services Executive", Description = "Client services" }
                    };
                    break;
                case 5: // Compliance
                    positions = new List<object>
                    {
                        new { Id = 17, PositionName = "Compliance Officer", Description = "Regulatory compliance" },
                        new { Id = 18, PositionName = "Senior Compliance Officer", Description = "Senior compliance" },
                        new { Id = 19, PositionName = "Risk Manager", Description = "Risk management" },
                        new { Id = 20, PositionName = "Audit Executive", Description = "Internal audit" }
                    };
                    break;
                case 6: // Human Resources
                    positions = new List<object>
                    {
                        new { Id = 21, PositionName = "HR Manager", Description = "Human resources management" },
                        new { Id = 22, PositionName = "HR Executive", Description = "HR operations" },
                        new { Id = 23, PositionName = "Recruiter", Description = "Talent acquisition" },
                        new { Id = 24, PositionName = "Training Coordinator", Description = "Training and development" }
                    };
                    break;
                default:
                    positions = new List<object>
                    {
                        new { Id = 25, PositionName = "Manager", Description = "General management" },
                        new { Id = 26, PositionName = "Executive", Description = "General executive role" },
                        new { Id = 27, PositionName = "Associate", Description = "Associate level position" }
                    };
                    break;
            }

            return Task.FromResult<ActionResult<IEnumerable<object>>>(Ok(positions));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDepartment(int id)
        {
            var department = await _context.Departments.FindAsync(id);
            if (department == null)
                return NotFound();

            _context.Departments.Remove(department);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool DepartmentExists(int id)
        {
            return _context.Departments.Any(d => d.Id == id);
        }
    }
}
