using MailKit.Net.Smtp;
using MimeKit;
using Microsoft.Extensions.Configuration;

namespace CRM.Services
{
    public interface IEmailService
    {
        Task SendEmailAsync(string toEmail, string subject, string body);
        Task SendMeetingReminderAsync(string toEmail, string clientName, string meetingTitle, DateTime meetingDate, string location);
        Task SendActionPlanDueAsync(string toEmail, string clientName, string actionPlanTitle, DateTime dueDate);
        Task SendWelcomeEmailAsync(string toEmail, string clientName);
        Task SendFollowUpReminderAsync(string toEmail, string clientName, string lastMeetingTitle);
        Task SendEmployeeWelcomeEmailAsync(string toEmail, string employeeName, string department, string position, string temporaryPassword);
        Task SendWeeklyScheduleEmailAsync(string toEmail, string employeeName, List<string> weeklyMeetings);
        Task SendBirthdayWishesEmailAsync(string toEmail, string employeeName);
    }

    public class EmailService : IEmailService
    {
        private readonly IConfiguration _configuration;

        public EmailService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task SendMeetingReminderAsync(string toEmail, string clientName, string meetingTitle, DateTime meetingDate, string location)
        {
            var subject = $"Meeting Reminder: {meetingTitle} - KalpShree Investments";
            var body = $@"
                <html>
                <head>
                    <meta charset='UTF-8'>
                    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                </head>
                <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;'>
                    <div style='max-width: 600px; margin: 0 auto; background-color: #ffffff;'>
                        <!-- Header with Logo -->
                        <div style='background: linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%); padding: 30px 20px; text-align: center;'>
                            <div style='background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 25px 45px; border-radius: 15px; display: inline-block; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); margin-bottom: 20px;'>
                                KalpShree Investments
                            </div>
                            <h1 style='color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;'>Meeting Reminder</h1>
                        </div>
                        
                        <!-- Content -->
                        <div style='padding: 40px 30px;'>
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 25px;'>
                                Dear <strong>{clientName}</strong>,
                            </p>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                This is an important reminder that your action plan is approaching its due date:
                            </p>
                            
                            <div style='background-color: #fef2f2; border-left: 4px solid #ef4444; padding: 25px; margin: 25px 0; border-radius: 0 8px 8px 0;'>
                                <div style='margin-bottom: 15px;'>
                                    <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 120px;'>Action Plan:</span>
                                    <span style='color: #374151;'>{meetingTitle}</span>
                                </div>
                                <div>
                                    <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 120px;'>Due Date:</span>
                                    <span style='color: #dc2626; font-weight: 600;'>{meetingDate:dddd, MMMM dd, yyyy}</span>
                                </div>
                            </div>
                            
                            <div style='background-color: #fef3c7; border: 1px solid #f59e0b; padding: 20px; border-radius: 8px; margin: 25px 0;'>
                                <p style='color: #92400e; margin: 0; font-weight: 600;'>⚠️ Please ensure completion by the due date to stay on track with your investment goals.</p>
                            </div>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                If you need any assistance or have questions about your action plan, please don't hesitate to contact our team.
                            </p>
                            
                            <div style='text-align: center; margin: 30px 0;'>
                                <a href='tel:+91-XXXXXXXXXX' style='background-color: #ef4444; color: #ffffff; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block;'>Contact Support</a>
                            </div>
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
                </html>";

            await SendEmailAsync(toEmail, subject, body);
        }

        public async Task SendActionPlanDueAsync(string toEmail, string clientName, string actionPlanTitle, DateTime dueDate)
        {
            var subject = $"Action Plan Due: {actionPlanTitle} - KalpShree Investments";
            var body = $@"
                <html>
                <head>
                    <meta charset='UTF-8'>
                    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                </head>
                <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;'>
                    <div style='max-width: 600px; margin: 0 auto; background-color: #ffffff;'>
                        <!-- Header with Logo -->
                        <div style='background: linear-gradient(135deg, #ef4444 0%, #f87171 100%); padding: 30px 20px; text-align: center;'>
                            <div style='background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 25px 45px; border-radius: 15px; display: inline-block; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); margin-bottom: 20px;'>
                                KalpShree Investments
                            </div>
                            <h1 style='color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;'>Action Plan Due</h1>
                        </div>
                        
                        <!-- Content -->
                        <div style='padding: 40px 30px;'>
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 25px;'>
                                Dear <strong>{clientName}</strong>,
                            </p>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                This is an important reminder that your action plan is approaching its due date:
                            </p>
                            
                            <div style='background-color: #fef2f2; border-left: 4px solid #ef4444; padding: 25px; margin: 25px 0; border-radius: 0 8px 8px 0;'>
                                <div style='margin-bottom: 15px;'>
                                    <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 120px;'>Action Plan:</span>
                                    <span style='color: #374151;'>{actionPlanTitle}</span>
                                </div>
                                <div>
                                    <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 120px;'>Due Date:</span>
                                    <span style='color: #dc2626; font-weight: 600;'>{dueDate:dddd, MMMM dd, yyyy}</span>
                                </div>
                            </div>
                            
                            <div style='background-color: #fef3c7; border: 1px solid #f59e0b; padding: 20px; border-radius: 8px; margin: 25px 0;'>
                                <p style='color: #92400e; margin: 0; font-weight: 600;'>⚠️ Please ensure completion by the due date to stay on track with your investment goals.</p>
                            </div>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                If you need any assistance or have questions about your action plan, please don't hesitate to contact our team.
                            </p>
                            
                            <div style='text-align: center; margin: 30px 0;'>
                                <a href='tel:+91-XXXXXXXXXX' style='background-color: #ef4444; color: #ffffff; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block;'>Contact Support</a>
                            </div>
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
                </html>";

            await SendEmailAsync(toEmail, subject, body);
        }

        public async Task SendWelcomeEmailAsync(string toEmail, string clientName)
        {
            var subject = "Welcome to KalpShree Investments - Your Investment Journey Begins";
            var body = $@"
                <html>
                <head>
                    <meta charset='UTF-8'>
                    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                </head>
                <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;'>
                    <div style='max-width: 600px; margin: 0 auto; background-color: #ffffff;'>
                        <!-- Header with Logo -->
                        <div style='background: linear-gradient(135deg, #10b981 0%, #34d399 100%); padding: 30px 20px; text-align: center;'>
                            <div style='background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 25px 45px; border-radius: 15px; display: inline-block; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); margin-bottom: 20px;'>
                                KalpShree Investments
                            </div>
                            <h1 style='color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;'>Welcome to KalpShree!</h1>
                        </div>
                        
                        <!-- Content -->
                        <div style='padding: 40px 30px;'>
                            <p style='color: #374151; font-size: 18px; line-height: 1.6; margin-bottom: 25px;'>
                                Dear <strong>{clientName}</strong>,
                            </p>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                Welcome to <strong>KalpShree Investments</strong>! We're thrilled to have you join our family of successful investors.
                            </p>
                            
                            <div style='background-color: #f0fdf4; border: 2px solid #10b981; padding: 25px; margin: 25px 0; border-radius: 12px; text-align: center;'>
                                <h3 style='color: #059669; margin: 0 0 15px 0; font-size: 20px;'>🎉 Your Investment Journey Starts Here!</h3>
                                <p style='color: #374151; margin: 0; font-size: 16px; line-height: 1.5;'>
                                    Our expert team is ready to help you achieve your financial goals with personalized investment strategies.
                                </p>
                            </div>
                            
                            <div style='margin: 30px 0;'>
                                <h3 style='color: #1f2937; font-size: 18px; margin-bottom: 20px;'>What's Next?</h3>
                                <div style='background-color: #f8fafc; padding: 20px; border-radius: 8px;'>
                                    <ul style='color: #374151; margin: 0; padding-left: 20px; line-height: 1.8;'>
                                        <li>Our relationship manager will contact you within 24 hours</li>
                                        <li>We'll schedule a consultation to understand your investment goals</li>
                                        <li>Receive a customized investment portfolio recommendation</li>
                                        <li>Start your journey towards financial prosperity</li>
                                    </ul>
                                </div>
                            </div>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                If you have any immediate questions, our team is here to help. Feel free to reach out anytime.
                            </p>
                            
                            <div style='text-align: center; margin: 30px 0;'>
                                <a href='mailto:info@kalpshreeinvest.com' style='background-color: #10b981; color: #ffffff; padding: 15px 35px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block; margin-right: 15px;'>Get Started</a>
                                <a href='https://kalpshreeinvest.com' style='background-color: #ffffff; color: #10b981; padding: 15px 35px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block; border: 2px solid #10b981;'>Visit Website</a>
                            </div>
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
                </html>";

            await SendEmailAsync(toEmail, subject, body);
        }

        public async Task SendFollowUpReminderAsync(string toEmail, string clientName, string lastMeetingTitle)
        {
            var subject = "Follow-up: Your Investment Journey with KalpShree";
            var body = $@"
                <html>
                <head>
                    <meta charset='UTF-8'>
                    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                </head>
                <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;'>
                    <div style='max-width: 600px; margin: 0 auto; background-color: #ffffff;'>
                        <!-- Header with Logo -->
                        <div style='background: linear-gradient(135deg, #a855f7 0%, #c084fc 100%); padding: 30px 20px; text-align: center;'>
                            <div style='background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 25px 45px; border-radius: 15px; display: inline-block; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); margin-bottom: 20px;'>
                                KalpShree Investments
                            </div>
                            <h1 style='color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;'>Follow-up Reminder</h1>
                        </div>
                        
                        <!-- Content -->
                        <div style='padding: 40px 30px;'>
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 25px;'>
                                Dear <strong>{clientName}</strong>,
                            </p>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                We hope this message finds you well. This is a follow-up regarding our recent discussion:
                            </p>
                            
                            <div style='background-color: #faf5ff; border-left: 4px solid #a855f7; padding: 25px; margin: 25px 0; border-radius: 0 8px 8px 0;'>
                                <div style='margin-bottom: 10px;'>
                                    <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 140px;'>Previous Meeting:</span>
                                    <span style='color: #374151;'>{lastMeetingTitle}</span>
                                </div>
                            </div>
                            
                            <div style='background-color: #f8fafc; padding: 25px; border-radius: 12px; margin: 25px 0;'>
                                <h3 style='color: #7c3aed; margin: 0 0 15px 0; font-size: 18px;'>How Can We Help You Further?</h3>
                                <ul style='color: #374151; margin: 0; padding-left: 20px; line-height: 1.8;'>
                                    <li>Do you have any questions about the investment options we discussed?</li>
                                    <li>Would you like to schedule another consultation?</li>
                                    <li>Need additional information or documentation?</li>
                                    <li>Ready to move forward with your investment plan?</li>
                                </ul>
                            </div>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                Our team is committed to providing you with the best investment guidance. Please feel free to reach out with any questions or concerns.
                            </p>
                            
                            <div style='text-align: center; margin: 30px 0;'>
                                <a href='mailto:info@kalpshreeinvest.com' style='background-color: #a855f7; color: #ffffff; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block; margin-right: 15px;'>Reply to Us</a>
                                <a href='tel:+91-XXXXXXXXXX' style='background-color: #ffffff; color: #a855f7; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block; border: 2px solid #a855f7;'>Call Us</a>
                            </div>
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
                </html>";

            await SendEmailAsync(toEmail, subject, body);
        }

        public async Task SendEmailAsync(string toEmail, string subject, string body)
        {
            try
            {
                Console.WriteLine($"=== EMAIL DEBUG ===");
                Console.WriteLine($"To: {toEmail}");
                Console.WriteLine($"Subject: {subject}");
                Console.WriteLine($"Mode: {_configuration["Email:Mode"]}");
                Console.WriteLine($"SMTP Host: {_configuration["Email:SmtpHost"]}");
                Console.WriteLine($"SMTP Port: {_configuration["Email:SmtpPort"]}");
                Console.WriteLine($"From Email: {_configuration["Email:FromEmail"]}");
                Console.WriteLine($"Username: {_configuration["Email:Username"]}");

                var message = new MimeMessage();
                message.From.Add(new MailboxAddress(_configuration["Email:FromName"] ?? "KalpShree Investments", _configuration["Email:FromEmail"] ?? "noreply@kalpshreeinvest.com"));
                message.To.Add(new MailboxAddress("", toEmail));
                message.Subject = subject;

                var bodyBuilder = new BodyBuilder
                {
                    HtmlBody = body
                };

                // No logo attachment - using inline HTML logo only
                Console.WriteLine("✅ Using inline HTML logo (no attachments)");

                message.Body = bodyBuilder.ToMessageBody();

                using var client = new SmtpClient();
                
                // Production email sending
                if (_configuration["Email:Mode"] == "Production")
                {
                    try
                    {
                        Console.WriteLine("Connecting to SMTP server...");
                        // Use STARTTLS for port 587 (Hostinger requirement)
                        await client.ConnectAsync(_configuration["Email:SmtpHost"], 
                            int.Parse(_configuration["Email:SmtpPort"] ?? "587"), 
                            MailKit.Security.SecureSocketOptions.StartTls);
                        
                        Console.WriteLine("Connected! Authenticating...");
                        await client.AuthenticateAsync(_configuration["Email:Username"], 
                            _configuration["Email:Password"]);
                        
                        Console.WriteLine("Authenticated! Sending email...");
                        await client.SendAsync(message);
                        
                        Console.WriteLine($"✅ Email sent successfully to {toEmail}");
                        await client.DisconnectAsync(true);
                    }
                    catch (Exception smtpEx)
                    {
                        Console.WriteLine($"❌ SMTP Error: {smtpEx.Message}");
                        Console.WriteLine($"Stack trace: {smtpEx.StackTrace}");
                        throw;
                    }
                }
                else
                {
                    // Development mode - just log the email
                    Console.WriteLine($"[DEV MODE] Email would be sent to: {toEmail}");
                    Console.WriteLine($"Subject: {subject}");
                    Console.WriteLine($"✅ Email logged (development mode)");
                }
                Console.WriteLine($"=== END EMAIL DEBUG ===");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Email sending failed: {ex.Message}");
                Console.WriteLine($"Full exception: {ex}");
                throw;
            }
        }

        public async Task SendEmployeeWelcomeEmailAsync(string toEmail, string employeeName, string department, string position, string temporaryPassword)
        {
            var subject = "Welcome to KalpShree Investments Team - Your Account Details";
            var body = $@"
                <html>
                <head>
                    <meta charset='UTF-8'>
                    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                </head>
                <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;'>
                    <div style='max-width: 600px; margin: 0 auto; background-color: #ffffff;'>
                        <!-- Header with Logo -->
                        <div style='background: linear-gradient(135deg, #374151 0%, #6b7280 100%); padding: 30px 20px; text-align: center;'>
                            <div style='background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 25px 45px; border-radius: 15px; display: inline-block; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); margin-bottom: 20px;'>
                                KalpShree Investments
                            </div>
                            <h1 style='color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;'>Welcome to Our Team!</h1>
                        </div>
                        
                        <!-- Content -->
                        <div style='padding: 40px 30px;'>
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 25px;'>
                                Dear <strong>{employeeName}</strong>,
                            </p>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                Welcome to the <strong>KalpShree Investments</strong> family! We're excited to have you join our team and contribute to our mission of helping clients achieve their financial goals.
                            </p>
                            
                            <div style='background-color: #f8fafc; border: 2px solid #3b82f6; padding: 25px; margin: 25px 0; border-radius: 12px;'>
                                <h3 style='color: #1e40af; margin: 0 0 20px 0; font-size: 18px; text-align: center;'>🔐 Your CRM Account Details</h3>
                                <div style='background-color: #ffffff; padding: 20px; border-radius: 8px;'>
                                    <div style='margin-bottom: 15px;'>
                                        <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 140px;'>Email:</span>
                                        <span style='color: #374151;'>{toEmail}</span>
                                    </div>
                                    <div style='margin-bottom: 15px;'>
                                        <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 140px;'>Department:</span>
                                        <span style='color: #374151;'>{department}</span>
                                    </div>
                                    <div style='margin-bottom: 15px;'>
                                        <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 140px;'>Position:</span>
                                        <span style='color: #374151;'>{position}</span>
                                    </div>
                                    <div>
                                        <span style='color: #1f2937; font-weight: 600; display: inline-block; width: 140px;'>Temp Password:</span>
                                        <code style='background: #e5e7eb; color: #1f2937; padding: 8px 12px; border-radius: 6px; font-family: monospace; font-weight: 600;'>{temporaryPassword}</code>
                                    </div>
                                </div>
                            </div>
                            
                            <div style='background-color: #fef3c7; border: 2px solid #f59e0b; padding: 20px; border-radius: 8px; margin: 25px 0;'>
                                <p style='color: #92400e; margin: 0; font-weight: 600; text-align: center;'>
                                    🔒 <strong>Security Notice:</strong> Please change your password immediately after your first login for security purposes.
                                </p>
                            </div>
                            
                            <div style='background-color: #f0fdf4; padding: 25px; border-radius: 12px; margin: 25px 0;'>
                                <h3 style='color: #059669; margin: 0 0 15px 0; font-size: 18px;'>Getting Started:</h3>
                                <ul style='color: #374151; margin: 0; padding-left: 20px; line-height: 1.8;'>
                                    <li>Access the CRM system at: <a href='http://localhost:3000' style='color: #3b82f6; font-weight: 600;'>http://localhost:3000</a></li>
                                    <li>Complete your profile setup</li>
                                    <li>Attend the orientation session scheduled for you</li>
                                    <li>Connect with your team lead for initial guidance</li>
                                </ul>
                            </div>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                If you have any questions or need assistance, please don't hesitate to contact your manager or our IT support team.
                            </p>
                            
                            <div style='text-align: center; margin: 30px 0;'>
                                <a href='http://localhost:3000' style='background-color: #3b82f6; color: #ffffff; padding: 15px 35px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block;'>Access CRM System</a>
                            </div>
                        </div>
                        
                        <!-- Footer -->
                        <div style='background-color: #1f2937; padding: 25px 30px; text-align: center;'>
                            <p style='color: #ffffff; margin: 0 0 10px 0; font-size: 18px; font-weight: 600;'>KalpShree Investments</p>
                            <p style='color: #9ca3af; margin: 0; font-size: 14px; line-height: 1.5;'>
                                Your Trusted Investment Partner<br>
                                Email: info@kalpshreeinvest.com | Website: www.kalpshreeinvest.com
                            </p>
                            <p style='color: #6b7280; margin: 15px 0 0 0; font-size: 12px;'>
                                This is an automated message. Please do not reply to this email.
                            </p>
                        </div>
                    </div>
                </body>
                </html>";

            await SendEmailAsync(toEmail, subject, body);
        }

        public async Task SendWeeklyScheduleEmailAsync(string toEmail, string employeeName, List<string> weeklyMeetings)
        {
            var subject = "Weekly Schedule - KalpShree Investments";
            var meetingsHtml = string.Join("", weeklyMeetings.Select(meeting => 
                $"<li style='margin-bottom: 8px; color: #374151;'>{meeting}</li>"));
            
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
                            <h1 style='color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;'>Weekly Schedule</h1>
                        </div>
                        
                        <!-- Content -->
                        <div style='padding: 40px 30px;'>
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 25px;'>
                                Dear <strong>{employeeName}</strong>,
                            </p>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                Here's your schedule for this week. Please review your upcoming meetings and prepare accordingly.
                            </p>
                            
                            <div style='background-color: #f0fdf4; border-left: 4px solid #10b981; padding: 25px; margin: 25px 0; border-radius: 0 8px 8px 0;'>
                                <h3 style='color: #059669; margin: 0 0 20px 0; font-size: 18px;'>📅 This Week's Meetings:</h3>
                                <ul style='margin: 0; padding-left: 20px; line-height: 1.8;'>
                                    {meetingsHtml}
                                </ul>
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
                </html>";

            await SendEmailAsync(toEmail, subject, body);
        }

        public async Task SendBirthdayWishesEmailAsync(string toEmail, string employeeName)
        {
            var subject = "🎉 Happy Birthday! - KalpShree Investments";
            var body = $@"
                <html>
                <head>
                    <meta charset='UTF-8'>
                    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                </head>
                <body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;'>
                    <div style='max-width: 600px; margin: 0 auto; background-color: #ffffff;'>
                        <!-- Header with Logo -->
                        <div style='background: linear-gradient(135deg, #f472b6 0%, #fb923c 100%); padding: 30px 20px; text-align: center;'>
                            <div style='background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 25px 45px; border-radius: 15px; display: inline-block; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); margin-bottom: 20px;'>
                                KalpShree Investments
                            </div>
                            <h1 style='color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;'>🎉 Happy Birthday! 🎂</h1>
                        </div>
                        
                        <!-- Content -->
                        <div style='padding: 40px 30px; text-align: center;'>
                            <div style='font-size: 48px; margin-bottom: 20px;'>🎈🎁🎊</div>
                            
                            <h2 style='color: #1f2937; font-size: 24px; margin-bottom: 25px;'>
                                Happy Birthday, <span style='color: #ec4899;'>{employeeName}</span>!
                            </h2>
                            
                            <p style='color: #374151; font-size: 18px; line-height: 1.6; margin-bottom: 30px;'>
                                On behalf of the entire <strong>KalpShree Investments</strong> team, we wish you a very happy birthday! 
                            </p>
                            
                            <div style='background: linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%); padding: 30px; border-radius: 15px; margin: 30px 0;'>
                                <p style='color: #92400e; font-size: 16px; line-height: 1.8; margin: 0; font-style: italic;'>
                                    ""May this special day bring you joy, happiness, and all the wonderful things you deserve. 
                                    Thank you for being such a valuable part of our team!""
                                </p>
                            </div>
                            
                            <div style='font-size: 36px; margin: 30px 0;'>🌟✨🎉✨🌟</div>
                            
                            <p style='color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                                Enjoy your special day and celebrate in style!
                            </p>
                        </div>
                        
                        <!-- Footer -->
                        <div style='background-color: #1f2937; padding: 25px 30px; text-align: center;'>
                            <p style='color: #ffffff; margin: 0 0 10px 0; font-size: 18px; font-weight: 600;'>KalpShree Investments Team</p>
                            <p style='color: #9ca3af; margin: 0; font-size: 14px; line-height: 1.5;'>
                                Your Trusted Investment Partner<br>
                                Email: info@kalpshreeinvest.com | Website: www.kalpshreeinvest.com
                            </p>
                        </div>
                    </div>
                </body>
                </html>";

            await SendEmailAsync(toEmail, subject, body);
        }
    }
}
