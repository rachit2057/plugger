# Plugger — the sponsorship back office for creators

Influencer-marketing software was built for the brands writing the checks. **Plugger** flips it for the seller: it reads sponsor emails as they arrive, extracts the deal terms (payment, deliverables, deadlines, usage rights, contract dates), and runs a creator's whole sponsorship business from one dashboard.

A single-page marketing site built in the **Wise** brand design language — heavy weight-900 display type, lime-green CTAs, sage-tinted editorial layout — with Aceternity-inspired motion (text-generate extraction sequence, number tickers, infinite logo marquee, card spotlight, 3D tilt, lamp glow), all gated behind `prefers-reduced-motion`.

## Stack

Static site — no build step.

| File | Purpose |
|------|---------|
| `index.html` | Page markup |
| `tokens.css` | Wise design tokens (CSS custom properties) |
| `styles.css` | Component + layout styles, motion layer |
| `app.js`     | Scroll reveals, counters, marquee, spotlight, tilt, lamp |

## Local preview

Any static server works, e.g.:

```bash
npx serve .
```

Then open the printed `localhost` URL.

## Deploy

Hosted on Vercel as a zero-config static site (root contains `index.html`). Every push to `main` triggers an automatic deploy.
