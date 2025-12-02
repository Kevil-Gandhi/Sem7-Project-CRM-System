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
                        <div style='background-color: #f0fdf4; border-left: 4px solid #10b981; padding: 20px; margin: 15px 0; border-radius: 0 8px 8px 0;'>
                            <h3 style='color: #059669; margin: 0 0 15px 0; font-size: 18px; font-weight: 600;'>{m.Title}</h3>
                            <div style='color: #374151; font-size: 14px; line-height: 1.8;'>
                                <div style='margin: 6px 0;'>
                                    <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 100px;'>📅 Date:</span>
                                    <span>{m.MeetingDate:dddd, MMMM dd, yyyy}</span>
                                </div>
                                <div style='margin: 6px 0;'>
                                    <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 100px;'>🕐 Time:</span>
                                    <span>{m.MeetingDate:h:mm tt}</span>
                                </div>
                                <div style='margin: 6px 0;'>
                                    <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 100px;'>👤 Client:</span>
                                    <span>{m.Client.FirstName} {m.Client.LastName}</span>
                                </div>
                                <div style='margin: 6px 0;'>
                                    <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 100px;'>📍 Location:</span>
                                    <span>{m.Location ?? "TBD"}</span>
                                </div>
                            </div>
                        </div>
                    "));

                    var body = $@"
                        <html>
                        <head>
                            <meta charset='UTF-8'>
                            <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                        </head>
                        <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;'>
                            <div style='max-width: 600px; margin: 0 auto; background-color: #ffffff;'>
                                <!-- Header with Logo -->
                                <div style='background: linear-gradient(135deg, #10b981 0%, #34d399 100%); padding: 40px 30px; text-align: center;'>
                                    <div style='background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 25px 45px; border-radius: 15px; display: inline-block; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); margin-bottom: 20px;'>
                                        KalpShree Investments
                                    </div>
                                    <h1 style='color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;'>📅 Weekly Schedule</h1>
                                    <p style='color: rgba(255,255,255,0.9); margin: 8px 0 0 0; font-size: 16px;'>{startOfWeek:MMMM dd} - {endOfWeek:MMMM dd, yyyy}</p>
                                </div>
                                
                                <!-- Content -->
                                <div style='padding: 40px 30px;'>
                                    <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 25px;'>
                                        Dear <strong>{user.FirstName}</strong>,
                                    </p>
                                    
                                    <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                        Here are your scheduled meetings for this week:
                                    </p>
                                    
                                    <div style='margin: 25px 0;'>
                                        {meetingsHtml}
                                    </div>
                                    
                                    <div style='background-color: #f0fdf4; border-left: 4px solid #10b981; padding: 25px; margin: 25px 0; border-radius: 0 8px 8px 0;'>
                                        <h3 style='color: #059669; margin: 0 0 20px 0; font-size: 18px;'>📊 Week Summary:</h3>
                                        <p style='color: #374151; margin: 0; font-size: 16px;'>
                                            Total Meetings: <strong>{userMeetings.Count}</strong>
                                        </p>
                                    </div>
                                    
                                    <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                        Have a productive week ahead!
                                    </p>
                                </div>
                                
                                <!-- Footer -->
                                <div style='background-color: #1f2937; padding: 25px 30px; text-align: center;'>
                                    <p style='color: #ffffff; margin: 0 0 10px 0; font-size: 18px; font-weight: 600;'>KalpShree Investments</p>
                                    <p style='color: #9ca3af; margin: 0; font-size: 14px; line-height: 1.5;'>
                                        Your Trusted Investment Partner<br>
                                        Email: info@kalpshreeinvest.com | Website: www.kalpshreeinvest.com
                                    </p>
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
                <html>
                <head>
                    <meta charset='UTF-8'>
                    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                </head>
                <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;'>
                    <div style='max-width: 600px; margin: 0 auto; background-color: #ffffff;'>
                        <!-- Header with Logo -->
                        <div style='background: {typeColor}; padding: 30px 20px; text-align: center;'>
                            <div style='background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 25px 45px; border-radius: 15px; display: inline-block; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); margin-bottom: 20px;'>
                                KalpShree Investments
                            </div>
                            <div style='font-size: 48px; margin-bottom: 10px;'>{typeIcon}</div>
                            <h1 style='color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;'>{reminder.Type} Reminder</h1>
                        </div>
                        
                        <!-- Content -->
                        <div style='padding: 40px 30px;'>
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 25px;'>
                                Dear <strong>{user.FirstName} {user.LastName}</strong>,
                            </p>
                            
                            <div style='background-color: #fef2f2; border-left: 4px solid {typeColor}; padding: 25px; margin: 25px 0; border-radius: 0 8px 8px 0;'>
                                <h2 style='color: #1f2937; margin: 0 0 15px 0; font-size: 20px; font-weight: 600;'>{reminder.Title}</h2>
                                {(string.IsNullOrEmpty(reminder.Description) ? "" : $@"
                                <p style='color: #374151; margin: 0; font-size: 16px; line-height: 1.6;'>{reminder.Description}</p>
                                ")}
                            </div>
                            
                            <div style='background-color: #f8fafc; padding: 25px; border-radius: 12px; margin: 25px 0;'>
                                <h3 style='color: #1f2937; margin: 0 0 20px 0; font-size: 18px;'>📋 Reminder Details</h3>
                                <div style='color: #374151; font-size: 14px; line-height: 1.8;'>
                                    <div style='margin: 8px 0;'>
                                        <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 120px;'>📅 Due Date:</span>
                                        <span>{reminder.ReminderDate:dddd, MMMM dd, yyyy}</span>
                                    </div>
                                    <div style='margin: 8px 0;'>
                                        <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 120px;'>🕐 Due Time:</span>
                                        <span>{reminder.ReminderDate:h:mm tt}</span>
                                    </div>
                                    <div style='margin: 8px 0;'>
                                        <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 120px;'>🏷️ Type:</span>
                                        <span>{reminder.Type}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                Please take action on this reminder at your earliest convenience.
                            </p>
                        </div>
                        
                        <!-- Footer -->
                        <div style='background-color: #1f2937; padding: 25px 30px; text-align: center;'>
                            <p style='color: #ffffff; margin: 0 0 10px 0; font-size: 18px; font-weight: 600;'>KalpShree Investments</p>
                            <p style='color: #9ca3af; margin: 0; font-size: 14px; line-height: 1.5;'>
                                Your Trusted Investment Partner<br>
                                Email: info@kalpshreeinvest.com | Website: www.kalpshreeinvest.com
                            </p>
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
