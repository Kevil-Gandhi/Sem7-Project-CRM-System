using System.ComponentModel.DataAnnotations;

namespace CRM.Models
{
    public class DepartmentManager
    {
        public int Id { get; set; }
        
        public int DepartmentId { get; set; }
        public Department Department { get; set; } = null!;
        
        public int EmployeeId { get; set; }
        public Employee Employee { get; set; } = null!;
        
        public DateTime AssignedDate { get; set; } = DateTime.UtcNow;
        
        [StringLength(20)]
        public string Status { get; set; } = "Active";
    }
}
