using System.ComponentModel.DataAnnotations;

namespace CRM.Models
{
    public class DepartmentPosition
    {
        public int Id { get; set; }
        
        public int DepartmentId { get; set; }
        public Department Department { get; set; } = null!;
        
        [Required]
        [StringLength(100)]
        public string PositionName { get; set; } = string.Empty;
        
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;
        
        [StringLength(20)]
        public string Status { get; set; } = "Active";
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
