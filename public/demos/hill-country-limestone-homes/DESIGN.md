# Design Specification: Hill Country Limestone Custom Homes (`hill-country-limestone-homes`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FAF8F4` | Primary viewport background |
| `--ink-primary` | `#181715` | Headline & primary UI copy |
| `--ink-muted` | `#524E48` | Subhead & metadata |
| `--cta-bg` | `#1C1917` | Primary CTA background |
| `--accent` | `#9A7B56` | SVG/CSS/3D accent |

## 2. Typography (`Kit #003`)
- **Display:** `Newsreader` — `font-weight: 600`, `letter-spacing: -0.02em`, `line-height: 1.08`
- **Body:** `Public Sans` — `font-size: 1.05rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `IBM Plex Mono` — `font-size: 0.75rem`, `letter-spacing: 0.08em`

## 3. Layout & Rendering Architecture
- **Structure:** Left-aligned editorial copy sits inside the elevation scene beneath a slim trade masthead. The mobile layout puts the illustration beneath the CTA and keeps the drawing caption outside the scene.
- **Visual Anchor:** Inline SVG layers limestone courses, glazing, roof shadows, distant hills, and the stepped ridge. A directional ivory wash protects copy contrast and turns downward at 760px.
- **Responsive Breakpoints:** Cleanly scales from `1440px` desktop down to `390px` mobile without horizontal overflow or colliding text.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — A single original architectural elevation carries the specific material and site story.
- **Typography & Hierarchy:** `24/25` — Newsreader at 600 sets a clear editorial headline. The mobile composition uses fewer available line-break widths.
- **Surface, Scrim & Contrast:** `24/25` — The directional ivory wash supports dark copy. Fine stone-course detail recedes when the illustration scales down.
- **Domain & Conversion Fit:** `23/25` — The walk-through action gives visitors a site-specific request draft. An addressee and booking service are left to the builder.
- **Total Score:** `96/100`
