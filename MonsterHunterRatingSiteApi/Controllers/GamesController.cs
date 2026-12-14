using Dapper;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using MonsterHunterRatingSiteApi.Models;

namespace MonsterHunterRatingSiteApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GamesController(IConfiguration config) : ControllerBase
{
    // Same database as the admin app; the admin app owns the schema and migrations
    private readonly string _connectionString = config.GetConnectionString("MonsterHunterRatingSiteAdminContext")
        ?? throw new InvalidOperationException("Connection string 'MonsterHunterRatingSiteAdminContext' not found.");

    // AverageRating and ReviewCount only count published reviews; AverageRating is NULL when there are none
    private const string GameSelect = """
        SELECT g.Id, g.Title, g.Description, g.GameIcon, g.NumMonster, g.ReleaseDate,
               gen.Name AS Generation, c.Name AS GameConsole,
               (SELECT AVG(CAST(r.Rating AS float)) FROM ReviewGame r
                WHERE r.GameId = g.Id AND r.IsPublished = 1) AS AverageRating,
               (SELECT COUNT(*) FROM ReviewGame r
                WHERE r.GameId = g.Id AND r.IsPublished = 1) AS ReviewCount
        FROM Game g
        JOIN Generation gen ON gen.Id = g.GenerationId
        JOIN GameConsole c ON c.Id = g.GameConsoleId
        """;

    // GET api/games
    [HttpGet]
    public async Task<IEnumerable<GameDto>> GetAll()
    {
        using var db = new SqlConnection(_connectionString);
        return await db.QueryAsync<GameDto>($"{GameSelect} ORDER BY g.Title");
    }

    // GET api/games/5 — the game plus its published reviews and each reviewer's name
    [HttpGet("{id:int}")]
    public async Task<ActionResult<GameDetailDto>> GetById(int id)
    {
        using var db = new SqlConnection(_connectionString);
        var game = await db.QuerySingleOrDefaultAsync<GameDetailDto>($"{GameSelect} WHERE g.Id = @id", new { id });
        if (game == null) return NotFound();

        // LEFT JOIN: a review still shows if its critic has no snapshot row yet
        game.Reviews = (await db.QueryAsync<ReviewDto>("""
            SELECT r.Id, r.Description, r.Rating, r.CreatedDate, u.Name AS CreatorName
            FROM ReviewGame r
            LEFT JOIN UserSnapshot u ON u.Auth0UserId = r.CreatedBy
            WHERE r.GameId = @id AND r.IsPublished = 1
            ORDER BY r.CreatedDate DESC
            """, new { id })).ToList();

        return game;
    }
}
