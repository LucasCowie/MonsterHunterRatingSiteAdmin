namespace MonsterHunterRatingSiteApi.Models;

// Shapes the API returns; Dapper maps SQL columns to these by name
public class GameDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string GameIcon { get; set; } = string.Empty;
    public int NumMonster { get; set; }
    public DateTime ReleaseDate { get; set; }
    public string Generation { get; set; } = string.Empty;
    public string GameConsole { get; set; } = string.Empty;
    // Average of the published reviews' ratings (0-5); null when the game has none
    public double? AverageRating { get; set; }
    public int ReviewCount { get; set; }
}

public class GameDetailDto : GameDto
{
    public List<ReviewDto> Reviews { get; set; } = [];
}

public class ReviewDto
{
    public int Id { get; set; }
    public string Description { get; set; } = string.Empty;
    public int Rating { get; set; }
    public DateTime CreatedDate { get; set; }
    public string? CreatorName { get; set; }
}
