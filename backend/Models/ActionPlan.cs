using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CRM.Models;

public class ActionPlan
{
    [Key]
    public int ActionId { get; set; }

    [Required]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string? Description { get; set; }

    [ForeignKey("Client")]
    public int ClientId { get; set; }
    public virtual Client Client { get; set; } = null!;

    [ForeignKey("AssignedToUser")]
    public int AssignedToUserId { get; set; }
    public virtual User AssignedToUser { get; set; } = null!;

    [Required]
    public DateTime DueDate { get; set; }

    [MaxLength(50)]
    public string Priority { get; set; } = "Medium"; // Low, Medium, High

    [MaxLength(50)]
    public string Status { get; set; } = "Pending"; // Pending, In Progress, Completed

    [ForeignKey("CreatedByUser")]
    public int CreatedByUserId { get; set; }
    public virtual User CreatedByUser { get; set; } = null!;

    public bool IsDeleted { get; set; } = false;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
}
