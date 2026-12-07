# ONOME ESSENCE PRESS

Website for **ONOME ESSENCE PRESS**, a cocktail bar and essence shop built around cold-pressed botanicals.

*Cocktails · Good Vibes · Great Moments*

## Stack

- **Vite** for the front end (vanilla JavaScript modules, no framework)
- **Netlify** for hosting, with **Netlify Functions** as the server side
- **Paystack** for card and bank payments (Nigeria, in naira)
- **Buttondown** for the newsletter list

## Run it locally

Requires Node.js 20 or newer.

```powershell
npm install
npm run dev        # development server at http://localhost:5173
npm test           # runs the pricing tests
npm run build      # production build into dist/
npm run preview    # serves the production build at http://localhost:4173
```

Checkout, order confirmation and the newsletter need the serverless functions, which only run on Netlify. Locally they show a friendly "not available" message.

## Edit content

Prices, names, bottle sizes and descriptions live in [`src/data/menu.js`](src/data/menu.js).
Prices are whole naira. The server uses the same file to charge customers, so a price changed there is the price that gets charged.

Address, hours, phone and email are in the `venue` block at the top of that file.

## Structure

```
index.html                 page markup
src/main.js                theme, filters, cart, checkout, newsletter
src/styles.css             dark and light themes, responsive layout
src/data/menu.js           menu, shop, venue and journal content
public/                    files copied as-is (images, theme-init.js)
netlify/functions/         checkout, verify, subscribe (server side)
netlify/lib/               shared helpers and order pricing
netlify.toml               build settings, API routes, security headers
tests/                     automated tests
```

## Go live: set up these services

1. **Hosting.** Push this repository to GitHub, then in Netlify choose *Add new site > Import from Git*. Netlify reads `netlify.toml` and builds automatically.
2. **Environment variables.** In Netlify, go to *Site settings > Environment variables* and add the values from [`.env.example`](.env.example):
   - `SITE_URL`: your live address, for example `https://your-domain.com`
   - `PAYSTACK_SECRET_KEY`: from the Paystack dashboard. Use a test key (`sk_test_…`) first, then the live key (`sk_live_…`).
   - `BUTTONDOWN_API_KEY`: from Buttondown, *Settings > API*
3. **Before launch, fill in** the placeholders in `src/data/menu.js` (address, hours, cocktail prices) and in the essence bottle sizes.

For local testing of the functions, copy `.env.example` to `.env` and fill it in. `.env` is git-ignored, so it is never uploaded.

**Important:** never put a secret key in `src/`. Anything in `src/` runs in the visitor's browser and can be read by anyone. Secret keys belong only in `netlify/` and in Netlify's environment variables.

## Accessibility and responsiveness

- Works from 320px phones to large desktops, with no horizontal scrolling.
- Dark and light themes follow the visitor's saved choice.
- Keyboard-friendly cart drawer (Esc closes it), visible focus outlines, and reduced-motion support.
