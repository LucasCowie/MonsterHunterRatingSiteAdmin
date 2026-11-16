using Microsoft.EntityFrameworkCore;

// Read-only view of the admin app's tables; only the columns the API returns
public class GameCatalogContext(DbContextOptions<GameCatalogContext> options) : DbContext(options)
{
    public DbSet<Game> Game => Set<Game>();
    public DbSet<Generation> Generation => Set<Generation>();
    public DbSet<GameConsole> GameConsole => Set<GameConsole>();
}

public class Game
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string GameIcon { get; set; } = string.Empty;
    public int NumMonster { get; set; }
    public DateTime ReleaseDate { get; set; }
    public int GenerationId { get; set; }
    public Generation? Generation { get; set; }
    public int GameConsoleId { get; set; }
    public GameConsole? GameConsole { get; set; }
}

public class Generation
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}

public class GameConsole
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}
