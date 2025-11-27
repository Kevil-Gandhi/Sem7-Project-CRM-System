using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;
using CRM.Services;

namespace CRM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NotesController : ControllerBase
{
    private readonly CrmContext _context;
    private readonly IReminderService _reminderService;

    public NotesController(CrmContext context, IReminderService reminderService)
    {
        _context = context;
        _reminderService = reminderService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetNotes()
    {
        return await _context.Notes
            .Where(n => !n.IsDeleted)
            .Include(n => n.Client)
            .Include(n => n.CreatedByUser)
            .Select(n => new {
                n.NoteId,
                n.Title,
                n.Content,
                n.ClientId,
                ClientName = n.Client.FirstName + " " + n.Client.LastName,
                n.CreatedByUserId,
                CreatedByUserName = n.CreatedByUser.FirstName + " " + n.CreatedByUser.LastName,
                n.CreatedAt,
                n.UpdatedAt
            })
            .OrderByDescending(n => n.CreatedAt)
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetNote(int id)
    {
        var note = await _context.Notes
            .Where(n => n.NoteId == id && !n.IsDeleted)
            .Include(n => n.Client)
            .Include(n => n.CreatedByUser)
            .Select(n => new {
                n.NoteId,
                n.Title,
                n.Content,
                n.ClientId,
                ClientName = n.Client.FirstName + " " + n.Client.LastName,
                n.CreatedByUserId,
                CreatedByUserName = n.CreatedByUser.FirstName + " " + n.CreatedByUser.LastName,
                n.CreatedAt,
                n.UpdatedAt
            })
            .FirstOrDefaultAsync();

        if (note == null) return NotFound();
        return Ok(note);
    }

    [HttpPost]
    public async Task<ActionResult<object>> CreateNote([FromBody] NoteRequest request)
    {
        var note = new Note
        {
            Title = request.Title,
            Content = request.Content,
            ClientId = request.ClientId,
            CreatedByUserId = 1, // Default admin user
            IsDeleted = false,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.Notes.Add(note);
        await _context.SaveChangesAsync();

        // Create automatic reminder
        await _reminderService.CreateNoteReminder(note);

        var result = await _context.Notes
            .Where(n => n.NoteId == note.NoteId)
            .Include(n => n.Client)
            .Include(n => n.CreatedByUser)
            .Select(n => new {
                n.NoteId,
                n.Title,
                n.Content,
                n.ClientId,
                ClientName = n.Client.FirstName + " " + n.Client.LastName,
                n.CreatedByUserId,
                CreatedByUserName = n.CreatedByUser.FirstName + " " + n.CreatedByUser.LastName,
                n.CreatedAt,
                n.UpdatedAt
            })
            .FirstAsync();

        return CreatedAtAction(nameof(GetNote), new { id = note.NoteId }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateNote(int id, [FromBody] NoteRequest request)
    {
        var note = await _context.Notes.FindAsync(id);
        if (note == null || note.IsDeleted) return NotFound();

        note.Title = request.Title;
        note.Content = request.Content;
        note.ClientId = request.ClientId;
        note.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteNote(int id)
    {
        var note = await _context.Notes.FindAsync(id);
        if (note == null) return NotFound();

        note.IsDeleted = true;
        await _context.SaveChangesAsync();
        return NoContent();
    }
}

public class NoteRequest
{
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public int ClientId { get; set; }
}
