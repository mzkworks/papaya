# UI Design System — Papaya

## Visual Direction
Dark cinematic platform with tropical fruit energy. Think film festival poster meets papaya. Dark backgrounds, bold orange primary, colorful accent badges. Sharp and modern — not sterile, not playful. Prestigious but alive.

---

## Color Palette

```css
/* Backgrounds */
--bg-base: #111111;        /* Main page background */
--bg-surface: #1A1A1A;     /* Cards, sidebar, panels */
--bg-elevated: #222222;    /* Hover states, modals */

/* Primary */
--orange: #FF6B35;         /* Primary CTA, logo, highlights, Ripe Pick label */
--orange-hover: #E85A25;   /* Hover state for orange elements */

/* Accents — use sparingly for badges and tags only */
--yellow: #FFD93D;         /* Category badges */
--pink: #FF6B9D;           /* Ripe Pick special label, featured highlights */
--green: #6BCB77;          /* Tool badges */
--orange: #FF6B35;           /* Vote count, interactive feedback */

/* Text */
--text-primary: #FFFFFF;   /* Main text */
--text-secondary: #999999; /* Muted text, dates, placeholders */
--text-disabled: #555555;  /* Disabled states */

/* Borders */
--border: #2A2A2A;         /* Subtle borders between elements */
--border-hover: #3A3A3A;   /* Hover border state */
```

**Tailwind custom colors to add to tailwind.config.js:**
```js
colors: {
  papaya: {
    orange: '#FF6B35',
    yellow: '#FFD93D',
    pink: '#FF6B9D',
    green: '#6BCB77',
    teal: '#4ECDC4',
  },
  dark: {
    base: '#111111',
    surface: '#1A1A1A',
    elevated: '#222222',
    border: '#2A2A2A',
  }
}
```

---

## Typography

**Font:** Inter (Google Fonts)

```html
<!-- In layout.tsx head -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
```

### Type Scale
| Element | Size | Weight | Color |
|---------|------|--------|-------|
| Page title / Hero | 2.5rem (40px) | 800 | white |
| Section heading | 1.5rem (24px) | 700 | white |
| Card title | 1rem (16px) | 600 | white |
| Body text | 0.875rem (14px) | 400 | #999999 |
| Badge / tag | 0.75rem (12px) | 600 | varies |
| Meta / date | 0.75rem (12px) | 400 | #555555 |

---

## Spacing
Use Tailwind spacing scale. Key values:
- Page padding: `px-6` desktop, `px-4` mobile
- Section gap: `gap-8`
- Card padding: `p-4`
- Sidebar gap: `gap-6`

---

## Components

### Video Card (Default)
```
┌─────────────────────────┐
│                         │
│      THUMBNAIL          │  ← 16:9 aspect ratio, rounded-lg, object-cover
│                         │
├─────────────────────────┤
│ Video Title Here        │  ← text-white font-semibold, 2 lines max, truncate
│ [green badge] Tool Name │  ← tool badge
│ [yellow] Category  ▲ 42 │  ← category badge + teal vote count
└─────────────────────────┘
```
- Background: `bg-dark-surface`
- Border: `border border-dark-border`
- Hover: `hover:border-papaya-orange transition-colors`
- Border radius: `rounded-xl`
- Cursor: `cursor-pointer`

### Video Card (Ripe Pick Large)
Same as default but:
- Title font size larger: `text-xl font-bold`
- Thumbnail taller (more prominent)
- Pink "🍉 Ripe Pick" label overlaid top-left of thumbnail
- Subtle orange border: `border-papaya-orange/30`

### Video Card (Ripe Pick Small)
Same as default with:
- Pink "Ripe Pick" label overlaid
- No size changes

### Badge / Tag
```tsx
// Tool badge (Subtle Cool/Green)
<span className="bg-white/5 text-white/50 border border-papaya-green/20 text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full transition-all">
  Kling
</span>

// Category badge (Subtle Warm/Yellow)
<span className="bg-white/5 text-white/50 border border-papaya-yellow/20 text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full transition-all">
  Cinematic
</span>

// Platform badge (muted)
<span className="bg-white/10 text-white/60 text-xs font-semibold px-2 py-0.5 rounded-full">
  YouTube
</span>
```

### Vote Button
```tsx
// Default state
<button className="flex items-center gap-2 bg-dark-surface border border-dark-border hover:border-papaya-teal px-4 py-2 rounded-full transition-all">
  <span className="text-lg">▲</span>
  <span className="text-papaya-teal font-bold text-lg">42</span>
</button>

// Voted state
<button className="flex items-center gap-2 bg-papaya-teal/20 border border-papaya-teal px-4 py-2 rounded-full">
  <span className="text-lg text-papaya-teal">▲</span>
  <span className="text-papaya-teal font-bold text-lg">43</span>
</button>
```

### Primary Button (CTA)
```tsx
<button className="bg-papaya-orange hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-full transition-colors">
  Submit Your Video
</button>
```

### Sidebar Section
```tsx
<div className="bg-dark-surface border border-dark-border rounded-xl p-4">
  <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
    Section Title
  </h3>
  {/* content */}
</div>
```

### Form Input
```tsx
<input className="w-full bg-dark-elevated border border-dark-border text-white placeholder-text-secondary rounded-lg px-4 py-3 focus:outline-none focus:border-papaya-orange transition-colors" />
```

### Platform Selector Card (Submit Step 1)
```tsx
<button className="flex flex-col items-center gap-2 bg-dark-surface border-2 border-dark-border hover:border-papaya-orange rounded-xl p-6 transition-all">
  {/* Platform logo */}
  <span className="text-white font-semibold">YouTube</span>
</button>

// Selected state: border-papaya-orange bg-papaya-orange/10
```

---

## Layout

### Global Layout
```
┌─────────────────────────────────────────┐
│              HEADER (nav)               │
├─────────────────────────────────────────┤
│                                         │
│   SIDEBAR (20%)  │   MAIN CONTENT (80%) |
│                  |                      │
│                  |                      │
├─────────────────────────────────────────┤
│                 FOOTER                  │
└─────────────────────────────────────────┘
```

### Header
- Background: `#111111` with subtle bottom border
- Left: Papaya logo (orange) + wordmark
- Right: "Submit a Video" orange button
- Sticky top

### Footer
- Minimal — dark background, muted text
- Links: Home, Submit, About
- Copyright line
- "Partner with Papaya" link

---

## Responsive Breakpoints
- Mobile: < 768px — single column, no sidebar (sidebar content moves below feed)
- Tablet: 768px–1024px — 2 column grid, sidebar collapsed
- Desktop: > 1024px — 3 column grid, full sidebar

---

## Motion & Interaction
- All hover transitions: `transition-all duration-150`
- Card hover: slight border color change + subtle scale `hover:scale-[1.01]`
- Button clicks: brief scale down `active:scale-95`
- No heavy animations — keep it fast and snappy
- Loading states: skeleton screens using `bg-dark-elevated animate-pulse`

---

## Iconography
Use Lucide React icons throughout:
```
npm install lucide-react
```
Key icons:
- Vote: `ChevronUp` or `ArrowUp`
- External link: `ExternalLink`
- Submit: `Plus`
- Admin: `Settings`
- Approve: `Check`
- Reject: `X`
- Platform indicators: use platform logos as SVGs
