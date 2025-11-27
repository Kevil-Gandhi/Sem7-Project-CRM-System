using Microsoft.AspNetCore.Mvc;
using CRM.Services;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmailTestController : ControllerBase
    {
        private readonly IEmailService _emailService;

        public EmailTestController(IEmailService emailService)
        {
            _emailService = emailService;
        }

        [HttpPost("send-test-emails")]
        public async Task<IActionResult> SendTestEmails([FromBody] TestEmailRequest request)
        {
            try
            {
                var results = new List<string>();

                // 1. Meeting Reminder Email
                await _emailService.SendMeetingReminderAsync(
                    request.TestEmail,
                    "John Doe",
                    "Investment Portfolio Review",
                    DateTime.Now.AddDays(2).AddHours(10),
                    "KalpShree Investments Office, Mumbai"
                );
                results.Add("✅ Meeting Reminder email sent");

                // 2. Action Plan Due Email
                await _emailService.SendActionPlanDueAsync(
                    request.TestEmail,
                    "Jane Smith",
                    "Complete KYC Documentation",
                    DateTime.Now.AddDays(3)
                );
                results.Add("✅ Action Plan Due email sent");

                // 3. Welcome Email
                await _emailService.SendWelcomeEmailAsync(
                    request.TestEmail,
                    "Michael Johnson"
                );
                results.Add("✅ Welcome email sent");

                // 4. Follow-up Reminder Email
                await _emailService.SendFollowUpReminderAsync(
                    request.TestEmail,
                    "Sarah Wilson",
                    "Mutual Fund Investment Discussion"
                );
                results.Add("✅ Follow-up Reminder email sent");

                // 5. Employee Welcome Email
                await _emailService.SendEmployeeWelcomeEmailAsync(
                    request.TestEmail,
                    "Alex Kumar",
                    "Investment Advisory",
                    "Senior Investment Advisor",
                    "TempPass123!"
                );
                results.Add("✅ Employee Welcome email sent");

                // 6. Weekly Schedule Email
                var weeklyMeetings = new List<string>
                {
                    "Monday 10:00 AM - Client Portfolio Review with Mr. Patel",
                    "Tuesday 2:00 PM - New Client Onboarding - Ms. Sharma", 
                    "Wednesday 11:00 AM - Investment Strategy Meeting with Team",
                    "Thursday 3:00 PM - Quarterly Review with Mr. Kumar",
                    "Friday 9:00 AM - Market Analysis Discussion"
                };
                await _emailService.SendWeeklyScheduleEmailAsync(
                    request.TestEmail,
                    "Kevil Gandhi",
                    weeklyMeetings
                );
                results.Add("✅ Weekly Schedule email sent");

                // 7. Birthday Wishes Email
                await _emailService.SendBirthdayWishesEmailAsync(
                    request.TestEmail,
                    "Kevil Gandhi"
                );
                results.Add("✅ Birthday Wishes email sent");

                return Ok(new { 
                    success = true, 
                    message = "All test emails sent successfully!",
                    results = results
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { 
                    success = false, 
                    message = $"Error sending test emails: {ex.Message}" 
                });
            }
        }

        [HttpPost("send-single-test/{emailType}")]
        public async Task<IActionResult> SendSingleTestEmail(string emailType, [FromBody] TestEmailRequest request)
        {
            try
            {
                switch (emailType.ToLower())
                {
                    case "meeting":
                        await _emailService.SendMeetingReminderAsync(
                            request.TestEmail,
                            "John Doe",
                            "Investment Portfolio Review",
                            DateTime.Now.AddDays(2).AddHours(10),
                            "KalpShree Investments Office, Mumbai"
                        );
                        break;

                    case "actionplan":
                        await _emailService.SendActionPlanDueAsync(
                            request.TestEmail,
                            "Jane Smith",
                            "Complete KYC Documentation",
                            DateTime.Now.AddDays(3)
                        );
                        break;

                    case "welcome":
                        await _emailService.SendWelcomeEmailAsync(
                            request.TestEmail,
                            "Michael Johnson"
                        );
                        break;

                    case "followup":
                        await _emailService.SendFollowUpReminderAsync(
                            request.TestEmail,
                            "Sarah Wilson",
                            "Mutual Fund Investment Discussion"
                        );
                        break;

                    case "employee":
                        await _emailService.SendEmployeeWelcomeEmailAsync(
                            request.TestEmail,
                            "Alex Kumar",
                            "Investment Advisory",
                            "Senior Investment Advisor",
                            "TempPass123!"
                        );
                        break;

                    default:
                        return BadRequest(new { 
                            success = false, 
                            message = "Invalid email type. Use: meeting, actionplan, welcome, followup, or employee" 
                        });
                }

                return Ok(new { 
                    success = true, 
                    message = $"{emailType} test email sent successfully!" 
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { 
                    success = false, 
                    message = $"Error sending {emailType} test email: {ex.Message}" 
                });
            }
        }
    }

    public class TestEmailRequest
    {
        public string TestEmail { get; set; } = "";
    }
}
