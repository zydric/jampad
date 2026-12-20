# JamPad — Design System & Creative Direction

## Creative Direction Lock

1. **Physical Scene:** A guitarist, drummer, or bandleader checking gig openings and audition messages at 10:30 PM after rehearsal—laptop or phone open beside an amp, pedalboard, or audio interface in a dimly lit room—scanning for open chairs, gear/genre fit, and application status without squinting into a harsh white screen or wading through neon-club clichés.
2. **Surface Strategy:** ~85% calm Matte Graphite (`#0C0D10`) and Elevated Charcoal (`#14161A`) surfaces with subtle top tungsten lamp falloff (`rgba(245, 165, 36, 0.055)`). Depth is carried by crisp `1px` structural hairlines (`rgba(255, 255, 255, 0.08)`) and a subtle top specular lip (`inset 0 1px 0 rgba(255, 255, 255, 0.06)`).
3. **Accent Discipline:** **Studio Amber (`#F5A524`)** is reserved exclusively for primary CTAs (with `#0C0D10` dark graphite ink for 9.8:1 AAA contrast), focus rings, active filter/chip outlines, and the lit top-right pad in the JamPad emblem.
4. **Navigation Shell:** Centered floating **Smoked Liquid Glass Pill Dock** (`rgba(20, 22, 26, 0.78)` + `backdrop-filter: blur(18px) saturate(160%)`) with clean segmented navigation pills and zero heavy full-width headers.
5. **Anti-Slop Bans:** No `#000000` pitch black, no neon purple/magenta/cyan glows, no animated equalizer bars, no stock concert background photos, no `background-clip: text` gradient headlines, no card-inside-card nesting, no `border-left: 4px` accent stripes, and no `32px+` over-rounded panels.

---

## Brand Kit (`static/brand/`)

**Name:** JamPad  
**Tagline:** *Find your players. Lock in the set.*  
**Mark:** 2×2 tactile hardware jam-pad squircle — 3 matte graphite pads (`#262932`) + 1 glowing Studio Amber pad (`#F5A524`) in the top-right slot representing an open chair in a 4-piece band.

| Asset | Path | Usage |
| :--- | :--- | :--- |
| Color Mark | `static/brand/jampad-mark-color.svg` | Floating navbar (`28×28`), landing hero (`48×48`), auth emblem (`56×56`) |
| Mono Mark | `static/brand/jampad-mark-mono.svg` | Empty states, quiet footer, transactional emails (`currentColor`) |
| Favicon SVG | `static/brand/favicon.svg` | Browser tab vector icon |
| Favicon PNG | `static/brand/favicon-32.png` | 32×32 PNG fallback |
| Touch Icon | `static/brand/apple-touch-icon.png` | 180×180 iOS/mobile home screen icon |

---

## Color & Surface Tokens (`static/css/input.css`)

| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#0C0D10` | Deep matte graphite base canvas |
| `--bg-surface` | `#14161A` | Primary cards, feed rows, auth card, dossier panel |
| `--bg-surface-elevated` | `#1A1D23` | Hover surfaces, active segmented pill, chip fills |
| `--bg-well` | `#0F1115` | Form inputs, textareas, recessed cover-message wells |
| `--glass-bg` | `rgba(20, 22, 26, 0.78)` | Floating Smoked Liquid Glass pill dock |
| `--glass-bg-strong` | `rgba(24, 27, 32, 0.92)` | Native `<dialog>` modals & mobile menu sheet |
| `--text-primary` | `#F4F4F6` | Tier 1: Display titles, gig titles, primary labels (~16.2:1) |
| `--text-secondary` | `#A6AAB4` | Tier 2: Descriptions, band names, nav links (~7.4:1) |
| `--text-muted` | `#7A7F8C` | Tier 3: Timestamps, counts, placeholders (~4.8:1 AA) |
| `--border-hairline` | `rgba(255, 255, 255, 0.08)` | Structural 1px borders & dividers |
| `--border-strong` | `rgba(255, 255, 255, 0.16)` | Interactive hover borders & focus edges |
| `--accent` | `#F5A524` | Studio Amber primary accent |
| `--accent-hover` | `#E59414` | Studio Amber hover |
| `--accent-ink` | `#0C0D10` | Graphite ink on solid amber buttons (9.8:1 AAA) |
| `--accent-soft` | `rgba(245, 165, 36, 0.12)` | Soft amber wash for active pills & selected chips |
| `--accent-border` | `rgba(245, 165, 36, 0.38)` | Active filter / selected chip outline |

### Semantic Status Ramp
- **Accepted:** Dot `#34D399` · Bg `rgba(52, 211, 153, 0.12)` · Ink `#6EE7B7`
- **Pending Review:** Dot `#F5A524` · Bg `rgba(245, 165, 36, 0.12)` · Ink `#FCD34D`
- **Rejected / Destructive:** Dot `#F87171` · Bg `rgba(248, 113, 113, 0.12)` · Ink `#FCA5A5`

---

## Typography, Radii & Motion

- **Font:** `Plus Jakarta Sans` with `Inter`, `system-ui`, `-apple-system`, `sans-serif` fallback.
- **Numbers:** `font-variant-numeric: tabular-nums` on all counts, dates, and tab badges.
- **Concentric Radii:** `20px` major studio panels, `16px` feed cards, `10px` inputs & secondary buttons, `999px` floating dock / primary pill CTAs / status pills.
- **Motion:** `--ease-studio: cubic-bezier(0.22, 1, 0.36, 1)` (`150ms–220ms`), `.pressable` (`scale(0.97)` on active), full `prefers-reduced-motion: reduce` support.
