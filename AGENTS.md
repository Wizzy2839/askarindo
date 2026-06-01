# Askarindo Integrasi Group — AGENTS.md

## Project overview

Static Indonesian company website (Askarindo Integrasi Group). No build tools, no package manager, no CI. Open any `.html` directly in a browser.

## File layout

| Path | Content |
|------|---------|
| `index.html` | Home / about page |
| `produk.html` | Catalog with 4 category tabs |
| `support.html` | Support & contact form |
| `portofolio.html` | Photo gallery + client logo marquee |
| `lap_Acer.html` | Acer product detail |
| `lap_asus.html` | Asus product detail |
| `lap_Axioo.html` | Axioo product detail |
| `lap_microsoft.html` | Microsoft product detail |
| `ifp_samsung_flip_pro_tkdn.html` | Samsung Flip Pro IFP detail |
| `ifp_samsung-waf.html` | Samsung WAF IFP detail |
| `ifp_viewsonic_g1.html` | ViewSonic G1 IFP detail |
| `ifp_viewsonic_series51.html` | ViewSonic Series51 IFP detail |
| `assets/components/header.html` | Shared nav (fetched by main.js) |
| `assets/components/footer.html` | Shared footer (fetched by main.js) |
| `assets/js/main.js` | Global JS (theme, nav, reveal, slider, marquee) |
| `assets/js/support.js` | Support-page form validation + Google Review |
| `assets/js/product-detail.js` | Image slider + spec accordion |
| `assets/css/globals.css` | CSS variables, base resets, theme system, particles, header/nav/footer |
| `assets/css/index.css` | Home page styles (~960 lines) |
| `assets/css/produk.css` | Catalog page styles (~886 lines) |
| `assets/css/support.css` | Support page styles (~1100 lines) |
| `assets/css/product-detail.css` | Shared product-detail styles (~530 lines) |
| `assets/css/portofolio.css` | Portfolio page styles (~477 lines) |
| `assets/instansi/` | 24 client logo images used by index + portofolio marquee |
| `assets/portofolio/` | 22 project documentation photos |
| `assets/img_ifp/` | 4 subdirectories per IFP model with real product images |

## Per-page assets loaded

| Page | CSS | JS |
|------|-----|----|
| `index.html` | `globals.css`, `index.css` | `main.js` |
| `produk.html` | `globals.css`, `produk.css` | `main.js` |
| `support.html` | `globals.css`, `support.css` | `main.js`, `support.js` |
| `portofolio.html` | `globals.css`, `portofolio.css` | `main.js` |
| `lap_*.html` | `globals.css`, `product-detail.css` | `main.js`, `product-detail.js` |
| `ifp_*.html` | `globals.css`, `product-detail.css` | `main.js`, `product-detail.js` |

## Key conventions

- **Header/footer**: Empty `<header></header><footer></footer>` in HTML body. `main.js` fetches `assets/components/header.html` / `footer.html` via `fetch()` on DOMContentLoaded and injects them. All new pages must include these empty tags.
- **Active nav**: `initActiveNav()` in main.js matches `window.location.pathname.split('/').pop()` to `a[href]` on nav links. Simple filename match (`index.html`, `produk.html`, etc.). No prefix/suffix handling — the nav link `href` values use bare filenames.
- **Theme**: `localStorage` key `"theme"` (values: `"light"`, `"dark"`, `"system"`). Applied via CSS custom properties on `body.light` / `body.dark`. Default is `"system"`. Theme buttons use `data-theme` attribute.
- **Scroll reveal**: `IntersectionObserver` in main.js targets specific selectors (see line 135). Adding a new section requires adding its selector there.
- **Logo marquee**: JS `requestAnimationFrame` in `initMarquee()` (main.js). Requires `.logo-marquee-track` with 2× duplicated child items. CSS `animation` does NOT work on `file://` reliably — always use JS.
- **Icons**: Font Awesome 6.5.0 from `cdnjs.cloudflare.com`.
- **Fonts**: Montserrat from `fonts.bunny.net` CDN; Avenir from local system (fallback for footer).
- **Particles**: Dynamically created `div.particle` elements (60 count, 20 on mobile <640px) by main.js.

## Support form

No backend. "Kirim Pesan" on `support.html` opens WhatsApp with pre-filled message (`wa.me/6285854542007?text=...`). Subject dropdown has "Lainnya" custom input mode. All validation is client-side.

## Instagram logo

```html
<a href="https://instagram.com/askarindogroup" target="_blank" rel="noopener">
```
