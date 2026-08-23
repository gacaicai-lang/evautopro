# GrandCoatings staging safety gate

Status: isolated candidate only. Do not install on production.

This must-use plugin is the first-minute guard for restoring the current
GrandCoatings snapshot into an isolated WordPress staging site. It is not a
site repair and does not replace SiteGround access control, a hosting snapshot,
an SMTP sink, or a separate staging database and file directory.

## Activation contract

Before importing the production database, put the plugin in
`wp-content/mu-plugins/` and define both values in the staging `wp-config.php`:

```php
define( 'WP_ENVIRONMENT_TYPE', 'staging' );
define( 'GC_STAGING_SAFETY_ENABLED', true );
```

The plugin is inert unless both signals are present. When active it:

- short-circuits `wp_mail()` with a failure result;
- blocks WordPress HTTP API requests unless an exact hostname is explicitly
  listed in `GC_STAGING_ALLOWED_HTTP_HOSTS`;
- disables WP-Cron, automatic updates and file modifications by default;
- forces `blog_public=0`, `noindex,nofollow,noarchive`, a crawl-blocking virtual
  `robots.txt`, and an `X-Robots-Tag` header;
- displays a persistent red administrator warning.

Do not add real email addresses, tokens or API endpoints to this file. A later
mail-capture phase should use an isolated sink and its own reviewed configuration.

## Limits

- Plugins that call raw cURL, sockets or PHP `mail()` can bypass WordPress hooks.
- Static web-server files, host-level cron and external monitoring are outside
  WordPress and must be disabled separately.
- HTTP basic authentication or Cloudflare Access remains mandatory.
- `GC_STAGING_ALLOW_FILE_MODS=true` and any HTTP host allowlist are temporary,
  reviewed maintenance exceptions, not defaults.

## Local verification

The current workstation has no PHP runtime, so local verification is limited to
static contract tests. A real staging gate must also run `php -l`, load WordPress,
and prove mail/HTTP/cron/indexing behavior before restoring any sensitive data.

```sh
node --test test/safety-gate.test.mjs
```

The plugin follows the current WordPress interfaces documented for
`wp_get_environment_type`, `pre_wp_mail`, `pre_http_request`, `wp_robots` and
`robots_txt`.
