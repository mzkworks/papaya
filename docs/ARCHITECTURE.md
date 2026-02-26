# Architecture — Papaya

## Overview
Next.js 14 App Router frontend + Supabase backend. Server Components fetch data directly from Supabase. Client Components handle interactivity. API routes handle mutations (votes, submissions).

---

## Database Schema (Supabase / PostgreSQL)

### videos
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key, auto-generated |
| title | text | Required |
| url | text | Original URL (YouTube, TikTok, etc.) |
| embed_url | text | Iframe embed URL |
| thumbnail_url | text | Thumbnail image URL |
| platform | text | youtube, tiktok, x |
| category_id | uuid | FK → categories.id |
| tool_id | uuid | FK → tools.id |
| status | text | pending, approved, rejected |
| is_ripe_pick | boolean | Default false |
| ripe_pick_position | int | 1, 2, or 3 (null if not ripe pick) |
| vote_count | int | Cached count, updated on vote |
| submitter_name | text | Optional |
| submitter_email | text | Optional |
| created_at | timestamp | Auto |
| approved_at | timestamp | Set on approval |

---

## Component Architecture

### Video Player (`/components/video/VideoPlayer.tsx`)
- Central component that handles different rendering logic based on the `platform` prop.
- **YouTube**: Renders a standard aspect-ratio responsive iframe.
- **X (Twitter)**: Uses the `TwitterEmbed` component for `widgets.js` integration.
- **TikTok**: Uses the `TikTokEmbed` component for `embed.js` integration.

### Platform Wrappers
- **`TwitterEmbed.tsx`**: Manages official script loading and prevents duplicate rendering using unique per-mount DOM containers.
- **`TikTokEmbed.tsx`**: Manages official script loading and sets appropriate `data-theme="dark"` for consistent UI.

---

### votes
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| video_id | uuid | FK → videos.id |
| ip_address | text | Hashed IP |
| created_at | timestamp | Auto |

### categories
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| name | text | e.g. "Cinematic / Film" |
| slug | text | e.g. "cinematic" |
| created_at | timestamp | Auto |

### tools
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| name | text | e.g. "Kling" |
| slug | text | e.g. "kling" |
| created_at | timestamp | Auto |

---

## Data Flow

### Home Page (Server Component)
1. Fetch Ripe Pick videos (is_ripe_pick = true, ordered by ripe_pick_position)
2. Fetch all approved videos ordered by vote_count desc
3. Fetch all categories and tools for sidebar
4. Render — no client-side fetching needed

### Video Page (Server Component + Client voting)
1. Server: fetch video by id
2. Server: fetch 6 suggested videos (highest voted, excluding current)
3. Client: handle vote button interaction → POST /api/votes

### Submit Page (Client Component)
1. Step 1: platform selection (local state)
2. Step 2: form fields based on platform
3. On URL paste (YouTube/TikTok/X): GET /api/oembed?url=...
   - YouTube uses official oEmbed providers.
   - TikTok uses the official oEmbed endpoint with custom headers for metadata automation.
   - X uses a custom backend integration via `api.fxtwitter.com`.
4. On submit: POST /api/submissions

### Admin Panel (Server Component + Client actions)
1. Server: check auth (redirect if not logged in)
2. Server: fetch pending submissions
3. Client: approve/reject actions → POST /api/admin/approve or /api/admin/reject

---

## Caching Strategy
- Home page: revalidate every 60 seconds (ISR)
- Video page: revalidate every 300 seconds
- Admin: no caching, always fresh

## Row Level Security (Supabase RLS)

RLS is the primary security layer for the database. Policies are defined in `supabase/schema.sql`.

- **`videos`**: 
  - `Public READ`: Only where `status = 'approved'`.
  - `Write`: Restricted to `service_role` only (API routes).
- **`votes`**: 
  - `Public INSERT`: Allowed for everyone (protected by Turnstile on the API side).
  - `READ/UPDATE/DELETE`: Totally restricted.
- **`categories` / `tools`**: 
  - `Public READ`: Allowed for everyone.
  - `Write`: Restricted to `service_role`.

---

## Key Architectural Decisions

**Why cache vote_count on the video row?**
Avoids expensive COUNT queries on every page load. Vote count is incremented atomically via a Supabase function when a vote is inserted.

**Why hash IP addresses?**
Privacy. We store a SHA-256 hash of the IP, not the raw IP. Still unique per visitor, but not personally identifiable.

**Why no user accounts in MVP?**
Zero friction for visitors. Accounts add complexity and reduce conversion at this stage. Add in v2.
