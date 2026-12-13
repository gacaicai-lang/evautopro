import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readdir, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const rootPath = decodeURIComponent(root.pathname);
const audit = decodeURIComponent(new URL("scripts/audit-evautopro-output.mjs", root).pathname);

test("EV Auto Pro output passes the full local SEO, form, sitemap, and link gate", () => {
  const result = spawnSync(process.execPath, [audit], { encoding: "utf8", cwd: rootPath });
  assert.equal(result.status, 0, `${result.stderr}\n${result.stdout}`);

  const report = JSON.parse(result.stdout);
  assert.equal(report.ok, true);
  assert.equal(report.contentPages, 2437);
  assert.equal(report.uniqueTitles, 2437);
  assert.equal(report.uniqueCanonicals, 2437);
  assert.equal(report.formCount, 248);
  assert.equal(report.issueCount, 0);
  assert.equal(report.productionChanges, 0);
});

test("all 19 published vehicle routes have a non-empty brochure", async () => {
  const brochureDirectory = new URL("public/brochures/", root);
  const names = (await readdir(brochureDirectory)).filter((name) => name.endsWith(".pdf")).sort();
  assert.equal(names.length, 19);
  assert.ok(names.every((name) => /^evautopro-[a-z0-9-]+\.pdf$/.test(name)));

  const sizes = await Promise.all(names.map((name) => stat(new URL(name, brochureDirectory))));
  assert.ok(sizes.every(({ size }) => size > 50_000));
});
