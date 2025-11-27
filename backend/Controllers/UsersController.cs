using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;
using BCrypt.Net;

namespace CRM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly CrmContext _context;

    public UsersController(CrmContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetUsers()
    {
        var users = await _context.Users
            .Include(u => u.UserRoles)
            .ThenInclude(ur => ur.Role)
            .Where(u => u.IsActive && !u.IsDeleted)
            .Select(u => new {
                u.UserId,
                u.FirstName,
                u.LastName,
                u.Email,
                u.Role,
                HasPasswordHash = !string.IsNullOrEmpty(u.PasswordHash),
                UserRoles = u.UserRoles.Select(ur => new {
                    Role = new {
                        ur.Role.Id,
                        ur.Role.Name
                    }
                })
            })
            .ToListAsync();
        return Ok(users);
    }

    [HttpPost]
    public async Task<ActionResult<object>> CreateUser([FromBody] CreateUserRequest request)
    {
        // Check if user already exists
        var existingUser = await _context.Users
            .FirstOrDefaultAsync(u => u.Email.ToLower() == request.Email.ToLower());
        
        if (existingUser != null)
            return BadRequest("User with this email already exists");

        var user = new User
        {
            FirstName = request.FirstName,
            LastName = request.LastName,
            Email = request.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            Role = "Employee", // Default role
            IsActive = true,
            IsDeleted = false,
            CreatedAt = DateTime.UtcNow
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok(new { 
            userId = user.UserId,
            email = user.Email,
            firstName = user.FirstName,
            lastName = user.LastName
        });
    }

    [HttpPost("test-login")]
    public async Task<ActionResult> TestLogin([FromBody] TestLoginRequest request)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Email.ToLower() == request.Email.ToLower());

        if (user == null)
        {
            return Ok(new { 
                success = false, 
                message = "User not found",
                email = request.Email
            });
        }

        return Ok(new {
            success = true,
            message = "User found",
            userId = user.UserId,
            email = user.Email,
            isActive = user.IsActive,
            isDeleted = user.IsDeleted,
            hasPasswordHash = !string.IsNullOrEmpty(user.PasswordHash)
        });
    }
    [HttpPut("{id}/role")]
    public async Task<ActionResult> UpdateUserRole(int id, [FromBody] UpdateUserRoleRequest request)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null)
            return NotFound();

        user.Role = request.Role;
        await _context.SaveChangesAsync();

        return Ok(new { message = "User role updated successfully" });
    }
}

public class CreateUserRequest
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public int? EmployeeId { get; set; }
}

public class UpdateUserRoleRequest
{
    public string Role { get; set; } = string.Empty;
}

public class TestLoginRequest
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}
