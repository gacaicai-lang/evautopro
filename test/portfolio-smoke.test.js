import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("portfolio smoke is read-only and scoped to the continue queue", async () => {
  const [script, cockpit, report] = await Promise.all([
    readFile(new URL("scripts/smoke-continue-sites.mjs", root), "utf8"),
    readFile(new URL("website-cockpit/app/data.ts", root), "utf8"),
    readFile(new URL("audits/continue-sites-smoke-2026-08-23.md", root), "utf8"),
  ]);

  const continueLines = cockpit.split("\n").filter((line) => line.includes('businessUse:"继续运营"'));
  const domains = continueLines.map((line) => line.match(/domain:"([^"]+)"/)?.[1]).filter(Boolean).sort();

  assert.deepEqual(domains, [
    "auroquartz.com",
    "caimind.com",
    "caimind.pro",
    "evautopro.com",
    "giplastic.com",
    "grandcoatings.com",
    "horse-stall-systems-index.caiops.workers.dev",
    "seajoycandle.com",
    "seajoysourcing.com",
    "verdascapes.com",
    "vestajewelry.com",
  ]);
  assert.ok(continueLines.every((line) => line.includes("productionAuthorized:false")));
  assert.match(script, /method: "GET"/);
  assert.match(script, /formSubmissions: 0/);
  assert.match(script, /productionChanges: 0/);
  assert.doesNotMatch(script, /method: ["'](?:POST|PUT|PATCH|DELETE)["']/i);
  assert.doesNotMatch(script, /\.submit\s*\(|CF_API_TOKEN|password|authorization:/i);
  assert.equal((report.match(/^\| (?:auroquartz|caimind|evautopro|giplastic|grandcoatings|seajoycandle|seajoysourcing|verdascapes|vestajewelry)\.(?:com|pro) /gm) ?? []).length, 10);
  assert.match(cockpit, /horse-stall-systems-index\.caiops\.workers\.dev[\s\S]*?4138caf3回滚基线完成\/正式上线冻结/);
  assert.match(report, /仅执行公开 `GET`/);
  assert.match(report, /未提交表单/);
});
