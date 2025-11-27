using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AnalyticsController : ControllerBase
    {
        private readonly CrmContext _context;

        public AnalyticsController(CrmContext context)
        {
            _context = context;
        }

        [HttpGet("dashboard")]
        public async Task<ActionResult<object>> GetDashboardAnalytics()
        {
            var clientStats = await GetClientStatistics();
            var meetingStats = await GetMeetingStatistics();
            var actionPlanStats = await GetActionPlanStatistics();
            var employeeStats = await GetEmployeeStatistics();
            var recentActivities = await GetRecentActivities();

            return Ok(new
            {
                ClientStats = clientStats,
                MeetingStats = meetingStats,
                ActionPlanStats = actionPlanStats,
                EmployeeStats = employeeStats,
                RecentActivities = recentActivities
            });
        }

        private async Task<object> GetClientStatistics()
        {
            var totalClients = await _context.Clients.CountAsync();
            var clientsByType = await _context.Clients
                .Include(c => c.ClientType)
                .GroupBy(c => c.ClientType.TypeName)
                .Select(g => new { Type = g.Key, Count = g.Count() })
                .ToListAsync();

            var newClientsThisMonth = await _context.Clients
                .Where(c => c.CreatedAt >= DateTime.UtcNow.AddDays(-30))
                .CountAsync();

            return new
            {
                Total = totalClients,
                ByType = clientsByType,
                NewThisMonth = newClientsThisMonth
            };
        }

        private async Task<object> GetMeetingStatistics()
        {
            var totalMeetings = await _context.Meetings.CountAsync();
            var meetingsByStatus = await _context.Meetings
                .GroupBy(m => m.Status)
                .Select(g => new { Status = g.Key, Count = g.Count() })
                .ToListAsync();

            var upcomingMeetings = await _context.Meetings
                .Where(m => m.MeetingDate >= DateTime.UtcNow && m.Status == "Scheduled")
                .CountAsync();

            var meetingsThisWeek = await _context.Meetings
                .Where(m => m.MeetingDate >= DateTime.UtcNow.AddDays(-7))
                .CountAsync();

            return new
            {
                Total = totalMeetings,
                ByStatus = meetingsByStatus,
                Upcoming = upcomingMeetings,
                ThisWeek = meetingsThisWeek
            };
        }

        private async Task<object> GetActionPlanStatistics()
        {
            var totalActionPlans = await _context.ActionPlans.CountAsync();
            var actionPlansByStatus = await _context.ActionPlans
                .GroupBy(a => a.Status)
                .Select(g => new { Status = g.Key, Count = g.Count() })
                .ToListAsync();

            var actionPlansByPriority = await _context.ActionPlans
                .GroupBy(a => a.Priority)
                .Select(g => new { Priority = g.Key, Count = g.Count() })
                .ToListAsync();

            var overduePlans = await _context.ActionPlans
                .Where(a => a.DueDate < DateTime.UtcNow && a.Status != "Completed")
                .CountAsync();

            return new
            {
                Total = totalActionPlans,
                ByStatus = actionPlansByStatus,
                ByPriority = actionPlansByPriority,
                Overdue = overduePlans
            };
        }

        private async Task<object> GetEmployeeStatistics()
        {
            var totalEmployees = await _context.Employees.CountAsync();
            var employeesByDepartment = await _context.Employees
                .Include(e => e.Department)
                .GroupBy(e => e.Department != null ? e.Department.Name : "Unknown")
                .Select(g => new { Department = g.Key, Count = g.Count() })
                .ToListAsync();

            var employeesByStatus = await _context.Employees
                .GroupBy(e => e.Status)
                .Select(g => new { Status = g.Key, Count = g.Count() })
                .ToListAsync();

            return new
            {
                Total = totalEmployees,
                ByDepartment = employeesByDepartment,
                ByStatus = employeesByStatus
            };
        }

        private async Task<object> GetRecentActivities()
        {
            var recentClients = await _context.Clients
                .OrderByDescending(c => c.CreatedAt)
                .Take(5)
                .Select(c => new { Type = "Client", Name = c.FirstName + " " + c.LastName, Date = c.CreatedAt })
                .ToListAsync();

            var recentMeetings = await _context.Meetings
                .OrderByDescending(m => m.CreatedAt)
                .Take(5)
                .Select(m => new { Type = "Meeting", Name = m.Title, Date = m.CreatedAt })
                .ToListAsync();

            var recentActionPlans = await _context.ActionPlans
                .OrderByDescending(a => a.CreatedAt)
                .Take(5)
                .Select(a => new { Type = "Action Plan", Name = a.Title, Date = a.CreatedAt })
                .ToListAsync();

            var activities = recentClients.Concat(recentMeetings).Concat(recentActionPlans)
                .OrderByDescending(a => a.Date)
                .Take(10)
                .ToList();

            return activities;
        }
    }
}
