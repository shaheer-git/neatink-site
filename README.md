# NeatInk landing site

A static site: plain HTML, CSS and one small script. No framework and no build step, so upload this folder as it is.

## What's in it

| File | What it does |
|---|---|
| `index.html` | The landing page. All CSS is inlined in `<head>`, and the icons are one inline SVG sprite. |
| `services/*/index.html` | One page per service: fair copy writing, handwritten notes, letters and invitations, business thank-you cards. Each targets its own search terms. |
| `handwriting-work-from-home/index.html` | Writer recruitment page. |
| `assets/css/page.css` | Shared styles for the service and writer pages. |
| `SEO-AUDIT.md` | The SEO audit: what was fixed, and what only you can do. |
| `assets/js/main.js` | Mobile menu, before/after slider, price estimate, and the play-on-view effects (1.5 KB gzipped). The page reads fine without it. |
| `assets/og-image.jpg` | 1200×630 preview image for WhatsApp, Facebook, X and LinkedIn. |
| `assets/icons/`, `favicon.ico`, `site.webmanifest` | Favicons and home-screen icons. |
| `robots.txt`, `sitemap.xml` | For search engines. |
| `404.html` | Not-found page. |
| `privacy.html`, `terms.html` | Privacy policy and terms of service (refunds included), drafted for Indian law. |
| `_headers` | Caching and security headers for Netlify or Cloudflare Pages. |
| `.htaccess` | The same headers, plus gzip and the custom 404, for Apache hosting (cPanel, Hostinger). |

## Preview locally

```powershell
python -m http.server 8080 --directory D:\neat-ink\landing-site
```

Then open http://localhost:8080.

## Before going live

1. **Domain.** The site assumes `https://neatink.in`. If yours is different, replace it in every `.html` file, `robots.txt` and `sitemap.xml`:
   ```powershell
   Get-ChildItem D:\neat-ink\landing-site -Include *.html,robots.txt,sitemap.xml -Recurse | ForEach-Object { (Get-Content $_ -Raw -Encoding utf8) -replace 'https://neatink.in', 'https://YOUR-DOMAIN' | Set-Content $_ -NoNewline -Encoding utf8 }
   ```
2. **App links.** Buttons point to `https://app.neatink.in`:
   - `/order/new` for a new order. It also receives `?service=`, or `?pages=&deadline=&delivery=` from the estimate.
   - `/writer/join` for writer sign-up.
   - `/login` for logging in.

   Change these if the app lives somewhere else.
3. **Privacy and terms.** Both are filled in and listed in `sitemap.xml`. Have an advocate review them before you take payments. If the business address, Grievance Officer or contact details change, update both pages and the Organization block in the home page JSON-LD. Payment gateways in India also usually ask for a contact page.
4. **Social links.** Add your real profile URLs in the footer comment in `index.html`, then uncomment it.
5. **HTTPS.** Once HTTPS works, uncomment the redirect in `.htaccess` (or turn on "force HTTPS" at your host), so only `https://neatink.in` is served.
6. **Contact details.** Add a contact page with a real email and phone, then add them to the Organization block in the home page JSON-LD (`email`, `telephone`, `address`, `sameAs`).
7. **After deploying:**
   - Add the site to Google Search Console and Bing Webmaster Tools, and submit `https://YOUR-DOMAIN/sitemap.xml`.
   - Use URL Inspection → Request indexing for the home page and the five new pages.
   - Paste each URL into Google's Rich Results Test to check the structured data.
   - If you have a business address, create a Google Business Profile.

## When you change things

- If you edit `assets/js/main.js` or `assets/css/page.css`, bump `?v=1` to `?v=2` in every page that links it, because both are cached for a year.
- The header and footer are repeated in each page. If you add or rename a page, update the nav, the footer and `sitemap.xml` everywhere.
- Every page's FAQ is also in its JSON-LD block. Keep the two word-for-word the same.
- **Prices** appear in several places. When one changes, update all of them: the home page price list, the home FAQ "How much does it cost?" (page and JSON-LD), the `offers` in the home JSON-LD, the estimate in `assets/js/main.js` (per-page prices only), and the price list, FAQ, meta description and JSON-LD of the matching service page.
- Update `<lastmod>` in `sitemap.xml` when the page content changes.

## Speed

Measured in headless Chrome with a throttled phone setup (slow 4G, 4× slower CPU, empty cache), on a local server without compression:

- **First and largest paint:** about 0.5 s
- **Layout shift:** 0.001
- **Transferred:** 79 KB, of which most is fonts
- **Requests:** 5

On a real host with gzip, the HTML drops from 72 KB to 17 KB.

The fonts come from Google Fonts and load without blocking the page. The local fallback fonts are size-matched, so text doesn't jump when the web fonts arrive.
