using Microsoft.EntityFrameworkCore;
using CRM.Data;

namespace CRM.Services
{
    public interface IAuthorizationService
    {
        Task<bool> HasPermissionAsync(int userId, string module, string action);
        Task<List<string>> GetUserPermissionsAsync(int userId);
        Task<List<string>> GetUserRolesAsync(int userId);
    }

    public class AuthorizationService : IAuthorizationService
    {
        private readonly CrmContext _context;

        public AuthorizationService(CrmContext context)
        {
            _context = context;
        }

        public async Task<bool> HasPermissionAsync(int userId, string module, string action)
        {
            var hasPermission = await _context.UserRoles
                .Where(ur => ur.UserId == userId)
                .SelectMany(ur => ur.Role.RolePermissions)
                .AnyAsync(rp => rp.Permission.Module == module && rp.Permission.Action == action);

            return hasPermission;
        }

        public async Task<List<string>> GetUserPermissionsAsync(int userId)
        {
            var permissions = await _context.UserRoles
                .Where(ur => ur.UserId == userId)
                .SelectMany(ur => ur.Role.RolePermissions)
                .Select(rp => rp.Permission.Name)
                .Distinct()
                .ToListAsync();

            return permissions;
        }

        public async Task<List<string>> GetUserRolesAsync(int userId)
        {
            var roles = await _context.UserRoles
                .Where(ur => ur.UserId == userId)
                .Select(ur => ur.Role.Name)
                .ToListAsync();

            return roles;
        }
    }
}
