using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Same database as the admin app; the admin app owns the schema and migrations
var connectionString = builder.Configuration.GetConnectionString("MonsterHunterRatingSiteAdminContext") ?? throw new InvalidOperationException("Connection string 'MonsterHunterRatingSiteAdminContext' not found.");
builder.Services.AddDbContext<GameCatalogContext>(options => options.UseSqlServer(connectionString));

var app = builder.Build();

app.UseHttpsRedirection();

app.MapGet("/api/games", async (GameCatalogContext db) =>
    await db.Game
        .AsNoTracking()
        .OrderBy(g => g.Title)
        .Select(g => new
        {
            g.Id,
            g.Title,
            g.Description,
            g.GameIcon,
            g.NumMonster,
            g.ReleaseDate,
            Generation = g.Generation!.Name,
            GameConsole = g.GameConsole!.Name
        })
        .ToListAsync());

app.Run();
