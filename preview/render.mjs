/**
 * Local preview of the kit's sections without a Shopify store.
 * Renders the Liquid with LiquidJS, using each section's schema defaults/presets and mock
 * product/cart data, into preview/out/*.html. Real stores render with Shopify's own Liquid;
 * this is only for quick visual checks and screenshots.
 *
 *   npm i liquidjs && node preview/render.mjs
 */
import { Liquid, Tag } from 'liquidjs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const themeDir = path.join(here, '..', 'theme');

const engine = new Liquid({ root: [path.join(themeDir, 'snippets')], extname: '.liquid', jsTruthy: false });

// {% schema %} ... {% endschema %} is metadata for the theme editor: render nothing.
engine.registerTag('schema', class extends Tag {
  constructor(token, remainTokens, liquid) {
    super(token, remainTokens, liquid);
    while (remainTokens.length) {
      const t = remainTokens.shift();
      if (t.name === 'endschema') return;
    }
    throw new Error('unclosed schema');
  }
  * render() {}
});
// Shopify's money filter: cents -> "₹1,234.00"
engine.registerFilter('money', (cents) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(Number(cents) / 100));

async function section(file, overrides = {}) {
  const src = await readFile(path.join(themeDir, 'sections', file), 'utf8');
  const schema = JSON.parse(src.match(/{%\s*schema\s*%}([\s\S]*?){%\s*endschema\s*%}/)[1]);
  const settings = Object.fromEntries((schema.settings ?? []).filter((s) => 'default' in s).map((s) => [s.id, s.default]));
  const preset = schema.presets?.[0] ?? {};
  const blocks = (preset.blocks ?? []).map((b) => {
    const def = schema.blocks.find((x) => x.type === b.type);
    const defaults = Object.fromEntries(def.settings.filter((s) => 'default' in s).map((s) => [s.id, s.default]));
    return { type: b.type, shopify_attributes: '', settings: { ...defaults, ...b.settings } };
  });
  const ctx = {
    section: { id: file.replace('.liquid', ''), settings: { ...settings, ...overrides.settings }, blocks: overrides.blocks ?? blocks },
    product: overrides.product,
    cart: overrides.cart ?? { item_count: 0, total_price: 0, currency: { rate: 1 } },
  };
  // In Shopify, globals like cart and product are visible inside {% render %}d snippets too.
  return engine.parseAndRender(src, ctx, { globals: { cart: ctx.cart, product: ctx.product } });
}

const product = { title: 'Indigo Handloom Cotton Kurta', tags: ['handloom', 'cotton', 'indigo', 'men'] };
const inFuture = new Date(Date.now() + (2 * 86400 + 5 * 3600 + 42 * 60) * 1000);
const endDate = inFuture.toISOString().replace('T', ' ').slice(0, 16) + ' +0000';

const shell = (body) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Preview</title>
<style>
  html { font-size: 62.5%; } body { margin: 0; font: 1.5rem/1.5 "Assistant", system-ui, sans-serif; color: #1f2a27; background: #fff; }
  .page-width { max-width: 120rem; margin: 0 auto; padding: 0 4rem; } h1, h2 { font-family: Georgia, serif; font-weight: 500; }
  .hdr { border-bottom: 1px solid #eee; } .hdr .page-width { display: flex; justify-content: space-between; align-items: center; height: 7rem; }
  .logo { font: 600 2.4rem Georgia, serif; letter-spacing: .02em; } nav { display: flex; gap: 2.4rem; font-size: 1.4rem; opacity: .85; }
  .pdp { display: grid; grid-template-columns: 1.1fr 1fr; gap: 5rem; padding-block: 4rem; }
  .pdp__media { aspect-ratio: 1/1; border-radius: .6rem; background: linear-gradient(160deg, #2c3e66, #1b2747); display: grid; place-items: center; color: #c9d4f0; font: italic 2rem Georgia, serif; }
  .pdp h1 { font-size: 3.6rem; margin: 0 0 1rem; } .price { font-size: 2rem; } .price s { opacity: .5; margin-left: 1rem; font-size: 1.6rem; }
  .sizes { display: flex; gap: .8rem; margin: 2.4rem 0; } .sizes span { border: 1px solid #1f2a27; border-radius: 999px; padding: .6rem 1.6rem; }
  .sizes span:first-child { background: #1f2a27; color: #fff; }
  .atc { display: block; width: 100%; padding: 1.5rem; background: #1f2a27; color: #fff; border: 0; font-size: 1.5rem; border-radius: .4rem; }
  .cart { max-width: 72rem; margin: 3rem auto; border: 1px solid #eee; border-radius: .8rem; padding: 2.4rem 3rem; }
  .cart h2 { margin-top: 0; } .row { display: flex; justify-content: space-between; padding: 1.2rem 0; border-top: 1px solid #f0f0f0; }
</style></head><body>${body}</body></html>`;

const header = `<header class="hdr"><div class="page-width"><span class="logo">Loom &amp; Thread</span>
<nav><span>New arrivals</span><span>Men</span><span>Women</span><span>Gifts</span><span>Sale</span></nav></div></header>`;

const productPage = shell(
  (await section('countdown-announcement.liquid', { settings: { end_datetime: endDate, button_link: '/collections/sale' } })) +
  header +
  `<div class="page-width pdp"><div class="pdp__media">product photo</div><div>
     <p style="letter-spacing:.12em;font-size:1.2rem;opacity:.7">LOOM &amp; THREAD</p>
     <h1>${product.title}</h1><p class="price">₹1,899.00 <s>₹2,499.00</s></p>
     <div class="sizes"><span>S</span><span>M</span><span>L</span><span>XL</span></div>
     <button class="atc">Add to cart</button>
     <p style="opacity:.8;margin-top:2rem">Hand-dyed indigo kurta woven on pit looms in Bagru. Breathable, soft, and gets better with every wash.</p>
   </div></div>` +
  (await section('trust-badges.liquid')) +
  (await section('product-faq.liquid', { product })),
);

const cart = (total) => ({ item_count: 1, total_price: total, currency: { rate: 1 } });
const cartPage = shell(
  header +
  `<div class="cart"><h2>Your cart</h2>` +
  (await section('cart-free-shipping.liquid', { cart: cart(69900) })) +
  `<div class="row"><span>Handloom Cotton Stole, Mustard × 1</span><span>₹699.00</span></div>
   <div class="row"><strong>Subtotal</strong><strong>₹699.00</strong></div></div>
   <div class="cart"><h2>Your cart</h2>` +
  (await section('cart-free-shipping.liquid', { cart: cart(259800) })) +
  `<div class="row"><span>Chanderi Silk Dupatta × 2</span><span>₹2,598.00</span></div>
   <div class="row"><strong>Subtotal</strong><strong>₹2,598.00</strong></div></div>`,
);

await mkdir(path.join(here, 'out'), { recursive: true });
await writeFile(path.join(here, 'out', 'product.html'), productPage);
await writeFile(path.join(here, 'out', 'cart.html'), cartPage);
console.log('Wrote preview/out/product.html and preview/out/cart.html');
