using System.ComponentModel.DataAnnotations;

namespace CRM.Models
{
    public class Department
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;
        
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;
        
        [StringLength(20)]
        public string Status { get; set; } = "Active";
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        
        public ICollection<Employee> Employees { get; set; } = new List<Employee>();
        public ICollection<DepartmentManager> DepartmentManagers { get; set; } = new List<DepartmentManager>();
    }
}
