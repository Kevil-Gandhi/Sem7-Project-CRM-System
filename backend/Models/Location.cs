using System.ComponentModel.DataAnnotations;

namespace CRM.Models;

public class Country
{
    [Key]
    public int CountryId { get; set; }
    
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [MaxLength(10)]
    public string Code { get; set; } = string.Empty;
    
    public virtual ICollection<State> States { get; set; } = new List<State>();
}

public class State
{
    [Key]
    public int StateId { get; set; }
    
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [MaxLength(10)]
    public string Code { get; set; } = string.Empty;
    
    public int CountryId { get; set; }
    public virtual Country Country { get; set; } = null!;
    
    public virtual ICollection<City> Cities { get; set; } = new List<City>();
}

public class City
{
    [Key]
    public int CityId { get; set; }
    
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
    
    public int StateId { get; set; }
    public virtual State State { get; set; } = null!;
}
