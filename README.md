# La Vista Pizza — "The Aperture"

Premium marketing website for La Vista Pizza, a tiny Neapolitan pizza kiosk at
Aleje Racławickie 22, Lublin, Poland. Built around the "Aperture" creative
concept: a single glowing window cut into a grand boulevard, through which
visitors glimpse the craft (fire, dough, hands) happening inside.

## Brand Context

- **Concept:** THE APERTURE — smallness as wonder, scale-contrast between the
  monumental boulevard and the microscopic kiosk.
- **Signature dish:** Różowa Pizza (pink stracciatella pizza) — the only place
  the "Różowa Flush" accent color (`#E8A0AC`) appears.
- **Ordering model:** Takeaway/delivery only — no reservation system. Three
  parallel "ways to get closer to the light": phone, Pyszne.pl, walk-up.

Full creative direction: `LA_VISTA_PIZZA_MASTER_WEBSITE_PROMPT.md` (project root, one level up).

## Tech Stack

- **Vite + React 18** (JS, not TS — chosen for speed/simplicity for a static
  marketing site; matches the `sapori` reference project's tooling)
- **React Router** for client-side routing (Home, Menu, About, Contact, Gallery)
- **Tailwind CSS** with a custom design-token theme (palette, fonts, easing
  curves, keyframes for breathe/bloom/iris/drip)
- **No external animation library** — all motion implemented with CSS
  transitions/keyframes + a small `IntersectionObserver`-based `<IrisWipe>`
  component, keeping the bundle minimal
- **Self-hosted-via-Google-Fonts** Fraunces (display/italic), Inter (body/UI),
  JetBrains Mono (prices) — loaded with `display=swap`

## Design Tokens (Tailwind theme)

| Token | Hex | Use |
|---|---|---|
| `dusk` | `#1B1A22` | Primary background |
| `glow` | `#F4A65E` | Primary accent / CTAs / loader bloom |
| `cream` | `#F7EFE3` | Primary text on dark |
| `flush` | `#E8A0AC` | Różowa Pizza ONLY — rare accent |
| `ember` | `#C1542E` | Crust char / secondary accent |
| `chestnut` | `#3A3530` | Cards, dividers, frame borders |

## Components

- `<Loader>` — "The Window Lights Up" entry animation, skippable, respects
  `prefers-reduced-motion`, runs once per session (`sessionStorage`)
- `<GrainOverlay>` — global SVG `feTurbulence` film grain, ~6% opacity via
  `mix-blend-mode: overlay`
- `<IrisWipe>` — scroll-triggered reveal (clip-path + opacity + translateY),
  one-time IntersectionObserver trigger at ~85% viewport
- `<GlowPulse>` — breathing glow wrapper (map pin, order options), static at
  reduced motion
- `<ApertureFrame>` styling (CSS class `.aperture-frame`) — recurring
  thin-border frame with hover light-bloom, used for all photography/cards
- `<MenuCard>`, `<OrderPath>`, `<BoulevardMap>` — domain components

## Placeholder Imagery

All photography is currently represented by stylized SVG placeholders in
`public/images/`, matching the palette and composition described in the
master prompt's Photography Direction section. See `public/images/README.md`
for the full shot list and what each file should be replaced with
(real photography commissioned per the AI Image Prompts section).

## Local Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build
```

> Note: dependencies have not been installed/verified in this environment
> (no shell access at build time). Run `npm install` before `npm run dev`.

## Accessibility

- WCAG 2.1 AA target: skip link, visible focus rings (`--glow` outline),
  semantic landmarks, descriptive alt text throughout (especially the craft
  sequence narrating the pizza-making process for screen readers)
- `prefers-reduced-motion` disables iris wipes (instant reveal), GlowPulse
  breathing (static glow), and shortens the loader to ~250ms
- All CTAs/touch targets ≥ 44×44px (mobile order CTAs ≥ 48px, including a
  sticky bottom bar on `/menu`)
- `tel:` links are real, visible text — not icon-only

## SEO

- `FoodEstablishment` JSON-LD in `index.html` (address, hours, aggregateRating
  4.9, menu link)
- `robots.txt` + `sitemap.xml` in `public/`
- OpenGraph/Twitter card meta tags (placeholder OG image —
  `public/images/og-pink-pizza.jpg.svg`, replace with a real JPG/PNG export)

## Deployment (Vercel)

`vercel.json` configures SPA rewrites (all routes → `index.html`), security
headers, and long-lived caching for `/images/*`. No environment variables
required for the current build (`.env.example` documents this).

## Performance Notes

- No GSAP/Framer Motion dependency for the homepage — the master prompt's
  "What's Inside" horizontal gallery is implemented as a native
  `scroll-snap-x` row (works as a horizontal contact-sheet on desktop via
  mouse-wheel/trackpad and as a swipeable carousel on mobile) rather than a
  GSAP ScrollTrigger pin, avoiding the bundle-size and mid-tier-Android risk
  flagged in the master prompt
- Hero image marked `fetchPriority="high"`, all below-fold images
  `loading="lazy"`
- Single shared SVG grain filter (not per-element)
