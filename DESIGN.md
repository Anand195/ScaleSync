---
name: ScaleSync
description: Practical AI-skills courses for engineering students and working professionals
colors:
  navy: "#1b2a38"
  navy-deep: "#0f1c27"
  navy-raised: "#223345"
  orange: "#f37021"
  orange-dim: "#c8591a"
  border: "#2d3f52"
  border-strong: "#3a4e63"
  ink: "#f8fafc"
  muted: "#9fb0c3"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, system-ui, sans-serif"
    fontWeight: 900
    letterSpacing: "-0.02em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  card:
    backgroundColor: "{colors.navy-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: ScaleSync

## Overview

**Creative North Star: "The Ops Terminal"**

ScaleSync inherits ScaleYukti's existing dark-navy, single-orange-accent
language (already established across the agency's document library and the
original lead-generation site) rather than introducing a new identity. The
system reads as a calm, well-run operations tool: dark ground, one accent
used with intent, information organized as lists and syllabi rather than
decorative tiles. It favors legibility and scanability — this is a product
people use to get through a curriculum, not a campaign landing page — while
still allowing the marketing surfaces (home, course pages) a warmer,
higher-contrast register than the in-app dashboard/admin screens.

No system-generated illustration, no stock photography, no gradient
treatments. Icons are drawn (Lucide), never emoji.

**Key Characteristics:**
- Dark navy ground at all times; no light mode.
- One accent color (orange), spent deliberately: primary actions, active
  nav states, focus rings, the logo mark.
- Content organized as bordered lists/rows more often than card grids.
- System-native sans-serif throughout; no imported display face.

## Colors

Restrained strategy: a dark neutral ground carries the surface, with orange
as the single saturated accent.

### Primary
- **Signal Orange** (`#f37021`): the one accent. Primary button fills, active
  nav/tab states, the logo mark, focus rings, icons that need to draw the
  eye. Used sparingly — never as a background field larger than a button or
  small icon.

### Neutral
- **Deep Navy** (`#0f1c27`): header/footer background, and the split-panel
  brand side of auth screens.
- **Base Navy** (`#1b2a38`): the default page background (`color-scheme: dark`).
- **Raised Navy** (`#223345`): card and panel surfaces that sit above the
  page background (dashboard "continue learning" card, admin stat blocks,
  the curriculum-preview widget).
- **Ink** (`#f8fafc`): primary text.
- **Muted** (`#9fb0c3`): secondary text, metadata, timestamps. Contrast-
  checked at 6.6:1 against base navy and 5.8:1 against raised navy.
- **Border** (`#2d3f52`) / **Border Strong** (`#3a4e63`): hairline dividers
  and input/button borders, respectively.

### Named Rules
**The One Accent Rule.** Orange never fills a region larger than a button,
badge outline, or icon. If a section needs visual weight, use a border or
raised-navy panel, not more orange.

## Typography

**Display Font:** system sans (`-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, system-ui, sans-serif`)
**Body Font:** the same stack

**Character:** One honest system stack for everything — this is the
typographic choice already made across every ScaleYukti/ScaleSync document
that predates this app; introducing a display webfont here would be a new
identity decision this project hasn't earned. Weight and size carry the
hierarchy instead of a second face.

### Hierarchy
- **Display** (font-black / 900, `text-4xl`–`text-5xl`, tracking `-0.02em`): hero
  headline only (home page).
- **Headline** (font-bold / 700, `text-2xl`–`text-3xl`): page titles (Courses,
  Dashboard, course detail).
- **Title** (font-semibold / 600, `text-lg`–`text-xl`): card/section titles.
- **Body** (font-normal / 400, `text-sm`–`text-base`): copy, max-width tuned per
  surface (course lesson body caps at `65ch`).
- **Label** (font-semibold / 600, `text-xs`, tracking wide, uppercase): badges
  and standalone section labels like "SYLLABUS", "RECENT ENROLLMENTS" — never
  used as a decorative kicker/eyebrow directly above a heading.

## Layout

Single-column content capped at `max-w-3xl` (forms, course detail, dashboard)
or `max-w-5xl` (catalog list, learn player, admin). The learn player and
admin console use a fixed-width sidebar (`260px` / `200px`) plus a fluid
content column on `md:` and up, collapsing to a single stacked column below
that. The home page hero is the one two-column asymmetric layout
(`1.1fr 1fr`), also collapsing to one column on mobile.

Spacing rhythm: section padding is `py-16`–`py-28` depending on how much a
section needs to breathe; card/panel internal padding is `p-6`–`p-8`.
Headings always carry more space above them than below.

## Elevation & Depth

Flat by design — no box-shadows anywhere in the system. Depth is conveyed by
a lightness step between three navy tones (base → raised → deep) plus a
1px border, never both a border and a shadow on the same element.

### Named Rules
**The Flat Rule.** No `box-shadow`. A raised surface is `bg-brand-navy-raised`
with a `border-brand-border` hairline, never a shadow.

## Shapes

Cards and panels: `16px` radius (`rounded-2xl`). Buttons and form fields:
`8px` radius (`rounded-lg`). Badges: `6px` radius (`rounded-md`) — deliberately
not a pill, to keep them reading as tags rather than status chips. No
circular avatars or pill buttons anywhere in the system.

## Components

### Buttons
- **Shape:** `8px` radius.
- **Primary:** solid `orange` fill with **navy-deep text** (not white — white
  on this orange is ~2.9:1 and fails WCAG AA; navy-deep on orange is 5.9:1).
  Hover is `brightness-90` on the same fill, never a color swap.
- **Secondary:** transparent with a `border-strong` outline; hover swaps
  border and text to orange.
- **Ghost:** muted text, hover to ink. Used for low-emphasis actions (sign
  out).
- All variants show a `Loader2` spin icon when `pending`, and use the
  standard `disabled:opacity-50` for the disabled state.

### Cards / Containers
- **Corner Style:** `16px`.
- **Background:** `navy-raised`.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** `1px solid border` (or `border-strong` on emphasis, e.g. the
  dashboard "continue learning" panel).
- **Internal Padding:** `24px`.

### Inputs / Fields
- **Style:** `navy-deep` background, `border-strong` outline, `8px` radius.
- **Focus:** border becomes `orange`; the global focus-visible ring (also
  orange, 2px, 2px offset) applies on top for keyboard users.
- **Error:** inline red-400 text with an alert icon below the field, not a
  red border on the input itself.

### Navigation
- Sticky top header, `navy-deep` at 95% opacity with backdrop blur.
- Desktop (`sm:` and up): inline text links, muted by default, ink on hover;
  the one filled button ("Get started") for the primary conversion action.
- Mobile: a single hamburger toggle: the inline nav disappears entirely
  below `sm:` rather than wrapping or shrinking, and a full-width dropdown
  panel repeats the same links stacked vertically.
- Active section (Admin sidebar, learn-page lesson list): orange text on a
  10%-opacity orange fill, never a left border stripe.

### Curriculum Preview (signature component)
The one recurring custom pattern: a vertical connected-dot timeline (used on
the home hero and the auth split-panel) showing a sample module → module →
project → certificate path. Reused verbatim rather than re-derived per
surface — it's the system's answer to "prove the product," not a generic
feature-card list.

## Do's and Don'ts

### Do:
- **Do** keep orange to buttons, active states, icons, and the logo mark —
  never a full-width background band.
- **Do** use bordered list rows (divide-y) for any collection of similarly-
  shaped items (courses, enrollments) before reaching for a card grid.
- **Do** theme browser chrome that ships with the page: selection color,
  focus rings, scrollbar, caret — all pull from the orange/navy palette
  already (`app/globals.css`).
- **Do** run real accessibility contrast checks on any new color pairing
  before shipping it; the primary button's original white-on-orange text
  was a 2.9:1 failure caught only by calculating it, not by eye.

### Don't:
- **Don't** introduce a second (display) font. The system font stack is a
  deliberate inheritance from ScaleYukti's existing documents, not a gap to
  fill.
- **Don't** use emoji as icons or logo marks. Lucide (or an authored SVG in
  its stroke style) only.
- **Don't** add a kicker/eyebrow label above a heading. Section labels
  ("SYLLABUS", "RECENT ENROLLMENTS") sit as standalone small-caps headers,
  never paired with a bigger heading directly under them.
- **Don't** add drop shadows to cards or buttons. Depth comes from the
  three-step navy lightness ramp plus a hairline border only.
