# Shopify store setup kit

Everything I use to set up a Shopify store for a client, packaged as a reusable kit:
**drop-in Online Store 2.0 sections**, a **ready-to-import product catalog**, a collection and
navigation plan, and a **launch checklist** for Indian and international stores.

Demo brand: *Loom & Thread*, a handloom apparel label.

![Product page with the kit's sections](docs/screenshots/product-page.png)

## What's inside

| Path | What it is |
|---|---|
| `theme/sections/countdown-announcement.liquid` | Sale/launch bar with a live countdown and button. Hides itself when the sale ends. Header group. |
| `theme/sections/trust-badges.liquid` + `snippets/trust-badge-icon.liquid` | Row of reassurance badges (shipping, returns, secure payment...). Inline SVG icons, merchant-editable blocks. |
| `theme/sections/product-faq.liquid` | Accessible FAQ accordion (`<details>`, works without JS), per-tag visibility, and **FAQPage structured data** for Google. |
| `theme/sections/cart-free-shipping.liquid` + `snippets/free-shipping-progress.liquid` | "You're ₹300 away from free shipping" progress bar. Discount-aware and multi-currency (Shopify Markets) aware. |
| `data/products.csv` | 5 products / 15 size variants in Shopify's product CSV format: SKUs, compare-at prices, inventory, tags, SEO titles and descriptions. |
| `data/collections.md` | Automated collections driven by tags, plus main and footer menus. |
| `SETUP.md` | Step-by-step store setup and launch checklist (payments, GST, shipping, policies, domain, SEO, QA). |
| `preview/render.mjs` | Renders the sections locally with LiquidJS for quick visual checks (`npm run preview`). |
| `scripts/theme-check.mjs` | Runs Shopify **Theme Check** on the sections (`npm run check`). Currently: no offenses. |

![Free shipping progress in the cart](docs/screenshots/cart-free-shipping.png)

## Design principles

- **Merchant-editable.** Every text, colour, date and badge is a setting or block, so the client
  changes things in the theme editor without calling a developer.
- **Theme-agnostic.** Sections are self-contained (scoped CSS per section id, no theme JS dependencies),
  so they work in Dawn, Horizon and other Online Store 2.0 themes.
- **Fast.** No apps, no external scripts, no icon fonts. The only JavaScript is the countdown timer (~20 lines).
- **Accessible.** Native `<details>` for the accordion, focus styles, `role="status"` for the shipping bar.
- **SEO-aware.** FAQ structured data, SEO titles/descriptions in the CSV, tag-driven collections.

## Install the sections into a theme

**Option A: in the browser.** Online Store > Themes > `...` > Edit code. Under *Sections*, add a new
section with the same name as each file in `theme/sections/` and paste the contents. Do the same for
`theme/snippets/`. Then open *Customize* and add the sections where you want them:
Countdown bar in the header, Trust badges and Product FAQ on the product template,
Free shipping progress on the cart template.

**Option B: with Shopify CLI.**

```bash
shopify theme pull --store your-store.myshopify.com     # get the current theme
cp -r theme/sections/* theme/snippets/* <pulled-theme>/  # into matching folders
shopify theme dev                                         # live preview
shopify theme push --unpublished                          # upload as a new, unpublished theme
```

## Import the demo catalog

Products > Import > upload `data/products.csv`. Then create the collections in `data/collections.md`.
Product photos are not in the CSV; upload them per product or add public image URLs to the `Image Src` column.

## Develop and check locally

```bash
npm install
npm run check     # Shopify Theme Check
npm run preview   # writes preview/out/product.html and cart.html
```
