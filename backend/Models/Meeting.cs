using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CRM.Models;

public class Meeting
{
    [Key]
    public int MeetingId { get; set; }

    [Required]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string? Description { get; set; }

    [Required]
    public DateTime MeetingDate { get; set; }

    [Required]
    public int Duration { get; set; } // in minutes

    [MaxLength(255)]
    public string? Location { get; set; }

    [ForeignKey("Client")]
    public int ClientId { get; set; }
    public virtual Client Client { get; set; } = null!;

    [ForeignKey("MeetingType")]
    public int MeetingTypeId { get; set; }
    public virtual MeetingType MeetingType { get; set; } = null!;

    [ForeignKey("CreatedByUser")]
    public int CreatedByUserId { get; set; }
    public virtual User CreatedByUser { get; set; } = null!;

    [MaxLength(50)]
    public string Status { get; set; } = "Scheduled"; // Scheduled, Completed, Cancelled

    [MaxLength(1000)]
    public string? Notes { get; set; }

    public bool IsDeleted { get; set; } = false;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
}
