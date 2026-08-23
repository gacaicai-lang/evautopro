# Auro Quartz production recovery snapshot

- Captured: 2026-08-23 (Asia/Shanghai)
- Source: public production site at `https://auroquartz.com`
- Scope: 18 routed HTML responses and all 32 relative `/images/` and `/_astro/` assets referenced by those pages
- Total: 50 production files, with no missing captured asset references
- Historical full-source location: `/Users/linlin/sites/auroquartz.com` on the old computer
- Purpose: read-only recovery evidence; this directory must not be deployed directly

## Verified production gaps

- `/robots.txt` returns the home page HTML instead of a robots file.
- `/sitemap.xml` returns the home page HTML instead of an XML sitemap.
- `/case-studies` is linked in the footer but falls back to the home page content and home-page H1.
- No Google Tag Manager, `gtag`, Microsoft Clarity, Plausible, or `dataLayer` markers were found in the captured HTML.
- The contact form is client-side `mailto:` only. It opens the visitor's email client and provides no server-side inquiry persistence or notification evidence.
- The contact destination is a mailbox on another business domain rather than an `auroquartz.com` mailbox.

This snapshot does not include Astro source files, Cloudflare Pages settings, deployment history, or secrets. Recover the old-computer project or a complete Pages deployment export before treating any directory as a production rollback source.

## Isolated preview candidate

- Business gate: `continue operating`; stop all extension or deployment work if that classification changes.
- `repairs/auroquartz-preview/` can reconstruct a disposable local build from this snapshot.
- The candidate excludes the captured `/case-studies` soft 404, adds real crawl-control files and metadata, and disables all known contact side effects.
- Its automated contract passes 7/7 tests, but the candidate remains unconnected and undeployed.
- Neither this snapshot nor the generated preview replaces the missing Astro source, Pages configuration, deployment history, or a verified rollback artifact.
