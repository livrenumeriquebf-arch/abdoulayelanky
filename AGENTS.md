# AGENTS.md — Project Architecture

## Overview

Single-page personal portfolio for Abdoulaye Lankoandé, built with TanStack Start (SSR) + Tailwind CSS 4. All portfolio content lives inside `src/routes/index.tsx` as a single React component tree.

## Project: Abdoulaye Lankoandé Personal Portfolio

A modern public health professional portfolio with sections: Hero, Mission, Timeline (certifications), Mindmap (qualities), Languages, Expertise, Contact, Footer.

## Key Directories

```
src/
  routes/
    index.tsx        ← entire portfolio (all sections as one long-scroll page)
    __root.tsx       ← root layout: SEO meta, Google Fonts preconnect, dark mode HTML class, lang="fr"
  styles.css         ← Tailwind + custom keyframe animations (orbit, halo-pulse, fill-bar, fill-circle)
  components/ui/     ← Radix UI primitives (available but not used by main portfolio)
  lib/utils.ts       ← cn() helper
public/
  headshot-on-white.jpg  ← portrait photo used in hero circle
```

## Architecture Decisions

- **All sections in one file** — The portfolio is a single long-scroll page. All sections are co-located in `src/routes/index.tsx`. Sub-components (TimelineItem, CircularProgress, ProgressBar, MindmapNode, ExpertiseCard) are defined in the same file.
- **CSS animations driven by IntersectionObserver** — Progress bars and circles start paused (`animation-play-state: paused`) and gain the `animated` class when scrolled into view via `useEffect` + `IntersectionObserver`.
- **Dark mode via `document.documentElement.classList`** — State stored in `localStorage`. The `dark` class is toggled on `<html>`. Initial value read from `localStorage` or `prefers-color-scheme`.
- **No external animation library** — All animations are pure CSS keyframes in `styles.css` to keep the bundle lean.
- **Tailwind 4 + inline style for brand colors** — Brand colors `#0A66C2` (blue primary), `#1E3A8A` (blue dark), `#16A34A` (green), `#22C55E` (green light) used inline for precision beyond the design token system.

## Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| Blue primary | `#0A66C2` | CTA buttons, links, borders |
| Blue dark | `#1E3A8A` | Hero gradient, card backgrounds |
| Green | `#16A34A` | Section accent labels, secondary CTA |
| Green light | `#22C55E` | Progress bars, mindmap nodes |

## Coding Conventions

- Component names: PascalCase; utilities: camelCase
- Tailwind utility classes for layout/spacing; `style={}` props for brand-specific hex values
- All UI copy in French (`lang="fr"` on `<html>`)
- Intersection observers cleaned up in `useEffect` return with `obs.disconnect()`
- No global state — local `useState` only
- TypeScript strict mode; `@/` alias maps to `src/`
