using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;

namespace CRM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LookupController : ControllerBase
{
    private readonly CrmContext _context;

    public LookupController(CrmContext context)
    {
        _context = context;
    }

    [HttpGet("client-types")]
    public async Task<ActionResult<IEnumerable<object>>> GetClientTypes()
    {
        var clientTypes = await _context.ClientTypes
            .Select(ct => new { 
                clientTypeId = ct.ClientTypeId, 
                typeName = ct.TypeName, 
                description = ct.Description 
            })
            .ToListAsync();
        return Ok(clientTypes);
    }

    [HttpGet("meeting-types")]
    public async Task<ActionResult<IEnumerable<object>>> GetMeetingTypes()
    {
        var meetingTypes = await _context.MeetingTypes
            .Where(mt => mt.IsActive)
            .Select(mt => new { 
                meetingTypeId = mt.MeetingTypeId, 
                typeName = mt.TypeName, 
                description = mt.Description,
                isActive = mt.IsActive
            })
            .OrderBy(mt => mt.typeName)
            .ToListAsync();
        return Ok(meetingTypes);
    }

    [HttpGet("users")]
    public async Task<ActionResult<IEnumerable<object>>> GetUsers()
    {
        var users = await _context.Users
            .Where(u => u.IsActive && !u.IsDeleted)
            .Select(u => new { 
                userId = u.UserId, 
                name = u.FirstName + " " + u.LastName, 
                role = u.Role 
            })
            .ToListAsync();
        return Ok(users);
    }

    [HttpGet("clients")]
    public async Task<ActionResult<IEnumerable<object>>> GetClients()
    {
        var clients = await _context.Clients
            .Where(c => !c.IsDeleted)
            .Select(c => new {
                clientId = c.ClientId,
                firstName = c.FirstName,
                lastName = c.LastName,
                email = c.Email
            })
            .ToListAsync();
        return Ok(clients);
    }
}
