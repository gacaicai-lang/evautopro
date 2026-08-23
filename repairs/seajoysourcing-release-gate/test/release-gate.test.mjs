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

test("baseline preserves the business site and proves RFQ is missing", () => {
  assert.equal(baseline.content.businessPages, 28);
  assert.equal(baseline.content.internalSnsPages, 3);
  assert.equal(baseline.content.navigation, 1);
  assert.equal(baseline.rfq.quoteForms, 0);
  assert.equal(baseline.indexing.homeNoindex, true);
  assert.equal(baseline.noFormsSubmitted, true);
});

test("current production baseline and false attestations fail", () => {
  const result = spawnSync(process.execPath, [gatePath, baselinePath, baselinePath, attestationPath], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /quote page must render exactly one approved RFQ form/);
  assert.match(result.stderr, /legacyFluentDataIsolated must be true/);
});

test("complete isolated RFQ candidate with attestations passes", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "seajoysourcing-gate-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const candidate = structuredClone(baseline);
  candidate.origin = "https://staging.seajoysourcing.invalid";
  candidate.rfq = { homeForms: 0, contactForms: 0, quoteForms: 1, quoteControls: 9, hasFileInput: true, hasConsent: true, hasAntiSpam: true };
  candidate.quality = { homeH1: 1, contactH1: 1, quoteH1: 1, internalHttpReferences: 0 };
  candidate.indexing = { ...candidate.indexing, homeNoindex: false, contactNoindex: false, quoteNoindex: false, sitemapStatus: 200, pageSitemapStatus: 200, llmsStatus: 200, insecureSitemapLocs: 0, snsSitemapLocs: 0 };
  candidate.internalSns = { statuses: [404, 404, 404], noindex: [true, true, true] };
  candidate.discoverability = { tracking: true, jsonLd: true };
  candidate.securityHeaders = { hsts: true, nosniff: true, referrerPolicy: true, permissionsPolicy: true };
  const attestation = JSON.parse(await readFile(attestationPath, "utf8"));
  for (const key of Object.keys(attestation)) if (key !== "notes") attestation[key] = true;
  const candidatePath = join(directory, "candidate.json");
  const approvedPath = join(directory, "attestation.json");
  await Promise.all([writeFile(candidatePath, JSON.stringify(candidate)), writeFile(approvedPath, JSON.stringify(attestation))]);
  const result = spawnSync(process.execPath, [gatePath, baselinePath, candidatePath, approvedPath], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /release gate passed/);
});

test("business page loss blocks an otherwise approved shape", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "seajoysourcing-loss-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const candidate = structuredClone(baseline);
  candidate.content.businessPages = 27;
  const candidatePath = join(directory, "candidate.json");
  await writeFile(candidatePath, JSON.stringify(candidate));
  const result = spawnSync(process.execPath, [gatePath, baselinePath, candidatePath, attestationPath], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /business pages must not decrease below 28/);
});

test("baseline and template contain no contact data or credentials", async () => {
  const serialized = `${JSON.stringify(baseline)}${await readFile(attestationPath, "utf8")}`;
  assert.doesNotMatch(serialized, /@[a-z0-9.-]+\.[a-z]{2,}/i);
  assert.doesNotMatch(serialized, /password|api[_-]?key|bearer\s+[a-z0-9]/i);
});
