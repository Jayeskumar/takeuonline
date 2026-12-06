# Takeuonline — Website

Marketing website for **Takeuonline** ("Take U Online"), a website design & development company serving businesses across India.

A static site: plain HTML, CSS and JavaScript. No build step and no dependencies apart from Google Fonts (Bricolage Grotesque + DM Sans).

## Structure

```
index.html        Landing page: hero, services (tabs), designs reel, offline vs online,
                  process timeline, quote builder, promises, FAQ, contact
404.html          Not-found page (self-contained)
css/style.css     All styles (responsive down to small phones)
js/main.js        Contact details, prices, tabs, hero board, quote builder, contact form
assets/           favicon.svg, app icons (PNG) and og-image.png (link preview on WhatsApp/Facebook)
manifest.webmanifest, robots.txt
templates/        18 industry demo websites + gallery page (templates/index.html)
```

Lead features on the landing page: quote builder that pre-fills the contact form, free website check (sends the visitor's link to you on WhatsApp), filterable design carousel, and a Call / WhatsApp / Quote bar on phones.

## Before going live: things to update

1. **Contact details.** Edit the `CONTACT` object at the top of `js/main.js` (phone, WhatsApp number, email, address). Every phone, email and WhatsApp link is filled from there. Also replace the placeholders in `index.html` (search for `0000000000` and `takeuonline.example`) so links work even with JavaScript off.
2. **Prices.** The quote builder reads `PLANS` and `ADDONS` in `js/main.js`. The plan cards in the `#quote` section of `index.html` show the same base prices; keep them in step.
3. **SEO.** Update the `<title>`, `<meta name="description">` and the JSON-LD block in `index.html` with your city/address. Once you have a domain, add a `<link rel="canonical">` and change `og:image` to a full URL (`https://yourdomain/assets/og-image.png`) so link previews show on WhatsApp. The FAQ structured data in the `<head>` mirrors the FAQ section; update both together.

## Templates

`templates/index.html` is a gallery of live demo websites, each for a fictional business:

- **Classic:** pharmacy, restaurant, hospital, labs & scans, bakery, salon, school, gym, real estate
- **Premium 3D:** silk saree boutique, barbershop, luxury villas
- **Cinematic scroll-story:** solar, IT/tech, travel, jewellery, coffee, wedding

Every template has a dark demo bar at the top with a **Get this website** button that opens the main site's contact form with the template filled in (`index.html?template=Name#contact`). The bar hides itself when a template is shown inside the gallery preview. Premium templates load GSAP, Lenis and Three.js from public CDNs; photo credits are in `templates/CREDITS.md`.

## How the contact form works

There's no server. On submit, the form builds a message and opens **WhatsApp** (`wa.me`) or the visitor's **email app** (`mailto:`), addressed to you. The quote builder's "Send me this quote" button copies the chosen package and extras into the form. To collect submissions in an inbox instead, point the form at a service such as Formspree or Netlify Forms.

## Run locally

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or shared hosting (upload to `public_html`).
