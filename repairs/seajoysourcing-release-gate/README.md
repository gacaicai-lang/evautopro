# SeaJoySourcing release gate

Business gate: continue operating. Production remains index-frozen.

This package prevents the current “Free RFQ Form” promise from being released
without a real, safely tested RFQ. Its probe uses GET only and submits no form.

The automatic gate requires:

- no loss below 28 public business pages and one navigation record;
- one RFQ form with enough controls, attachment, explicit consent and anti-spam;
- one H1 on home/contact/quote, HTTPS-only internal references and sitemap URLs;
- indexable business pages, a noindex 404, working sitemap and llms.txt;
- internal SNS pages removed or noindex and always excluded from sitemap;
- reviewed JSON-LD, non-PII tracking and four browser security headers.

Twelve separate attestations are also mandatory for isolated staging, outbound
side-effect capture, legacy Fluent data isolation, virtual persistence and
notification, attachment security, anti-spam/rate limiting, failure closure,
claims evidence, privacy/consent, rollback restore and production authorization.

```sh
node probe.mjs https://staging.example.invalid
node release-gate.mjs baseline.json candidate.json attestation.json
node --test test/release-gate.test.mjs
```

The production baseline is expected to fail. Never change evidence fields to
make the gate green, and never store recipients, leads or credentials here.
Passing this gate does not itself deploy or authorize production changes.

## First-minute staging isolation

Before importing the production database into an access-controlled, separate
staging origin, install `mu-plugins/sjs-staging-safety.php` and define both:

```php
define( 'WP_ENVIRONMENT_TYPE', 'staging' );
define( 'SJS_STAGING_SAFETY_ENABLED', true );
```

The candidate is inert unless both signals are present. When active it fails
mail, blocks WordPress HTTP API traffic, disables Cron/automatic updates/file
modification and forces private noindex responses. It does not cover raw cURL,
direct PHP `mail()`, host cron or static files; staging must separately prove
those paths are contained before production data or legacy Fluent submissions
are imported.
