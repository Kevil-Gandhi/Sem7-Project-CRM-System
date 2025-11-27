using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRM.Data;
using CRM.Models;

namespace CRM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LocationController : ControllerBase
    {
        private readonly CrmContext _context;

        public LocationController(CrmContext context)
        {
            _context = context;
        }

        // GET: api/Location/countries
        [HttpGet("countries")]
        public async Task<ActionResult<IEnumerable<Country>>> GetCountries()
        {
            // Return only major countries
            var majorCountries = new[] { "India", "United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Singapore", "UAE", "Japan" };
            
            return await _context.Countries
                .Where(c => majorCountries.Contains(c.Name))
                .OrderBy(c => c.Name)
                .ToListAsync();
        }

        // GET: api/Location/states/1
        [HttpGet("states/{countryId}")]
        public async Task<ActionResult<IEnumerable<State>>> GetStates(int countryId)
        {
            return await _context.States
                .Where(s => s.CountryId == countryId)
                .OrderBy(s => s.Name)
                .ToListAsync();
        }

        // GET: api/Location/cities/1
        [HttpGet("cities/{stateId}")]
        public async Task<ActionResult<IEnumerable<City>>> GetCities(int stateId)
        {
            return await _context.Cities
                .Where(c => c.StateId == stateId)
                .OrderBy(c => c.Name)
                .ToListAsync();
        }

        // GET: api/Location/countries/1/states
        [HttpGet("countries/{countryId}/states")]
        public async Task<ActionResult<IEnumerable<State>>> GetStatesByCountry(int countryId)
        {
            return await _context.States
                .Where(s => s.CountryId == countryId)
                .OrderBy(s => s.Name)
                .ToListAsync();
        }

        // GET: api/Location/states/1/cities
        [HttpGet("states/{stateId}/cities")]
        public async Task<ActionResult<IEnumerable<City>>> GetCitiesByState(int stateId)
        {
            return await _context.Cities
                .Where(c => c.StateId == stateId)
                .OrderBy(c => c.Name)
                .ToListAsync();
        }

        // GET: api/Location/countries/1/states/1/cities
        [HttpGet("countries/{countryId}/states/{stateId}/cities")]
        public async Task<ActionResult<IEnumerable<City>>> GetCitiesByCountryAndState(int countryId, int stateId)
        {
            var cities = await _context.Cities
                .Include(c => c.State)
                .Where(c => c.StateId == stateId && c.State.CountryId == countryId)
                .OrderBy(c => c.Name)
                .ToListAsync();

            return cities;
        }

        // GET: api/Location/search?country=India&state=Gujarat&city=Surat
        [HttpGet("search")]
        public async Task<ActionResult<object>> SearchLocations(string? country = null, string? state = null, string? city = null)
        {
            var query = from c in _context.Countries
                       join s in _context.States on c.CountryId equals s.CountryId
                       join ci in _context.Cities on s.StateId equals ci.StateId
                       select new { Country = c, State = s, City = ci };

            if (!string.IsNullOrEmpty(country))
                query = query.Where(x => x.Country.Name.Contains(country));

            if (!string.IsNullOrEmpty(state))
                query = query.Where(x => x.State.Name.Contains(state));

            if (!string.IsNullOrEmpty(city))
                query = query.Where(x => x.City.Name.Contains(city));

            var results = await query
                .Select(x => new {
                    CountryId = x.Country.CountryId,
                    CountryName = x.Country.Name,
                    CountryCode = x.Country.Code,
                    StateId = x.State.StateId,
                    StateName = x.State.Name,
                    StateCode = x.State.Code,
                    CityId = x.City.CityId,
                    CityName = x.City.Name
                })
                .Take(100)
                .ToListAsync();

            return results;
        }

        // GET: api/Location/hierarchy
        [HttpGet("hierarchy")]
        public async Task<ActionResult<object>> GetLocationHierarchy()
        {
            var hierarchy = await _context.Countries
                .Include(c => c.States)
                .ThenInclude(s => s.Cities)
                .OrderBy(c => c.Name)
                .Select(c => new {
                    CountryId = c.CountryId,
                    CountryName = c.Name,
                    CountryCode = c.Code,
                    States = c.States.OrderBy(s => s.Name).Select(s => new {
                        StateId = s.StateId,
                        StateName = s.Name,
                        StateCode = s.Code,
                        CitiesCount = s.Cities.Count()
                    })
                })
                .ToListAsync();

            return hierarchy;
        }

        // GET: api/Location/stats
        [HttpGet("stats")]
        public async Task<ActionResult<object>> GetLocationStats()
        {
            var stats = await _context.Countries
                .Select(c => new {
                    CountryId = c.CountryId,
                    CountryName = c.Name,
                    StatesCount = c.States.Count(),
                    CitiesCount = c.States.SelectMany(s => s.Cities).Count()
                })
                .OrderByDescending(x => x.CitiesCount)
                .ToListAsync();

            var totalStats = new {
                TotalCountries = await _context.Countries.CountAsync(),
                TotalStates = await _context.States.CountAsync(),
                TotalCities = await _context.Cities.CountAsync(),
                CountryStats = stats
            };

            return totalStats;
        }
    }
}
