using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace MonsterHunterRatingSiteAdmin.Models
{
    // Copy of the Auth0 user's name and email, refreshed on every login
    [Index(nameof(Auth0UserId), IsUnique = true)]
    public class UserSnapshot
    {
        public int Id { get; set; }

        // Auth0 "sub" claim; stable even if the email changes
        [StringLength(450)]
        public string Auth0UserId { get; set; } = string.Empty;

        [StringLength(256)]
        public string? Name { get; set; }

        [StringLength(256)]
        public string? Email { get; set; }

        public DateTime LastLoginDate { get; set; }
    }
}
