using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;

namespace CRM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ClientTypesController : ControllerBase
{
    private readonly CrmContext _context;

    public ClientTypesController(CrmContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetClientTypes()
    {
        var clientTypes = await _context.ClientTypes
            .Select(ct => new { ct.ClientTypeId, ct.TypeName, ct.Description })
            .ToListAsync();
        return Ok(clientTypes);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetClientType(int id)
    {
        var clientType = await _context.ClientTypes
            .Where(ct => ct.ClientTypeId == id)
            .Select(ct => new { ct.ClientTypeId, ct.TypeName, ct.Description })
            .FirstOrDefaultAsync();
        
        if (clientType == null) return NotFound();
        return Ok(clientType);
    }

    [HttpPost]
    public async Task<ActionResult<object>> CreateClientType([FromBody] ClientTypeRequest request)
    {
        var clientType = new ClientType
        {
            TypeName = request.TypeName,
            Description = request.Description
        };

        _context.ClientTypes.Add(clientType);
        await _context.SaveChangesAsync();

        var result = new { clientType.ClientTypeId, clientType.TypeName, clientType.Description };
        return CreatedAtAction(nameof(GetClientType), new { id = clientType.ClientTypeId }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateClientType(int id, [FromBody] ClientTypeRequest request)
    {
        var clientType = await _context.ClientTypes.FindAsync(id);
        if (clientType == null) return NotFound();

        clientType.TypeName = request.TypeName;
        clientType.Description = request.Description;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteClientType(int id)
    {
        var clientType = await _context.ClientTypes.FindAsync(id);
        if (clientType == null) return NotFound();

        _context.ClientTypes.Remove(clientType);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}

public class ClientTypeRequest
{
    public string TypeName { get; set; } = string.Empty;
    public string? Description { get; set; }
}
