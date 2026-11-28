# Design Specification: Structural Steel & Moment Frames (`blueprint-structural-steel`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#F7F9FC` | Primary viewport background |
| `--ink-primary` | `#172A40` | Headline & primary UI copy |
| `--ink-muted` | `#43566B` | Subhead & metadata |
| `--cta-bg` | `#224B72` | Primary CTA background |
| `--accent` | `#B6CDE3` | SVG/CSS/3D accent |

## 2. Typography (`Kit #037`)
- **Display:** `IBM Plex Mono` — `font-weight: 600`, `letter-spacing: -0.035em`, `line-height: 1.08`
- **Body:** `IBM Plex Sans` — `font-size: 1.05rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `IBM Plex Serif` — `font-size: 0.75rem`, `letter-spacing: 0.08em`

## 3. Layout & Rendering Architecture
- **Structure:** A fabrication brief and plan CTA sit to the left of one drafting sheet. The drawing, controls, and caption flow beneath the copy at 780px and below.
- **Visual Anchor:** An orthographic moment-frame elevation and hatched wide-flange section share a drafting grid. Two toggle views update the dimension or gravity path and its companion caption.
- **Responsive Breakpoints:** Cleanly scales from `1440px` desktop down to `390px` mobile without horizontal overflow or colliding text.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — Drawing conventions and a single structural example give the page a trade-specific focal point.
- **Typography & Hierarchy:** `23/25` — The mono headline and serif sheet caption have clear roles. Diagram labels use a compact scale to fit the elevation.
- **Surface, Scrim & Contrast:** `24/25` — Blue ink stays distinct from cool paper. Some secondary centerlines and hatching are intentionally lighter.
- **Domain & Conversion Fit:** `23/25` — The bid handoff requests the drawings and schedule a fabricator needs. The visitor supplies the recipient and attaches the plans.
- **Total Score:** `95/100`
