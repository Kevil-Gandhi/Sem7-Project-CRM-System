using System.ComponentModel.DataAnnotations;

namespace CRM.Models
{
    public class Permission
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        [StringLength(50)]
        public string Module { get; set; } = string.Empty; // Clients, Meetings, Reports, etc.
        
        [Required]
        [StringLength(50)]
        public string Action { get; set; } = string.Empty; // Create, Read, Update, Delete
        
        [StringLength(200)]
        public string Description { get; set; } = string.Empty;
        
        public ICollection<RolePermission> RolePermissions { get; set; } = new List<RolePermission>();
    }
}
