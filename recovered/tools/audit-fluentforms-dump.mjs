#!/usr/bin/env node

import fs from "node:fs";
import zlib from "node:zlib";

const file = process.argv[2];
if (!file) {
  console.error("Usage: audit-fluentforms-dump.mjs <database.sql[.gz]>");
  process.exit(2);
}

const raw = fs.readFileSync(file);
const sql = file.endsWith(".gz") ? zlib.gunzipSync(raw).toString("utf8") : raw.toString("utf8");
const formsTableMatch = sql.match(/CREATE TABLE `([^`]*fluentform_forms)`/);
if (!formsTableMatch) {
  console.error("Fluent Forms tables not found");
  process.exit(1);
}
const tablePrefix = formsTableMatch[1].slice(0, -"fluentform_forms".length);

function parseRows(table) {
  const prefix = `INSERT INTO \`${table}\` VALUES `;
  const start = sql.indexOf(prefix);
  if (start < 0) return [];
  const inputStart = start + prefix.length;
  const inputEnd = sql.indexOf(";\n", inputStart);
  if (inputEnd < 0) throw new Error(`${table} INSERT terminator not found`);
  const input = sql.slice(inputStart, inputEnd);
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
        const replacements = { n: "\n", r: "\r", t: "\t", "0": "\0" };
        field += replacements[ch] ?? ch;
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
    if (ch === "'") quoted = true;
    else if (ch === "(") {
      if (depth > 0) field += ch;
      depth += 1;
    } else if (ch === ")") {
      depth -= 1;
      if (depth === 0) {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = "";
      } else field += ch;
    } else if (ch === "," && depth === 1) {
      row.push(field.trim());
      field = "";
    } else if (depth > 0) field += ch;
  }
  return rows;
}

const forms = parseRows(`${tablePrefix}fluentform_forms`).map((row) => ({
  id: Number(row[0]),
  title: row[1],
  status: row[2],
}));

const notificationRows = parseRows(`${tablePrefix}fluentform_form_meta`).filter((row) => row[2] === "notifications");
const notifications = notificationRows.map((row) => {
  let value;
  try {
    value = JSON.parse(row[3]);
  } catch {
    return { formId: Number(row[1]), validJson: false, enabled: null, recipientConfigured: false };
  }
  const sendTo = value?.sendTo ?? {};
  return {
    formId: Number(row[1]),
    validJson: true,
    enabled: value?.enabled === true,
    recipientConfigured: Boolean(sendTo.email || sendTo.field || (Array.isArray(sendTo.routing) && sendTo.routing.some((item) => item?.email))),
  };
});

const submissions = parseRows(`${tablePrefix}fluentform_submissions`).map((row) => ({
  formId: Number(row[1]),
  createdAt: row[19],
}));
const dates = submissions.map((item) => item.createdAt).filter((item) => item && item !== "NULL").sort();
const submissionCountByForm = Object.fromEntries(
  [...new Set(submissions.map((item) => item.formId))].sort((a, b) => a - b).map((formId) => [formId, submissions.filter((item) => item.formId === formId).length]),
);

console.log(JSON.stringify({
  forms,
  notificationCount: notifications.length,
  notifications,
  submissions: {
    total: submissions.length,
    byForm: submissionCountByForm,
    oldest: dates.at(0) ?? null,
    newest: dates.at(-1) ?? null,
  },
}, null, 2));
