# Pages — Papaya

## /  (Home Page)

**Type:** Server Component with ISR (revalidate: 60s)

### Layout
- Full width page with right sidebar
- Main content: ~75% width
- Sidebar: ~25% width

### Sections

#### Ripe Pick (Hero)
- Label: "🍉 Ripe Pick" in orange at top
- 1 large video card on the left (approx 60% of main content width)
- 2 smaller video cards stacked on the right
- Each card: thumbnail, title, tool badge, vote count
- Clicking any card navigates to /video/[id]

#### Community Feed
- Section label: "All Videos" with active filter shown if filtering
- Responsive grid: 3 columns desktop, 2 tablet, 1 mobile
- Cards sorted by vote_count descending
- Each card: thumbnail, title, category badge, tool badge, vote count
- Infinite scroll or pagination (pagination for MVP simplicity)

### Sidebar
- **Top Voted This Week** — top 5 videos last 7 days, title + vote count as list
- **Categories** — list of all categories, clicking filters the feed
- **Tools** — list of all tools, clicking filters the feed
- **Submit Your Video** — orange CTA button → /submit
- **About** — one-liner + link → /about
- **Partner with Papaya** — placeholder box at bottom, muted style

---

## /video/[id]  (Video Page)

**Type:** Server Component with ISR (revalidate: 300s) + Client voting

### Layout
- Single column, centered, max-width 900px

### Sections

#### Video Player
- Full width iframe embed
- 16:9 aspect ratio enforced
- Platforms: YouTube, TikTok, X

#### Video Info (below player)
- Title (large, bold)
- Row: category badge + tool badge + platform badge
- Row: vote button + vote count + source link ("Watch on YouTube ↗")
- Submission date (muted, small)

#### Voting
- Large upvote button with thumb/arrow icon
- Vote count next to it
- On click: POST /api/votes, button shows voted state
- Turnstile verification on first vote

#### Suggested Videos
- Label: "More Videos"
- Horizontal scroll row on mobile, 3-column grid on desktop
- 6 videos, highest voted excluding current
- Each: thumbnail, title, vote count

---

## /submit  (Submit Page)

**Type:** Client Component

### Step 1 — Choose Platform
- Heading: "Submit Your AI Video"
- 3 large clickable cards in a row: YouTube, TikTok, X
- Each has platform logo and name
- Selecting one highlights it and reveals Step 2

### Step 2 — Video Details

**YouTube fields:**
- URL input with paste handler (triggers oEmbed fetch)
- Auto-populated: title (editable), thumbnail preview
- Category dropdown
- Tool dropdown
- Submitter name (optional, labeled "Your name")
- Submitter email (optional, labeled "Notify me when approved")
- Submit button (orange, full width)

**TikTok / X fields:**
- URL input
- Title input (fetch from embed, manual, required)
- Description textarea (fetch from embed, optional)
- Category dropdown
- Tool dropdown
- Submitter name (optional)
- Submitter email (optional)
- Submit button

### Post-Submit State
- Form replaced with success message
- "Thanks! We'll review your video soon."
- Link back to home

---

## /about  (About Page)

**Type:** Server Component (static)

### Content
- Papaya logo/name large at top
- Short manifesto (3-4 paragraphs)
- Core message: AI video is the next cinematic frontier. Papaya is where the best of it lives. Curated, not algorithmic.
- Link back to home

---

## /admin  (Admin Dashboard)

**Type:** Server Component + Client actions, auth protected

### Auth Check
- Server-side: if no active Supabase session → redirect to /admin/login

### Tabs / Sections
1. **Queue** — pending submissions to review
2. **Post Video** — post directly without submission form
3. **Ripe Picks** — manage featured videos
4. **Tags** — manage categories and tools

#### Queue Tab
- List of pending submissions
- Each row: thumbnail, title, platform, category, tool, submitter, date
- Actions: Approve (green button) | Reject (red button)
- On approve: video status → approved, appears on site
- On reject: video status → rejected, removed from queue

#### Post Video Tab
- Same fields as submit form
- Platform selector → fields appear
- "Set as Ripe Pick" checkbox
- If Ripe Pick checked: position selector (1, 2, or 3)
- Publish button → goes live immediately

#### Ripe Picks Tab
- Shows current 3 Ripe Pick videos
- Each shows thumbnail, title, current position
- Search box to find approved videos and add to Ripe Picks
- Remove button per video
- Position is determined by order (drag or numbered selector)

#### Tags Tab
- Two lists side by side: Categories | Tools
- Each item: name, edit button, delete button
- Add new input + button at bottom of each list

---

## /admin/login  (Admin Login)

**Type:** Client Component

### Content
- Centered card
- Papaya logo
- Email input
- Password input
- Login button
- On success: redirect to /admin
- On error: show error message
