#!/usr/bin/env node

import fs from "node:fs";
import zlib from "node:zlib";

const file = process.argv[2];
if (!file) {
  console.error("Usage: audit-wp-code-snippets.mjs <database.sql[.gz]>");
  process.exit(2);
}

const raw = fs.readFileSync(file);
const sql = file.endsWith(".gz") ? zlib.gunzipSync(raw).toString("utf8") : raw.toString("utf8");
const prefix = "INSERT INTO `abr_snippets` VALUES ";
const start = sql.indexOf(prefix);
if (start < 0) {
  console.error("abr_snippets INSERT not found");
  process.exit(1);
}

const statementStart = start + prefix.length;
const statementEnd = sql.indexOf(";\n", statementStart);
if (statementEnd < 0) {
  console.error("abr_snippets INSERT terminator not found");
  process.exit(1);
}

const input = sql.slice(statementStart, statementEnd);
const rows = [];
let row = [];
let field = "";
let quoted = false;
let escaped = false;
let depth = 0;

for (let i = 0; i < input.length; i += 1) {
  const ch = input[i];
  if (quoted) {
    if (escaped) {
      field += ch;
      escaped = false;
    } else if (ch === "\\") {
      escaped = true;
    } else if (ch === "'") {
      quoted = false;
    } else {
      field += ch;
    }
    continue;
  }

  if (ch === "'") {
    quoted = true;
  } else if (ch === "(") {
    if (depth > 0) field += ch;
    depth += 1;
  } else if (ch === ")") {
    depth -= 1;
    if (depth === 0) {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  } else if (ch === "," && depth === 1) {
    row.push(field.trim());
    field = "";
  } else if (depth > 0) {
    field += ch;
  }
}

const flagsFor = (code) => ({
  fixedQuerySecret: /\$_(?:GET|POST|REQUEST).*?(?:token|secret|_x_action)/is.test(code),
  unauthenticatedInitHook: /add_action\(["']init["']/i.test(code) && !/current_user_can|is_user_logged_in|check_admin_referer|wp_verify_nonce/i.test(code),
  fileWrite: /file_put_contents|fopen\s*\([^,]+,["'][awx]|wp_mkdir_p|copy\s*\(|unlink\s*\(/i.test(code),
  databaseWrite: /\b(?:update_|delete_|insert_|wp_update_|wp_delete_|set_theme_mod|update_option|delete_option)\w*\s*\(/i.test(code),
  restRoute: /register_rest_route\s*\(/i.test(code),
  restAdminPermission: /permission_callback[\s\S]{0,300}current_user_can\s*\(["']manage_options["']/i.test(code),
});

const summary = rows.map((fields) => {
  const [id, name, , code, , scope, , priority, active, modified] = fields;
  return {
    id: Number(id),
    name,
    active: active === "1",
    scope,
    priority: Number(priority),
    modified,
    flags: flagsFor(code),
  };
});

const risky = summary.filter((item) => Object.values(item.flags).some(Boolean));
console.log(JSON.stringify({
  total: summary.length,
  active: summary.filter((item) => item.active).length,
  activeTemporary: summary.filter((item) => item.active && /temp|diag|grep|fix|setter/i.test(item.name)).map(({ id, name }) => ({ id, name })),
  activeRestRoutes: summary.filter((item) => item.active && item.flags.restRoute).map(({ id, name, flags }) => ({ id, name, adminPermission: flags.restAdminPermission })),
  risky,
}, null, 2));
