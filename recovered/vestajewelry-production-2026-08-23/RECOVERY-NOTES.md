# Vesta Jewelry production recovery snapshot

- Captured: 2026-08-23 (Asia/Shanghai)
- Source: public production site at `https://vestajewelry.com`
- Scope: all 78 URLs listed by the production sitemap, plus 50 relative `/images/` and `/_astro/` assets referenced by the captured HTML
- SEO/GEO files: production `robots.txt`, `sitemap.xml`, and the response returned by `/llms.txt`
- Total before this note: 131 captured files, with no missing captured asset references
- Purpose: read-only recovery evidence; this directory must not be deployed directly

## Verified strengths

- `robots.txt` is valid and explicitly allows GPTBot, OAI-SearchBot, ClaudeBot, and PerplexityBot.
- `sitemap.xml` is valid XML and contains 78 URLs.
- All 78 captured pages have unique titles, canonical tags, and JSON-LD structured data.
- The crawl recovered three current blog articles plus the complete product, capability, service, learning, policy, and RFQ route set.

## Verified production gaps

- `/llms.txt` returns HTML instead of an LLM-readable text file.
- No Google Tag Manager, `gtag`, Microsoft Clarity, Plausible, or `dataLayer` markers were found in the captured HTML.
- Contact, request-quote, and newsletter forms post to `/api/rfq`.
- A safe HEAD request to `/api/rfq` returned the generic HTML route with status 200 rather than API metadata. Cloudflare Pages also shows no variables, secrets, KV, or database bindings, so persistence and notification remain unproven and must be treated as a high-risk conversion gap.
- No real POST was sent and no external email or form submission was triggered.
- All 78 captured pages contain Organization JSON-LD that identifies the contact email as a SeaJoy Sourcing address, not a Vesta-domain address. A Vesta-domain mailbox exists, but its public sales role must be confirmed before changing production.
- Across the 78 pages there are 223 form actions pointing to `/api/rfq` because RFQ, sticky-catalogue, and footer-subscription forms are repeated site-wide. This makes the unproven backend a whole-site conversion risk rather than a single contact-page defect.
- A random nonexistent path also returns the homepage with status 200, confirming a general soft-404 fallback.

This snapshot does not include Astro source files, Cloudflare Pages settings, deployment history, Functions source, or secrets. Recover the original project or a complete Pages deployment export before treating any directory as a production rollback source.
