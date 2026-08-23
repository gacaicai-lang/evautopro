# SeaJoyCandle release gate

Business gate: continue operating. Production remains index-frozen.

This package converts the current nine audit findings into a fail-closed release
gate. The probe performs public GET requests only; it does not submit a form or
store lead data. A candidate cannot pass merely because its pages return 200.

The gate requires:

- no loss below 10 pages, 31 products, 7 posts and 1 navigation record;
- an isolated candidate origin and HTTP 200 for every key page/REST collection;
- one approved RFQ form on home and contact, one H1 per page, no placeholder or
  wrong-brand text, and no internal HTTP URL;
- indexable home/contact, but a real noindex 404; working sitemap and llms.txt;
- reviewed JSON-LD, one non-PII tracking system and four security headers;
- independent attestations for isolated staging, mail/webhook capture, virtual
  form delivery, rollback restore, privacy/consent and production authorization.

Run the public or protected-staging probe:

```sh
node probe.mjs https://staging.example.invalid
```

Then check a saved candidate and a separately reviewed attestation:

```sh
node release-gate.mjs baseline.json candidate.json attestation.json
node --test test/release-gate.test.mjs
```

The current production baseline is expected to fail. Do not change the template
attestation to true without evidence, and never put recipients, test leads,
passwords or tokens in these files. Passing this gate still does not deploy or
authorize a production change.

## First-minute staging isolation

Before importing the production database into an access-controlled, separate
staging origin, install `mu-plugins/sjc-staging-safety.php` and define both:

```php
define( 'WP_ENVIRONMENT_TYPE', 'staging' );
define( 'SJC_STAGING_SAFETY_ENABLED', true );
```

The candidate is inert unless both signals are present. When active it fails
mail, blocks WordPress HTTP API traffic, disables Cron/automatic updates/file
modification and forces private noindex responses. It does not cover raw cURL,
direct PHP `mail()`, host cron or static files; staging must separately prove
those paths are contained before production data is imported.
