using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FilesController : ControllerBase
    {
        private readonly CrmContext _context;
        private readonly IWebHostEnvironment _environment;

        public FilesController(CrmContext context, IWebHostEnvironment environment)
        {
            _context = context;
            _environment = environment;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<FileUpload>>> GetFiles([FromQuery] int? clientId, [FromQuery] int? meetingId, [FromQuery] string? category)
        {
            var query = _context.FileUploads
                .Include(f => f.Client)
                .Include(f => f.Meeting)
                .Include(f => f.UploadedByUser)
                .Where(f => f.IsActive)
                .AsQueryable();

            if (clientId.HasValue)
                query = query.Where(f => f.ClientId == clientId);
            
            if (meetingId.HasValue)
                query = query.Where(f => f.MeetingId == meetingId);
            
            if (!string.IsNullOrEmpty(category))
                query = query.Where(f => f.FileCategory == category);

            return await query.OrderByDescending(f => f.UploadedAt).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<FileUpload>> GetFile(int id)
        {
            var file = await _context.FileUploads
                .Include(f => f.Client)
                .Include(f => f.Meeting)
                .Include(f => f.UploadedByUser)
                .FirstOrDefaultAsync(f => f.Id == id && f.IsActive);

            if (file == null)
                return NotFound();

            return file;
        }

        [HttpPost("upload")]
        public async Task<ActionResult<FileUpload>> UploadFile([FromForm] FileUploadRequest request)
        {
            if (request.File == null || request.File.Length == 0)
                return BadRequest("No file uploaded");

            // Validate file size (10MB limit)
            if (request.File.Length > 10 * 1024 * 1024)
                return BadRequest("File size exceeds 10MB limit");

            // Create uploads directory if it doesn't exist
            var uploadsPath = Path.Combine(_environment.ContentRootPath, "uploads");
            if (!Directory.Exists(uploadsPath))
                Directory.CreateDirectory(uploadsPath);

            // Generate unique filename
            var fileExtension = Path.GetExtension(request.File.FileName);
            var fileName = $"{Guid.NewGuid()}{fileExtension}";
            var filePath = Path.Combine(uploadsPath, fileName);

            // Save file to disk
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await request.File.CopyToAsync(stream);
            }

            // Save file info to database
            var fileUpload = new FileUpload
            {
                FileName = fileName,
                OriginalFileName = request.File.FileName,
                ContentType = request.File.ContentType,
                FileSize = request.File.Length,
                FilePath = filePath,
                FileCategory = request.Category ?? "Document",
                ClientId = request.ClientId,
                MeetingId = request.MeetingId,
                UploadedByUserId = 1, // Default admin user
                Description = request.Description ?? "",
                UploadedAt = DateTime.UtcNow
            };

            _context.FileUploads.Add(fileUpload);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetFile), new { id = fileUpload.Id }, fileUpload);
        }

        [HttpGet("download/{id}")]
        public async Task<ActionResult> DownloadFile(int id)
        {
            var file = await _context.FileUploads.FindAsync(id);
            if (file == null || !file.IsActive)
                return NotFound();

            if (!System.IO.File.Exists(file.FilePath))
                return NotFound("File not found on disk");

            var fileBytes = await System.IO.File.ReadAllBytesAsync(file.FilePath);
            return File(fileBytes, file.ContentType, file.OriginalFileName);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteFile(int id)
        {
            var file = await _context.FileUploads.FindAsync(id);
            if (file == null)
                return NotFound();

            // Soft delete
            file.IsActive = false;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateFile(int id, [FromBody] UpdateFileRequest request)
        {
            var file = await _context.FileUploads.FindAsync(id);
            if (file == null)
                return NotFound();

            file.Description = request.Description ?? file.Description;
            file.FileCategory = request.Category ?? file.FileCategory;

            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

    public class FileUploadRequest
    {
        public IFormFile File { get; set; } = null!;
        public string? Category { get; set; }
        public int? ClientId { get; set; }
        public int? MeetingId { get; set; }
        public string? Description { get; set; }
    }

    public class UpdateFileRequest
    {
        public string? Description { get; set; }
        public string? Category { get; set; }
    }
}
