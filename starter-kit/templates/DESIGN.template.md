# Design Specification: {{DEMO_TITLE}} (`{{SLUG}}`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `{{CANVAS_HEX}}` | Primary viewport background |
| `--ink-primary` | `{{INK_HEX}}` | Headline & primary UI copy |
| `--ink-muted` | `{{MUTED_HEX}}` | Subhead & metadata |
| `--cta-bg` | `{{CTA_HEX}}` | Primary pill CTA background |
| `--accent` | `{{ACCENT_HEX}}` | SVG/CSS/3D accent |

## 2. Typography (`Kit #{{KIT_NUMBER}}`)
- **Display:** `{{DISPLAY_FONT}}` — `font-weight: {{DISPLAY_WEIGHT}}`, `letter-spacing: {{DISPLAY_TRACKING}}`, `line-height: 1.08`
- **Body:** `{{BODY_FONT}}` — `font-size: 1.05rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `{{MONO_FONT}}` — `font-size: 0.75rem`, `letter-spacing: 0.08em`

## 3. Layout & Rendering Architecture
- **Structure:** {{LAYOUT_STRUCTURE}}
- **Visual Anchor:** {{VISUAL_ANCHOR_NOTES}}
- **Responsive Breakpoints:** Cleanly scales from `1440px` desktop down to `390px` mobile without horizontal overflow or colliding text.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `__/25` — *(Notes)*
- **Typography & Hierarchy:** `__/25` — *(Notes)*
- **Surface, Scrim & Contrast:** `__/25` — *(Notes)*
- **Domain & Conversion Fit:** `__/25` — *(Notes)*
- **Total Score:** `__/100` *(Must be >= 90/100 to ship)*
