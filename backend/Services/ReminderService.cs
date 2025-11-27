using CRM.Data;
using CRM.Models;
using Microsoft.EntityFrameworkCore;

namespace CRM.Services
{
    public interface IReminderService
    {
        Task CreateMeetingReminder(Meeting meeting);
        Task CreateActionPlanReminder(ActionPlan actionPlan);
        Task CreateNoteReminder(Note note);
        Task CreateScheduleReminder(Schedule schedule);
    }

    public class ReminderService : IReminderService
    {
        private readonly CrmContext _context;

        public ReminderService(CrmContext context)
        {
            _context = context;
        }

        public async Task CreateMeetingReminder(Meeting meeting)
        {
            // Create reminder 1 day before meeting
            var reminderDate = meeting.MeetingDate.AddDays(-1);
            
            var reminder = new Reminder
            {
                Title = $"Meeting Reminder: {meeting.Title}",
                Description = $"You have a meeting scheduled with {await GetClientName(meeting.ClientId)} tomorrow at {meeting.MeetingDate:HH:mm}. Location: {meeting.Location ?? "TBD"}",
                ReminderDate = reminderDate,
                AssignedToUserId = meeting.CreatedByUserId,
                Type = "Meeting",
                Status = "Pending",
                CreatedByUserId = meeting.CreatedByUserId,
                IsDeleted = false,
                CreatedAt = DateTime.UtcNow
            };

            _context.Reminders.Add(reminder);
            await _context.SaveChangesAsync();
        }

        public async Task CreateActionPlanReminder(ActionPlan actionPlan)
        {
            // Create reminder 2 days before due date
            var reminderDate = actionPlan.DueDate.AddDays(-2);
            
            var reminder = new Reminder
            {
                Title = $"Action Plan Due: {actionPlan.Title}",
                Description = $"Action plan '{actionPlan.Title}' for {await GetClientName(actionPlan.ClientId)} is due in 2 days. Priority: {actionPlan.Priority}",
                ReminderDate = reminderDate,
                AssignedToUserId = actionPlan.AssignedToUserId,
                Type = "Task",
                Status = "Pending",
                CreatedByUserId = actionPlan.CreatedByUserId,
                IsDeleted = false,
                CreatedAt = DateTime.UtcNow
            };

            _context.Reminders.Add(reminder);
            await _context.SaveChangesAsync();
        }

        public async Task CreateNoteReminder(Note note)
        {
            // Create follow-up reminder 7 days after note creation
            var reminderDate = DateTime.UtcNow.AddDays(7);
            
            var reminder = new Reminder
            {
                Title = $"Follow-up: {note.Title}",
                Description = $"Follow up on note '{note.Title}' for {await GetClientName(note.ClientId)}. Review and take necessary actions.",
                ReminderDate = reminderDate,
                AssignedToUserId = note.CreatedByUserId,
                Type = "Follow-up",
                Status = "Pending",
                CreatedByUserId = note.CreatedByUserId,
                IsDeleted = false,
                CreatedAt = DateTime.UtcNow
            };

            _context.Reminders.Add(reminder);
            await _context.SaveChangesAsync();
        }

        public async Task CreateScheduleReminder(Schedule schedule)
        {
            // Create reminder 1 day before schedule starts
            var reminderDate = schedule.StartDate.AddDays(-1);
            
            var reminder = new Reminder
            {
                Title = $"Schedule Reminder: {schedule.Title}",
                Description = $"Scheduled activity '{schedule.Title}' starts tomorrow. Type: {schedule.Type}, Duration: {schedule.StartDate:MMM dd} - {schedule.EndDate:MMM dd}",
                ReminderDate = reminderDate,
                AssignedToUserId = schedule.AssignedToUserId,
                Type = "Schedule",
                Status = "Pending",
                CreatedByUserId = schedule.CreatedByUserId,
                IsDeleted = false,
                CreatedAt = DateTime.UtcNow
            };

            _context.Reminders.Add(reminder);
            await _context.SaveChangesAsync();
        }

        private async Task<string> GetClientName(int clientId)
        {
            var client = await _context.Clients.FindAsync(clientId);
            return client != null ? $"{client.FirstName} {client.LastName}" : "Unknown Client";
        }
    }
}
