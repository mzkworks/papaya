# Internal API Routes — Papaya

This document describes the **internal** API routes created within the Next.js application. These are not public APIs for third-party use; rather, they are the endpoints the Papaya frontend calls to interact with the database (Supabase), validate tokens (Turnstile), and fetch video metadata.

All routes are in `/app/api/`. All responses are JSON.

---

## Public Routes

### GET /api/oembed
Fetches title and thumbnail from a YouTube URL.

**Query params:**
- `url` — the video URL

**Response (success):**
```json
{
  "title": "Video Title",
  "thumbnail_url": "https://...",
  "embed_url": "https://..."
}
```

**Response (error):**
```json
{ "error": "Could not fetch video data" }
```

**Notes:**
- Supports YouTube, TikTok, and X (Twitter)
- YouTube and TikTok use native oEmbed endpoints
- X uses a proxy-less metadata fetcher via `api.fxtwitter.com`
- Runs server-side only

---

### POST /api/submissions
Submits a video for review.

**Body:**
```json
{
  "platform": "youtube",
  "url": "https://youtube.com/watch?v=...",
  "embed_url": "https://www.youtube.com/embed/...",
  "title": "My AI Film",
  "thumbnail_url": "https://img.youtube.com/...",
  "description": "Optional description",
  "category_id": "uuid",
  "tool_id": "uuid",
  "submitter_name": "Optional",
  "submitter_email": "optional@email.com",
  "turnstile_token": "token-from-client"
}
```

**Response (success):**
```json
{ "success": true }
```

**Response (error):**
```json
{ "error": "Error message" }
```

**Notes:**
- Validates Turnstile token server-side before inserting
- Sets status to "pending"
- Does not notify admin in MVP

---

### POST /api/votes
Casts a vote on a video.

**Body:**
```json
{
  "video_id": "uuid",
  "turnstile_token": "token-from-client"
}
```

**Response (success):**
```json
{ "success": true, "vote_count": 42 }
```

**Response (already voted):**
```json
{ "error": "Already voted", "vote_count": 42 }
```

**Response (error):**
```json
{ "error": "Error message" }
```

**Notes:**
- Validates Turnstile token server-side
- Checks IP hash against votes table for this video in last 24h
- On success: inserts vote row + increments videos.vote_count atomically
- IP is SHA-256 hashed before storage

---

## Admin Routes
All admin routes require a valid Supabase session. Return 401 if unauthorized.

### POST /api/admin/approve
Approves a pending submission.

**Body:**
```json
{ "video_id": "uuid" }
```

**Response:**
```json
{ "success": true }
```

---

### POST /api/admin/reject
Rejects a pending submission.

**Body:**
```json
{ "video_id": "uuid" }
```

**Response:**
```json
{ "success": true }
```

---

### POST /api/admin/publish
Publishes a video directly from admin (bypasses queue).

**Body:**
```json
{
  "platform": "youtube",
  "url": "https://...",
  "embed_url": "https://...",
  "title": "Title",
  "thumbnail_url": "https://...",
  "category_id": "uuid",
  "tool_id": "uuid",
  "is_ripe_pick": false,
  "ripe_pick_position": null
}
```

**Response:**
```json
{ "success": true, "video_id": "uuid" }
```

---

### POST /api/admin/ripe-pick
Updates Ripe Pick assignments.

**Body:**
```json
{
  "picks": [
    { "video_id": "uuid", "position": 1 },
    { "video_id": "uuid", "position": 2 },
    { "video_id": "uuid", "position": 3 }
  ]
}
```

**Response:**
```json
{ "success": true }
```

**Notes:**
- Clears all existing ripe picks first, then sets new ones
- Positions must be 1, 2, or 3

---

### POST /api/admin/tags
Creates a new category or tool tag.

**Body:**
```json
{
  "type": "category",
  "name": "Cinematic / Film",
  "slug": "cinematic"
}
```

**Response:**
```json
{ "success": true, "id": "uuid" }
```

---

### DELETE /api/admin/tags
Deletes a category or tool tag.

**Body:**
```json
{
  "type": "category",
  "id": "uuid"
}
```

**Response:**
```json
{ "success": true }
```
