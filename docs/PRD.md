# Papaya — Product Requirements Document (PRD)

## Product Summary
Papaya is a curated discovery platform for AI-generated videos. It does not host videos — it embeds them from YouTube, TikTok, and X. All content is reviewed and approved before appearing. Community voting surfaces the best content.

---

## Users

### Visitor
- Browses and watches videos
- Votes on videos (anonymous, no account required)
- Filters by category or AI tool
- Submits videos for review

### Admin (us)
- Reviews and approves/rejects submissions
- Posts videos directly without going through submit form
- Sets Ripe Pick featured videos
- Manages categories and tool tags

---

## Features

### F1 — Home Page

#### F1.1 Ripe Pick (Hero Section)
- Displays 3 hand-curated videos at the top of the page
- Layout: 1 large video left, 2 smaller videos stacked right
- Videos in this section are manually selected by admin
- Labeled "Ripe Pick" with a distinct visual treatment
- Each card shows: thumbnail, title, tool tag, vote count

#### F1.2 Community Feed
- Displays all approved videos below the Ripe Pick section
- Sorted by vote count descending (highest votes first)
- Grid layout, responsive
- Each card shows: thumbnail, title, category tag, tool tag, vote count
- Clicking a card goes to the video page

#### F1.3 Sidebar
- **Top Voted This Week** — top 5 videos by votes in last 7 days, listed with title and vote count
- **Categories** — clickable list, filters the community feed
- **Tools** — clickable list of AI tools, filters the community feed
- **Submit Your Video** — CTA button linking to submit page
- **About** — one-line mission with link to about page
- **Sponsor Space** — reserved section at bottom, "Partner with Papaya" placeholder for MVP

---

### F2 — Video Page

#### F2.1 Video Player
- Embedded iframe player (YouTube, TikTok, X)
- Full width at top of page
- Responsive aspect ratio (16:9)

#### F2.2 Video Info
- Title
- Category tag
- AI tool tag
- Submission date
- Source platform link (opens original in new tab)

#### F2.3 Voting
- Large upvote button
- Vote count displayed prominently next to button
- One vote per IP per video
- Visual feedback on vote (button state changes)
- Protected by Cloudflare Turnstile

#### F2.4 Suggested Videos
- 6 videos shown below the main video
- Selected from highest voted approved videos excluding current
- Each shows thumbnail, title, vote count

---

### F3 — Submit Page

#### F3.1 Step 1 — Platform Selection
- User selects source platform: YouTube, TikTok, or X
- Each option shown as a clickable card with platform logo
- Selection determines which fields appear in step 2

#### F3.2 Step 2 — Video Details

**YouTube:**
- URL input — on paste, auto-fetch title and thumbnail via oEmbed
- Category selector (dropdown, predefined list)
- AI Tool selector (dropdown, predefined list)
- Submitter name (optional)
- Submitter email (optional, for notification when approved)
- Submit button

**TikTok / X:**
- URL input
- Title (manual, required)
- Thumbnail URL (auto-fetched, manual fallback)
- Description (optional)
- Category selector
- AI Tool selector
- Submitter name (optional)
- Submitter email (optional)
- Submit button

#### F3.3 Post-Submit
- Success message shown after submission
- No redirect — stays on page
- Message: "Thanks! We'll review your video and it'll appear on Papaya if approved."

---

### F4 — About Page
- Short manifesto text about what Papaya is and why it exists
- No interactive elements
- Link back to home

---

### F5 — Admin Panel

#### F5.1 Authentication
- Simple email/password login via Supabase Auth
- Only accessible at /admin
- Redirect to login if not authenticated

#### F5.2 Submission Queue
- List of all pending submissions
- Each shows: thumbnail, title, platform, category, tool, submitter info, submission date
- Actions: Approve or Reject
- On approve: video goes live immediately
- On reject: removed from queue silently (no notification to submitter in MVP)

#### F5.3 Post Directly
- Same form as submit page but skips the review queue
- Video goes live immediately on publish
- Admin can also set it directly as a Ripe Pick from here

#### F5.4 Ripe Pick Management
- List of currently featured Ripe Pick videos (max 3)
- Drag to reorder (1 large = position 1, 2 smaller = positions 2 and 3)
- Add/remove videos from Ripe Pick by searching approved videos

#### F5.5 Manage Tags
- Add, edit, or remove categories
- Add, edit, or remove AI tool tags

---

## Predefined Categories (MVP)
- Cinematic / Film
- Animation
- Music Video
- Short Film
- Experimental / Art
- Commercial / Brand
- Documentary
- Comedy / Viral

## Predefined AI Tools (MVP)
- Kling
- Runway
- Sora
- Hailuo
- Pika
- Luma Dream Machine
- Seedance
- Veo
- Other

---

## Voting Rules
- Anonymous — no account required
- One vote per IP per video per 24 hours
- Protected by Cloudflare Turnstile on submission
- IP + rate limiting enforced server-side via Supabase Edge Functions

---

## oEmbed Behavior
- YouTube: auto-fetch title, thumbnail, embed URL
- YouTube: auto-fetch title, thumbnail, embed URL via oEmbed
- TikTok: auto-fetch title and thumbnail via oEmbed
- X: auto-fetch title and thumbnail via fxtwitter API

---

## Not in MVP
- User accounts and creator profiles
- Comments
- Search
- Notifications
- Analytics dashboard
- Monetization features
- Creator pages
- Collections or playlists
