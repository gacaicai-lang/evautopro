import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const plugin = await readFile(new URL("../mu-plugins/sjc-staging-safety.php", import.meta.url), "utf8");

test("SeaJoyCandle safety requires both staging signals", () => {
  assert.match(plugin, /defined\( 'SJC_STAGING_SAFETY_ENABLED' \)/);
  assert.match(plugin, /true === SJC_STAGING_SAFETY_ENABLED/);
  assert.match(plugin, /'staging' === wp_get_environment_type\(\)/);
  assert.match(plugin, /if \( ! sjc_staging_safety_is_enabled\(\) \) \{\s*return;/);
});

test("SeaJoyCandle safety fails mail and blocks WordPress HTTP", () => {
  assert.match(plugin, /add_filter\( 'pre_wp_mail'.*PHP_INT_MAX, 2 \)/);
  assert.match(plugin, /function sjc_staging_safety_block_mail[\s\S]*?return false;/);
  assert.match(plugin, /add_filter\( 'pre_http_request'.*PHP_INT_MAX, 3 \)/);
  assert.match(plugin, /'sjc_staging_http_blocked'/);
});

test("SeaJoyCandle safety disables background mutation and indexing", () => {
  for (const constant of ["DISABLE_WP_CRON", "AUTOMATIC_UPDATER_DISABLED", "DISALLOW_FILE_MODS"]) {
    assert.match(plugin, new RegExp(`define\\( '${constant}', true \\)`));
  }
  assert.match(plugin, /add_filter\( 'pre_option_blog_public'/);
  assert.match(plugin, /User-agent: \*\\nDisallow: \/\\n/);
  assert.match(plugin, /X-Robots-Tag.*noindex, nofollow, noarchive/);
});

test("SeaJoyCandle safety contains no credential or destination", () => {
  assert.doesNotMatch(plugin, /@[a-z0-9.-]+\.[a-z]{2,}/i);
  assert.doesNotMatch(plugin, /https?:\/\//i);
  assert.doesNotMatch(plugin, /(api[_-]?key|password|secret|bearer)\s*[:=]/i);
  assert.doesNotMatch(plugin, /\bsjs_staging_/);
});
