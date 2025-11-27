using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CRM.Models;

public class Client
{
    [Key]
    public int ClientId { get; set; }

    [Required]
    [MaxLength(100)]
    public string FirstName { get; set; } = string.Empty;

    [MaxLength(100)]
    public string? MiddleName { get; set; }

    [Required]
    [MaxLength(100)]
    public string LastName { get; set; } = string.Empty;

    [EmailAddress]
    [MaxLength(100)]
    public string? Email { get; set; }

    [Required]
    [MaxLength(20)]
    public string Phone { get; set; } = string.Empty;

    [MaxLength(255)]
    public string? AddressLine1 { get; set; }

    [MaxLength(255)]
    public string? AddressLine2 { get; set; }

    [MaxLength(100)]
    public string? City { get; set; }

    [MaxLength(100)]
    public string? State { get; set; }

    [MaxLength(100)]
    public string? Country { get; set; }

    [MaxLength(20)]
    public string? PostalCode { get; set; }

    public DateTime? DateOfBirth { get; set; }

    [MaxLength(100)]
    public string? Occupation { get; set; }

    [ForeignKey("ClientType")]
    public int ClientTypeId { get; set; }
    public virtual ClientType ClientType { get; set; } = null!;

    public bool IsAssociate { get; set; } = false;

    [MaxLength(100)]
    public string? AssociateType { get; set; }

    [MaxLength(100)]
    public string? AssociationTag { get; set; }

    [MaxLength(100)]
    public string? ReferrerName { get; set; }

    [MaxLength(100)]
    public string? Relation { get; set; }

    [ForeignKey("CreatedByUser")]
    public int CreatedByUserId { get; set; }
    public virtual User CreatedByUser { get; set; } = null!;

    public bool IsActive { get; set; } = true;
    public bool IsDeleted { get; set; } = false;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }

    public virtual ICollection<Meeting> Meetings { get; set; } = new List<Meeting>();
    public virtual ICollection<Note> Notes { get; set; } = new List<Note>();
    public virtual ICollection<ActionPlan> ActionPlans { get; set; } = new List<ActionPlan>();
}
