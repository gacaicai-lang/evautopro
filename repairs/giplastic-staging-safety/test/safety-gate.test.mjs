import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pluginUrl = new URL("../mu-plugins/gip-staging-safety.php", import.meta.url);
const plugin = await readFile(pluginUrl, "utf8");

test("requires explicit enablement and the WordPress staging environment", () => {
  assert.match(plugin, /defined\( 'GIP_STAGING_SAFETY_ENABLED' \)/);
  assert.match(plugin, /true === GIP_STAGING_SAFETY_ENABLED/);
  assert.match(plugin, /'staging' === wp_get_environment_type\(\)/);
  assert.match(plugin, /if \( ! gip_staging_safety_is_enabled\(\) \) \{\s*return;/);
});

test("fails mail and blocks WordPress HTTP before delivery", () => {
  assert.match(plugin, /add_filter\( 'pre_wp_mail'.*PHP_INT_MAX, 2 \)/);
  assert.match(plugin, /function gip_staging_safety_block_mail[\s\S]*?return false;/);
  assert.match(plugin, /add_filter\( 'pre_http_request'.*PHP_INT_MAX, 3 \)/);
  assert.match(plugin, /new WP_Error\([\s\S]*?'gip_staging_http_blocked'/);
  assert.match(plugin, /GIP_STAGING_ALLOWED_HTTP_HOSTS/);
});

test("disables cron, automatic updates and file modification by default", () => {
  for (const constant of ["DISABLE_WP_CRON", "AUTOMATIC_UPDATER_DISABLED", "DISALLOW_FILE_MODS"]) {
    assert.match(plugin, new RegExp(`define\\( '${constant}', true \\)`));
  }
  assert.match(plugin, /GIP_STAGING_ALLOW_FILE_MODS/);
});

test("forces noindex through option, meta, robots and response headers", () => {
  assert.match(plugin, /add_filter\( 'pre_option_blog_public'/);
  assert.match(plugin, /\$robots\['noindex'\]\s+= true;/);
  assert.match(plugin, /\$robots\['nofollow'\]\s+= true;/);
  assert.match(plugin, /User-agent: \*\\nDisallow: \/\\n/);
  assert.match(plugin, /X-Robots-Tag.*noindex, nofollow, noarchive/);
  assert.match(plugin, /Cache-Control.*private, no-store/);
});

test("uses a GI Plastic-only namespace and contains no outbound secret", () => {
  assert.doesNotMatch(plugin, /\bgc_staging_/);
  assert.doesNotMatch(plugin, /@[a-z0-9.-]+\.[a-z]{2,}/i);
  assert.doesNotMatch(plugin, /https?:\/\//i);
  assert.doesNotMatch(plugin, /(api[_-]?key|password|secret|bearer)\s*[:=]/i);
});

test("documents full-backup, isolated-restore and checkpoint requirements", async () => {
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  assert.match(readme, /full files\+database\+media backup/i);
  assert.match(readme, /separate, access-controlled staging origin and database/i);
  assert.match(readme, /WordPress 5\.9→6\.2, 6\.2→6\.8, then PHP 8\.1\/8\.2/);
  assert.match(readme, /rollback drill/i);
});
