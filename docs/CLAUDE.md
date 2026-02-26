# CLAUDE.md — Papaya Project Brief

## What is this project?
Papaya is a curated discovery platform for AI-generated videos. It embeds videos from YouTube, TikTok, and X — it does not host video files. All submissions are reviewed and approved by admin before going live. Community voting surfaces the best content.

## Codename
Papaya (final name pending domain confirmation)

## Stack
- **Framework:** Next.js 14 App Router
- **Database + Auth:** Supabase
- **Styling:** Tailwind CSS
- **Deployment:** Vercel
- **Bot Protection:** Cloudflare Turnstile
- **Language:** TypeScript throughout

## Project Structure
```
/app
  /page.tsx                  — Home page
  /video/[id]/page.tsx       — Video page
  /submit/page.tsx           — Submit page
  /about/page.tsx            — About page
  /admin/page.tsx            — Admin dashboard (protected)
  /admin/login/page.tsx      — Admin login
  /api/                      — API routes
/components
  /ui/                       — Reusable UI components
  /layout/                   — Header, Footer, Sidebar
  /video/                    — Video card, player, voting
  /submit/                   — Submit form steps
  /admin/                    — Admin panel components
/lib
  /supabase.ts               — Supabase client
  /oembed.ts                 — oEmbed fetching logic
  /utils.ts                  — Shared utilities
/types
  /index.ts                  — All TypeScript types
```

## Coding Conventions
- Use TypeScript strictly — no `any` types
- Use Server Components by default, Client Components only when needed (interactivity, hooks)
- All database calls go through `/lib/supabase.ts`
- All API routes in `/app/api/`
- Use Tailwind utility classes only — no custom CSS files unless absolutely necessary
- Component files use PascalCase, utility files use camelCase
- Always handle loading and error states
- Use Next.js Image component for all images

## Key Rules
- Never expose Supabase service role key on the client
- Admin routes must always check authentication server-side
- Voting must always be validated server-side — never trust client vote count
- oEmbed fetching happens server-side only
- Never store full video files — only URLs and metadata

## Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY=
CLOUDFLARE_TURNSTILE_SECRET_KEY=
ADMIN_EMAIL=
```

## Database
See ARCHITECTURE.md for full schema.

## Design System
See UI.md for full design system, colors, typography, and component specs.

## Pages
See PAGES.md for detailed page-by-page breakdown.

## API Routes
See API.md for all endpoints.

## Third Party Integrations
See INTEGRATIONS.md for oEmbed, Turnstile, and Supabase auth details.
