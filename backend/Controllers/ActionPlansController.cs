using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;
using CRM.Services;

namespace CRM.Controllers;

public class ActionPlanCreateRequest
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public int ClientId { get; set; }
    public int AssignedToUserId { get; set; } = 1;
    public DateTime DueDate { get; set; }
    public string Priority { get; set; } = "Medium";
    public string Status { get; set; } = "Pending";
}

[ApiController]
[Route("api/[controller]")]
public class ActionPlansController : ControllerBase
{
    private readonly CrmContext _context;
    private readonly IReminderService _reminderService;

    public ActionPlansController(CrmContext context, IReminderService reminderService)
    {
        _context = context;
        _reminderService = reminderService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetActionPlans()
    {
        try
        {
            var actionPlans = await _context.ActionPlans
                .Include(a => a.Client)
                .Include(a => a.AssignedToUser)
                .Where(a => !a.IsDeleted)
                .Select(a => new {
                    a.ActionId,
                    a.Title,
                    a.Description,
                    a.ClientId,
                    ClientName = a.Client.FirstName + " " + a.Client.LastName,
                    a.AssignedToUserId,
                    AssignedToUserName = a.AssignedToUser.FirstName + " " + a.AssignedToUser.LastName,
                    a.DueDate,
                    a.Priority,
                    a.Status,
                    a.CreatedAt
                })
                .ToListAsync();

            return Ok(actionPlans);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetActionPlan(int id)
    {
        try
        {
            var actionPlan = await _context.ActionPlans
                .Where(a => a.ActionId == id && !a.IsDeleted)
                .Select(a => new {
                    a.ActionId,
                    a.Title,
                    a.Description,
                    a.ClientId,
                    a.AssignedToUserId,
                    a.DueDate,
                    a.Priority,
                    a.Status,
                    a.CreatedAt
                })
                .FirstOrDefaultAsync();

            if (actionPlan == null)
                return NotFound();

            return Ok(actionPlan);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpPost]
    public async Task<ActionResult<ActionPlan>> PostActionPlan(ActionPlanCreateRequest request)
    {
        try
        {
            var actionPlan = new ActionPlan
            {
                Title = request.Title,
                Description = request.Description,
                ClientId = request.ClientId,
                AssignedToUserId = request.AssignedToUserId,
                DueDate = request.DueDate,
                Priority = request.Priority,
                Status = request.Status,
                CreatedAt = DateTime.UtcNow,
                IsDeleted = false,
                CreatedByUserId = 1
            };

            _context.ActionPlans.Add(actionPlan);
            await _context.SaveChangesAsync();

            // Create automatic reminder - temporarily disabled for debugging
            // await _reminderService.CreateActionPlanReminder(actionPlan);

            return Ok(actionPlan);
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message, details = ex.InnerException?.Message });
        }
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutActionPlan(int id, ActionPlanCreateRequest request)
    {
        try
        {
            var actionPlan = await _context.ActionPlans.FindAsync(id);
            if (actionPlan == null)
                return NotFound();

            actionPlan.Title = request.Title;
            actionPlan.Description = request.Description;
            actionPlan.ClientId = request.ClientId;
            actionPlan.AssignedToUserId = request.AssignedToUserId;
            actionPlan.DueDate = request.DueDate;
            actionPlan.Priority = request.Priority;
            actionPlan.Status = request.Status;
            actionPlan.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return NoContent();
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteActionPlan(int id)
    {
        var actionPlan = await _context.ActionPlans.FindAsync(id);
        if (actionPlan == null)
            return NotFound();

        actionPlan.IsDeleted = true;
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
