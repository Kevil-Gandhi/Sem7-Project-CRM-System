using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;
using CRM.Services;

namespace CRM.Controllers;

public class MeetingCreateRequest
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime MeetingDate { get; set; }
    public int Duration { get; set; }
    public string? Location { get; set; }
    public int ClientId { get; set; }
    public int MeetingTypeId { get; set; } = 1;
    public string Status { get; set; } = "Scheduled";
    public string? Notes { get; set; }
}

[ApiController]
[Route("api/[controller]")]
public class MeetingsController : ControllerBase
{
    private readonly CrmContext _context;
    private readonly IReminderService _reminderService;

    public MeetingsController(CrmContext context, IReminderService reminderService)
    {
        _context = context;
        _reminderService = reminderService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetMeetings()
    {
        var meetings = await _context.Meetings
            .Where(m => !m.IsDeleted)
            .Select(m => new {
                m.MeetingId,
                m.Title,
                m.Description,
                m.MeetingDate,
                m.Duration,
                m.Location,
                m.ClientId,
                m.MeetingTypeId,
                m.Status,
                m.Notes,
                m.CreatedAt
            })
            .ToListAsync();

        return Ok(meetings);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Meeting>> GetMeeting(int id)
    {
        var meeting = await _context.Meetings
            .Where(m => m.MeetingId == id && !m.IsDeleted)
            .FirstOrDefaultAsync();

        if (meeting == null)
            return NotFound();

        return Ok(meeting);
    }

    [HttpPost]
    public async Task<ActionResult<Meeting>> PostMeeting(MeetingCreateRequest request)
    {
        try
        {
            // Validate client exists
            var clientExists = await _context.Clients.AnyAsync(c => c.ClientId == request.ClientId && !c.IsDeleted);
            if (!clientExists)
            {
                return BadRequest($"Client with ID {request.ClientId} does not exist or is deleted.");
            }

            // Validate meeting type exists
            var meetingTypeExists = await _context.MeetingTypes.AnyAsync(mt => mt.MeetingTypeId == request.MeetingTypeId);
            if (!meetingTypeExists)
            {
                return BadRequest($"Meeting type with ID {request.MeetingTypeId} does not exist.");
            }

            var meeting = new Meeting
            {
                Title = request.Title,
                Description = request.Description,
                MeetingDate = request.MeetingDate,
                Duration = request.Duration,
                Location = request.Location,
                ClientId = request.ClientId,
                MeetingTypeId = request.MeetingTypeId,
                Status = request.Status,
                Notes = request.Notes,
                CreatedAt = DateTime.UtcNow,
                IsDeleted = false,
                CreatedByUserId = 1
            };

            _context.Meetings.Add(meeting);
            await _context.SaveChangesAsync();

            // Create automatic reminder
            // await _reminderService.CreateMeetingReminder(meeting);

            return CreatedAtAction(nameof(GetMeeting), new { id = meeting.MeetingId }, meeting);
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message, details = ex.InnerException?.Message });
        }
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutMeeting(int id, MeetingCreateRequest request)
    {
        try
        {
            var meeting = await _context.Meetings.FindAsync(id);
            if (meeting == null)
                return NotFound();

            meeting.Title = request.Title;
            meeting.Description = request.Description;
            meeting.MeetingDate = request.MeetingDate;
            meeting.Duration = request.Duration;
            meeting.Location = request.Location;
            meeting.ClientId = request.ClientId;
            meeting.MeetingTypeId = request.MeetingTypeId;
            meeting.Status = request.Status;
            meeting.Notes = request.Notes;
            meeting.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return NoContent();
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet("by-date/{date}")]
    public async Task<ActionResult<IEnumerable<object>>> GetMeetingsByDate(string date)
    {
        try
        {
            var targetDate = DateTime.Parse(date).Date;
            var nextDate = targetDate.AddDays(1);

            // Get meetings for the date
            var meetings = await _context.Meetings
                .Where(m => !m.IsDeleted && 
                           m.MeetingDate >= targetDate && 
                           m.MeetingDate < nextDate)
                .Include(m => m.Client)
                .OrderBy(m => m.MeetingDate)
                .Select(m => new {
                    m.MeetingId,
                    m.Title,
                    m.Description,
                    MeetingTime = m.MeetingDate.ToString("HH:mm"),
                    m.Duration,
                    m.Location,
                    m.Status,
                    ClientName = m.Client.FirstName + " " + m.Client.LastName,
                    m.ClientId,
                    Type = "Meeting"
                })
                .ToListAsync();

            // Get schedules that overlap with the date
            var schedules = await _context.Schedules
                .Where(s => !s.IsDeleted && 
                           s.StartDate.Date <= targetDate && 
                           s.EndDate.Date >= targetDate)
                .Include(s => s.AssignedToUser)
                .Select(s => new {
                    MeetingId = s.ScheduleId,
                    s.Title,
                    s.Description,
                    MeetingTime = "All Day",
                    Duration = 0,
                    Location = s.Type,
                    s.Status,
                    ClientName = s.AssignedToUser.FirstName + " " + s.AssignedToUser.LastName,
                    ClientId = s.AssignedToUserId,
                    Type = "Schedule"
                })
                .ToListAsync();

            // Combine meetings and schedules
            var combined = meetings.Cast<object>().Concat(schedules.Cast<object>()).ToList();

            return Ok(combined);
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteMeeting(int id)
    {
        var meeting = await _context.Meetings.FindAsync(id);
        if (meeting == null)
            return NotFound();

        meeting.IsDeleted = true;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool MeetingExists(int id)
    {
        return _context.Meetings.Any(e => e.MeetingId == id);
    }
}
