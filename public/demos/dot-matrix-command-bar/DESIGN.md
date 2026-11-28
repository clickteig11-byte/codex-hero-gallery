# Design Specification: Dot Matrix Command Bar (`dot-matrix-command-bar`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FBFBFC` | Primary viewport background |
| `--ink-primary` | `#141619` | Headline & primary UI copy |
| `--ink-muted` | `#525866` | Subhead & metadata |
| `--cta-bg` | `#141619` | Primary pill CTA background |
| `--accent` | `#D4D7DD` | SVG or CSS accent |

## 2. Typography (`Kit #019`)
- **Display:** `Geist` — `font-weight: 650`, `letter-spacing: -0.03em`, `line-height: 1.08`
- **Body:** `Geist` — `font-size: 1.05rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `Geist Mono` — `font-size: 0.75rem`, `letter-spacing: 0.08em`

## 3. Layout & Rendering Architecture
- **Structure:** A centered headline and command bar sit above four wrapping support actions and an inline result region.
- **Visual Anchor:** Sixteen-pixel radial dot tiles fade inward through mirrored CSS masks. The white search surface defines the working area.
- **Responsive Breakpoints:** The search field flexes around the icon and shortcut. Action buttons wrap to fit, and the corner masks remain inside the hero.
- **Interaction** Selecting the shortcut button or pressing Cmd/Ctrl+K focuses search. The query filters action names and keywords live. Enter opens the first match, Escape clears the search, and selecting an action shows a sample queue summary.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — The hero centers on a working command search with only two restrained corner patterns.
- **Typography & Hierarchy:** `24/25` — Tight Geist display type distinguishes the headline from the controls. The shortcut is intentionally compact.
- **Surface, Scrim & Contrast:** `24/25` — White controls keep labels clear over the dot field. The control outline is subtle.
- **Domain & Conversion Fit:** `23/25` — Queue actions use common support workflows. The results use sample ticket data.
- **Total Score:** `96/100`
