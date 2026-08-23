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
requireValue(candidate.content?.businessPages >= baseline.content?.businessPages, `business pages must not decrease below ${baseline.content?.businessPages}`);
requireValue(candidate.content?.navigation >= baseline.content?.navigation, `navigation records must not decrease below ${baseline.content?.navigation}`);

const responseByPath = new Map((candidate.responses || []).map((entry) => [entry.path, entry]));
for (const path of [
  "/", "/contact/", "/contact/get-a-quote/", "/robots.txt", "/sitemap_index.xml",
  "/page-sitemap.xml", "/wp-json/wp/v2/pages?per_page=100", "/wp-json/wp/v2/navigation?per_page=100",
]) {
  requireValue(responseByPath.get(path)?.status === 200, `${path} must return HTTP 200`);
}

requireValue(candidate.rfq?.quoteForms === 1, "quote page must render exactly one approved RFQ form");
requireValue(candidate.rfq?.quoteControls >= 8, "RFQ must expose at least eight user controls");
requireValue(candidate.rfq?.hasFileInput === true, "RFQ must expose a reviewed file input");
requireValue(candidate.rfq?.hasConsent === true, "RFQ must include explicit privacy consent");
requireValue(candidate.rfq?.hasAntiSpam === true, "RFQ must include an anti-spam control");

requireValue(candidate.quality?.homeH1 === 1, "home must have exactly one H1");
requireValue(candidate.quality?.contactH1 === 1, "contact must have exactly one H1");
requireValue(candidate.quality?.quoteH1 === 1, "quote page must have exactly one H1");
requireValue(candidate.quality?.internalHttpReferences === 0, "internal HTTP references must be zero");

requireValue(candidate.indexing?.homeNoindex === false, "home noindex must be removed only in the approved candidate");
requireValue(candidate.indexing?.contactNoindex === false, "contact noindex must be removed only in the approved candidate");
requireValue(candidate.indexing?.quoteNoindex === false, "quote noindex must be removed only in the approved candidate");
requireValue(candidate.indexing?.notFoundNoindex === true, "404 must remain noindex");
requireValue(candidate.indexing?.notFoundStatus === 404, "unknown path must return HTTP 404");
requireValue(candidate.indexing?.sitemapStatus === 200, "sitemap index must return HTTP 200");
requireValue(candidate.indexing?.pageSitemapStatus === 200, "page sitemap must return HTTP 200");
requireValue(candidate.indexing?.llmsStatus === 200, "llms.txt must return HTTP 200");
requireValue(candidate.indexing?.insecureSitemapLocs === 0, "sitemap URLs must all use HTTPS");
requireValue(candidate.indexing?.snsSitemapLocs === 0, "internal SNS pages must be excluded from sitemap");

const snsRemoved = candidate.internalSns?.statuses?.every((status) => status === 404 || status === 410);
const snsPrivate = candidate.internalSns?.noindex?.every(Boolean);
requireValue(snsRemoved || snsPrivate, "internal SNS pages must be removed or all remain noindex");

requireValue(candidate.discoverability?.tracking === true, "one approved non-PII tracking system must be present");
requireValue(candidate.discoverability?.jsonLd === true, "home must contain reviewed JSON-LD");
for (const key of ["hsts", "nosniff", "referrerPolicy", "permissionsPolicy"]) {
  requireValue(candidate.securityHeaders?.[key] === true, `securityHeaders.${key} must be present`);
}

for (const key of [
  "isolatedStagingVerified",
  "mailAndWebhookSinkVerified",
  "legacyFluentDataIsolated",
  "virtualRfqPersistenceVerified",
  "virtualNotificationVerified",
  "attachmentSecurityVerified",
  "antiSpamAndRateLimitVerified",
  "failureClosureVerified",
  "claimsEvidenceReviewed",
  "privacyAndConsentReviewed",
  "rollbackRestoreVerified",
  "productionAuthorizationRecorded",
]) {
  requireValue(attestation[key] === true, `attestation.${key} must be true`);
}

if (failures.length) {
  process.stderr.write(`${failures.map((failure) => `- ${failure}`).join("\n")}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write("SeaJoySourcing release gate passed.\n");
}
