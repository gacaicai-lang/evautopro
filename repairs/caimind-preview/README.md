# CaiMind isolated preview reconstruction

## Business gate

- Portfolio classification: **continue operating**.
- Evidence: the site has a distinct AI × foreign-trade automation content position and current published content.
- `caimind.pro` is a separate, pending-retention asset. Its SiteGround source and preview must not be used for `caimind.com`.
- If `caimind.com` changes to pending or archive, stop all extension and deployment work here.

## Candidate scope

This disposable local build reconstructs the 43 URLs and 38 same-origin assets captured from public production on 2026-08-23. It does not connect to Cloudflare and does not submit forms or contact anyone.

It:

- preserves every current sitemap route, unique title, canonical, and single H1;
- adds a real 404 page and explicit redirects for `/system` and the legacy `/sitemap.xml` path;
- changes the broken `/system/` reference in `llms.txt` to `/solutions/`;
- replaces the conflicting 15/16-year claims with the conservative phrase “多年” until the owner confirms one exact figure;
- disables the current WeChat, `/about#contact`, and affiliate actions in the preview;
- declares Pages preview noindex headers and baseline static security headers;
- applies the noindex header to every host as a fail-safe if the preview output
  is accidentally attached to a custom domain;
- hashes every generated file.

## Explicitly unresolved

- Original Astro source, Git remote access, Pages configuration, deployment history, and a verified rollback artifact are still missing.
- A real business contact channel, privacy/terms text, analytics/consent design, and any server-side inquiry workflow are not implemented.
- No content was invented for empty categories.
- The public snapshot and this candidate are not production rollback sources and must not be deployed to the custom domain.

## Verify locally

```bash
npm test
```

When original source or a complete Pages deployment export is recovered, build
it separately and validate its output with an absolute path:

```bash
node ../../scripts/check-static-source-output.mjs caimind.com /absolute/path/to/candidate-output
```

The portfolio gate requires all 43 reviewed routes plus valid robots, sitemap,
llms.txt and noindex 404 surfaces. A passing candidate remains unauthorized for
preview or production until the separate backup, isolation and approval gates
are satisfied.

Any future preview must be a protected, non-production, noindex target. Production promotion requires the original source or a complete deployment artifact, a verified rollback path, human confirmation of business facts and contact destinations, and explicit approval.
