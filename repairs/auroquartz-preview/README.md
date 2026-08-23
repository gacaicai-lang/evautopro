# AuroQuartz isolated preview reconstruction

## Business gate

- Portfolio classification: **continue operating**.
- Reason for doing this work: the public site is a coherent B2B quartz-surface site with live product, application, project, quality, company, and contact content.
- If the business classification changes to pending or archive, stop here and do not deploy or extend this package.

## What this package is

This is a disposable, local-only preview reconstruction from the public production snapshot captured on 2026-08-23. It creates a testable static build while keeping production unchanged.

The build:

- keeps the 17 distinct public routes and captured static assets;
- removes the captured `/case-studies` home-page soft 404 and redirects that path to `/projects`;
- creates real `404.html`, `robots.txt`, `sitemap.xml`, and `llms.txt` files;
- adds canonical, Open Graph, Twitter Card, and minimal `WebSite` JSON-LD metadata;
- declares preview-host noindex headers and conservative static security headers;
- applies the noindex header to every host as a fail-safe if the preview output
  is accidentally attached to a custom domain;
- disables the legacy `mailto:` inquiry behavior, WhatsApp jumps, and Cloudflare-obfuscated email links so preview tests cannot contact anyone;
- writes `dist/BUILD-MANIFEST.sha256` for generated-output integrity checks.

## What this package is not

- It is **not** the original Astro source.
- It is **not** a verified Cloudflare Pages deployment export or production rollback source.
- It does not contain Pages settings, deployment history, environment variables, bindings, tokens, or secrets.
- It does not implement a real inquiry backend, analytics, consent management, certification evidence, testimonials, or legal policy content.
- It must not be deployed to the production custom domain.

The historical source path is `/Users/linlin/sites/auroquartz.com` on the old computer. Recover that project or a complete deployment artifact before production changes.

## Local verification

```bash
npm test
```

The generated `dist/` directory is intentionally ignored. Any future preview deployment must use a non-production branch/project, remain noindexed, have outbound actions disabled, and be protected from public use until a human checks the exact deployment target and rollback plan.
