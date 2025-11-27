using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;
using CRM.Services;

namespace CRM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RemindersController : ControllerBase
{
    private readonly CrmContext _context;
    private readonly IEmailService _emailService;

    public RemindersController(CrmContext context, IEmailService emailService)
    {
        _context = context;
        _emailService = emailService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetReminders()
    {
        var reminders = await _context.Reminders
            .Where(r => !r.IsDeleted)
            .Include(r => r.Meeting)
            .ThenInclude(m => m.Client)
            .Include(r => r.AssignedToUser)
            .Include(r => r.CreatedByUser)
            .OrderBy(r => r.ReminderDate)
            .ToListAsync();

        var result = reminders.Select(r => new {
            r.ReminderId,
            r.Title,
            r.Description,
            r.ReminderDate,
            r.Type,
            r.Status,
            r.EmailStatus,
            r.MeetingId,
            MeetingTitle = r.Meeting?.Title,
            ClientName = r.Meeting?.Client != null ? $"{r.Meeting.Client.FirstName} {r.Meeting.Client.LastName}" : null,
            r.AssignedToUserId,
            AssignedToUserName = r.AssignedToUser != null ? $"{r.AssignedToUser.FirstName} {r.AssignedToUser.LastName}" : "Unknown",
            r.CreatedByUserId,
            CreatedByUserName = $"{r.CreatedByUser.FirstName} {r.CreatedByUser.LastName}",
            r.CreatedAt,
            r.UpdatedAt,
            IsOverdue = r.ReminderDate < DateTime.UtcNow && r.Status == "Active",
            DaysUntilDue = (r.ReminderDate.Date - DateTime.UtcNow.Date).Days
        }).ToList();

        return Ok(result);
    }

    [HttpGet("upcoming")]
    public async Task<ActionResult<IEnumerable<object>>> GetUpcomingReminders()
    {
        var upcoming = await _context.Reminders
            .Where(r => !r.IsDeleted && r.Status == "Active" && r.ReminderDate >= DateTime.UtcNow && r.ReminderDate <= DateTime.UtcNow.AddDays(7))
            .Include(r => r.AssignedToUser)
            .Select(r => new {
                r.ReminderId,
                r.Title,
                r.ReminderDate,
                r.Type,
                AssignedToUserName = r.AssignedToUser.FirstName + " " + r.AssignedToUser.LastName
            })
            .OrderBy(r => r.ReminderDate)
            .Take(5)
            .ToListAsync();
        return Ok(upcoming);
    }

    [HttpPost]
    public async Task<ActionResult<object>> CreateReminder([FromBody] ReminderRequest request)
    {
        var reminder = new Reminder
        {
            Title = request.Title,
            Description = request.Description,
            ReminderDate = request.ReminderDate,
            Type = request.Type,
            Status = request.Status,
            MeetingId = request.MeetingId,
            AssignedToUserId = request.AssignedToUserId,
            CreatedByUserId = 1
        };

        _context.Reminders.Add(reminder);
        await _context.SaveChangesAsync();

        // Send immediate email if reminder is due today
        if (reminder.ReminderDate.Date == DateTime.UtcNow.Date)
        {
            await SendReminderEmail(reminder);
        }

        return Ok(reminder);
    }

    [HttpPost("bulk-create")]
    public async Task<ActionResult> CreateBulkReminders([FromBody] List<ReminderRequest> requests)
    {
        var reminders = requests.Select(request => new Reminder
        {
            Title = request.Title,
            Description = request.Description,
            ReminderDate = request.ReminderDate,
            Type = request.Type,
            Status = request.Status,
            MeetingId = request.MeetingId,
            AssignedToUserId = request.AssignedToUserId,
            CreatedByUserId = 1
        }).ToList();

        _context.Reminders.AddRange(reminders);
        await _context.SaveChangesAsync();
        return Ok(new { created = reminders.Count });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateReminder(int id, [FromBody] ReminderRequest request)
    {
        var reminder = await _context.Reminders.FindAsync(id);
        if (reminder == null || reminder.IsDeleted) return NotFound();

        reminder.Title = request.Title;
        reminder.Description = request.Description;
        reminder.ReminderDate = request.ReminderDate;
        reminder.Type = request.Type;
        reminder.Status = request.Status;
        reminder.MeetingId = request.MeetingId;
        reminder.AssignedToUserId = request.AssignedToUserId;
        reminder.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpPut("{id}/complete")]
    public async Task<IActionResult> CompleteReminder(int id)
    {
        var reminder = await _context.Reminders.FindAsync(id);
        if (reminder == null || reminder.IsDeleted) return NotFound();

        reminder.Status = "Completed";
        reminder.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpPut("{id}/snooze")]
    public async Task<IActionResult> SnoozeReminder(int id, [FromBody] SnoozeRequest request)
    {
        var reminder = await _context.Reminders.FindAsync(id);
        if (reminder == null || reminder.IsDeleted) return NotFound();

        reminder.ReminderDate = request.NewDate;
        reminder.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpPost("bulk-complete")]
    public async Task<ActionResult> BulkCompleteReminders([FromBody] List<int> reminderIds)
    {
        var reminders = await _context.Reminders
            .Where(r => reminderIds.Contains(r.ReminderId) && !r.IsDeleted)
            .ToListAsync();

        foreach (var reminder in reminders)
        {
            reminder.Status = "Completed";
            reminder.UpdatedAt = DateTime.UtcNow;
        }

        await _context.SaveChangesAsync();
        return Ok(new { completed = reminders.Count });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteReminder(int id)
    {
        var reminder = await _context.Reminders.FindAsync(id);
        if (reminder == null) return NotFound();

        reminder.IsDeleted = true;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpPost("send-weekly-schedule")]
    public async Task<ActionResult> SendWeeklySchedule()
    {
        try
        {
            var startOfWeek = DateTime.UtcNow.Date.AddDays(-(int)DateTime.UtcNow.DayOfWeek + 1);
            var endOfWeek = startOfWeek.AddDays(6);

            var weeklyMeetings = await _context.Meetings
                .Include(m => m.Client)
                .Include(m => m.MeetingType)
                .Include(m => m.CreatedByUser)
                .Where(m => !m.IsDeleted && 
                           m.MeetingDate.Date >= startOfWeek && 
                           m.MeetingDate.Date <= endOfWeek)
                .OrderBy(m => m.MeetingDate)
                .ToListAsync();

            var users = await _context.Users
                .Where(u => u.IsActive && !u.IsDeleted)
                .ToListAsync();

            int sent = 0;
            foreach (var user in users)
            {
                var userMeetings = weeklyMeetings.Where(m => m.CreatedByUserId == user.UserId).ToList();
                
                if (userMeetings.Any())
                {
                    var subject = $"📅 Weekly Schedule - {startOfWeek:MMM dd} to {endOfWeek:MMM dd}";
                    var meetingsHtml = string.Join("", userMeetings.Select(m => $@"
                        <div style='background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 12px 0; box-shadow: 0 1px 3px rgba(0,0,0,0.1);'>
                            <div style='display: flex; align-items: center; margin-bottom: 8px;'>
                                <div style='width: 8px; height: 8px; background: #667eea; border-radius: 50%; margin-right: 12px;'></div>
                                <h3 style='color: #2d3748; margin: 0; font-size: 18px; font-weight: 600;'>{m.Title}</h3>
                            </div>
                            <div style='color: #4a5568; font-size: 14px; line-height: 1.6;'>
                                <div style='margin: 4px 0;'>
                                    <span style='color: #667eea; font-weight: 500;'>📅 Date:</span> {m.MeetingDate:dddd, MMMM dd, yyyy}
                                </div>
                                <div style='margin: 4px 0;'>
                                    <span style='color: #667eea; font-weight: 500;'>🕐 Time:</span> {m.MeetingDate:h:mm tt}
                                </div>
                                <div style='margin: 4px 0;'>
                                    <span style='color: #667eea; font-weight: 500;'>👤 Client:</span> {m.Client.FirstName} {m.Client.LastName}
                                </div>
                                <div style='margin: 4px 0;'>
                                    <span style='color: #667eea; font-weight: 500;'>📍 Location:</span> {m.Location ?? "To be confirmed"}
                                </div>
                            </div>
                        </div>
                    "));

                    var body = $@"
                        <!DOCTYPE html>
                        <html>
                        <head>
                            <meta charset='utf-8'>
                            <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                        </head>
                        <body style='margin: 0; padding: 20px; background-color: #f8f9fa; font-family: -apple-system, BlinkMacSystemFont, ""Segoe UI"", Roboto, sans-serif;'>
                            <div style='max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);'>
                                
                                <div style='background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;'>
                                    <h1 style='color: white; margin: 0; font-size: 28px; font-weight: 600;'>Weekly Schedule</h1>
                                    <p style='color: rgba(255,255,255,0.9); margin: 8px 0 0 0; font-size: 16px;'>{startOfWeek:MMMM dd} - {endOfWeek:MMMM dd, yyyy}</p>
                                </div>
                                
                                <div style='padding: 30px;'>
                                    <p style='color: #2d3748; font-size: 16px; margin: 0 0 25px 0; line-height: 1.5;'>
                                        Hello <strong>{user.FirstName}</strong>,<br>
                                        Here are your scheduled meetings for this week:
                                    </p>
                                    
                                    <div style='margin: 25px 0;'>
                                        {meetingsHtml}
                                    </div>
                                    
                                    <div style='background: #f7fafc; border-left: 4px solid #667eea; padding: 20px; margin: 25px 0; border-radius: 0 8px 8px 0;'>
                                        <h3 style='color: #2d3748; margin: 0 0 8px 0; font-size: 16px;'>Week Overview</h3>
                                        <p style='color: #4a5568; margin: 0; font-size: 14px;'>
                                            <strong>{userMeetings.Count}</strong> meeting{(userMeetings.Count != 1 ? "s" : "")} scheduled
                                        </p>
                                    </div>
                                    
                                    <div style='text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0;'>
                                        <p style='color: #718096; font-size: 12px; margin: 0;'>
                                            Kalp Shree Investment • CRM System
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </body>
                        </html>
                    ";

                    await _emailService.SendEmailAsync(user.Email, subject, body);
                    sent++;
                }
            }

            return Ok(new { sent, total = users.Count });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpPost("send-due-reminders")]
    public async Task<ActionResult> SendDueReminders()
    {
        var dueReminders = await _context.Reminders
            .Include(r => r.AssignedToUser)
            .Where(r => !r.IsDeleted && r.Status == "Active" && r.ReminderDate.Date <= DateTime.UtcNow.Date)
            .ToListAsync();

        int sent = 0;
        foreach (var reminder in dueReminders)
        {
            try
            {
                await SendReminderEmail(reminder);
                sent++;
            }
            catch (Exception ex)
            {
                // Log error but continue with other reminders
                Console.WriteLine($"Failed to send reminder email: {ex.Message}");
            }
        }

        return Ok(new { sent, total = dueReminders.Count });
    }

    [HttpPost("create-birthday-reminders")]
    public async Task<ActionResult> CreateBirthdayReminders()
    {
        var clients = await _context.Clients
            .Where(c => !c.IsDeleted && c.DateOfBirth.HasValue)
            .ToListAsync();

        var currentYear = DateTime.UtcNow.Year;
        var remindersToCreate = new List<Reminder>();

        foreach (var client in clients)
        {
            if (client.DateOfBirth.HasValue)
            {
                var birthdayThisYear = new DateTime(currentYear, client.DateOfBirth.Value.Month, client.DateOfBirth.Value.Day);
                
                // If birthday already passed this year, create for next year
                if (birthdayThisYear < DateTime.UtcNow.Date)
                {
                    birthdayThisYear = birthdayThisYear.AddYears(1);
                }

                // Check if reminder already exists
                var existingReminder = await _context.Reminders
                    .AnyAsync(r => r.Type == "Birthday" && r.Title.Contains(client.FirstName + " " + client.LastName) && 
                                  r.ReminderDate.Date == birthdayThisYear.Date && !r.IsDeleted);

                if (!existingReminder)
                {
                    remindersToCreate.Add(new Reminder
                    {
                        Title = $"🎂 Birthday: {client.FirstName} {client.LastName}",
                        Description = $"It's {client.FirstName} {client.LastName}'s birthday today! Consider sending a birthday wish.",
                        ReminderDate = birthdayThisYear,
                        Type = "Birthday",
                        Status = "Active",
                        AssignedToUserId = 1, // Assign to admin or client manager
                        CreatedByUserId = 1
                    });
                }
            }
        }

        if (remindersToCreate.Any())
        {
            _context.Reminders.AddRange(remindersToCreate);
            await _context.SaveChangesAsync();
        }

        return Ok(new { created = remindersToCreate.Count });
    }

    private async Task SendReminderEmail(Reminder reminder)
    {
        var user = await _context.Users.FindAsync(reminder.AssignedToUserId);
        if (user != null)
        {
            var subject = $"Reminder: {reminder.Title}";
            var typeColor = reminder.Type switch
            {
                "Meeting" => "#3b82f6",
                "Birthday" => "#ec4899", 
                "Follow-up" => "#10b981",
                "Task" => "#8b5cf6",
                _ => "#6b7280"
            };
            
            var typeIcon = reminder.Type switch
            {
                "Meeting" => "📅",
                "Birthday" => "🎂",
                "Follow-up" => "👥",
                "Task" => "✅",
                _ => "🔔"
            };

            var body = $@"
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset='utf-8'>
                    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                </head>
                <body style='margin: 0; padding: 20px; background-color: #f8f9fa; font-family: -apple-system, BlinkMacSystemFont, ""Segoe UI"", Roboto, sans-serif;'>
                    <div style='max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);'>
                        
                        <div style='background: {typeColor}; padding: 30px; text-align: center;'>
                            <div style='font-size: 48px; margin-bottom: 10px;'>{typeIcon}</div>
                            <h1 style='color: white; margin: 0; font-size: 24px; font-weight: 600;'>{reminder.Title}</h1>
                            <p style='color: rgba(255,255,255,0.9); margin: 8px 0 0 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;'>{reminder.Type} Reminder</p>
                        </div>
                        
                        <div style='padding: 30px;'>
                            {(string.IsNullOrEmpty(reminder.Description) ? "" : $@"
                            <div style='background: #f7fafc; padding: 20px; border-radius: 8px; margin-bottom: 25px;'>
                                <p style='color: #2d3748; margin: 0; font-size: 16px; line-height: 1.6;'>{reminder.Description}</p>
                            </div>
                            ")}
                            
                            <div style='border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 20px 0;'>
                                <h3 style='color: #2d3748; margin: 0 0 15px 0; font-size: 16px;'>Reminder Details</h3>
                                <div style='color: #4a5568; font-size: 14px; line-height: 1.8;'>
                                    <div><strong>Due Date:</strong> {reminder.ReminderDate:dddd, MMMM dd, yyyy}</div>
                                    <div><strong>Due Time:</strong> {reminder.ReminderDate:h:mm tt}</div>
                                    <div><strong>Type:</strong> {reminder.Type}</div>
                                    <div><strong>Assigned to:</strong> {user.FirstName} {user.LastName}</div>
                                </div>
                            </div>
                            
                            <div style='text-align: center; margin: 30px 0;'>
                                <div style='display: inline-block; background: {typeColor}; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 500;'>
                                    Take Action Now
                                </div>
                            </div>
                            
                            <div style='text-align: center; padding-top: 20px; border-top: 1px solid #e2e8f0;'>
                                <p style='color: #718096; font-size: 12px; margin: 0;'>
                                    Kalp Shree Investment • CRM System<br>
                                    This is an automated reminder from your CRM system.
                                </p>
                            </div>
                        </div>
                    </div>
                </body>
                </html>
            ";

            await _emailService.SendEmailAsync(user.Email, subject, body);
        }
    }
}

public class ReminderRequest
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime ReminderDate { get; set; }
    public string Type { get; set; } = "General";
    public string Status { get; set; } = "Active";
    public int? MeetingId { get; set; }
    public int AssignedToUserId { get; set; }
}

public class SnoozeRequest
{
    public DateTime NewDate { get; set; }
}
