using System.ComponentModel.DataAnnotations;

namespace CRM.Models
{
    public class CreateEmployeeDto
    {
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
        
        public DateTime DateOfBirth { get; set; }
        
        public DateTime HireDate { get; set; }
        
        [StringLength(100)]
        public string Position { get; set; } = string.Empty;
        
        public int DepartmentId { get; set; }
        
        public int? ManagerId { get; set; }
        
        public decimal Salary { get; set; }
        
        [StringLength(20)]
        public string Status { get; set; } = "Active";
    }
}
