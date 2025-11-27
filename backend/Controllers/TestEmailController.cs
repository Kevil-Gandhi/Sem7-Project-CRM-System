using Microsoft.AspNetCore.Mvc;
using CRM.Services;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestEmailController : ControllerBase
    {
        private readonly IEmailService _emailService;

        public TestEmailController(IEmailService emailService)
        {
            _emailService = emailService;
        }

        [HttpPost("send-test-emails")]
        public async Task<IActionResult> SendTestEmails()
        {
            try
            {
                var testEmail = "kevilgandhi10@gmail.com";

                // 1. New Employee Welcome Email
                await _emailService.SendEmployeeWelcomeEmailAsync(
                    testEmail, 
                    "John Doe", 
                    "Investment Advisory", 
                    "Senior Investment Advisor", 
                    "TempPass123!"
                );

                // 2. Meeting Reminder Email
                await _emailService.SendMeetingReminderAsync(
                    testEmail,
                    "Jane Smith",
                    "Investment Portfolio Review",
                    DateTime.Now.AddDays(1).AddHours(10), // Tomorrow at 10 AM
                    "KalpShree Investments Office, Conference Room A"
                );

                // 3. Weekly Schedule Email
                var weeklyMeetings = new List<string>
                {
                    "Monday 10:00 AM - Client Portfolio Review with Mr. Patel",
                    "Tuesday 2:00 PM - New Client Onboarding - Ms. Sharma", 
                    "Wednesday 11:00 AM - Investment Strategy Meeting with Team",
                    "Thursday 3:00 PM - Quarterly Review with Mr. Kumar",
                    "Friday 9:00 AM - Market Analysis Discussion"
                };

                await _emailService.SendWeeklyScheduleEmailAsync(
                    testEmail,
                    "Kevil Gandhi",
                    weeklyMeetings
                );

                // 4. Birthday Wishes Email
                await _emailService.SendBirthdayWishesEmailAsync(
                    testEmail,
                    "Kevil Gandhi"
                );

                return Ok(new { 
                    message = "All test emails sent successfully!",
                    emailsSent = new[] {
                        "New Employee Welcome Email",
                        "Meeting Reminder Email", 
                        "Weekly Schedule Email",
                        "Birthday Wishes Email"
                    },
                    sentTo = testEmail
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { 
                    error = "Failed to send test emails", 
                    details = ex.Message 
                });
            }
        }

        [HttpPost("send-employee-welcome")]
        public async Task<IActionResult> SendEmployeeWelcome([FromBody] EmployeeWelcomeRequest request)
        {
            try
            {
                await _emailService.SendEmployeeWelcomeEmailAsync(
                    request.Email,
                    request.EmployeeName,
                    request.Department,
                    request.Position,
                    request.TemporaryPassword
                );

                return Ok(new { message = "Employee welcome email sent successfully!" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = "Failed to send employee welcome email", details = ex.Message });
            }
        }

        [HttpPost("send-birthday-wishes")]
        public async Task<IActionResult> SendBirthdayWishes([FromBody] BirthdayWishesRequest request)
        {
            try
            {
                await _emailService.SendBirthdayWishesEmailAsync(request.Email, request.EmployeeName);
                return Ok(new { message = "Birthday wishes email sent successfully!" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = "Failed to send birthday wishes email", details = ex.Message });
            }
        }
    }

    public class EmployeeWelcomeRequest
    {
        public string Email { get; set; } = "";
        public string EmployeeName { get; set; } = "";
        public string Department { get; set; } = "";
        public string Position { get; set; } = "";
        public string TemporaryPassword { get; set; } = "";
    }

    public class BirthdayWishesRequest
    {
        public string Email { get; set; } = "";
        public string EmployeeName { get; set; } = "";
    }
}
