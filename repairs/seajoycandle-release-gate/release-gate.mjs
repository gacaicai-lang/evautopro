import { readFile } from "node:fs/promises";

const [baselinePath, candidatePath, attestationPath] = process.argv.slice(2);
if (!baselinePath || !candidatePath || !attestationPath) {
  throw new Error("Usage: node release-gate.mjs baseline.json candidate.json attestation.json");
}

const [baseline, candidate, attestation] = await Promise.all([
  readFile(baselinePath, "utf8").then(JSON.parse),
  readFile(candidatePath, "utf8").then(JSON.parse),
  readFile(attestationPath, "utf8").then(JSON.parse),
]);

const failures = [];
const requireValue = (condition, message) => { if (!condition) failures.push(message); };

requireValue(candidate.schemaVersion === baseline.schemaVersion, "schema version must match the baseline");
requireValue(candidate.noFormsSubmitted === true, "probe must remain GET-only and submit no forms");
requireValue(candidate.origin !== baseline.origin, "release candidate must be an isolated non-production origin");

for (const key of ["pages", "products", "posts", "navigation"]) {
  requireValue(candidate.content?.[key] >= baseline.content?.[key], `content.${key} must not decrease below ${baseline.content?.[key]}`);
}

const responseByPath = new Map((candidate.responses || []).map((item) => [item.path, item]));
for (const path of [
  "/",
  "/contact/",
  "/robots.txt",
  "/wp-json/wp/v2/pages?per_page=100",
  "/wp-json/wp/v2/product?per_page=100",
  "/wp-json/wp/v2/posts?per_page=100",
  "/wp-json/wp/v2/navigation?per_page=100",
]) {
  requireValue(responseByPath.get(path)?.status === 200, `${path} must return HTTP 200`);
}

requireValue(candidate.conversion?.homeForms === 1, "home must render exactly one approved RFQ form");
requireValue(candidate.conversion?.contactForms === 1, "contact must render exactly one approved RFQ form");
requireValue(candidate.quality?.homeH1 === 1, "home must have exactly one H1");
requireValue(candidate.quality?.contactH1 === 1, "contact must have exactly one H1");
requireValue(candidate.quality?.loremIpsum === 0, "visible Lorem Ipsum must be zero");
requireValue(candidate.quality?.wrongBrand === 0, "wrong-brand Seedy Candle references must be zero");
requireValue(candidate.quality?.internalHttpReferences === 0, "internal HTTP references must be zero");

requireValue(candidate.indexing?.homeNoindex === false, "home noindex must be removed only in the approved release candidate");
requireValue(candidate.indexing?.contactNoindex === false, "contact noindex must be removed only in the approved release candidate");
requireValue(candidate.indexing?.notFoundNoindex === true, "404 must remain noindex");
requireValue(candidate.indexing?.sitemapStatus === 200, "sitemap must return HTTP 200");
requireValue(candidate.indexing?.llmsStatus === 200, "llms.txt must return HTTP 200");
requireValue(candidate.indexing?.notFoundStatus === 404, "unknown path must return HTTP 404");

requireValue(candidate.discoverability?.tracking === true, "one approved non-PII tracking system must be present");
requireValue(candidate.discoverability?.jsonLd === true, "home must contain reviewed JSON-LD");
for (const key of ["hsts", "nosniff", "referrerPolicy", "permissionsPolicy"]) {
  requireValue(candidate.securityHeaders?.[key] === true, `securityHeaders.${key} must be present`);
}

for (const key of [
  "isolatedStagingVerified",
  "mailAndWebhookSinkVerified",
  "virtualFormDeliveryVerified",
  "rollbackRestoreVerified",
  "privacyAndConsentReviewed",
  "productionAuthorizationRecorded",
]) {
  requireValue(attestation[key] === true, `attestation.${key} must be true`);
}

if (failures.length) {
  process.stderr.write(`${failures.map((failure) => `- ${failure}`).join("\n")}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write("SeaJoyCandle release gate passed.\n");
}
