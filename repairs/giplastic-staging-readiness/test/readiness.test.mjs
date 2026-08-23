import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = new URL("../", import.meta.url);
const comparePath = fileURLToPath(new URL("compare.mjs", root));
const baselinePath = fileURLToPath(new URL("baseline.json", root));
const baseline = JSON.parse(await readFile(new URL("baseline.json", root), "utf8"));

test("baseline preserves the current public business inventory", () => {
  assert.equal(baseline.mode, "public-get-only");
  assert.equal(baseline.noFormsSubmitted, true);
  assert.deepEqual(baseline.counts, {
    pages: 11,
    products: 8,
    posts: 3,
    contactForms: 3,
    elementorContactForms: 3,
  });
});

test("baseline records the old stack without treating SiteGround as production", () => {
  assert.ok(baseline.technology.generators.includes("WordPress 5.9.16"));
  assert.ok(baseline.technology.generators.includes("WooCommerce 6.5.1"));
  assert.match(baseline.technology.phpHeader, /PHP\/7\.4\.33/);
  assert.equal(baseline.technology.platformHeader, "hostinger");
});

test("baseline contains no submitted form data or secret values", () => {
  const serialized = JSON.stringify(baseline);
  assert.doesNotMatch(serialized, /password|api[_-]?key|bearer\s+[a-z0-9]/i);
  assert.doesNotMatch(serialized, /@[a-z0-9.-]+\.[a-z]{2,}/i);
});

test("comparator accepts the unchanged baseline", () => {
  const result = spawnSync(process.execPath, [
    comparePath,
    baselinePath,
    baselinePath,
  ], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /public contract passed/);
});

test("comparator rejects silent product loss", async (t) => {
  const broken = structuredClone(baseline);
  broken.counts.products -= 1;
  const directory = await mkdtemp(join(tmpdir(), "giplastic-readiness-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const candidatePath = join(directory, "candidate.json");
  await writeFile(candidatePath, JSON.stringify(broken));
  const result = spawnSync(process.execPath, [
    comparePath,
    baselinePath,
    candidatePath,
  ], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /counts\.products: expected 8, got 7/);
});
