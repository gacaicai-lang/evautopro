import { readFile } from "node:fs/promises";

const [baselinePath, candidatePath] = process.argv.slice(2);
if (!baselinePath || !candidatePath) {
  throw new Error("Usage: node compare.mjs baseline.json candidate.json");
}

const [baseline, candidate] = await Promise.all([
  readFile(baselinePath, "utf8").then(JSON.parse),
  readFile(candidatePath, "utf8").then(JSON.parse),
]);

const errors = [];
const equal = (label, actual, expected) => {
  if (actual !== expected) errors.push(`${label}: expected ${expected}, got ${actual}`);
};

equal("schemaVersion", candidate.schemaVersion, baseline.schemaVersion);
equal("noFormsSubmitted", candidate.noFormsSubmitted, true);
for (const key of ["pages", "products", "posts", "contactForms", "elementorContactForms"]) {
  equal(`counts.${key}`, candidate.counts?.[key], baseline.counts?.[key]);
}

for (const item of candidate.responses || []) {
  if (item.status !== 200) errors.push(`${item.path}: expected HTTP 200, got ${item.status}`);
}

if (errors.length) {
  process.stderr.write(`${errors.join("\n")}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write("GI Plastic staging public contract passed.\n");
}
