using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;

namespace CRM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MeetingTypesController : ControllerBase
{
    private readonly CrmContext _context;

    public MeetingTypesController(CrmContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetMeetingTypes()
    {
        var meetingTypes = await _context.MeetingTypes
            .Where(mt => mt.IsActive)
            .Select(mt => new { mt.MeetingTypeId, mt.TypeName, mt.Description, mt.IsActive, mt.CreatedAt })
            .ToListAsync();
        return Ok(meetingTypes);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetMeetingType(int id)
    {
        var meetingType = await _context.MeetingTypes
            .Where(mt => mt.MeetingTypeId == id)
            .Select(mt => new { mt.MeetingTypeId, mt.TypeName, mt.Description, mt.IsActive, mt.CreatedAt })
            .FirstOrDefaultAsync();
        
        if (meetingType == null) return NotFound();
        return Ok(meetingType);
    }

    [HttpPost]
    public async Task<ActionResult<object>> CreateMeetingType([FromBody] MeetingTypeRequest request)
    {
        var meetingType = new MeetingType
        {
            TypeName = request.TypeName,
            Description = request.Description,
            IsActive = request.IsActive
        };

        _context.MeetingTypes.Add(meetingType);
        await _context.SaveChangesAsync();

        var result = new { meetingType.MeetingTypeId, meetingType.TypeName, meetingType.Description, meetingType.IsActive, meetingType.CreatedAt };
        return CreatedAtAction(nameof(GetMeetingType), new { id = meetingType.MeetingTypeId }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateMeetingType(int id, [FromBody] MeetingTypeRequest request)
    {
        var meetingType = await _context.MeetingTypes.FindAsync(id);
        if (meetingType == null) return NotFound();

        meetingType.TypeName = request.TypeName;
        meetingType.Description = request.Description;
        meetingType.IsActive = request.IsActive;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteMeetingType(int id)
    {
        var meetingType = await _context.MeetingTypes.FindAsync(id);
        if (meetingType == null) return NotFound();

        meetingType.IsActive = false;
        await _context.SaveChangesAsync();
        return NoContent();
    }
}

public class MeetingTypeRequest
{
    public string TypeName { get; set; } = string.Empty;
    public string? Description { get; set; }
    public bool IsActive { get; set; } = true;
}
