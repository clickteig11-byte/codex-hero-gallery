# Design Specification: Pure White SVG Ribbon (`pure-white-svg-ribbon`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FFFFFF` | Primary viewport background |
| `--ink-primary` | `#141414` | Headline & primary UI copy |
| `--ink-muted` | `#5A5A5E` | Subhead & metadata |
| `--cta-bg` | `#0D0D0D` | Primary pill CTA background |
| `--accent` | `#D9D2FF` | SVG or CSS accent |

## 2. Typography (`Kit #002`)
- **Display:** `Fraunces` — `font-weight: 550`, `letter-spacing: -0.025em`, `line-height: 1.08`
- **Body:** `DM Sans` — `font-size: 1.05rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `DM Mono` — `font-size: 0.75rem`, `letter-spacing: 0.08em`

## 3. Layout & Rendering Architecture
- **Structure:** Two intentional headline lines and a short subhead sit above two side-by-side pill actions. The center column reserves the lower third for the ribbons.
- **Visual Anchor:** Three overlapping inline cubic Bézier ribbons use #D9D2FF, #C9EEFF, and #E0F7F4 washes. Each translucent path adds color at the crossings.
- **Responsive Breakpoints:** Fluid type keeps both headline lines within the mobile column, while compact button padding keeps the actions side by side. The SVG resizes with the full-width hero.
- **Interaction** The solid action opens an editable outline exercise. The hairline action opens a worked outline about the last bus home.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — The only ornament is the three-path ribbon composition.
- **Typography & Hierarchy:** `25/25` — The deliberate line break and italic second line create an editorial cadence.
- **Surface, Scrim & Contrast:** `23/25` — Both actions sit on white. The pale border relies on the secondary label to carry its affordance.
- **Domain & Conversion Fit:** `23/25` — The outline and worked example make the product tangible. The outline lasts for the current page visit.
- **Total Score:** `96/100`
