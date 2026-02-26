# Integrations — Papaya

---

## oEmbed

### YouTube
**oEmbed endpoint:**
```
https://www.youtube.com/oembed?url={VIDEO_URL}&format=json
```

**Returns:** title, thumbnail_url, html (embed iframe)

**Embed URL pattern:**
```
https://www.youtube.com/embed/{VIDEO_ID}
```

**Extract video ID from URL:**
- `youtube.com/watch?v=VIDEO_ID`
- `youtu.be/VIDEO_ID`

---

### TikTok
Official TikTok embeds require their third-party script to handle X-Frame-Options and resizing.

**Implementation:**
- **Component:** `TikTokEmbed.tsx`
- **Script:** `https://www.tiktok.com/embed.js` (loaded dynamically on mount)
- **Structure:** Uses the official `blockquote.tiktok-embed` markup.
- **Dark Mode:** Supports `data-theme="dark"`.
- **Thumbnail Extraction**: Automated via `https://www.tiktok.com/oembed`. Requires a custom `User-Agent` (handled by the backend) to avoid 403 errors. Title and thumbnail URL are parsed from the response.

**Embed URL pattern:**
```
https://www.tiktok.com/embed/v2/{VIDEO_ID}
```

Extract video ID from: `tiktok.com/@user/video/VIDEO_ID`

---

### X (Twitter)
Official X embeds are implemented using the Twitter for Websites `widgets.js` library.

**Implementation:**
- **Component:** `TwitterEmbed.tsx`
- **Script:** `https://platform.twitter.com/widgets.js` (loaded dynamically on mount)
- **Metadata**: Automated title and thumbnail fetching via `api.fxtwitter.com`.
  - **Strategy**: The backend oEmbed utility calls the `fxtwitter` API to extract the best available media (video posters or photo URLs) to use as a high-quality thumbnail.
- **Race Condition Handling:** Uses an "Isolated DOM Container" pattern to prevent duplicate rendering during React Strict Mode or navigation.
- **Theme:** Configured to `dark` by default.

**Embed:** Uses `window.twttr.widgets.createTweet` to securely inject the iframe into a managed DOM container.

---

## Cloudflare Turnstile

### Purpose
Invisible bot protection on voting and submission forms. Does not interrupt real users.

### Setup
1. Create Turnstile widget at dash.cloudflare.com
2. Get site key (public) and secret key (private)
3. Add to environment variables

### Client Side
```tsx
import { Turnstile } from 'react-turnstile';

<Turnstile
  siteKey={process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY}
  onSuccess={(token) => setTurnstileToken(token)}
/>
```

### Server Side Validation
```typescript
const verifyTurnstile = async (token: string): Promise<boolean> => {
  const response = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY,
        response: token,
      }),
    }
  );
  const data = await response.json();
  return data.success === true;
};
```

Always call this server-side in API routes before processing votes or submissions.

---

## Supabase (Backend as a Service)

### Database (PostgreSQL)
Papaya uses Supabase for structured data storage. The schema is defined in `supabase/schema.sql`.

**Key Tables:**
- `videos`: Stores video metadata, platform, and approval status.
- `votes`: Tracks user votes (deduplicated by hashed IP).
- `categories`: Video categories (e.g., "Cinematic", "Experimental").
- `tools`: AI tools used (e.g., "Kling", "Luma").

### Auth (Admin Only)
Admin login uses Supabase email/password authentication. 

**Setup:** 
1. Create admin user manually in Supabase Dashboard → Authentication → Users.
2. Ensure only the admin has access to `/admin/*` routes via the Supabase session check.

### Row Level Security (RLS)
RLS is enabled on all tables to protect data integrity:
- `videos`: Public can `SELECT` only where `status = 'approved'`. `INSERT` requires service role (handled via backend API).
- `votes`: Public can `INSERT` (validated by Turnstile). No public `SELECT` or `UPDATE` allowed.
- `categories` / `tools`: Public can `SELECT`. Writes restricted to service role.

### Client vs Server Usage
- **Client (`@supabase/ssr`):** Used in the admin login page and for client-side state checks.
- **Server Component (`@supabase/ssr`):** Used in all `/app` routes to fetch data directly from PostgreSQL during SSR.
- **Admin API:** Uses the Supabase client with a service role key to bypass RLS for administrative tasks.

### Environment Variables
Ensure the following are set in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Public anon key for client-side usage.
- `SUPABASE_SERVICE_ROLE_KEY`: Secret service role key (keep this private!).

---

## IP Hashing (Vote Deduplication)

Hash the request IP before storing to protect user privacy:

```typescript
import { createHash } from 'crypto'

const hashIP = (ip: string): string => {
  return createHash('sha256').update(ip + process.env.IP_SALT).digest('hex')
}
```

Add `IP_SALT` to environment variables — a random string to prevent rainbow table attacks.

Get IP from request headers in Next.js:
```typescript
const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
```
