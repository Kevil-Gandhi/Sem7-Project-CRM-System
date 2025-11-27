using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;
using CRM.Services;

namespace CRM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SchedulesController : ControllerBase
{
    private readonly CrmContext _context;
    private readonly IReminderService _reminderService;

    public SchedulesController(CrmContext context, IReminderService reminderService)
    {
        _context = context;
        _reminderService = reminderService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetSchedules()
    {
        return await _context.Schedules
            .Where(s => !s.IsDeleted)
            .Include(s => s.AssignedToUser)
            .Include(s => s.CreatedByUser)
            .Select(s => new {
                s.ScheduleId,
                s.Title,
                s.Description,
                s.StartDate,
                s.EndDate,
                s.AssignedToUserId,
                AssignedToUserName = s.AssignedToUser.FirstName + " " + s.AssignedToUser.LastName,
                s.Type,
                s.Status,
                s.CreatedByUserId,
                CreatedByUserName = s.CreatedByUser.FirstName + " " + s.CreatedByUser.LastName,
                s.CreatedAt,
                s.UpdatedAt
            })
            .OrderBy(s => s.StartDate)
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetSchedule(int id)
    {
        var schedule = await _context.Schedules
            .Where(s => s.ScheduleId == id && !s.IsDeleted)
            .Include(s => s.AssignedToUser)
            .Include(s => s.CreatedByUser)
            .Select(s => new {
                s.ScheduleId,
                s.Title,
                s.Description,
                s.StartDate,
                s.EndDate,
                s.AssignedToUserId,
                AssignedToUserName = s.AssignedToUser.FirstName + " " + s.AssignedToUser.LastName,
                s.Type,
                s.Status,
                s.CreatedByUserId,
                CreatedByUserName = s.CreatedByUser.FirstName + " " + s.CreatedByUser.LastName,
                s.CreatedAt,
                s.UpdatedAt
            })
            .FirstOrDefaultAsync();

        if (schedule == null) return NotFound();
        return Ok(schedule);
    }

    [HttpPost]
    public async Task<ActionResult<object>> CreateSchedule([FromBody] ScheduleRequest request)
    {
        var schedule = new Schedule
        {
            Title = request.Title,
            Description = request.Description,
            StartDate = request.StartDate,
            EndDate = request.EndDate,
            AssignedToUserId = request.AssignedToUserId,
            Type = request.Type,
            Status = request.Status,
            CreatedByUserId = 1, // Default admin user
            IsDeleted = false,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.Schedules.Add(schedule);
        await _context.SaveChangesAsync();

        // Create automatic reminder
        await _reminderService.CreateScheduleReminder(schedule);

        var result = await _context.Schedules
            .Where(s => s.ScheduleId == schedule.ScheduleId)
            .Include(s => s.AssignedToUser)
            .Include(s => s.CreatedByUser)
            .Select(s => new {
                s.ScheduleId,
                s.Title,
                s.Description,
                s.StartDate,
                s.EndDate,
                s.AssignedToUserId,
                AssignedToUserName = s.AssignedToUser.FirstName + " " + s.AssignedToUser.LastName,
                s.Type,
                s.Status,
                s.CreatedByUserId,
                CreatedByUserName = s.CreatedByUser.FirstName + " " + s.CreatedByUser.LastName,
                s.CreatedAt,
                s.UpdatedAt
            })
            .FirstAsync();

        return CreatedAtAction(nameof(GetSchedule), new { id = schedule.ScheduleId }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateSchedule(int id, [FromBody] ScheduleRequest request)
    {
        var schedule = await _context.Schedules.FindAsync(id);
        if (schedule == null || schedule.IsDeleted) return NotFound();

        schedule.Title = request.Title;
        schedule.Description = request.Description;
        schedule.StartDate = request.StartDate;
        schedule.EndDate = request.EndDate;
        schedule.AssignedToUserId = request.AssignedToUserId;
        schedule.Type = request.Type;
        schedule.Status = request.Status;
        schedule.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteSchedule(int id)
    {
        var schedule = await _context.Schedules.FindAsync(id);
        if (schedule == null) return NotFound();

        schedule.IsDeleted = true;
        await _context.SaveChangesAsync();
        return NoContent();
    }
}

public class ScheduleRequest
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public int AssignedToUserId { get; set; }
    public string Type { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
}
