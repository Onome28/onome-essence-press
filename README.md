# ONOME ESSENCE PRESS

Website for **ONOME ESSENCE PRESS**, a cocktail bar and essence shop built around cold-pressed botanicals.

*Cocktails · Good Vibes · Great Moments*

## Run it

No build step. Open `index.html` in a browser.

## Edit content

Prices, names, bottle sizes and descriptions for the cocktails, classics and essences live in [`js/data.js`](js/data.js).
The address and opening hours are in the Visit section of [`index.html`](index.html).

## Structure

```
index.html        page markup
css/styles.css    dark & light themes, layout
js/data.js        menu and shop content
js/main.js        theme toggle, spirit filter, cart, newsletter
images/           logo and cocktail photos
```

## Environment variables (.env)

The site needs no environment variables today: it is plain HTML, CSS and JavaScript with no server.

If you later add a service that needs a secret (for example a mailing-list API key for the newsletter form, or a payment key for checkout):

1. Put the values in a file named `.env` in the project root, one per line:
   ```
   NEWSLETTER_API_KEY=your-key-here
   ```
2. Never commit it. `.gitignore` already excludes `.env` and `.env.*`, so these files are never uploaded to GitHub.
3. If you want to show others which variables are needed, commit a `.env.example` with the names and empty values. It is the one exception allowed by `.gitignore`.

**Important:** anything inside `js/` runs in the visitor's browser and can be read by anyone. A secret key must only be used by server-side code, such as a serverless function on Netlify or Vercel, never placed in `js/main.js` or `js/data.js`.
