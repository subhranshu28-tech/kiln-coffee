# Morrow Coffee Roasters

An original, single-page site for a fictional small-batch roastery in Asheville,
NC — built around warm paper tones, oversized display type, a drag-to-spin 3D
coffee cup and slow, scroll-driven motion. Inspired by modern coffee-roaster
sites, written from scratch as a portfolio piece.

**Live:** https://subhranshu28-tech.github.io/kiln-coffee/

> This is a portfolio concept. Morrow is not a real café; the bag and newsletter
> are demo interactions only — no payment or email is collected.

![React](https://img.shields.io/badge/React-19-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)
![Vite](https://img.shields.io/badge/Vite-8-646cff)
![Three.js](https://img.shields.io/badge/Three.js-r187-black)
![GSAP](https://img.shields.io/badge/GSAP-3.15-88ce02)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## What's in it

- **Hero** — drag-to-spin 3D ceramic cup on a saucer (procedural Three.js
  geometry, no model files), floating beans, steam, warm studio lighting and a
  pinned scroll sequence that swaps the headline for a "pouring today" card.
- **Our craft** — sticky, numbered process cards (Source → Roast → Pour) that
  stack on scroll.
- **Menu** — three tabbed menus (Espresso bar, Filter & cold, Kitchen) with a
  cursor-following image preview on hover, plus a three-step brew guide.
- **Roasts** — four single-origin cards with flavour notes, roast intensity
  bars and add-to-bag controls.
- **Coffee club** — weekly / fortnightly / monthly plans with live price
  updates and add-to-bag.
- **Gallery** — an auto-scrolling photo strip of café life.
- **Visit** — hours in Asheville local time with an open/closed status that
  updates live across the hero, visit section and footer.
- **Bag drawer** — quantity controls, remove, free-delivery progress and a
  demo checkout toast. State is local to the session.
- **Newsletter** — validated email form with generous, friendly feedback.
- **Motion & accessibility** — Lenis smooth scrolling, GSAP ScrollTrigger
  reveals, reduced-motion path (all content visible, no pinning), keyboard
  Esc closes the bag and mobile sheet, dialog semantics on the drawer.

### Graceful fallbacks

- If lazy-loading or initialising WebGL fails (or the context is lost), the
  hero swaps to a hand-drawn CSS/SVG cup illustration and keeps the rest of
  the page fully usable. The 3D chunk is lazy-loaded and split into its own
  bundle so the initial paint stays fast.
- Reduced-motion users get a static hero and instant reveals.

## Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Three.js** with **@react-three/fiber** for the hero scene
- **GSAP 3** + **ScrollTrigger** for scroll motion
- **Lenis** for smooth scrolling
- **Fraunces** + **DM Sans** via Google Fonts
- Hand-written CSS (custom properties, no UI framework)
- Photography from [Unsplash](https://unsplash.com/) (stored locally in
  `public/images/`)

## Getting started

Requires Node 20+ and pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # type-check + production build in dist/
pnpm preview  # serve the production build
```

Vite is configured with `base: './'`, so the built `dist/` can be served from
any sub-path.

## Deploying

The site is hosted on **GitHub Pages** from the `gh-pages` branch. To publish
a fresh build:

```bash
pnpm deploy
```

`scripts/deploy-pages.sh` runs the production build, adds `.nojekyll`, pushes
`dist/` to an orphan `gh-pages` branch and (when authenticated with the GitHub
CLI) ensures Pages is configured for that branch. `main` holds the source.

## Project layout

```
src/
  App.tsx                page shell, bag state, intro curtain, toast
  components/
    Header.tsx           nav, bag button, mobile sheet
    Hero.tsx             hero layout + pinned scroll timeline
    CoffeeCupScene.tsx   R3F scene: cup, saucer, beans, lighting, drag spin
    CupFallback.tsx      illustrated fallback when WebGL is unavailable
    SceneBoundary.tsx    error boundary around the lazy scene
    Craft.tsx            sticky process cards
    MenuSection.tsx      tabbed menu, hover preview, brew guide
    Roasts.tsx           roast cards + add to bag
    Club.tsx             coffee club plans + frequency toggle
    Gallery.tsx          auto-scrolling photo strip
    Visit.tsx            hours, status, directions
    Footer.tsx           newsletter, links, credits
    CartDrawer.tsx       slide-over bag
    Toast.tsx            transient messages
  data/content.ts        menu, roasts, plans, hours, gallery, open status
  lib/                   Lenis setup, scroll helpers
  styles/global.css      design tokens & all component styles
public/images/           optimised café + coffee photography
scripts/deploy-pages.sh  GitHub Pages publish script
```

## Credits

- Photographs: [Unsplash](https://unsplash.com/) contributors.
- Typefaces: [Fraunces](https://fonts.google.com/specimen/Fraunces) and
  [DM Sans](https://fonts.google.com/specimen/DM+Sans) (SIL Open Font
  License).
- Design, copy, 3D scene and code: original work for this project.
