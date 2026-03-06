# dec-css

A CSS design system and interactive demo inspired by the hardware design language of Digital Equipment Corporation (DEC), specifically the PDP-11 series of minicomputers from the 1970s.

![DEC CSS palette](palette.png)

## Motivation

The PDP-11 front panels are some of the most visually compelling pieces of industrial design in computing history. The PDP-11/70 in particular — with its rows of magenta, pink, and beige toggle switches against a dark aluminum panel — looks like something between a synthesizer and a spacecraft console. The color choices weren't arbitrary: each hue had a functional meaning. Red for halt and error, green for run, yellow for address lines, orange for attention states.

This project extracts that design vocabulary into a structured Tailwind CSS 4.0 color system, making it available as semantic design tokens for modern interfaces. The interactive panel demo shows all 10 color families in their natural context — as physical switches — with authentic panel controls (BOOT, HALT, SING STEP, DEP, EXAM, LOAD ADRS) and a live octal address register display.

## Color System

10 color families, each with a 9-step scale (100–900) plus a base token:

| Family | Role |
|--------|------|
| `pdp-red` | Halt / Error / Stop |
| `pdp-green` | Run / Active / Go |
| `pdp-blue` | Data / Memory / Input |
| `pdp-yellow` | Address / Caution |
| `pdp-orange` | Attention / Alternate |
| `pdp-beige` | Panel Surface / Base |
| `pdp-magenta` | Accent / Mode |
| `pdp-pink` | Accent / Secondary |
| `pdp-cyan` | Status / Refresh |
| `pdp-gray` | Neutral / Disabled |

All tokens are available as CSS custom properties (`--color-pdp-red`, `--color-pdp-green-500`, etc.) via the Tailwind 4.0 `@theme` block in `src/index.css`.

## Typography

- **Inter Variable** — body text and UI labels, matching DEC's Helvetica-based documentation style
- **VT323** — panel display elements, address register, button labels

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4.0

## Dev

```sh
npm install
npm run dev
```
