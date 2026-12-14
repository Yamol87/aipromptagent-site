# AI Prompt Agent

Static storefront for [aipromptagent.ai](https://aipromptagent.ai). It sells AI prompt packs in US English, with prices in USD. There is no backend and no Stripe secret key. Checkout is a Stripe Payment Link per pack.

This repo does not deploy the site and does not touch DNS.

## Run

```bash
npm install
npm run dev
```

`npm run dev` serves the site at `http://localhost:4321`.

```bash
npm run build
npm run preview
```

`npm run build` checks the catalog, writes legacy redirects, and outputs a static site in `dist/`. Upload that folder later if you host it. Do not point a domain at it from this repo.

`npm run check` runs the Astro type checker.

## Edit packs, prices, and Stripe links

| What | Where |
|---|---|
| Catalog (names, prices, SEO, image filenames, old Hostinger slugs) | `src/data/products.json` |
| Launch-price end date, site URL, GA4, email signup, featured pack | `src/config/site.ts` |
| Stripe Payment Links | `src/config/payments.ts` |
| Thank-you page file links (kept empty; do not add file hosts) | `src/config/delivery.ts` |
| Long pack copy (who it's for, what's inside, fine print) | `src/data/pack-copy.ts` |
| The 21 sample prompts | `src/data/examples.json` |
| Homepage section copy | `src/data/home.ts` |
| FAQ | `src/data/faq.ts` |
| Refund wording | `src/data/policies.ts` |
| Blog posts | `src/content/blog/*.md` |

`products.json` is the catalog. Prices in that file are whole US dollars. Niche packs use `price_usd` (regular, $24) and `launch_price_usd` ($19). The launch price is what the site charges until `launchPriceEndsOn` in `src/config/site.ts` (`2026-12-31`, inclusive, America/New_York). After that date, rebuild so the site shows $24. Update the Stripe Payment Link amount to the checkout price at the same time.

Bundles show a struck-through separate-purchase total taken from regular prices in `products.json`:

- Niche Trio: $49 versus $72, Save $23
- All-Access: $99 versus $228, Save $129

All-Access includes every current pack plus future packs. MEGA includes every prompt from Basic and Pro. Pro, MEGA, and All-Access include free updates for 12 months (`freeUpdateMonths` in `src/config/site.ts`).

Delivery copy is English only: a PDF and a plain-text file by email after payment. The Notion file is described as coming soon, with no date.

## Stripe

Each pack has a `stripePaymentLink` in `src/config/payments.ts`. Placeholders look like `https://buy.stripe.com/REPLACE_ME_<slug>`. While a link still contains `REPLACE_ME`, the button stays disabled and reads “Coming soon”. It does not open a broken checkout.

The links in `src/config/payments.ts` are live. A Payment Link can send the buyer to `https://aipromptagent.ai/thank-you/?pack=<slug>` (for example `https://aipromptagent.ai/thank-you/?pack=pro-prompt-pack`). That page reads the slug in the browser and, when the slug is a known pack, shows the pack name. Every visit gets the same note: the download link is on the Stripe confirmation page and in the email receipt. `/thank-you/` is noindex. `src/config/delivery.ts` stays empty so paid file links are not written into the static HTML.

## Signup forms

The newsletter (footer) and the free-prompt form (`/free-prompts`) POST to `emailSignupEndpoint` in `src/config/site.ts`. The default is a placeholder. Placeholder forms do not submit and show “Coming soon”. `/free-prompts` shows 3 sample prompts. The other 18 appear only after a real endpoint accepts the form.

## Images

Drop files in `public/` and keep the filenames. The page prefers WebP and keeps PNG for Open Graph.

| Asset | Path | Size |
|---|---|---|
| Hero used behind the headline (no baked-in headline) | `public/images/hero/hero-background-1920x1080.png` and `.webp` | 1920×1080 |
| Hero with the headline baked in (not used on the page; kept for social) | `public/images/hero/hero-1920x1080.png` and `.webp` | 1920×1080 |
| Pack cover | `public/images/covers/<slug>-1200x1200.png` and `.webp` | 1200×1200 |
| Pack Open Graph image (PNG is what tags point at) | `public/images/og/<slug>-1200x630.png` and `.webp` | 1200×630 |
| Default Open Graph image | `public/images/og/og-default-1200x630.png` and `.webp` | 1200×630 |
| Wordmark | `public/images/logo/logo-wordmark-transparent.png` and `.webp` | 1200×300 |
| Wordmark on black | `public/images/logo/logo-wordmark-on-black.png` and `.webp` | 1200×300 |
| Icon | `public/icon-512.png`, `public/favicon-32.png`, `public/apple-touch-icon.png` | 512 / 32 / 180 |

Cover art still prints “PDF / NOTION / TXT”. The live copy says PDF and TXT now, and Notion later. Replace the PNGs when new art arrives, then run `npm run images` if the originals are in the graphics folder the script expects (`GRAPHICS_DIR`, default `/tmp/social-assets/grafiki`).

## Legacy URLs

Old Hostinger paths redirect to `/packs/<slug>/`. The source is `legacy_hostinger_slug` in `products.json`. `npm run build` writes:

- Astro static HTML redirects in `dist/`
- `public/.htaccess` (Apache `RedirectMatch`)
- `public/_redirects` (Netlify-style)

Example: `/photo-to-video-ai-prompts` → `/packs/photo-to-video-prompt-pack/`.

## SEO and analytics

Canonical URLs use `url` in `src/config/site.ts` (default `https://aipromptagent.ai`). The build emits `sitemap-index.xml` and `robots.txt`. Pack pages include Product JSON-LD. There is no review markup.

Google Analytics 4 loads only when `ga4.enabled` is true. The measurement id is `G-M3Z0SYK6TZ`. Set `enabled` to `false` to remove the tag.

## Legal

`/terms` and `/privacy` are drafts and say TODO on the page. `/refund` uses the existing refund wording (faulty or missing files are fixed, replaced, or refunded; other sales are final once the download is available). `src/data/policies.ts` has a `TODO(legal)` comment for counsel before launch. Do not add a money-back guarantee unless that review says so.

Support mail is the role address `support@aipromptagent.ai`. Do not add a personal name, photo, or home address.

## Stack

Astro static site, Inter (self-hosted), no server code. Accent color is `#3D8BFF` on `#000000`.
