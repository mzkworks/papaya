# Stack — Papaya

## Core Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 14 (App Router) | Best Claude Code support, Server Components, ISR, Vercel native |
| Database | Supabase (PostgreSQL) | Instant API, auth built in, RLS, generous free tier |
| Styling | Tailwind CSS | Fast, consistent, works perfectly with Claude Code |
| Deployment | Vercel | Zero config with Next.js, instant deploys |
| Language | TypeScript | Type safety, better Claude Code output |
| Bot protection | Cloudflare Turnstile | Free, invisible to real users, easy React integration |

---

## Key Packages

```json
{
  "dependencies": {
    "next": "14.x",
    "react": "18.x",
    "react-dom": "18.x",
    "@supabase/supabase-js": "latest",
    "@supabase/ssr": "latest",
    "tailwindcss": "3.x",
    "typescript": "5.x",
    "react-turnstile": "latest"
  }
}
```

---

## Supabase Setup
- Project hosted on Supabase cloud (PostgreSQL database).
- **Environment Variables**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
- **Database Schema**: Managed in `supabase/schema.sql`. Includes custom functions and triggers for atomic vote counting.
- **RLS (Row Level Security)**: Essential for public discovery apps. Controls who can read/write data at the database level.
- **Email/Password Auth**: Restricts dashboard access to authorized administrators.
- **Edge Functions**: (Used for advanced rate limiting and third-party integrations in future versions).

## Vercel Setup
- Connect GitHub repo
- Auto-deploy on push to main
- Environment variables set in Vercel dashboard

## Next.js Config Notes
- App Router only — no Pages Router
- Server Components by default
- Image optimization enabled
- `next.config.js` — allow image domains: img.youtube.com, p16-sign.tiktokcdn.com

---

## Not Using
- Redux / Zustand — not needed at this scale, use React state + Server Components
- Prisma — Supabase JS client is sufficient
- Styled Components / CSS Modules — Tailwind only
- tRPC — REST API routes are fine for this scope
