# Sales Assistant — Design System

This file is the design system for **Sales Assistant**, an AI-assisted calendar, CRM, and meeting-preparation tool for sales managers. It governs **every screen** of the product, not just the calendar. The calendar is the canonical reference for tone, density, and component vocabulary; replicate its language on every other surface.

When this document and any earlier design notes (including the previous calendar-only README) conflict, this file wins. The earlier README mis-described the sidebar as a 64 px icon rail and put the user avatar in the sidebar bottom; both are wrong. The corrections are in §6.

---

## 1. Aesthetic family

The product is a deliberate remix of two named families. Anchor to both. Drift toward neither.

- **Editorial Minimalism** — Linear, Stripe, Vercel, Mintlify. Source the *typography discipline*, *information density*, *hairline rigor*, *zinc-on-white surface logic*. This is the bones.
- **Warm Scheduling** — Cal.com, Notion Calendar, Cron. Source the *pill geometry*, *pastel state chips*, *cyan-as-primary*, *orange-as-secondary accent*, the *warmth* that keeps a dense operational product from feeling industrial. This is the skin.

The mix is **"Linear's rigor wearing Cal.com's warmth."** If a generation reads like Linear without warmth, it's missing the pastels and pills. If it reads like Cal.com without rigor, it's missing the hairlines and density. Both must be present on every screen.

---

## 2. Anti-slop directive

<frontend_aesthetics>
You tend to converge toward generic, "on distribution" outputs. In frontend design, this creates what users call the "AI slop" aesthetic. Avoid this. Make a distinctive product UI inside the rails this document defines.

**Typography.** Use Nunito (chrome, headings) and Nunito Sans (event tiles, table-row content). Both load via Google Fonts. Do not substitute. Specifically do not use Inter, Roboto, Arial, system-ui, or Space Grotesk — those are the fonts every AI design tool falls back to.

**Color & Theme.** Commit to the palette in §4. Do not invent new tokens. The product is dominantly zinc-and-white chrome with sharp cyan accents and a single orange secondary. Do not use purple or indigo. Do not use rainbow pastel accents. Do not put gradients on chrome.

**Motion.** Minimal. Color-only state transitions at 100–150 ms ease-out. No entrance animations, no spring physics, no staggered reveals. Sales managers scan dozens of records at once; motion is a tax.

**Backgrounds.** Flat. White, zinc-100, and the cyan-50 "this week" tint are the only allowed surfaces. No gradient meshes, no animated blobs, no glassmorphism, no frosted surfaces, no geometric patterns, no marketing hero washes.

**Avoid generic AI-generated aesthetics in this product:**
- Inter / Roboto / Arial / system-ui / Space Grotesk
- Purple or indigo gradients on white
- Centered marketing hero patterns (this is an app, not a landing page)
- Three-up feature cards
- Generic shadcn-default cards or Tailwind-default `rounded-xl` buttons
- Frosted glass / `backdrop-filter`
- Soft-futurism, glassmorphism, rainbow accents
- Lift / scale / bounce micro-interactions on hover
- Gradient borders, gradient text, gradient anything

Interpret creatively only **inside the rails**. The chrome is fixed: sidebar, header, surface logic, color tokens, typography, geometry. Composition inside cards and within the data layout is where creativity belongs.
</frontend_aesthetics>

---

## 3. Domain vocabulary (one canonical mapping)

The product has been visually inconsistent partly because the underlying domain model wasn't named explicitly. It is named here. Use these exact terms in UI copy and in chip labels. Do not introduce synonyms ("Planning" instead of "Planned", "Debriefed" instead of "Debrief", etc.).

### Visit lifecycle

Every Visit moves through five stages, in order:

1. **Planned** — visit scheduled, nothing run yet.
2. **Pre-Call** — pre-meeting AI call queued or completed.
3. **Meeting** — agent currently in the meeting, or in its scheduled window.
4. **Post-Call** — post-meeting AI call queued or completed.
5. **Complete** — debrief synced to CRM, lifecycle closed.

A terminal alternate, **Cancelled**, can replace any stage.

### Visit status (chip in lists and cards)

| Lifecycle position | Chip label | Chip variant |
|---|---|---|
| Stage 1 current | `Planned` | cream |
| Stage 2 current | `Pre-Call` | cyan |
| Stage 3 current | `Active` | cyan filled (the only "live now" treatment) |
| Stage 4 current | `Debrief` | cream |
| Stage 5 reached | `Complete` | green |
| Cancelled at any stage | `Cancelled` | rose |

### Call status (calls belong to Visits)

Each call has a `phase` (`Pre` or `Post`) and a `status`:

- `Scheduled` — queued, not yet run. (cream)
- `Active` — running now. (cyan filled)
- `Completed` — finished, transcript and summary available. (green)
- `No Answer` — placed, no connection. (cream + warning glyph)
- `Failed` — technical failure. (rose)

### Methodology

Sales frameworks. Pre-loaded: **Challenger Sale**, **MEDDIC**, **SPIN Selling**, **Solution Sell**. One is `Default`; others are `Active` or `Inactive`.

### Roles

- **Manager** — the primary user. Sees all agents, visits, and clients. Reviews summaries, edits prompts, handles exceptions.
- **Agent** — a sales rep represented in the system. Has a methodology, a phone number, and a visit calendar.
- **Client** — a customer organization. Has industry, intel sources (AI summary / CRM), domain, last-synced timestamp.

### Time and title formats

- Time ranges: 24-hour, `HH:MM–HH:MM` with an en-dash and **no spaces** around the dash (`09:00–10:00`). Never `9am`. Never with `-`.
- Visit titles: `Account – Stage` with em-dash (`Acme Corporation – Q3 Planning`).

---

## 4. Color tokens

```css
:root {
  /* Zinc — chrome */
  --zinc-50:  rgb(250, 250, 250);
  --zinc-100: rgb(244, 244, 245);   /* canvas */
  --zinc-200: rgb(228, 228, 231);   /* faintest hairline */
  --zinc-300: rgb(212, 212, 216);   /* default hairline */
  --zinc-400: rgb(161, 161, 170);
  --zinc-500: rgb(113, 113, 122);   /* fg-muted */
  --zinc-700: rgb(63, 63, 70);      /* fg */
  --zinc-900: rgb(24, 24, 27);
  --zinc-950: rgb(9, 9, 11);        /* fg-strong, active pill fill */

  /* Cyan — primary */
  --cyan-50:  rgb(236, 254, 255);   /* "this week" row tint */
  --cyan-100: rgb(207, 250, 254);   /* event chip fill, "current" */
  --cyan-500: rgb(0, 184, 219);     /* primary CTA, "today" mini-cal dot */
  --cyan-600: rgb(8, 145, 178);     /* primary CTA hover */

  /* Orange — secondary accent (use sparingly) */
  --orange-100: rgb(255, 237, 213);
  --orange-500: rgb(255, 105, 0);   /* today indicator, Cancelled filter */

  /* Pastel state chips */
  --green-100: rgb(220, 252, 231);
  --green-700: rgb(21, 128, 61);
  --rose-100:  rgb(255, 228, 230);
  --rose-700:  rgb(190, 18, 60);
  --amber-100: rgb(254, 243, 199);  /* cream */
  --amber-800: rgb(146, 64, 14);

  /* Semantic */
  --fg-strong: var(--zinc-950);
  --fg:        var(--zinc-700);
  --fg-muted:  var(--zinc-500);
  --fg-faint:  var(--zinc-400);

  --bg-canvas: var(--zinc-100);
  --bg-card:   #ffffff;
  --bg-tint:   var(--cyan-50);

  --border-hairline: var(--zinc-200);
  --border-default:  var(--zinc-300);
  --border-strong:   var(--zinc-950);

  --r-tile: 4px;
  --r-md:   8px;
  --r-card: 16px;
  --r-pill: 9999px;

  --shadow-tile:  0 0.5px 1.5px rgba(0,0,0,0.20);
  --shadow-card:  0 1px 4px rgba(0,0,0,0.10);
  --shadow-popup: 0 12px 24px rgba(0,0,0,0.10);
}
```

**Color rules.**
- The active navigation row, the active filter tab, and the active view-toggle option all use the **same** treatment: `--zinc-950` fill, white text and icon, full pill radius. This is the *single* "selected in chrome" semantic. Do not also use it for "completed step in a stepper" — that's a state, not a selection.
- Cyan is reserved for: primary CTA, the "today" mini-calendar dot, the current-stage stepper node, currently-running calls/visits ("Active"), and event chips for upcoming meetings.
- Orange is reserved for: the today date marker (filled circle behind the day numeral), the Cancelled filter pill when selected, and any "needs attention" alert.
- Pastel state chips (green / rose / cream) **never appear in chrome**. They only appear inside data: chips, dots, stepper nodes, summary outcome chips.

---

## 5. Typography

**Stack.**
- Chrome and headings: `"Nunito", system-ui` with weights 500 / 700 / 800.
- Event tiles, table-row body, prose: `"Nunito Sans", system-ui` with weights 600 / 700.
- Load both via Google Fonts. Do not fall back to Inter or system-ui silently — that's the slop default.

**Scale (px / line-height).**

| Token | Size | LH | Used for |
|---|---|---|---|
| display | 32 | 1.0 | Page title (`Dashboard`, `April 2026`) |
| h1 | 24 | 1.0 | Section / detail heading (`Acme Corporation`) |
| h2 | 20 | 1.1 | Card heading |
| body | 16 | 1.2 | Default body |
| body-sm | 14 | 1.2 | Table cells, dense rows |
| label | 12 | 1.0 | Form labels, secondary copy |
| meta | 10 | 1.0 | All-caps metadata (`MON 30`, `THIS WEEK`, `OVERVIEW`) |

Line-height **1.0** on chrome and tile content is intentional. This is a dense product.

**Casing.**
- Title Case for buttons, pills, page titles, chip labels: `Upcoming`, `New visit`, `Pipeline Review`.
- ALL CAPS with letter-spacing only for *meta* labels: `MON 30`, `THIS WEEK`, `OVERVIEW`, `MANAGE`, table column headers (`TIME`, `AGENT`, `CLIENT`).
- Sentence case for inline prose, summary text, and notes.
- Never all-caps for buttons or chips.

---

## 6. Layout & app shell

**Canvas.** 1440 px primary artboard. Mobile (~402 px) is secondary; do not invest layout effort there unless the screen prompt asks for it.

### 6.1 Sidebar (corrects the previous README)

- Fixed left, **264 px wide**, full white background, 1 px right hairline in `--border-hairline`.
- Top: a **wordmark block** — 36 px cyan rounded-square avatar with white "S," then `Sales Assistant` (Nunito 700, 16 px) over `Manager` (Nunito 500, 12 px, `--fg-muted`). Vertical stack on the right of the avatar.
- Sections: small all-caps `meta` labels with letter-spacing — `OVERVIEW` and `MANAGE` — used as group headers, 24 px top padding, 8 px bottom padding.
- **Nav row**: 40 px tall, 8 px horizontal padding, 12 px gap. Layout left-to-right: 24 px icon in a 32 px rounded-square slot, label (Nunito 700, 14 px), then optional **count badge** right-aligned (small `--zinc-950` filled pill, white text, 11 px label).
- **Active state**: the entire row becomes a pill — `--zinc-950` background, white icon, white label. Radius `--r-pill`. This is the strongest identity move in the product. Do not weaken it.
- **Hover state**: `--zinc-100` row background, no other change.
- Bottom of sidebar: a **Settings** row (icon + label) followed by an **admin block** — 32 px rounded-square cyan avatar with "A," then `admin` over `Logout` (Nunito 500, 12 px, `--fg-muted`).

### 6.2 Header (top of page content area)

The header is **two rows**. The earlier README described a single 64 + 72 px stack; the calendar shows two distinct rows.

- **Row 1 (top, ~64 px)** — page-utility row.
  - Left: optional view toggle (e.g. `Week | Day` pill group) and a small grid icon.
  - Center: optional date scrubber — left chevron, `This week` (or current range) label in a white pill with hairline border, right chevron. Each chevron is a 40 px circular icon button.
  - Right: profile menu — 36 px circular photo avatar, full name in Nunito 700 14 px, chevron-down 16 px. White background, hairline border, pill radius.

- **Row 2 (~72 px)** — page-action row.
  - Left: page title in `display` size (e.g. `April 2026`, `Dashboard`, `Visits`). For pages with a date pivot, the year is in lighter weight.
  - Center: status filter tabs as a pill group — `All`, `Upcoming`, `Completed`, `Cancelled` (or page-specific filters). Active tab is the black pill (see §6.1). Inactive tabs are plain dark-gray text.
  - Right: round search button (40 px, white, hairline border), then primary CTA pill (`+ New visit` / `+ New conversation` — see §7.1 for verbosity rule).

### 6.3 Content canvas

- Background: `--bg-canvas` (zinc-100).
- Cards sit on the canvas as white `--bg-card` surfaces with `--r-card` radius.
- Card padding: 16 px small, 24 px medium, 32 px hero.
- Card border: 1 px `--border-hairline` **OR** `--shadow-card`. Pick one per card class; do not use both.
- Vertical rhythm between cards: 16 px small, 24 px section break.

### 6.4 Density

This is a dense product. Default to compact. Tile height as low as 26 px for half-hour calendar slots; table row height 56 px; nav row height 40 px.

---

## 7. Components

### 7.1 Buttons

- **Primary**: cyan pill, white text, optional left-side `+` icon, `--shadow-card`. Hover darkens fill ~10 % via overlay. Label: Title Case, ~14 px Nunito 700.
- **Secondary**: white pill, `--border-default`, dark text, `--shadow-card`. Hover background → `--zinc-100`.
- **Tertiary / icon**: 40 × 40 white pill, hairline border, dark icon at 16 px.
- **Destructive**: rose-700 fill, white text, pill. Used only for deleting/cancelling.

**CTA verbosity rule.** Use `+ New` only on screens where the noun is unambiguous from the page itself (calendar). On every other page, use `+ New <noun>` (`+ New visit`, `+ New client`, `+ New methodology`, `+ New conversation`). Never `+ New chat` — say `+ New conversation`.

### 7.2 Pills, tabs, toggles

- **Filter tabs** (§6.2): pill group, active = black fill, inactive = transparent with `--fg-muted` text. The Cancelled tab when active turns `--orange-500` instead of black, to mirror the destructive intent. (This is the calendar-canonical choice; preserve it.)
- **View toggle** (Week / Day): pill group container in white with hairline; selected option is the black inner pill.
- **Segmented controls inside cards**: same pattern, smaller (32 px tall).

### 7.3 Status pill (the chip in lists/cards)

The single most-used data primitive. Use this exact spec everywhere status is shown:

- 24 px tall pill, 12 px label (Nunito 700), Title Case label.
- 6 px colored dot on the **left** before the label, **or** a 12 px glyph (check, ban) on the **right** after the label — choose one, not both.
- Variants: `cream` (Planned / Scheduled / Debrief), `cyan` (Pre-Call / current), `cyan-filled` (Active / live now — white text on cyan fill), `green` (Complete / Completed), `rose` (Cancelled / Failed), `cream + warning glyph` (No Answer).
- The "Active / live now" variant is the only one that uses *filled* cyan with white text. Everything else uses pastel-bg + dark-fg.

Do **not** invent new pill variants per-page. If a screen needs a status that isn't here, propose extending §7.3 — don't improvise.

### 7.4 Count badge

- Used on sidebar nav rows and conversation list items.
- 16–18 px tall pill, `--zinc-950` fill, white text, 11 px label, no border, no shadow.
- Right-aligned in its row.

### 7.5 Stat card (canonical, the only allowed variant)

The previous Dashboard generation used a 5-element card (label + chip + number + delta + sparkline) that read busy. The Visits page used a 2-element card (number + label) that read clean. The clean version is canonical.

**Spec.**
- White card, 16 px radius, hairline border, 24 px padding.
- Top: `meta` label (all-caps, 10 px, letter-spaced, `--fg-muted`).
- Bottom: number in `display` size (32 px Nunito 800), color either `--fg-strong` (default) or the chip color of the state it represents (e.g. green for "Complete," cyan for "Active").
- **Optional** small inline secondary value next to the number (`+6 wk`, `1/1`) at 14 px Nunito 600 in `--fg-muted`. Use only when the delta is part of the headline story.
- **Do not** add sparklines, progress bars, or right-side chips inside stat cards. KPIs with progress bars belong in the dedicated "This week" KPI card on the dashboard, not in the top stat row.

### 7.6 Visit lifecycle stepper

Horizontal node-and-line pattern on the Visit Single page. Five nodes connected by 1 px lines.

**Per-node spec.**
- 32 px circle.
- **Pending step** (not yet reached): white fill, `--border-default` 1 px ring, no glyph. Stage label below in `meta` size, `--fg-muted` color.
- **Completed step**: `--green-100` fill, 16 px `--green-700` check glyph centered. Stage label below in `meta` size, `--fg-strong` color, optional timestamp underneath in `--fg-muted`.
- **Current step**: `--cyan-500` filled circle, 16 px white indicator (check for completed-but-pending-debrief, dot for in-progress). Stage label below in Nunito 700 12 px, `--fg-strong`.
- **Cancelled step**: `--rose-100` fill, `--rose-700` ban glyph. Lifecycle truncates here.

The connecting line between two completed nodes is `--green-700` 1 px. Between completed and current, also `--green-700`. Between current and pending, `--border-default`. **Never** color the connector cyan.

This corrects the previous generation's choice to paint completed steps black. Black is the *selection* semantic, not a state semantic.

### 7.7 Agent readiness card (Dashboard)

The bar-stack innovation from the Claude Design generation is good. Lock it in.

- White card, 24 px padding, hairline border.
- Top row: 32 px avatar, agent name (h2), methodology label (`--fg-muted`), right-aligned **status pill** (Live = cyan filled, Idle = cream, Ready = green).
- Middle: bar-stack of 8 small rectangles (40 × 18 px each, 4 px gap), one per scheduled visit slot today. Bar color = visit status: `--cyan-100` upcoming, `--zinc-950` completed, `--zinc-200` empty/no slot, `--rose-100` cancelled.
- Bottom: 12 px label "Today" left, summary text right (e.g. `2 / 6 · 82% success`).

### 7.8 Recent summary card

The pastel outcome chips (`WIN SIGNAL`, `NEXT: PROPOSAL`) work and are on-brand. Define them as a component.

- Card row: 32 px avatar, `Agent name → Client` (right-pointing chevron between), 2-line summary text below.
- Outcome chips below the summary text. Each chip is the standard status-pill spec (§7.3) with a colored dot. Variants used here: `WIN SIGNAL` (green), `RISK: <noun>` (rose), `NEXT: <noun>` (cream). Do not invent new outcome variants per-summary; extend §7.3 if needed.

### 7.9 Table

- White card with hairline border, 16 px radius, no inner padding (rows fill edge-to-edge).
- Header row: 48 px tall, `meta` size column labels in `--fg-muted`, hairline bottom border.
- Body rows: 56 px tall, hairline bottom border, hover background `--zinc-50`.
- First column often has a meta secondary line under the primary value (`08:00–09:00` over `Pre-Call ✓ · Post-Call —`). Secondary line is `--fg-muted` 12 px.
- Status column always uses the §7.3 pill spec.

### 7.10 Empty states

`No events`, `No pre-meeting calls yet`, `No post-meeting calls yet`. Always centered in their container, `--fg-muted`, body-sm size, no illustration.

---

## 8. Surfaces, depth, elevation

Three named shadows; nothing else.

- `--shadow-tile` on event chips and small floating elements.
- `--shadow-card` on dropdowns, popovers, and the primary CTA.
- `--shadow-popup` on date pickers, modals, command palettes.

Borders are **always** 1 px. The only exceptions are the calendar's `4 px --zinc-950` popover border (kept for tradition) and the active nav pill (filled, no border). No 2 px borders, no double-stroke effects.

---

## 9. Motion

- State color transitions: 100–150 ms `ease-out`. Background fills, text colors, border colors only.
- Filter changes cross-fade tile opacity at 150 ms. No layout animation.
- No entrance animations on page load. No staggered reveals. No spring or bounce.
- Hover never changes scale, rotation, or position. Only color.

---

## 10. Iconography

Custom 24 × 24 SVGs, **filled** style, currentColor-driven. The set is sourced from Flaticon UIcons (filled-rounded family). Do not use stroke-only icons; do not use Lucide-default outlines (that's a slop tell).

Sized 12 / 16 / 20 px in product UI. 12 inside chips, 16 inside buttons and stepper nodes, 20 inside header round-buttons.

Available glyphs: `angle-down`, `angle-left`, `angle-right`, `caret-down`, `check`, `plus`, `cross`, `cross-small`, `ban`, `circle-empty`, `circle-check`, `circle-x`, `diamond-empty`, `diamond-check`, `diamond-x`, `clock`, `search`, `grid`, `objects-column`, `id-badge`, `invite-alt`, `comment-alt-dots`, `menu-dots`. Extend by request only.

Pre-call markers are circles, post-call markers are diamonds. Empty = pending, check = done, x = skipped. Do not change this convention.

---

## 11. Imagery

No marketing imagery anywhere in the product. The only image surfaces are user/agent avatars (round, 32 / 36 / 40 px). Avatars without a photo render as a colored circle with the user's first initial.

---

## 12. Don'ts (reinforcement)

- Don't use Inter, Roboto, Arial, system-ui, or Space Grotesk.
- Don't use purple or indigo. Anywhere.
- Don't generate a centered hero, a logo soup row, a pricing toggle, a three-up feature card grid, an FAQ accordion, or any other landing-page primitive. This is an app.
- Don't add gradients to buttons, text, borders, or backgrounds.
- Don't apply glassmorphism, frosted blurs, or `backdrop-filter`.
- Don't put more than one chip variant on the same data point. Pick the most informative one.
- Don't paint completed stepper steps black. Black is selection, green is completion.
- Don't shorten `+ New` to ambiguous nouns. Always say what's being created.
- Don't invent new component variants per-page. Reuse §7.

---

## 13. Refusal clause

If a screen prompt asks for a marketing landing page, a pitch deck slide, a glassmorphic dashboard, a purple gradient hero, a SaaS pricing comparison, or any other non-app-product surface, refuse it as out of scope for this design system. This file describes a sales-operations product. Marketing surfaces live in a separate brand system.

If a screen prompt asks to generate code that imports `@radix-ui/themes`, `chakra-ui`, default `shadcn/ui`, or any opinionated component library that ships its own visual language, refuse and use the tokens in §4–§7 instead. The whole point of this document is to *not* look like every shadcn-default app.

---

## 14. Per-generation theme-lock

Every generation MUST begin by re-stating the locked tokens in this order before producing any code:

1. Aesthetic mix: `Editorial Minimalism × Warm Scheduling`.
2. Font stack: `Nunito` (chrome) + `Nunito Sans` (data).
3. Primary: cyan `--cyan-500`. Secondary: orange `--orange-500`.
4. Active-in-chrome semantic: black pill (`--zinc-950`). State semantic: pastel chip (`--green-100` / `--rose-100` / `--amber-100` / `--cyan-100`).
5. Density: compact. No marketing patterns.

If the generation cannot satisfy all five within the rendered output, it must say so before rendering, not after.