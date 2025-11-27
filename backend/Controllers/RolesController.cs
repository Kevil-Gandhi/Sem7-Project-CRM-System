using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;
using CRM.Services;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RolesController : ControllerBase
    {
        private readonly CrmContext _context;
        private readonly IAuthorizationService _authService;

        public RolesController(CrmContext context, IAuthorizationService authService)
        {
            _context = context;
            _authService = authService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetRoles()
        {
            var roles = await _context.Roles
                .Include(r => r.RolePermissions)
                .ThenInclude(rp => rp.Permission)
                .Where(r => r.IsActive)
                .Select(r => new {
                    r.Id,
                    r.Name,
                    r.Description,
                    r.IsActive,
                    r.CreatedAt,
                    RolePermissions = r.RolePermissions.Select(rp => new {
                        Permission = new {
                            rp.Permission.Id,
                            rp.Permission.Name,
                            rp.Permission.Module,
                            rp.Permission.Action
                        }
                    })
                })
                .ToListAsync();

            return Ok(roles);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Role>> GetRole(int id)
        {
            var role = await _context.Roles
                .Include(r => r.RolePermissions)
                .ThenInclude(rp => rp.Permission)
                .FirstOrDefaultAsync(r => r.Id == id && r.IsActive);

            if (role == null)
                return NotFound();

            return role;
        }

        [HttpGet("permissions")]
        public async Task<ActionResult<IEnumerable<Permission>>> GetPermissions()
        {
            return await _context.Permissions.ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Role>> CreateRole(CreateRoleRequest request)
        {
            var role = new Role
            {
                Name = request.Name,
                Description = request.Description
            };

            _context.Roles.Add(role);
            await _context.SaveChangesAsync();

            // Add permissions
            if (request.PermissionIds?.Any() == true)
            {
                try
                {
                    var rolePermissions = request.PermissionIds.Select(pid => new RolePermission
                    {
                        RoleId = role.Id,
                        PermissionId = pid
                    }).ToList();

                    _context.RolePermissions.AddRange(rolePermissions);
                    await _context.SaveChangesAsync();
                }
                catch (Exception ex)
                {
                    // If permission assignment fails, still return the created role
                    // Log the error but don't fail the entire operation
                    Console.WriteLine($"Permission assignment failed: {ex.Message}");
                }
            }

            return CreatedAtAction(nameof(GetRole), new { id = role.Id }, role);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateRole(int id, [FromBody] UpdateRoleRequest request)
        {
            var role = await _context.Roles.FindAsync(id);
            if (role == null)
                return NotFound();

            role.Name = request.Name;
            role.Description = request.Description;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpPut("{id}/permissions")]
        public async Task<ActionResult> UpdateRolePermissions(int id, [FromBody] UpdateRolePermissionsRequest request)
        {
            var role = await _context.Roles.FindAsync(id);
            if (role == null)
                return NotFound();

            // Remove existing permissions
            var existingPermissions = await _context.RolePermissions
                .Where(rp => rp.RoleId == id)
                .ToListAsync();
            _context.RolePermissions.RemoveRange(existingPermissions);

            // Add new permissions
            if (request.PermissionIds?.Any() == true)
            {
                var newPermissions = request.PermissionIds.Select(pid => new RolePermission
                {
                    RoleId = id,
                    PermissionId = pid
                }).ToList();

                _context.RolePermissions.AddRange(newPermissions);
            }

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpPost("assign-user")]
        public async Task<ActionResult> AssignUserToRole([FromBody] AssignUserRoleRequest request)
        {
            var existingAssignment = await _context.UserRoles
                .FirstOrDefaultAsync(ur => ur.UserId == request.UserId && ur.RoleId == request.RoleId);

            if (existingAssignment != null)
                return BadRequest("User already has this role");

            var userRole = new UserRole
            {
                UserId = request.UserId,
                RoleId = request.RoleId,
                AssignedByUserId = 1 // Default admin user
            };

            _context.UserRoles.Add(userRole);
            await _context.SaveChangesAsync();

            return Ok();
        }

        [HttpDelete("remove-user")]
        public async Task<ActionResult> RemoveUserFromRole([FromBody] AssignUserRoleRequest request)
        {
            var userRole = await _context.UserRoles
                .FirstOrDefaultAsync(ur => ur.UserId == request.UserId && ur.RoleId == request.RoleId);

            if (userRole == null)
                return NotFound();

            _context.UserRoles.Remove(userRole);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteRole(int id)
        {
            var role = await _context.Roles.FindAsync(id);
            if (role == null)
                return NotFound();

            // Soft delete by setting IsActive to false
            role.IsActive = false;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpGet("user/{userId}/permissions")]
        public async Task<ActionResult<object>> GetUserPermissions(int userId)
        {
            var permissions = await _authService.GetUserPermissionsAsync(userId);
            var roles = await _authService.GetUserRolesAsync(userId);

            return Ok(new { Permissions = permissions, Roles = roles });
        }
    }

    public class CreateRoleRequest
    {
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public List<int>? PermissionIds { get; set; }
    }

    public class UpdateRoleRequest
    {
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
    }

    public class UpdateRolePermissionsRequest
    {
        public List<int> PermissionIds { get; set; } = new();
    }

    public class AssignUserRoleRequest
    {
        public int UserId { get; set; }
        public int RoleId { get; set; }
    }
}
