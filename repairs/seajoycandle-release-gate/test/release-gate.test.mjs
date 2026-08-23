import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = new URL("../", import.meta.url);
const baselinePath = fileURLToPath(new URL("baseline.json", root));
const gatePath = fileURLToPath(new URL("release-gate.mjs", root));
const attestationPath = fileURLToPath(new URL("attestation.template.json", root));
const baseline = JSON.parse(await readFile(baselinePath, "utf8"));

test("baseline preserves current content and proves production is not releasable", () => {
  assert.deepEqual(baseline.content, { pages: 10, products: 31, posts: 7, navigation: 1 });
  assert.deepEqual(baseline.conversion, { homeForms: 5, contactForms: 6 });
  assert.equal(baseline.indexing.homeNoindex, true);
  assert.equal(baseline.indexing.sitemapStatus, 404);
  assert.equal(baseline.noFormsSubmitted, true);
});

test("current baseline and false attestations fail the release gate", () => {
  const result = spawnSync(process.execPath, [gatePath, baselinePath, baselinePath, attestationPath], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /home must render exactly one approved RFQ form/);
  assert.match(result.stderr, /productionAuthorizationRecorded must be true/);
});

test("fully remediated candidate with attestations passes", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "seajoycandle-gate-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const candidate = structuredClone(baseline);
  candidate.origin = "https://staging.seajoycandle.invalid";
  candidate.conversion = { homeForms: 1, contactForms: 1 };
  candidate.quality = { homeH1: 1, contactH1: 1, loremIpsum: 0, wrongBrand: 0, internalHttpReferences: 0 };
  candidate.indexing = { homeNoindex: false, contactNoindex: false, notFoundNoindex: true, sitemapStatus: 200, llmsStatus: 200, notFoundStatus: 404 };
  candidate.discoverability = { tracking: true, jsonLd: true };
  candidate.securityHeaders = { hsts: true, nosniff: true, referrerPolicy: true, permissionsPolicy: true };
  const attestation = JSON.parse(await readFile(attestationPath, "utf8"));
  for (const key of Object.keys(attestation)) if (key !== "notes") attestation[key] = true;
  const candidatePath = join(directory, "candidate.json");
  const approvedPath = join(directory, "attestation.json");
  await Promise.all([
    writeFile(candidatePath, JSON.stringify(candidate)),
    writeFile(approvedPath, JSON.stringify(attestation)),
  ]);
  const result = spawnSync(process.execPath, [gatePath, baselinePath, candidatePath, approvedPath], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /release gate passed/);
});

test("content loss still fails an otherwise approved candidate", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "seajoycandle-loss-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const candidate = structuredClone(baseline);
  candidate.content.products = 30;
  const candidatePath = join(directory, "candidate.json");
  await writeFile(candidatePath, JSON.stringify(candidate));
  const result = spawnSync(process.execPath, [gatePath, baselinePath, candidatePath, attestationPath], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /content\.products must not decrease below 31/);
});

test("baseline and template contain no contact data or credentials", async () => {
  const serialized = `${JSON.stringify(baseline)}${await readFile(attestationPath, "utf8")}`;
  assert.doesNotMatch(serialized, /@[a-z0-9.-]+\.[a-z]{2,}/i);
  assert.doesNotMatch(serialized, /password|api[_-]?key|bearer\s+[a-z0-9]/i);
});
