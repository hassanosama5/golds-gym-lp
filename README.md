# Gold's Gym landing page (concept)

An Astro + HTML/CSS/JS landing page for a strength gym, built as a
reusable base for local-business client work. Static output, no
backend, no framework runtime shipped to the browser.

> **On branding:** this is a *concept* design. The wordmark is set in
> type and `/public/logo.svg` is original placeholder artwork. The
> real Gold's Gym weightlifter mark is a registered trademark — only
> drop it in if you have the rights to use it (franchisee, licensed
> agency, brand-kit access). See "Swapping the logo" below.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:4321. `npm run build` outputs a plain
static site to `dist/` — host it anywhere.

## What's in here

```
src/
  data/
    site.ts              business data in one place: name, contact,
                         address, booking URL, opening hours
  components/
    Logo.astro           the brand lockup — swap the logo here once
    Nav.astro            sticky nav, scroll progress bar, active-link
                         spy, and a live "Open now / Closed" badge
    Hero.astro           full-bleed background video + designed
                         gradient fallback, play/pause control
    Stats.astro          four figures that count up on first view
    Programs.astro       3-card grid of classes
    ScheduleBoard.astro  live class board — highlights "next up" and
                         counts down, using the visitor's own clock
    Trainers.astro       coach grid; quotes reveal on hover
    Pricing.astro        3 plans with a monthly/annual billing toggle
    Testimonials.astro   scroll-snap testimonial carousel
    FuelBar.astro        secondary offer section (cafe/menu)
    Footer.astro         address, hours, contact, back-to-top
  styles/
    global.css           design tokens + shared styles + reveal system
  pages/
    index.astro          assembles the page, <head>, schema.org markup
public/
  logo.svg               placeholder brand mark — replace this
```

## Adding the hero video

Drop your file into `public/` and it just works — no config:

| File | Required | Notes |
| --- | --- | --- |
| `public/hero.mp4` | yes | widest browser support |
| `public/hero.webm` | optional | smaller; served first when present |
| `public/hero-poster.jpg` | optional | shown while the video loads |

To use a CDN or remote URL instead, edit `VIDEO_MP4` / `VIDEO_WEBM` /
`POSTER` at the top of `Hero.astro`.

Guidelines that matter here:

- **Keep it short and small.** 8–15 seconds, looping, under ~4 MB.
  Mobile visitors pay for every byte of a background video.
- **It must be silent.** The video is `muted` (browsers refuse to
  autoplay otherwise) and marked `aria-hidden` — it's decoration, so
  never put information in it that isn't also in the text.
- **It degrades on purpose.** If the file is missing, 404s, or the
  codec is unsupported, the video stays transparent and the designed
  gradient behind it shows instead. The page never looks broken.
- Playback pauses when the hero scrolls out of view, and doesn't
  autoplay at all for visitors with "reduce motion" set.

Use footage you own or have licensed. Free options that allow
commercial use: Pexels Videos, Coverr, Mixkit.

## Swapping the logo

Everything routes through `src/components/Logo.astro`:

1. Put your file in `public/` (SVG best; PNG/WebP fine).
2. Set `LOGO_SRC` in `Logo.astro` to its path.
3. If the file already contains the brand name as artwork, set
   `SHOW_WORDMARK = false` so the text isn't duplicated.

Nav, footer, and the favicon all pick it up.

## Reskinning for a new client

1. **Business data** — `src/data/site.ts`: name, email, phone,
   address, booking URL, socials, and opening hours. The hours array
   drives the live nav badge *and* the schema.org markup, so it only
   needs editing once.
2. **Colors** — the variables at the top of `global.css`. `--gold` is
   for dark backgrounds and button fills; `--gold-deep` is a darker
   shade used only where accent text sits on the white `--paper`
   sections, to keep contrast readable.
3. **Fonts** — swap the `@fontsource` imports in `index.astro` and the
   `--font-display` / `--font-body` / `--font-mono` values. Keep the
   three-role split — it's what makes the type feel intentional.
4. **Copy** — each component's frontmatter (the `---` block at the
   top) holds its content as a plain array. Edit those, not the
   markup below them.
5. **Prices** — `Pricing.astro` (`currency` + the `plans` array) and
   `FuelBar.astro` (the `menu` array).
6. **The CTA** — every "start free week" button points at
   `site.bookingUrl`. Change it once to your Calendly / WhatsApp /
   form link.

## Interactive pieces

All of it is vanilla client-side JS in the relevant component — no
libraries, nothing to configure:

- **Live open/closed badge** and **class countdown** run off the
  visitor's own device clock, so they're never stale.
- **Scroll reveals** are opt-in: add `data-reveal` to any element and
  the observer in `index.astro` handles it. Add
  `style="transition-delay:120ms"` to stagger a group.

Reduced-motion is respected throughout: animations collapse, the
counters jump straight to their value, and the hero video doesn't
autoplay.

## Accessibility notes

Kept deliberately, please don't regress them: a skip link, visible
focus rings on every interactive element, `aria-pressed` on both
toggles, a keyboard-scrollable testimonial track, real `<table>`
semantics in the calculator, and the decorative video excluded from
the accessibility tree.

## Deploying

Static once built — no server needed. Vercel is the least-config path
for Astro: push to GitHub, import the repo at vercel.com, accept the
auto-detected defaults. Netlify and GitHub Pages work the same way.

One thing to check before going live: `site` in `astro.config.mjs` is
still `https://example.com`. Point it at the real domain.
