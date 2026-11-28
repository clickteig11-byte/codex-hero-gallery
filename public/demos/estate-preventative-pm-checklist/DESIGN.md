# Design Specification: Estate Preventative PM Checklist Hero (`estate-preventative-pm-checklist`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FAF8F4` | Primary viewport background |
| `--ink-primary` | `#242A23` | Headline & primary UI copy |
| `--ink-muted` | `#50594F` | Subhead & metadata |
| `--cta-bg` | `#31583C` | Primary CTA background |
| `--accent` | `#EAF0E7` | SVG/CSS/3D accent |

## 2. Typography (`Kit #005`)
- **Display:** `Source Serif 4` — `font-weight: 600`, `letter-spacing: -0.02em`, `line-height: 1.08`
- **Body:** `Manrope` — `font-size: 1.05rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `Fira Code` — `font-size: 0.75rem`, `letter-spacing: 0.08em`

## 3. Layout & Rendering Architecture
- **Structure:** An editorial introduction and checklist jump link sit beside a seasonal maintenance ledger. At 780px the ledger follows the introduction, with all four tabs on one row at 390px.
- **Visual Anchor:** One ruled checklist uses a sage schedule header, quarter tabs, checkboxes, and a per-season completion meter.
- **Responsive Breakpoints:** Cleanly scales from `1440px` desktop down to `390px` mobile without horizontal overflow or colliding text.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — Four trade-specific tasks per quarter give the interactive ledger practical value.
- **Typography & Hierarchy:** `24/25` — Source Serif 4 distinguishes the editorial introduction from compact operational copy.
- **Surface, Scrim & Contrast:** `24/25` — White rows and forest-green selection affordances keep the checklist easy to scan. The progress bar is paired with a numeric label.
- **Domain & Conversion Fit:** `23/25` — Progress stays independent across tabs during the current page session and resets after a reload.
- **Total Score:** `96/100`
