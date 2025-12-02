using System.ComponentModel.DataAnnotations;

namespace CRM.Models
{
    public class Employee
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string FirstName { get; set; } = string.Empty;
        
        [Required]
        [StringLength(100)]
        public string LastName { get; set; } = string.Empty;
        
        [Required]
        [EmailAddress]
        [StringLength(255)]
        public string Email { get; set; } = string.Empty;
        
        [StringLength(20)]
        public string Phone { get; set; } = string.Empty;
        
        [StringLength(500)]
        public string Address { get; set; } = string.Empty;
        
        public DateTime? DateOfBirth { get; set; }
        
        public DateTime HireDate { get; set; }
        
        [StringLength(100)]
        public string Position { get; set; } = string.Empty;
        
        public int DepartmentId { get; set; }
        
        [System.Text.Json.Serialization.JsonIgnore]
        public Department? Department { get; set; }
        
        public int? ManagerId { get; set; }
        public Employee? Manager { get; set; }
        
        public decimal Salary { get; set; }
        
        [StringLength(20)]
        public string Status { get; set; } = "Active"; // Active, Inactive, Terminated
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        
        public ICollection<Employee> Subordinates { get; set; } = new List<Employee>();
        public ICollection<DepartmentManager> ManagedDepartments { get; set; } = new List<DepartmentManager>();
    }
}
