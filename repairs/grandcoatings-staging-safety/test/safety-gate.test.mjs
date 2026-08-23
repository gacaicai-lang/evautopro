import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pluginUrl = new URL("../mu-plugins/gc-staging-safety.php", import.meta.url);
const plugin = await readFile(pluginUrl, "utf8");

test("requires both explicit enablement and the WordPress staging environment", () => {
  assert.match(plugin, /defined\( 'GC_STAGING_SAFETY_ENABLED' \)/);
  assert.match(plugin, /true === GC_STAGING_SAFETY_ENABLED/);
  assert.match(plugin, /'staging' === wp_get_environment_type\(\)/);
  assert.match(plugin, /if \( ! gc_staging_safety_is_enabled\(\) \) \{\s*return;/);
});

test("blocks mail and WordPress HTTP requests before external delivery", () => {
  assert.match(plugin, /add_filter\( 'pre_wp_mail'.*PHP_INT_MAX, 2 \)/);
  assert.match(plugin, /function gc_staging_safety_block_mail[\s\S]*?return false;/);
  assert.match(plugin, /add_filter\( 'pre_http_request'.*PHP_INT_MAX, 3 \)/);
  assert.match(plugin, /new WP_Error\([\s\S]*?'gc_staging_http_blocked'/);
  assert.match(plugin, /GC_STAGING_ALLOWED_HTTP_HOSTS/);
});

test("disables cron, automatic updates and file modifications by default", () => {
  for (const constant of ["DISABLE_WP_CRON", "AUTOMATIC_UPDATER_DISABLED", "DISALLOW_FILE_MODS"]) {
    assert.match(plugin, new RegExp(`define\\( '${constant}', true \\)`));
  }
  assert.match(plugin, /GC_STAGING_ALLOW_FILE_MODS/);
});

test("forces noindex through options, meta, robots.txt and headers", () => {
  assert.match(plugin, /add_filter\( 'pre_option_blog_public'/);
  assert.match(plugin, /\$robots\['noindex'\]\s+= true;/);
  assert.match(plugin, /\$robots\['nofollow'\]\s+= true;/);
  assert.match(plugin, /User-agent: \*\\nDisallow: \/\\n/);
  assert.match(plugin, /X-Robots-Tag.*noindex, nofollow, noarchive/);
});

test("contains no production recipient, credential or outbound endpoint", () => {
  assert.doesNotMatch(plugin, /@[a-z0-9.-]+\.[a-z]{2,}/i);
  assert.doesNotMatch(plugin, /https?:\/\//i);
  assert.doesNotMatch(plugin, /(api[_-]?key|password|secret|bearer)\s*[:=]/i);
});
