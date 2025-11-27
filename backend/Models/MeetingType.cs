using System.ComponentModel.DataAnnotations;

namespace CRM.Models;

public class MeetingType
{
    [Key]
    public int MeetingTypeId { get; set; }

    [Required]
    [MaxLength(50)]
    public string TypeName { get; set; } = string.Empty;

    [MaxLength(255)]
    public string? Description { get; set; }

    public bool IsActive { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
