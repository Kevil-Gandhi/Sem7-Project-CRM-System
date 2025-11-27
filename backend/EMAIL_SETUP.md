# Email Setup Guide for Hostinger Mail

## 1. Update appsettings.json

Replace the email configuration in `appsettings.json` with your Hostinger email details:

```json
"Email": {
  "Mode": "Production",
  "FromEmail": "your-email@yourdomain.com",
  "FromName": "CRM System",
  "SmtpHost": "smtp.hostinger.com",
  "SmtpPort": "587",
  "UseSsl": "true",
  "Username": "your-email@yourdomain.com",
  "Password": "your-email-password"
}
```

## 2. Hostinger Email Settings

- **SMTP Server**: smtp.hostinger.com
- **Port**: 587 (with STARTTLS)
- **Security**: STARTTLS/TLS
- **Authentication**: Required

## 3. Testing

### Development Mode
Set `"Mode": "Development"` to test without sending real emails (logs to console)

### Production Mode  
Set `"Mode": "Production"` to send actual emails

## 4. Features

✅ **Automatic Welcome Emails**: Sent when new employee is created
✅ **Professional HTML Templates**: Clean, responsive email design
✅ **Temporary Password Generation**: Secure random passwords
✅ **Error Handling**: Email failures don't break employee creation
✅ **Department Integration**: Shows employee's department in email

## 5. Email Template Includes

- Welcome message
- Employee details (name, department, position)
- Temporary password
- Login instructions
- Security reminder to change password
- Professional branding

## 6. Security Notes

- Temporary passwords are randomly generated (12 characters)
- Includes special characters for security
- Email credentials should be kept secure
- Consider using environment variables for production

## 7. Troubleshooting

If emails don't send:
1. Check Hostinger email credentials
2. Verify SMTP settings
3. Check firewall/network restrictions
4. Review backend logs for error messages
5. Test with development mode first
