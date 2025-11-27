using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Services;

namespace CRM.Services
{
    public interface INotificationService
    {
        Task SendMeetingRemindersAsync();
        Task SendActionPlanDueRemindersAsync();
        Task SendWelcomeEmailAsync(int clientId);
        Task SendFollowUpRemindersAsync();
    }

    public class NotificationService : INotificationService
    {
        private readonly CrmContext _context;
        private readonly IEmailService _emailService;

        public NotificationService(CrmContext context, IEmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        public async Task SendMeetingRemindersAsync()
        {
            var tomorrow = DateTime.UtcNow.AddDays(1);
            var dayAfterTomorrow = DateTime.UtcNow.AddDays(2);

            var upcomingMeetings = await _context.Meetings
                .Include(m => m.Client)
                .Where(m => m.MeetingDate >= tomorrow && m.MeetingDate <= dayAfterTomorrow && m.Status == "Scheduled")
                .ToListAsync();

            foreach (var meeting in upcomingMeetings)
            {
                if (!string.IsNullOrEmpty(meeting.Client.Email))
                {
                    await _emailService.SendMeetingReminderAsync(
                        meeting.Client.Email,
                        $"{meeting.Client.FirstName} {meeting.Client.LastName}",
                        meeting.Title,
                        meeting.MeetingDate,
                        meeting.Location ?? "TBD"
                    );
                }
            }
        }

        public async Task SendActionPlanDueRemindersAsync()
        {
            var tomorrow = DateTime.UtcNow.AddDays(1);
            var dayAfterTomorrow = DateTime.UtcNow.AddDays(2);

            var dueSoonActionPlans = await _context.ActionPlans
                .Include(a => a.Client)
                .Where(a => a.DueDate >= tomorrow && a.DueDate <= dayAfterTomorrow && a.Status != "Completed")
                .ToListAsync();

            foreach (var actionPlan in dueSoonActionPlans)
            {
                if (!string.IsNullOrEmpty(actionPlan.Client.Email))
                {
                    await _emailService.SendActionPlanDueAsync(
                        actionPlan.Client.Email,
                        $"{actionPlan.Client.FirstName} {actionPlan.Client.LastName}",
                        actionPlan.Title,
                        actionPlan.DueDate
                    );
                }
            }
        }

        public async Task SendWelcomeEmailAsync(int clientId)
        {
            var client = await _context.Clients.FindAsync(clientId);
            if (client != null && !string.IsNullOrEmpty(client.Email))
            {
                await _emailService.SendWelcomeEmailAsync(
                    client.Email,
                    $"{client.FirstName} {client.LastName}"
                );
            }
        }

        public async Task SendFollowUpRemindersAsync()
        {
            var oneWeekAgo = DateTime.UtcNow.AddDays(-7);
            var twoWeeksAgo = DateTime.UtcNow.AddDays(-14);

            var clientsNeedingFollowUp = await _context.Meetings
                .Include(m => m.Client)
                .Where(m => m.MeetingDate >= twoWeeksAgo && m.MeetingDate <= oneWeekAgo && m.Status == "Completed")
                .GroupBy(m => m.ClientId)
                .Select(g => new { ClientId = g.Key, LastMeeting = g.OrderByDescending(m => m.MeetingDate).First() })
                .ToListAsync();

            foreach (var item in clientsNeedingFollowUp)
            {
                // Check if there's been any recent activity
                var recentActivity = await _context.Meetings
                    .AnyAsync(m => m.ClientId == item.ClientId && m.MeetingDate > item.LastMeeting.MeetingDate);

                if (!recentActivity && !string.IsNullOrEmpty(item.LastMeeting.Client.Email))
                {
                    await _emailService.SendFollowUpReminderAsync(
                        item.LastMeeting.Client.Email,
                        $"{item.LastMeeting.Client.FirstName} {item.LastMeeting.Client.LastName}",
                        item.LastMeeting.Title
                    );
                }
            }
        }
    }
}
