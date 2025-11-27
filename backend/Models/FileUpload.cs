using System.ComponentModel.DataAnnotations;

namespace CRM.Models
{
    public class FileUpload
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(255)]
        public string FileName { get; set; } = string.Empty;
        
        [Required]
        [StringLength(255)]
        public string OriginalFileName { get; set; } = string.Empty;
        
        [Required]
        [StringLength(100)]
        public string ContentType { get; set; } = string.Empty;
        
        public long FileSize { get; set; }
        
        [Required]
        [StringLength(500)]
        public string FilePath { get; set; } = string.Empty;
        
        [StringLength(50)]
        public string FileCategory { get; set; } = "Document"; // Document, Image, Profile
        
        public int? ClientId { get; set; }
        public Client? Client { get; set; }
        
        public int? MeetingId { get; set; }
        public Meeting? Meeting { get; set; }
        
        public int UploadedByUserId { get; set; }
        public User UploadedByUser { get; set; } = null!;
        
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;
        
        public DateTime UploadedAt { get; set; } = DateTime.UtcNow;
        
        public bool IsActive { get; set; } = true;
    }
}
