using Microsoft.AspNetCore.Mvc;
using CRM.Services;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotificationsController : ControllerBase
    {
        private readonly INotificationService _notificationService;

        public NotificationsController(INotificationService notificationService)
        {
            _notificationService = notificationService;
        }

        [HttpPost("meeting-reminders")]
        public async Task<ActionResult> SendMeetingReminders()
        {
            await _notificationService.SendMeetingRemindersAsync();
            return Ok(new { message = "Meeting reminders sent successfully" });
        }

        [HttpPost("action-plan-reminders")]
        public async Task<ActionResult> SendActionPlanReminders()
        {
            await _notificationService.SendActionPlanDueRemindersAsync();
            return Ok(new { message = "Action plan reminders sent successfully" });
        }

        [HttpPost("welcome-email/{clientId}")]
        public async Task<ActionResult> SendWelcomeEmail(int clientId)
        {
            await _notificationService.SendWelcomeEmailAsync(clientId);
            return Ok(new { message = "Welcome email sent successfully" });
        }

        [HttpPost("follow-up-reminders")]
        public async Task<ActionResult> SendFollowUpReminders()
        {
            await _notificationService.SendFollowUpRemindersAsync();
            return Ok(new { message = "Follow-up reminders sent successfully" });
        }

        [HttpPost("send-all")]
        public async Task<ActionResult> SendAllNotifications()
        {
            await _notificationService.SendMeetingRemindersAsync();
            await _notificationService.SendActionPlanDueRemindersAsync();
            await _notificationService.SendFollowUpRemindersAsync();
            return Ok(new { message = "All notifications sent successfully" });
        }
    }
}
