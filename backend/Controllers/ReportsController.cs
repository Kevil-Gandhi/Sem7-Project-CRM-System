using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReportsController : ControllerBase
    {
        private readonly CrmContext _context;

        public ReportsController(CrmContext context)
        {
            _context = context;
        }

        [HttpGet("clients")]
        public async Task<ActionResult<object>> GetClientReport([FromQuery] DateTime? startDate, [FromQuery] DateTime? endDate)
        {
            var query = _context.Clients.Include(c => c.ClientType).AsQueryable();

            if (startDate.HasValue)
                query = query.Where(c => c.CreatedAt >= startDate.Value);
            if (endDate.HasValue)
                query = query.Where(c => c.CreatedAt <= endDate.Value);

            var clients = await query.Select(c => new
            {
                c.ClientId,
                Name = c.FirstName + " " + c.LastName,
                c.Email,
                c.Phone,
                c.Occupation,
                ClientType = c.ClientType.TypeName,
                CreatedAt = c.CreatedAt.ToString("yyyy-MM-dd")
            }).ToListAsync();

            var summary = new
            {
                TotalClients = clients.Count,
                ByType = clients.GroupBy(c => c.ClientType).Select(g => new { Type = g.Key, Count = g.Count() }),
                DateRange = new { Start = startDate?.ToString("yyyy-MM-dd"), End = endDate?.ToString("yyyy-MM-dd") }
            };

            return Ok(new { Summary = summary, Data = clients });
        }

        [HttpGet("meetings")]
        public async Task<ActionResult<object>> GetMeetingReport([FromQuery] DateTime? startDate, [FromQuery] DateTime? endDate)
        {
            var query = _context.Meetings.Include(m => m.Client).Include(m => m.MeetingType).AsQueryable();

            if (startDate.HasValue)
                query = query.Where(m => m.MeetingDate >= startDate.Value);
            if (endDate.HasValue)
                query = query.Where(m => m.MeetingDate <= endDate.Value);

            var meetings = await query.Select(m => new
            {
                m.MeetingId,
                m.Title,
                Client = m.Client.FirstName + " " + m.Client.LastName,
                MeetingType = m.MeetingType.TypeName,
                m.Status,
                MeetingDate = m.MeetingDate.ToString("yyyy-MM-dd HH:mm"),
                m.Duration,
                m.Location
            }).ToListAsync();

            var summary = new
            {
                TotalMeetings = meetings.Count,
                ByStatus = meetings.GroupBy(m => m.Status).Select(g => new { Status = g.Key, Count = g.Count() }),
                ByType = meetings.GroupBy(m => m.MeetingType).Select(g => new { Type = g.Key, Count = g.Count() }),
                DateRange = new { Start = startDate?.ToString("yyyy-MM-dd"), End = endDate?.ToString("yyyy-MM-dd") }
            };

            return Ok(new { Summary = summary, Data = meetings });
        }

        [HttpGet("action-plans")]
        public async Task<ActionResult<object>> GetActionPlanReport([FromQuery] DateTime? startDate, [FromQuery] DateTime? endDate)
        {
            var query = _context.ActionPlans.Include(a => a.Client).Include(a => a.AssignedToUser).AsQueryable();

            if (startDate.HasValue)
                query = query.Where(a => a.CreatedAt >= startDate.Value);
            if (endDate.HasValue)
                query = query.Where(a => a.CreatedAt <= endDate.Value);

            var actionPlans = await query.Select(a => new
            {
                a.ActionId,
                a.Title,
                Client = a.Client.FirstName + " " + a.Client.LastName,
                AssignedTo = a.AssignedToUser.FirstName + " " + a.AssignedToUser.LastName,
                a.Priority,
                a.Status,
                DueDate = a.DueDate.ToString("yyyy-MM-dd"),
                CreatedAt = a.CreatedAt.ToString("yyyy-MM-dd")
            }).ToListAsync();

            var summary = new
            {
                TotalActionPlans = actionPlans.Count,
                ByStatus = actionPlans.GroupBy(a => a.Status).Select(g => new { Status = g.Key, Count = g.Count() }),
                ByPriority = actionPlans.GroupBy(a => a.Priority).Select(g => new { Priority = g.Key, Count = g.Count() }),
                Overdue = actionPlans.Count(a => DateTime.Parse(a.DueDate) < DateTime.Now && a.Status != "Completed"),
                DateRange = new { Start = startDate?.ToString("yyyy-MM-dd"), End = endDate?.ToString("yyyy-MM-dd") }
            };

            return Ok(new { Summary = summary, Data = actionPlans });
        }

        [HttpGet("employees")]
        public async Task<ActionResult<object>> GetEmployeeReport()
        {
            var employees = await _context.Employees
                .Include(e => e.Department)
                .Include(e => e.Manager)
                .Select(e => new
                {
                    e.Id,
                    Name = e.FirstName + " " + e.LastName,
                    e.Email,
                    e.Position,
                    Department = e.Department != null ? e.Department.Name : "Unknown",
                    Manager = e.Manager != null ? e.Manager.FirstName + " " + e.Manager.LastName : "None",
                    e.Salary,
                    e.Status,
                    HireDate = e.HireDate.ToString("yyyy-MM-dd")
                }).ToListAsync();

            var summary = new
            {
                TotalEmployees = employees.Count,
                ByDepartment = employees.GroupBy(e => e.Department).Select(g => new { Department = g.Key, Count = g.Count() }),
                ByStatus = employees.GroupBy(e => e.Status).Select(g => new { Status = g.Key, Count = g.Count() }),
                AverageSalary = employees.Average(e => e.Salary)
            };

            return Ok(new { Summary = summary, Data = employees });
        }

        [HttpGet("performance")]
        public async Task<ActionResult<object>> GetPerformanceReport([FromQuery] DateTime? startDate, [FromQuery] DateTime? endDate)
        {
            var start = startDate ?? DateTime.UtcNow.AddMonths(-1);
            var end = endDate ?? DateTime.UtcNow;

            var clientsAdded = await _context.Clients.CountAsync(c => c.CreatedAt >= start && c.CreatedAt <= end);
            var meetingsHeld = await _context.Meetings.CountAsync(m => m.MeetingDate >= start && m.MeetingDate <= end && m.Status == "Completed");
            var actionPlansCompleted = await _context.ActionPlans.CountAsync(a => a.UpdatedAt >= start && a.UpdatedAt <= end && a.Status == "Completed");

            var userPerformance = await _context.Users.Select(u => new
            {
                User = u.FirstName + " " + u.LastName,
                ClientsAdded = _context.Clients.Count(c => c.CreatedByUserId == u.UserId && c.CreatedAt >= start && c.CreatedAt <= end),
                MeetingsScheduled = _context.Meetings.Count(m => m.CreatedByUserId == u.UserId && m.CreatedAt >= start && m.CreatedAt <= end),
                ActionPlansCreated = _context.ActionPlans.Count(a => a.CreatedByUserId == u.UserId && a.CreatedAt >= start && a.CreatedAt <= end)
            }).ToListAsync();

            return Ok(new
            {
                Summary = new
                {
                    ClientsAdded = clientsAdded,
                    MeetingsHeld = meetingsHeld,
                    ActionPlansCompleted = actionPlansCompleted,
                    DateRange = new { Start = start.ToString("yyyy-MM-dd"), End = end.ToString("yyyy-MM-dd") }
                },
                UserPerformance = userPerformance
            });
        }
    }
}
