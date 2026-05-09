# Abdoulaye Lankoandé — Personal Portfolio Website

A modern, dynamic personal branding website for Abdoulaye Lankoandé, a public health professional and youth engagement specialist based in Ouagadougou, Burkina Faso.

## About

This site positions Abdoulaye as a leader in youth engagement and community health, featuring an animated hero section, interactive timeline, mindmap of qualities, language proficiency visualizations, domain expertise cards, and a contact section — all in a blue/green brand palette aligned with WHO/UNICEF-level credibility.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (SSR) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom animations |
| Language | TypeScript 5.7 (strict) |
| Deployment | Netlify |

## Features

- **Hero** — Portrait with animated orbit dot, halo ring, gradient background, CTA buttons
- **Mission** — Presentation text with stat cards
- **Timeline** — Vertical animated timeline of diplomas, certifications, and experience
- **Mindmap** — Radial SVG-based qualities map
- **Languages** — Circular SVG progress indicators + animated progress bars
- **Expertise** — 8 domain cards with hover effects
- **Contact** — Contact form + info block
- **Dark / Light mode** — Toggle persisted in localStorage
- **WhatsApp float** — Floating WhatsApp button
- **Back to top** — Appears after scrolling 400px

## Local Development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Deploy

The site deploys automatically to Netlify. Build command: `vite build`. Output: `dist/client`.
