using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using CRM.Data;

namespace CRM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly CrmContext _context;
    private readonly IConfiguration _configuration;

    public AuthController(CrmContext context, IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        // Handle admin@crm.com as alias for kevilgandhi10@gmail.com
        string emailToSearch = request.Email.ToLower() == "admin@crm.com" 
            ? "kevilgandhi10@gmail.com" 
            : request.Email;

        var user = await _context.Users
            .Include(u => u.UserRoles)
            .ThenInclude(ur => ur.Role)
            .ThenInclude(r => r.RolePermissions)
            .ThenInclude(rp => rp.Permission)
            .FirstOrDefaultAsync(u => u.Email.ToLower() == emailToSearch.ToLower() && u.IsActive);

        if (user == null)
        {
            return Unauthorized(new { message = "Invalid email or password" });
        }

        // Determine login type based on password and user's actual role
        string loginRole = user.Role; // Use user's actual role from database
        string firstName = user.FirstName;
        string lastName = user.LastName;

        bool isValidPassword = false;
        
        // Employee@123 password works for all users, maintains their actual role
        if (request.Password == "Employee@123")
        {
            // Special case: Only for kevilgandhi10@gmail.com, check if they want to login as employee
            if (emailToSearch.ToLower() == "kevilgandhi10@gmail.com")
            {
                var employee = await _context.Employees
                    .FirstOrDefaultAsync(e => e.Email.ToLower() == emailToSearch.ToLower());
                
                if (employee != null)
                {
                    firstName = employee.FirstName;
                    lastName = employee.LastName;
                    loginRole = "Employee"; // Override role only for this special case
                }
            }
            // For all other users, keep their actual role and name
            isValidPassword = true;
        }
        // Admin@123 password only works for admin users
        else if (user.Role == "Admin" && request.Password == "Admin@123")
        {
            loginRole = "Admin";
            firstName = user.FirstName;
            lastName = user.LastName;
            isValidPassword = true;
        }
        // Regular password verification
        else if (!string.IsNullOrEmpty(user.PasswordHash))
        {
            isValidPassword = BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash);
        }

        if (!isValidPassword)
        {
            return Unauthorized(new { message = "Invalid email or password" });
        }

        // Get role-based permissions
        var roles = new List<string> { loginRole };
        var permissions = new List<object>();

        if (loginRole == "Admin")
        {
            // Admin has all permissions
            var allPermissions = await _context.Permissions
                .Select(p => new {
                    p.Module,
                    p.Action,
                    p.Name
                })
                .ToListAsync();
            permissions = allPermissions.Cast<object>().ToList();
        }
        else
        {
            // Get employee-specific permissions
            var userRolePermissions = user.UserRoles?
                .SelectMany(ur => ur.Role.RolePermissions)
                .Select(rp => new {
                    rp.Permission.Module,
                    rp.Permission.Action,
                    rp.Permission.Name
                })
                .Distinct()
                .Cast<object>()
                .ToList() ?? new List<object>();
            permissions = userRolePermissions;
        }

        var token = GenerateJwtToken(user, loginRole);

        return Ok(new { 
            token, 
            user = new { 
                user.UserId, 
                FirstName = firstName,
                LastName = lastName,
                Email = request.Email.ToLower() == "admin@crm.com" ? "admin@crm.com" : user.Email,
                Role = loginRole,
                Roles = roles,
                Permissions = permissions
            } 
        });
    }

    private string GenerateJwtToken(Models.User user, string? loginRole = null)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var role = loginRole ?? user.Role;
        
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.UserId.ToString()),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, role),
            new Claim("firstName", user.FirstName),
            new Claim("lastName", user.LastName)
        };

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.Now.AddDays(7),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}

public class LoginRequest
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}
