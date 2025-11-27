using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using CRM.Data;
using CRM.Models;
using CRM.Attributes;

namespace CRM.Controllers
{
    public class CreateClientRequest
    {
        public string FirstName { get; set; } = string.Empty;
        public string? MiddleName { get; set; }
        public string LastName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public string? AddressLine1 { get; set; }
        public string? AddressLine2 { get; set; }
        public string? City { get; set; }
        public string? State { get; set; }
        public string? Country { get; set; }
        public string? PostalCode { get; set; }
        public int ClientTypeId { get; set; } = 1;
        public bool IsAssociate { get; set; } = false;
        public string? AssociateType { get; set; }
        public string? AssociationTag { get; set; }
        public string? ReferrerName { get; set; }
        public string? Relation { get; set; }
        public string? Occupation { get; set; }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ClientsController : ControllerBase
    {
        private readonly CrmContext _context;

        public ClientsController(CrmContext context)
        {
            _context = context;
        }

        [HttpGet]
        [RequirePermission("Clients", "Read")]
        public async Task<ActionResult<IEnumerable<object>>> GetClients()
        {
            var clients = await _context.Clients
                .Include(c => c.ClientType)
                .Where(c => !c.IsDeleted)
                .Select(c => new {
                    Id = c.ClientId,
                    c.FirstName,
                    c.MiddleName,
                    c.LastName,
                    c.Email,
                    c.Phone,
                    c.AddressLine1,
                    c.AddressLine2,
                    c.City,
                    c.State,
                    c.Country,
                    c.PostalCode,
                    c.ClientTypeId,
                    ClientType = c.ClientType != null ? new { Id = c.ClientType.ClientTypeId, Name = c.ClientType.TypeName } : null,
                    c.IsAssociate,
                    c.AssociateType,
                    c.AssociationTag,
                    c.ReferrerName,
                    c.Relation,
                    c.Occupation,
                    c.CreatedAt
                })
                .ToListAsync();
            return Ok(clients);
        }

        [HttpGet("{id}")]
        [RequirePermission("Clients", "Read")]
        public async Task<ActionResult<object>> GetClient(int id)
        {
            var client = await _context.Clients
                .Include(c => c.ClientType)
                .Where(c => c.ClientId == id && !c.IsDeleted)
                .Select(c => new {
                    Id = c.ClientId,
                    c.FirstName,
                    c.MiddleName,
                    c.LastName,
                    c.Email,
                    c.Phone,
                    c.AddressLine1,
                    c.AddressLine2,
                    c.City,
                    c.State,
                    c.Country,
                    c.PostalCode,
                    c.ClientTypeId,
                    ClientType = c.ClientType != null ? new { Id = c.ClientType.ClientTypeId, Name = c.ClientType.TypeName } : null,
                    c.IsAssociate,
                    c.AssociateType,
                    c.AssociationTag,
                    c.ReferrerName,
                    c.Relation,
                    c.Occupation,
                    c.CreatedAt
                })
                .FirstOrDefaultAsync();

            if (client == null)
                return NotFound();

            return Ok(client);
        }

        [HttpPost]
        [RequirePermission("Clients", "Create")]
        public async Task<ActionResult<object>> CreateClient([FromBody] CreateClientRequest request)
        {
            // Validate required fields
            if (string.IsNullOrWhiteSpace(request.Phone))
            {
                return BadRequest(new { message = "Phone number is required" });
            }

            var client = new Client
            {
                FirstName = request.FirstName,
                MiddleName = request.MiddleName,
                LastName = request.LastName,
                Email = string.IsNullOrWhiteSpace(request.Email) ? null : request.Email,
                Phone = request.Phone,
                AddressLine1 = request.AddressLine1,
                AddressLine2 = request.AddressLine2,
                City = request.City,
                State = request.State,
                Country = request.Country,
                PostalCode = request.PostalCode,
                ClientTypeId = request.ClientTypeId,
                IsAssociate = request.IsAssociate,
                AssociateType = request.AssociateType,
                AssociationTag = request.AssociationTag,
                ReferrerName = request.ReferrerName,
                Relation = request.Relation,
                Occupation = request.Occupation,
                CreatedAt = DateTime.UtcNow,
                CreatedByUserId = 1, // Default to admin user
                IsDeleted = false
            };

            _context.Clients.Add(client);
            await _context.SaveChangesAsync();

            return Ok(new { id = client.ClientId, message = "Client created successfully" });
        }

        [HttpPut("{id}")]
        [RequirePermission("Clients", "Update")]
        public async Task<IActionResult> UpdateClient(int id, [FromBody] CreateClientRequest request)
        {
            var client = await _context.Clients.FirstOrDefaultAsync(c => c.ClientId == id && !c.IsDeleted);
            if (client == null)
                return NotFound();

            // Validate required fields
            if (string.IsNullOrWhiteSpace(request.Phone))
            {
                return BadRequest(new { message = "Phone number is required" });
            }

            client.FirstName = request.FirstName;
            client.MiddleName = request.MiddleName;
            client.LastName = request.LastName;
            client.Email = string.IsNullOrWhiteSpace(request.Email) ? null : request.Email;
            client.Phone = request.Phone;
            client.AddressLine1 = request.AddressLine1;
            client.AddressLine2 = request.AddressLine2;
            client.City = request.City;
            client.State = request.State;
            client.Country = request.Country;
            client.PostalCode = request.PostalCode;
            client.ClientTypeId = request.ClientTypeId;
            client.IsAssociate = request.IsAssociate;
            client.AssociateType = request.AssociateType;
            client.AssociationTag = request.AssociationTag;
            client.ReferrerName = request.ReferrerName;
            client.Relation = request.Relation;
            client.Occupation = request.Occupation;
            client.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return Ok(new { message = "Client updated successfully" });
        }

        [HttpDelete("{id}")]
        [RequirePermission("Clients", "Delete")]
        public async Task<IActionResult> DeleteClient(int id)
        {
            var client = await _context.Clients.FirstOrDefaultAsync(c => c.ClientId == id && !c.IsDeleted);
            if (client == null)
                return NotFound();

            client.IsDeleted = true;
            client.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
