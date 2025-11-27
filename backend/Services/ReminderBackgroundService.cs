using CRM.Data;
using CRM.Models;
using CRM.Services;
using Microsoft.EntityFrameworkCore;

namespace CRM.Services
{
    public class ReminderBackgroundService : BackgroundService
    {
        private readonly IServiceProvider _serviceProvider;
        private readonly ILogger<ReminderBackgroundService> _logger;

        public ReminderBackgroundService(IServiceProvider serviceProvider, ILogger<ReminderBackgroundService> logger)
        {
            _serviceProvider = serviceProvider;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            // Wait 2 minutes after startup before starting reminder checks
            await Task.Delay(TimeSpan.FromMinutes(2), stoppingToken);
            
            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    using var scope = _serviceProvider.CreateScope();
                    var context = scope.ServiceProvider.GetRequiredService<CrmContext>();
                    var emailService = scope.ServiceProvider.GetRequiredService<IEmailService>();

                    var now = DateTime.UtcNow;

                    // Send weekly schedule every Monday at 8 AM
                    if (now.DayOfWeek == DayOfWeek.Monday && now.Hour == 8 && now.Minute < 30)
                    {
                        await SendWeeklyScheduleEmails(context, emailService);
                    }

                    // Send 30-minute reminders
                    await Send30MinuteReminders(context, emailService);

                    // Send due reminder emails
                    await SendDueReminderEmails(context, emailService);

                    // Create birthday reminders daily
                    await CreateDailyBirthdayReminders(context);

                    // Wait for 30 minutes before next check
                    await Task.Delay(TimeSpan.FromMinutes(30), stoppingToken);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error in reminder background service");
                    await Task.Delay(TimeSpan.FromMinutes(5), stoppingToken);
                }
            }
        }

        private async Task SendWeeklyScheduleEmails(CrmContext context, IEmailService emailService)
        {
            var startOfWeek = DateTime.UtcNow.Date.AddDays(-(int)DateTime.UtcNow.DayOfWeek + 1);
            var endOfWeek = startOfWeek.AddDays(6);

            var weeklyMeetings = await context.Meetings
                .Include(m => m.Client)
                .Include(m => m.MeetingType)
                .Include(m => m.CreatedByUser)
                .Where(m => !m.IsDeleted && 
                           m.MeetingDate.Date >= startOfWeek && 
                           m.MeetingDate.Date <= endOfWeek)
                .OrderBy(m => m.MeetingDate)
                .ToListAsync();

            var users = await context.Users
                .Where(u => u.IsActive && !u.IsDeleted)
                .ToListAsync();

            foreach (var user in users)
            {
                try
                {
                    var userMeetings = weeklyMeetings.Where(m => m.CreatedByUserId == user.UserId).ToList();
                    
                    if (userMeetings.Any())
                    {
                        var subject = $"📅 Weekly Schedule - {startOfWeek:MMM dd} to {endOfWeek:MMM dd}";
                        var meetingsHtml = string.Join("", userMeetings.Select(m => $@"
                            <div style='background: #f8f9fa; padding: 12px; margin: 8px 0; border-left: 4px solid #007bff; border-radius: 4px;'>
                                <div style='font-weight: bold; color: #495057;'>{m.Title}</div>
                                <div style='color: #6c757d; font-size: 14px; margin-top: 4px;'>
                                    📅 {m.MeetingDate:ddd, MMM dd} at {m.MeetingDate:HH:mm} | 
                                    👤 {m.Client.FirstName} {m.Client.LastName} | 
                                    📍 {m.Location ?? "TBD"}
                                </div>
                            </div>
                        "));

                        var body = $@"
                            <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;'>
                                <div style='background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;'>
                                    <h1 style='margin: 0; font-size: 24px;'>📅 Weekly Schedule</h1>
                                    <p style='margin: 5px 0 0 0; opacity: 0.9;'>{startOfWeek:MMM dd} - {endOfWeek:MMM dd, yyyy}</p>
                                </div>
                                
                                <div style='background: white; padding: 20px; border: 1px solid #e1e5e9; border-top: none;'>
                                    <p style='margin: 0 0 20px 0; color: #495057;'>Hello {user.FirstName}, here's your schedule for this week:</p>
                                    {meetingsHtml}
                                    <div style='margin-top: 20px; padding: 15px; background: #e8f5e8; border-radius: 6px;'>
                                        <p style='margin: 0; color: #155724; font-weight: bold;'>📊 Week Summary:</p>
                                        <p style='margin: 5px 0 0 0; color: #155724;'>Total Meetings: {userMeetings.Count}</p>
                                    </div>
                                </div>
                            </div>
                        ";

                        await emailService.SendEmailAsync(user.Email, subject, body);
                        _logger.LogInformation($"Sent weekly schedule to {user.Email}");
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, $"Failed to send weekly schedule to {user.Email}");
                }
            }
        }

        private async Task Send30MinuteReminders(CrmContext context, IEmailService emailService)
        {
            var now = DateTime.Now; // Use local time
            var reminderTime = now.AddMinutes(30);

            var upcomingMeetings = await context.Meetings
                .Include(m => m.Client)
                .Include(m => m.CreatedByUser)
                .Where(m => !m.IsDeleted && 
                           m.MeetingDate >= reminderTime.AddMinutes(-5) && 
                           m.MeetingDate <= reminderTime.AddMinutes(5))
                .ToListAsync();

            foreach (var meeting in upcomingMeetings)
            {
                try
                {
                    var existingReminder = await context.Reminders
                        .FirstOrDefaultAsync(r => r.MeetingId == meeting.MeetingId && 
                                                 r.Type == "30MinReminder" && 
                                                 r.EmailStatus == "Sent");

                    if (existingReminder == null)
                    {
                        var reminder = new Reminder
                        {
                            Title = $"⏰ Meeting in 30 minutes: {meeting.Title}",
                            Description = $"Your meeting with {meeting.Client.FirstName} {meeting.Client.LastName} starts in 30 minutes.",
                            ReminderDate = now,
                            Type = "30MinReminder",
                            Status = "Active",
                            EmailStatus = "Pending",
                            MeetingId = meeting.MeetingId,
                            AssignedToUserId = meeting.CreatedByUserId,
                            CreatedByUserId = 1
                        };

                        context.Reminders.Add(reminder);
                        await context.SaveChangesAsync();

                        var subject = $"⏰ Meeting Starting Soon: {meeting.Title}";
                        var body = $@"
                            <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;'>
                                <div style='background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;'>
                                    <h1 style='margin: 0; font-size: 24px;'>⏰ Meeting Alert</h1>
                                    <p style='margin: 5px 0 0 0; opacity: 0.9;'>Starting in 30 minutes</p>
                                </div>
                                
                                <div style='background: white; padding: 20px; border: 1px solid #e1e5e9; border-top: none;'>
                                    <div style='background: #fff3cd; padding: 15px; border-radius: 6px; margin-bottom: 20px; border-left: 4px solid #ffc107;'>
                                        <h2 style='margin: 0 0 10px 0; color: #856404;'>{meeting.Title}</h2>
                                        <p style='margin: 0; color: #856404;'>Get ready for your upcoming meeting!</p>
                                    </div>
                                    
                                    <div style='display: grid; gap: 10px;'>
                                        <p><strong>👤 Client:</strong> {meeting.Client.FirstName} {meeting.Client.LastName}</p>
                                        <p><strong>📅 Time:</strong> {meeting.MeetingDate:MMM dd, yyyy HH:mm}</p>
                                        <p><strong>📍 Location:</strong> {meeting.Location ?? "TBD"}</p>
                                        <p><strong>⏱️ Duration:</strong> {meeting.Duration} minutes</p>
                                    </div>
                                    
                                    <div style='margin-top: 20px; padding: 15px; background: #d1ecf1; border-left: 4px solid #17a2b8; border-radius: 4px;'>
                                        <p style='margin: 0; color: #0c5460;'>
                                            <strong>💡 Quick Prep:</strong> Review client notes and prepare meeting materials now!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ";

                        await emailService.SendEmailAsync(meeting.CreatedByUser.Email, subject, body);
                        
                        reminder.EmailStatus = "Sent";
                        reminder.EmailSentAt = DateTime.UtcNow;
                        await context.SaveChangesAsync();

                        _logger.LogInformation($"Sent 30-minute reminder for meeting: {meeting.Title}");
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, $"Failed to send 30-minute reminder for meeting ID: {meeting.MeetingId}");
                    
                    var failedReminder = await context.Reminders
                        .FirstOrDefaultAsync(r => r.MeetingId == meeting.MeetingId && r.Type == "30MinReminder");
                    if (failedReminder != null)
                    {
                        failedReminder.EmailStatus = "Failed";
                        await context.SaveChangesAsync();
                    }
                }
            }
        }

        private async Task SendDueReminderEmails(CrmContext context, IEmailService emailService)
        {
            var now = DateTime.Now; // Use local time instead of UTC
            var dueReminders = await context.Reminders
                .Include(r => r.AssignedToUser)
                .Include(r => r.Meeting)
                .ThenInclude(m => m.Client)
                .Where(r => !r.IsDeleted && 
                           r.Status == "Active" && 
                           r.EmailStatus == "Pending" &&
                           r.ReminderDate <= now) // Check if reminder time has passed
                .ToListAsync();

            foreach (var reminder in dueReminders)
            {
                try
                {
                    var subject = $"🔔 Reminder: {reminder.Title}";
                    var clientInfo = reminder.Meeting?.Client != null 
                        ? $"<p><strong>Client:</strong> {reminder.Meeting.Client.FirstName} {reminder.Meeting.Client.LastName}</p>"
                        : "";

                    var urgencyText = reminder.ReminderDate < now ? "⚠️ OVERDUE" : "📅 Due Now";

                    var body = $@"
                        <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;'>
                            <div style='background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;'>
                                <h1 style='margin: 0; font-size: 24px;'>🔔 Reminder Notification</h1>
                                <p style='margin: 5px 0 0 0; opacity: 0.9;'>{urgencyText}</p>
                            </div>
                            
                            <div style='background: white; padding: 20px; border: 1px solid #e1e5e9; border-top: none;'>
                                <div style='background: #f8f9fa; padding: 15px; border-radius: 6px; margin-bottom: 20px;'>
                                    <h2 style='margin: 0 0 10px 0; color: #495057;'>{reminder.Title}</h2>
                                    <p style='margin: 0; color: #6c757d; line-height: 1.5;'>{reminder.Description}</p>
                                </div>
                                
                                <div style='display: grid; gap: 10px;'>
                                    <p><strong>📅 Due Date:</strong> {reminder.ReminderDate:MMM dd, yyyy HH:mm}</p>
                                    <p><strong>🏷️ Type:</strong> {reminder.Type}</p>
                                    {clientInfo}
                                    <p><strong>👤 Assigned to:</strong> {reminder.AssignedToUser?.FirstName} {reminder.AssignedToUser?.LastName}</p>
                                </div>
                            </div>
                        </div>
                    ";

                    if (!string.IsNullOrEmpty(reminder.AssignedToUser?.Email))
                    {
                        await emailService.SendEmailAsync(reminder.AssignedToUser.Email, subject, body);
                        
                        reminder.EmailStatus = "Sent";
                        reminder.EmailSentAt = DateTime.Now; // Use local time
                        await context.SaveChangesAsync();
                        
                        _logger.LogInformation($"Sent reminder email for: {reminder.Title} to {reminder.AssignedToUser.Email} at {DateTime.Now}");
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, $"Failed to send reminder email for reminder ID: {reminder.ReminderId}");
                    
                    reminder.EmailStatus = "Failed";
                    await context.SaveChangesAsync();
                }
            }
        }

        private async Task CreateDailyBirthdayReminders(CrmContext context)
        {
            if (DateTime.UtcNow.Hour != 6) return;

            var today = DateTime.UtcNow.Date;
            var clientsWithBirthdaysToday = await context.Clients
                .Where(c => !c.IsDeleted && 
                           c.DateOfBirth.HasValue &&
                           c.DateOfBirth.Value.Month == today.Month &&
                           c.DateOfBirth.Value.Day == today.Day)
                .ToListAsync();

            foreach (var client in clientsWithBirthdaysToday)
            {
                var existingReminder = await context.Reminders
                    .AnyAsync(r => r.Type == "Birthday" && 
                                  r.Title.Contains(client.FirstName + " " + client.LastName) &&
                                  r.ReminderDate.Date == today &&
                                  !r.IsDeleted);

                if (!existingReminder && client.DateOfBirth.HasValue)
                {
                    var age = today.Year - client.DateOfBirth.Value.Year;
                    if (client.DateOfBirth.Value.Date > today.AddYears(-age)) age--;

                    var reminder = new Reminder
                    {
                        Title = $"🎂 Birthday: {client.FirstName} {client.LastName} (Age {age})",
                        Description = $"It's {client.FirstName} {client.LastName}'s {age}th birthday today! Consider sending a birthday wish or special offer.",
                        ReminderDate = today.AddHours(9),
                        Type = "Birthday",
                        Status = "Active",
                        EmailStatus = "Pending",
                        AssignedToUserId = 1,
                        CreatedByUserId = 1
                    };

                    context.Reminders.Add(reminder);
                    _logger.LogInformation($"Created birthday reminder for {client.FirstName} {client.LastName}");
                }
            }

            await context.SaveChangesAsync();
        }
    }
}
