using Auth0.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.OpenIdConnect;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using MonsterHunterRatingSiteAdmin.Models;
using MonsterHunterRatingSiteAdmin.Services;
using System.Security.Claims;
var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("MonsterHunterRatingSiteAdminContext") ?? throw new InvalidOperationException("Connection string 'MonsterHunterRatingSiteAdminContext' not found.");

builder.Services.AddDbContext<MonsterHunterRatingSiteAdminContext>(options => options.UseSqlServer(connectionString));

// Auth0 login; Domain and ClientId come from appsettings / user secrets
builder.Services.AddAuth0WebAppAuthentication(options =>
{
    options.Domain = builder.Configuration["Auth0:Domain"] ?? throw new InvalidOperationException("Auth0:Domain not found.");
    options.ClientId = builder.Configuration["Auth0:ClientId"] ?? throw new InvalidOperationException("Auth0:ClientId not found.");
    options.ClientSecret = builder.Configuration["Auth0:ClientSecret"];
    // "email" is not in the SDK's default scope; without it the email claim is missing
    options.Scope = "openid profile email";
    options.OpenIdConnectEvents = new OpenIdConnectEvents
    {
        // Runs once per successful login: add or refresh the user's snapshot row
        OnTokenValidated = async ctx =>
        {
            var user = ctx.Principal!;
            var userId = user.GetUserId();
            var db = ctx.HttpContext.RequestServices.GetRequiredService<MonsterHunterRatingSiteAdminContext>();

            var snapshot = await db.UserSnapshot.SingleOrDefaultAsync(u => u.Auth0UserId == userId);
            if (snapshot == null)
            {
                snapshot = new UserSnapshot { Auth0UserId = userId };
                db.UserSnapshot.Add(snapshot);
            }
            snapshot.Name = user.Identity?.Name;
            snapshot.Email = user.FindFirstValue(ClaimTypes.Email) ?? user.FindFirstValue("email");
            snapshot.LastLoginDate = DateTime.Now;
            await db.SaveChangesAsync();
        }
    };
});

// Roles arrive in a namespaced ID token claim added by an Auth0 Post-Login Action
builder.Services.Configure<OpenIdConnectOptions>(Auth0Constants.AuthenticationScheme, options =>
{
    options.TokenValidationParameters.NameClaimType = "name";
    options.TokenValidationParameters.RoleClaimType = builder.Configuration["Auth0:RoleClaim"];
});

// Every page requires login unless marked [AllowAnonymous]
builder.Services.AddAuthorization(options =>
{
    options.FallbackPolicy = new AuthorizationPolicyBuilder().RequireAuthenticatedUser().Build();
});

// Add services to the container.
builder.Services.AddControllersWithViews();
builder.Services.AddScoped<IAzureBlobService, AzureBlobService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseRouting();

app.UseAuthentication();
app.UseAuthorization();

// CSS, JS and images must load on the public home page too
app.MapStaticAssets().AllowAnonymous();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}")
    .WithStaticAssets();


app.Run();
