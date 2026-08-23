# GI Plastic staging safety gate

Status: isolated candidate only. Do not install on production.

GI Plastic has passed the business-use gate and remains a live business site,
but its current Hostinger stack is old and no verified full backup or staging
copy has been obtained. This must-use plugin is only a first-minute isolation
guard for a future staging restore. It is not a production repair and does not
replace a Hostinger snapshot, a complete files+database+media export, access
control, a mail sink or a separate staging database.

## Activation contract

Install the candidate in the isolated copy's `wp-content/mu-plugins/` before
importing production data, then define both values in staging `wp-config.php`:

```php
define( 'WP_ENVIRONMENT_TYPE', 'staging' );
define( 'GIP_STAGING_SAFETY_ENABLED', true );
```

The plugin is inert unless both independent signals are present. When active it:

- fails every `wp_mail()` call before delivery;
- blocks WordPress HTTP API requests unless an exact hostname is temporarily
  listed in `GIP_STAGING_ALLOWED_HTTP_HOSTS`;
- disables WP-Cron, automatic updates and file modifications by default;
- forces `blog_public=0`, page-level noindex, a crawl-blocking virtual
  `robots.txt`, `X-Robots-Tag` and private/no-store caching;
- displays a persistent administrator warning.

Do not add a real recipient, token or production endpoint to this package.

## Restore and upgrade order

1. Obtain and verify a Hostinger full files+database+media backup.
2. Create a separate, access-controlled staging origin and database.
3. Install and behavior-test this gate before importing production data.
4. Import the backup with mail, webhooks, Cron and indexing blocked.
5. Run `../giplastic-staging-readiness/` and visual/form checks on the unchanged
   restore before attempting any upgrade.
6. Test one checkpoint at a time: WordPress 5.9→6.2, 6.2→6.8, then PHP 8.1/8.2.
   Preserve a restore point and rerun all checks after every checkpoint.

## Limits and required staging proof

- Raw cURL, sockets, direct PHP `mail()`, host cron and static files can bypass
  WordPress hooks and require separate checks.
- HTTP basic authentication or Cloudflare Access remains mandatory.
- `GIP_STAGING_ALLOW_FILE_MODS=true` and any HTTP allowlist are temporary,
  reviewed maintenance exceptions.
- This workstation has no PHP runtime. Before use, staging must pass `php -l`,
  WordPress bootstrap, mail/HTTP/Cron/indexing behavior tests and a rollback drill.

Local static verification:

```sh
node --test test/safety-gate.test.mjs
```
