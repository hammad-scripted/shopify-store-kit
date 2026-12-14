# Store setup and launch checklist

The order I follow when setting up a client's store. Items marked **(client)** need the store owner,
because they involve their identity, bank account or billing.

## 1. Store and access
- [ ] Create the store. For client work, create a **development store** from your Shopify Partner account
      (free, unlimited time) and transfer ownership to the client at launch; or have the client create
      the store and invite you as a **collaborator** (Settings > Users).
- [ ] Settings > General: store name, contact email, address, currency (INR for India), time zone, unit system.
- [ ] Settings > Plan: choose a plan **(client)**. Do this right before launch.

## 2. Theme and branding
- [ ] Install the theme (a free Shopify theme such as Horizon or Dawn, or a paid theme the client bought).
- [ ] Theme settings: logo, favicon, brand colours, fonts, social links.
- [ ] Add the kit's sections (see README): countdown bar, trust badges, product FAQ, free shipping progress.
- [ ] Home page: hero, featured collections, bestsellers, brand story, reviews, newsletter.
- [ ] Check every template on mobile first (most Indian traffic is mobile).

## 3. Products and navigation
- [ ] Import `data/products.csv` or the client's catalog. Check variants, SKUs, weights and stock.
- [ ] Product images: square or 4:5, same background and size, descriptive alt text.
- [ ] Create collections from `data/collections.md`, then the main and footer menus.
- [ ] Set up metafields if needed (size chart, fabric, care instructions).

## 4. Payments **(client)**
- [ ] Settings > Payments. India: Shopify Payments if available for the account, or a provider such as
      Razorpay, PayU or Cashfree for UPI, cards, net banking and wallets. Decide on Cash on Delivery.
- [ ] International: Shopify Payments / PayPal; turn on Shopify Markets for local currencies.
- [ ] Place a test order with the provider's test mode, then refund it.

## 5. Shipping and taxes
- [ ] Settings > Shipping and delivery: zones and rates. Free shipping rate that matches the
      free shipping progress bar threshold (₹999 in the demo).
- [ ] Shipping partner app (e.g. Shiprocket or Delhivery in India) if the client wants automated labels.
- [ ] Settings > Taxes and duties: for India, add GSTIN **(client)**, decide whether prices include tax,
      set HSN codes on products if the accountant needs them.

## 6. Policies, legal and trust
- [ ] Settings > Policies: refund, privacy, terms of service, shipping, contact information.
- [ ] Pages: About, Contact (with form), FAQ, Size guide. Link them in the footer.
- [ ] Cookie/consent banner if selling to the EU or UK.

## 7. SEO and analytics
- [ ] Title and meta description for home, collections and products (CSV already includes product SEO).
- [ ] Online Store > Preferences: home page title and description, social sharing image.
- [ ] Connect Google & YouTube and Meta sales channels; verify Google Search Console and submit `sitemap.xml`.
- [ ] Set up GA4 (via the Google & YouTube app) and the Meta pixel.

## 8. Domain and email **(client)**
- [ ] Settings > Domains: connect or buy the domain, set it as primary, check SSL is active.
- [ ] Sender email on the client's domain (Settings > Notifications > Sender email) and verify DNS.
- [ ] Customise order confirmation and shipping notification emails with the logo and brand colour.

## 9. Pre-launch QA
- [ ] Place a real order end to end (then refund): discount code, COD if offered, email received.
- [ ] Test on iPhone Safari and Android Chrome: menu, search, filters, cart, checkout.
- [ ] Run PageSpeed Insights on home and a product page; fix large images and remove unused apps.
- [ ] Broken links, 404 page, redirects from the old site (Online Store > Navigation > URL redirects).
- [ ] Remove the store password (Online Store > Preferences) **(client approval)**.

## 10. Hand-off
- [ ] Transfer store ownership to the client (development stores) or reduce your collaborator access.
- [ ] Short Loom video: how to add a product, edit the home page, change the countdown bar, fulfil an order.
- [ ] Ask for a review and a testimonial.
