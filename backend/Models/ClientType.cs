using System.ComponentModel.DataAnnotations;

namespace CRM.Models;

public class ClientType
{
    [Key]
    public int ClientTypeId { get; set; }

    [Required]
    [MaxLength(50)]
    public string TypeName { get; set; } = string.Empty;

    [MaxLength(255)]
    public string? Description { get; set; }
}
