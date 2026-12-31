# Movie Lick

- Customer storefront source: `index.html`
- Separate admin dashboard source: `admin/index.html`
- Customer Cloudflare Pages project: `movie-lick`
- Admin Cloudflare Pages project: `movie-lick-admin`
- Supabase project: `vcjpwanvlodfhjnrfpdn`
- Storage bucket: `movie-lick-media` (50 MB cap)

Both frontends use the Supabase publishable key only in the `apikey` header. They do not send that publishable key as a Bearer JWT. This fixes the earlier `bad_length` / `Invalid Compact JWS` cause found in Supabase edge logs. Storage uploads send the raw file body and `apikey` header.

Build configs are included for future Git-connected Pages builds. Current deployments were made with Cloudflare Pages Direct Upload because this Cloudflare account does not yet have the GitHub App installation linked for Git deployments.

**Security warning:** The existing database still has temporary anonymous admin read/write/delete policies from the development setup. The admin URL is therefore not secure for public production use until authentication and role-restricted RLS policies are implemented. Do not treat the admin page as protected.
