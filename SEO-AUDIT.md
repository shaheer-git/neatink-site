# NeatInk SEO audit and fix prompt

Audit date: 18 December 2026. Scope: every file in this folder (`index.html`, `404.html`, `privacy.html`, `terms.html`, `robots.txt`, `sitemap.xml`, `.htaccess`, `_headers`, `site.webmanifest`).

The technical base is already good: fast static HTML, one canonical, Open Graph and Twitter tags, JSON-LD, a sitemap, `robots.txt`, a real 404, `noindex` on the placeholder pages, accessible markup and size-matched fallback fonts. What holds rankings back is **content and site structure**: one page has to rank for every keyword, and the words searchers use barely appear on it.

## Issues found

### Critical: these decide whether the site can rank

| # | Issue | Why it matters |
|---|---|---|
| C1 | **Only one indexable URL.** Fair copies, study notes, letters and invitations, thank-you cards, and writer sign-up all share the home page. | Google ranks pages, not sites. Each search intent ("fair copy writing service", "handwritten wedding invitations", "handwriting work from home") needs its own page with its own title, H1 and copy. |
| C2 | **The H1 has no keyword.** It reads "Neat handwritten pages, on time". | The H1 is the strongest on-page signal after the title. "Handwriting service" isn't in it. |
| C3 | **Thin copy.** About 550 visible words, and service descriptions are 5–6 words each ("Clean and neat copies of your notes."). | Not enough text for Google to match long-tail queries or judge expertise. |
| C4 | **Service cards link off-site.** Every "Learn more" goes to `app.neatink.in/order/new`, a different host, with no page explaining the service. | Internal link equity leaks to the app, and "Learn more" opens an order form instead of information. |

### High

| # | Issue | Why it matters |
|---|---|---|
| H1 | Title leads with the brand ("NeatInk – Handwriting service in India…"). | A brand nobody knows yet earns no clicks. The keyword should come first. |
| H2 | H2s are generic: "How it works?" (also a grammar slip), "Our services", "Pricing". | H2s are a secondary relevance signal and show up as sitelinks and jump links. |
| H3 | Writer recruitment, a high-volume search area ("handwriting work from home", "handwriting jobs for women"), has only a small band on the home page. | No page can rank for that intent. |
| H4 | The footer links only to `#` anchors on the same page. | No crawl paths into deeper pages. |
| H5 | The JSON-LD `Service` items have no `url` and point at nothing; there's no `BreadcrumbList`. | Missing entity links for Google's knowledge graph and no breadcrumb rich result. |
| H6 | `index.html` and `/` can both be served, and HTTP/`www` aren't redirected (the rule is commented out). | Duplicate URLs split ranking signals. |

### Medium

| # | Issue | Why it matters |
|---|---|---|
| M1 | Only 7 FAQs, none about what you can order or about choosing paper and pen. | FAQs capture question-style and voice searches. |
| M2 | No `hreflang` (`en-IN` + `x-default`). | Helps Google show the page to Indian searchers first. |
| M3 | The sitemap lists one URL. | New pages must be listed so they're found quickly. |
| M4 | The logo links to `#top` rather than `/`. | A real home link is a clearer internal-link signal. |
| M5 | Organization schema has no `image` or `description`. | A fuller entity for the knowledge panel. |

### Needs your input (I can't invent these)

| # | Issue | What to provide |
|---|---|---|
| U1 | No contact page, business address, phone or email. | E-E-A-T and local SEO depend on real contact details. Payment gateways in India also require a contact page. Add one, then add `email`, `telephone` and `address` to the Organization schema. |
| U2 | No social profiles (`sameAs`). | Add real URLs to the footer and to `sameAs` in the JSON-LD. |
| U3 | Privacy, terms and refund pages are placeholders. | Write them, remove `noindex`, add them to the sitemap. |
| U4 | Social proof: "Trusted by students & learners", plus a "Priya S. 4.9" card, while the privacy page says NeatInk hasn't opened for orders yet. | Claims you can't back up hurt trust. Swap in real reviews when you have them. Never add `aggregateRating` to the schema until the ratings are real. |
| U5 | No Google Search Console, Bing Webmaster Tools or Google Business Profile. | Verify the domain, submit the sitemap, and create a Business Profile if you have an address. |
| U6 | No blog or guides. | Long-term growth comes from helpful articles, for example "How to make neat fair-copy notes" or "Wording for handwritten wedding invitations". |

### Deliberately not targeted

"Handwritten assignment writing" keywords. NeatInk copies only what the customer provides and blocks requests for original answers. Ranking for "assignment" searches would attract the wrong orders and could look like an academic-dishonesty service. Better to skip them.

---

## The fix prompt

> You are a senior technical SEO and content specialist working on the NeatInk static site in `D:\neat-ink\landing-site` (plain HTML, no build step, domain `https://neatink.in`, market: India, language `en-IN`). Fix the issues in `SEO-AUDIT.md` (C1–C4, H1–H6, M1–M5) without changing the visual design system, and without inventing facts. Use only facts already on the site: ₹12 a page standard, Rush +40% (₹16.80), courier fee shown at checkout, PDF scan included, payment held in escrow until the customer approves, writers are women aged 18+, ID-verified, with a handwriting sample checked; writers copy only content the customer provides, word for word, and requests for original answers are blocked; the customer chooses paper and pen; chat stays in the app and phone numbers stay hidden; courier tracking is in the app; writers never pay to join, pick jobs near them, write from home and are paid after each approved order.
>
> 1. **New pages** (clean folder URLs, each `index.html`), each with a unique keyword-first `<title>` of 60 characters or fewer, a meta description of 155 characters or fewer, canonical, `hreflang`, Open Graph and Twitter tags, one keyword H1, about 500+ words of genuinely useful copy, a visible breadcrumb, a unique FAQ, a CTA to the app, links to the related services, and JSON-LD (`WebPage`, `Service` on service pages, `BreadcrumbList`, `FAQPage`):
>    - `/services/fair-copy-writing/`: "fair copy writing service"
>    - `/services/handwritten-notes/`: "handwritten notes service", study and revision notes
>    - `/services/handwritten-letters-invitations/`: "handwritten letters" and "handwritten wedding invitations"
>    - `/services/handwritten-thank-you-cards/`: "handwritten thank-you cards for business"
>    - `/handwriting-work-from-home/`: "handwriting work from home for women" (writer recruitment, with an anti-scam message; no earnings claims)
>    Share one cached stylesheet (`assets/css/page.css`) and reuse `assets/js/main.js` for the mobile menu.
> 2. **Home page:** a keyword-first title and description; an H1 that contains "Handwriting service in India" without breaking the design; descriptive H2s; service cards that link to the new pages; nav and footer links to every new page; a short keyword-rich "About" text block; 3 more FAQs, mirrored word-for-word in the JSON-LD; `url` on every Service in the schema; `image` and `description` on the Organization; `hreflang`; the logo linking to `/`.
> 3. **Crawl and index:** add every new URL to `sitemap.xml` with today's `lastmod`; add an `/index.html` → `/` 301 in `.htaccess`; add caching for `/assets/css/*` in `_headers` and `.htaccess`.
> 4. **Docs:** update `README.md` with the new pages and the steps only the owner can do (U1–U6).
> 5. **Verify:** serve locally, open every page, and check that each has exactly one H1, a unique title and description, a canonical matching its URL, JSON-LD that parses, no broken internal links, and no console errors, on both mobile and desktop.
