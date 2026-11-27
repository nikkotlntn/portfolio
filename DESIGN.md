# DESIGN.md — Nikko Tolentino portfolio · "Blueprint"

Paper and ink on a Swiss grid, with one burnt-orange accent. Work is shown as
spec sheets, so the project-manager and designer sides read together.
Not derived from reference sites (UXKIN was not connected); chosen from the brief:
professional, minimal, masculine, intuitive, creative.

## Color (role → light / dark)

| Token        | Light     | Dark      | Role |
|--------------|-----------|-----------|------|
| `--paper`    | `#F3F2EE` | `#121212` | Page background |
| `--paper-2`  | `#EAE8E2` | `#1B1B1A` | Raised areas, image placeholders |
| `--ink`      | `#141414` | `#EDEBE6` | Headings, body, primary button fill |
| `--ink-2`    | `#4A4844` | `#A8A49C` | Secondary text, metadata |
| `--line`     | `#CFCBC2` | `#34322F` | Rules, borders |
| `--grid`     | `#E3E1DA` | `#1E1E1D` | Blueprint grid lines (decorative) |
| `--accent`   | `#C2410C` | `#F07A3A` | One word per heading, focus ring, active filter, links on hover |
| `--on-ink`   | `#F3F2EE` | `#121212` | Text on ink fills |

Contrast: ink/paper ≥ 15:1, ink-2/paper ≥ 7:1, accent/paper ≥ 4.5:1 both modes.
Accent is never a background for body text and never more than one word per heading.

## Typography

- Display: **Archivo**, weight 800, `font-stretch: 78%`, uppercase, tracking −0.02em.
- Body: **Archivo** 400/500, normal width.
- Labels / metadata: **IBM Plex Mono** 400/500, uppercase, tracking 0.04em.

| Step | Size (clamp) | Line height | Use |
|------|------|------|------|
| display | 3rem → 8.5rem | 0.9 | Hero |
| h2 | 2.25rem → 4.5rem | 0.95 | Section titles |
| h3 | 1.375rem → 1.75rem | 1.1 | Project / service names |
| lead | 1.125rem → 1.375rem | 1.5 | Hero intro |
| body | 1.0625rem | 1.6 | Paragraphs, max 64ch |
| small | 0.9375rem | 1.5 | Spec values |
| label | 0.75rem mono | 1.4 | Section labels, spec keys |

## Spacing

8px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
Section padding: 96px desktop / 64px phone. Content width 1240px, gutter 16px phone, 32px tablet+.
12-column grid on desktop, 1 column below 720px.

## Shape and depth

Radius: 0 everywhere (square is the point), 2px only on focus outlines.
No shadows. Depth comes from 1px/2px ink rules.

## Components

- **Button primary**: ink fill, on-ink text, mono label, 48px tall. Hover: accent fill. Focus: 2px accent outline, 3px offset.
- **Button secondary**: 1.5px ink border, transparent. Hover: ink fill.
- **Filter chip**: mono label, 1px line border; `aria-pressed="true"` → ink fill.
- **Spec sheet (project card)**: index number, image, then a key/value table (Client, Role, Deliverables, Timeline), with a `<details>` case study.
- **Section header**: mono label "02 / Work" over a 2px ink rule, then h2.
- **Nav**: sticky, paper background, 1px bottom rule; links mono uppercase; theme toggle.
- **Footer**: mono, single row.
- **Timeline** (experience page): 2px line rail that fills with accent as you scroll; square 16px nodes turn accent when reached. Desktop: right-aligned year and dates in a 220px column left of the rail; phone: rail on the left edge.
- **Stat row**: display-size number over a mono label, 4 across on desktop, 2 on phone. Only real figures.

Shared styles live in `assets/site.css` and behavior in `assets/site.js`; every page links both.

## Imagery and icons

Project images are 4:3 (featured) and 1:1 (gallery), full-bleed in their cell, no rounding.
Until real images exist, placeholders are hatched panels labelled "Add image".
Brand logos are monochrome (grayscale filter, full color on hover).
Icons: inline SVG arrows only (↗ for external, → for internal), stroke 1.5.

## Motion

Thin accent scroll-progress bar; 150ms color transitions. Everything off under `prefers-reduced-motion`.
