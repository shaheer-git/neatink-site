# NeatInk landing site

A static site: plain HTML, CSS and one small script. No framework and no build step, so upload this folder as it is.

## What's in it

| File | What it does |
|---|---|
| `index.html` | The landing page. All CSS is inlined in `<head>`, and the icons are one inline SVG sprite. |
| `assets/js/main.js` | Mobile menu, before/after slider, price estimate, and the play-on-view effects (1.5 KB gzipped). The page reads fine without it. |
| `assets/og-image.jpg` | 1200×630 preview image for WhatsApp, Facebook, X and LinkedIn. |
| `assets/icons/`, `favicon.ico`, `site.webmanifest` | Favicons and home-screen icons. |
| `robots.txt`, `sitemap.xml` | For search engines. |
| `404.html`, `privacy.html`, `terms.html` | Not-found page, plus two placeholder pages. The placeholders are set to `noindex`. |
| `_headers` | Caching and security headers for Netlify or Cloudflare Pages. |
| `.htaccess` | The same headers, plus gzip and the custom 404, for Apache hosting (cPanel, Hostinger). |

## Preview locally

```powershell
python -m http.server 8080 --directory D:\neat-ink\landing-site
```

Then open http://localhost:8080.

## Before going live

1. **Domain.** The site assumes `https://neatink.in`. If yours is different, replace it in `index.html`, `robots.txt` and `sitemap.xml`:
   ```powershell
   Get-ChildItem D:\neat-ink\landing-site -Include index.html,robots.txt,sitemap.xml -Recurse | ForEach-Object { (Get-Content $_ -Raw -Encoding utf8) -replace 'https://neatink.in', 'https://YOUR-DOMAIN' | Set-Content $_ -NoNewline -Encoding utf8 }
   ```
2. **App links.** Buttons point to `https://app.neatink.in`:
   - `/order/new` for a new order. It also receives `?service=`, or `?pages=&deadline=&delivery=` from the estimate.
   - `/writer/join` for writer sign-up.
   - `/login` for logging in.

   Change these if the app lives somewhere else.
3. **Privacy and terms.** Write the real policies in `privacy.html` and `terms.html`. Payment gateways in India ask for these, and usually also for a refund policy and a contact page. When they're done, remove `noindex` from them and add them to `sitemap.xml`.
4. **Social links.** Add your real profile URLs in the footer comment in `index.html`, then uncomment it.
5. **After deploying:**
   - Add the site to Google Search Console and submit `https://YOUR-DOMAIN/sitemap.xml`.
   - Paste the URL into Google's Rich Results Test to check the structured data.

## When you change things

- If you edit `assets/js/main.js`, bump `?v=1` to `?v=2` in `index.html`, because the script is cached for a year.
- Keep the FAQ answers in the page and the FAQ in the JSON-LD block in `<head>` word-for-word the same.
- Update `<lastmod>` in `sitemap.xml` when the page content changes.

## Speed

Measured in headless Chrome with a throttled phone setup (slow 4G, 4× slower CPU, empty cache), on a local server without compression:

- **First and largest paint:** about 0.5 s
- **Layout shift:** 0.001
- **Transferred:** 79 KB, of which most is fonts
- **Requests:** 5

On a real host with gzip, the HTML drops from 72 KB to 17 KB.

The fonts come from Google Fonts and load without blocking the page. The local fallback fonts are size-matched, so text doesn't jump when the web fonts arrive.
