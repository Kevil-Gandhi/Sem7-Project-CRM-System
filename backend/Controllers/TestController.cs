using Microsoft.AspNetCore.Mvc;
using CRM.Services;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestController : ControllerBase
    {
        private readonly IEmailService _emailService;

        public TestController(IEmailService emailService)
        {
            _emailService = emailService;
        }

        [HttpPost("email")]
        public async Task<IActionResult> TestEmail([FromBody] WelcomeEmailRequest request)
        {
            try
            {
                await _emailService.SendEmployeeWelcomeEmailAsync(
                    request.Email,
                    request.Name,
                    "IT Department",
                    "Developer",
                    "TempPass123!"
                );
                
                return Ok(new { message = "Email sent successfully", email = request.Email });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = ex.Message, details = ex.ToString() });
            }
        }
    }

    public class WelcomeEmailRequest
    {
        public string Email { get; set; } = "";
        public string Name { get; set; } = "";
    }
}
