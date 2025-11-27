using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CRM.Models;

public class Reminder
{
    [Key]
    public int ReminderId { get; set; }

    [Required]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string? Description { get; set; }

    [Required]
    public DateTime ReminderDate { get; set; }

    [ForeignKey("Meeting")]
    public int? MeetingId { get; set; }
    public virtual Meeting? Meeting { get; set; }

    [ForeignKey("AssignedToUser")]
    public int AssignedToUserId { get; set; }
    public virtual User AssignedToUser { get; set; } = null!;

    [MaxLength(50)]
    public string Type { get; set; } = "General"; // General, Meeting, Follow-up

    [MaxLength(50)]
    public string Status { get; set; } = "Active"; // Active, Completed, Dismissed

    [MaxLength(50)]
    public string EmailStatus { get; set; } = "Pending"; // Pending, Sent, Failed

    public DateTime? EmailSentAt { get; set; }

    [ForeignKey("CreatedByUser")]
    public int CreatedByUserId { get; set; }
    public virtual User CreatedByUser { get; set; } = null!;

    public bool IsDeleted { get; set; } = false;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
}
