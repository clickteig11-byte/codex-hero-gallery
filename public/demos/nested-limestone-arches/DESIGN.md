# Design Specification: Nested Limestone Arches (`nested-limestone-arches`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FAF8F4` | Primary viewport background |
| `--ink-primary` | `#2C251D` | Headline & primary UI copy |
| `--ink-muted` | `#615447` | Subhead & metadata |
| `--cta-bg` | `#594A37` | Primary pill CTA background |
| `--accent` | `#957754` | SVG/CSS/3D accent |

## 2. Typography (`Kit #084`)
- **Display:** `Castoro Titling` — `font-weight: 400`, `letter-spacing: -0.032em`, `line-height: 1.08`
- **Body:** `Castoro` — `font-size: 1rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `IBM Plex Mono` — `font-size: 0.72rem`, `letter-spacing: 0.045em`

## 3. Layout & Rendering Architecture
- **Structure:** Fieldstone Atelier keeps the daylight study on the right while the left column moves through stonework, profiles, and project enquiries. From 700px down, the sticky study and sun control sit above the copy.
- **Visual Anchor:** Three beveled limestone surrounds gain depth from nested reveals and shadows that change with a sun-elevation slider. A layered SVG illustration and movable shadow cover the WebGL fallback.
- **Responsive Breakpoints:** The layout targets `1440px` desktop and `390px` mobile using fluid widths and wrapping controls. Viewport rendering was reviewed through source only.

## 4. Hero Copy
- **Headline:** "Limestone in daylight."
- **Subhead:** "Carved limestone surrounds and passageways for residential and civic projects."
- **Primary CTA:** "Request a stone study"

## 5. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — The geometry and moving daylight are specific to the workshop’s stonework.
- **Typography & Hierarchy:** `23/25` — Castoro Titling distinguishes the editorial heading. Its caps need more wrapping space on mobile.
- **Surface, Scrim & Contrast:** `24/25` — Strong foreground ink preserves reading contrast. Small reveal details lose definition in the compact view.
- **Domain & Conversion Fit:** `22/25` — The enquiry specifies what the workshop needs to begin. The example email address requires a live inbox.
- **Total Score:** `94/100`
