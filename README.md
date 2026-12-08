# DreamSleeve — landing page

A Next.js (App Router) marketing site for **DreamSleeve**, the synchronized dual-haptic
wearable that gates needle pain and turns the shot into a boss fight.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Design system

Built to a bespoke identity rather than a template — the look is driven by the
product itself: two physiologic signals under one clock.

- **The one bold moment** — `components/SignalScope.tsx` renders an animated
  oscilloscope. The *current* (TENS, cyan) and *texture* (piezo, amber) traces
  begin out of phase and lock into a single merged signal over ~3s, visualizing
  the headline claim. Honors `prefers-reduced-motion` (renders the locked state
  instantly).
- **Palette** — deep-indigo clinical base; two signal accents that carry meaning
  (`--current` cyan, `--texture` amber); one villain hue (`--pulse` magenta)
  scoped to the Game section, giving the page a tonal arc from clinical → arcade
  → market.
- **Type** — Bricolage Grotesque (display + body) and Space Mono (telemetry,
  leaderboard, stats only — a device readout, not decorative labels).
- **Structure** — numbered markers appear only where the content is a genuine
  sequence (the 4 session steps, the 3-step flywheel). Everything else is
  unnumbered.

All copy is taken verbatim from the DreamSleeve content source.

## Files

- `app/page.tsx` — all sections (server component)
- `app/globals.css` — the full design system (flat, single-class selectors)
- `components/` — `Nav`, `SignalScope`, `GameSelector`, `icons`

## Deploy

```bash
npx vercel        # preview
npx vercel --prod # production
```
