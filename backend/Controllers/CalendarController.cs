using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CalendarController : ControllerBase
    {
        private readonly CrmContext _context;

        public CalendarController(CrmContext context)
        {
            _context = context;
        }

        [HttpGet("events")]
        public async Task<ActionResult<object>> GetCalendarEvents([FromQuery] DateTime? start, [FromQuery] DateTime? end)
        {
            var events = new List<object>();

            // Get meetings
            var meetingsQuery = _context.Meetings
                .Where(m => !m.IsDeleted)
                .Include(m => m.Client)
                .AsQueryable();
            if (start.HasValue) meetingsQuery = meetingsQuery.Where(m => m.MeetingDate >= start.Value);
            if (end.HasValue) meetingsQuery = meetingsQuery.Where(m => m.MeetingDate <= end.Value);

            var meetings = await meetingsQuery.Select(m => new
            {
                id = "meeting-" + m.MeetingId,
                title = m.Title,
                start = m.MeetingDate,
                end = m.MeetingDate.AddMinutes(m.Duration),
                backgroundColor = m.Status == "Completed" ? "#10B981" : m.Status == "Cancelled" ? "#EF4444" : "#3B82F6",
                borderColor = m.Status == "Completed" ? "#059669" : m.Status == "Cancelled" ? "#DC2626" : "#2563EB",
                extendedProps = new
                {
                    type = "meeting",
                    client = m.Client.FirstName + " " + m.Client.LastName,
                    location = m.Location,
                    status = m.Status,
                    duration = m.Duration,
                    description = m.Description
                }
            }).ToListAsync();

            events.AddRange(meetings);

            // Get schedules
            var schedulesQuery = _context.Schedules
                .Where(s => !s.IsDeleted)
                .Include(s => s.AssignedToUser)
                .AsQueryable();
            if (start.HasValue) schedulesQuery = schedulesQuery.Where(s => s.StartDate >= start.Value);
            if (end.HasValue) schedulesQuery = schedulesQuery.Where(s => s.StartDate <= end.Value);

            var schedules = await schedulesQuery.Select(s => new
            {
                id = "schedule-" + s.ScheduleId,
                title = s.Title,
                start = s.StartDate,
                end = s.EndDate,
                backgroundColor = s.Type == "Meeting" ? "#8B5CF6" : s.Type == "Task" ? "#F59E0B" : "#06B6D4",
                borderColor = s.Type == "Meeting" ? "#7C3AED" : s.Type == "Task" ? "#D97706" : "#0891B2",
                extendedProps = new
                {
                    type = "schedule",
                    assignedTo = s.AssignedToUser.FirstName + " " + s.AssignedToUser.LastName,
                    scheduleType = s.Type,
                    status = s.Status,
                    description = s.Description
                }
            }).ToListAsync();

            events.AddRange(schedules);

            // Get action plan due dates
            var actionPlansQuery = _context.ActionPlans
                .Where(a => !a.IsDeleted)
                .Include(a => a.Client)
                .Include(a => a.AssignedToUser)
                .AsQueryable();
            if (start.HasValue) actionPlansQuery = actionPlansQuery.Where(a => a.DueDate >= start.Value);
            if (end.HasValue) actionPlansQuery = actionPlansQuery.Where(a => a.DueDate <= end.Value);

            var actionPlans = await actionPlansQuery.Where(a => a.Status != "Completed").Select(a => new
            {
                id = "actionplan-" + a.ActionId,
                title = "Due: " + a.Title,
                start = a.DueDate,
                backgroundColor = a.Priority == "High" ? "#EF4444" : a.Priority == "Medium" ? "#F59E0B" : "#10B981",
                borderColor = a.Priority == "High" ? "#DC2626" : a.Priority == "Medium" ? "#D97706" : "#059669",
                display = "background",
                extendedProps = new
                {
                    type = "actionplan",
                    client = a.Client.FirstName + " " + a.Client.LastName,
                    assignedTo = a.AssignedToUser.FirstName + " " + a.AssignedToUser.LastName,
                    priority = a.Priority,
                    status = a.Status,
                    description = a.Description
                }
            }).ToListAsync();

            events.AddRange(actionPlans);

            return Ok(events);
        }

        [HttpPost("meeting")]
        public async Task<ActionResult<object>> CreateMeetingFromCalendar([FromBody] CreateMeetingRequest request)
        {
            try
            {
                // Validate required fields
                if (string.IsNullOrEmpty(request.Title))
                    return BadRequest(new { error = "Title is required" });
                
                if (request.ClientId <= 0)
                    return BadRequest(new { error = "Valid Client ID is required" });
                
                if (request.MeetingTypeId <= 0)
                    return BadRequest(new { error = "Valid Meeting Type ID is required" });

                var meeting = new Models.Meeting
                {
                    Title = request.Title,
                    Description = request.Description,
                    MeetingDate = request.Start,
                    Duration = (int)(request.End - request.Start).TotalMinutes,
                    Location = request.Location,
                    ClientId = request.ClientId,
                    MeetingTypeId = request.MeetingTypeId,
                    Status = "Scheduled",
                    CreatedByUserId = 1, // Default admin user
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                };

                _context.Meetings.Add(meeting);
                await _context.SaveChangesAsync();

                return Ok(new { success = true, meetingId = meeting.MeetingId });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error creating meeting: {ex.Message}");
                return StatusCode(500, new { error = ex.Message });
            }
        }

        [HttpPut("meeting/{id}")]
        public async Task<ActionResult<object>> UpdateMeetingFromCalendar(int id, [FromBody] UpdateMeetingRequest request)
        {
            var meeting = await _context.Meetings.FindAsync(id);
            if (meeting == null) return NotFound();

            meeting.MeetingDate = request.Start;
            meeting.Duration = (int)(request.End - request.Start).TotalMinutes;
            meeting.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return Ok(new { success = true });
        }

        [HttpGet("conflicts")]
        public async Task<ActionResult<object>> CheckConflicts([FromQuery] DateTime start, [FromQuery] DateTime end, [FromQuery] int? excludeId)
        {
            var conflicts = await _context.Meetings
                .Where(m => m.MeetingDate < end && m.MeetingDate.AddMinutes(m.Duration) > start)
                .Where(m => excludeId == null || m.MeetingId != excludeId)
                .Include(m => m.Client)
                .Select(m => new
                {
                    id = m.MeetingId,
                    title = m.Title,
                    client = m.Client.FirstName + " " + m.Client.LastName,
                    start = m.MeetingDate,
                    end = m.MeetingDate.AddMinutes(m.Duration)
                })
                .ToListAsync();

            return Ok(new { hasConflicts = conflicts.Any(), conflicts });
        }

        [HttpDelete("meeting/{id}")]
        public async Task<IActionResult> DeleteMeetingFromCalendar(int id)
        {
            var meeting = await _context.Meetings.FindAsync(id);
            if (meeting == null)
                return NotFound();

            meeting.IsDeleted = true;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("schedule/{id}")]
        public async Task<IActionResult> DeleteScheduleFromCalendar(int id)
        {
            var schedule = await _context.Schedules.FindAsync(id);
            if (schedule == null)
                return NotFound();

            schedule.IsDeleted = true;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("actionplan/{id}")]
        public async Task<IActionResult> DeleteActionPlanFromCalendar(int id)
        {
            var actionPlan = await _context.ActionPlans.FindAsync(id);
            if (actionPlan == null)
                return NotFound();

            actionPlan.IsDeleted = true;
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }

    public class CreateMeetingRequest
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public DateTime Start { get; set; }
        public DateTime End { get; set; }
        public string Location { get; set; } = string.Empty;
        public int ClientId { get; set; }
        public int MeetingTypeId { get; set; }
    }

    public class UpdateMeetingRequest
    {
        public DateTime Start { get; set; }
        public DateTime End { get; set; }
    }
}
