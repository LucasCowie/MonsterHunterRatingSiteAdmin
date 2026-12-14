var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Read-only public API, so the React site (and any other origin) may call it
builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy => policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();

app.UseHttpsRedirection();
app.UseCors();
app.MapControllers();

app.Run();
