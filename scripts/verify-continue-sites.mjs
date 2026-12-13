#!/usr/bin/env node

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const sites = [
  { domain: "auroquartz.com", workdir: "repairs/auroquartz-preview", commands: [["npm", ["test"]]] },
  {
    domain: "caimind.com",
    workdir: "repairs/caimind-preview",
    commands: [
      ["npm", ["test"]],
      ["node", ["--test", "../../test/caimind-deployment-recovery.test.js"]],
    ],
  },
  { domain: "caimind.pro", workdir: ".", commands: [["node", ["--test", "repairs/caimind-pro-preview/test/preview.test.mjs"]]] },
  { domain: "evautopro.com", workdir: ".", commands: [["npm", ["test"]]] },
  {
    domain: "giplastic.com",
    workdir: ".",
    commands: [
      ["node", ["--test", "repairs/giplastic-staging-readiness/test/readiness.test.mjs"]],
      ["node", ["--test", "repairs/giplastic-staging-safety/test/safety-gate.test.mjs"]],
    ],
  },
  { domain: "grandcoatings.com", workdir: ".", commands: [["node", ["--test", "repairs/grandcoatings-staging-safety/test/safety-gate.test.mjs"]]] },
  { domain: "horse-stall-systems-index.caiops.workers.dev", workdir: ".", commands: [["node", ["--test", "test/horse-stall-go-live-gate.test.js"]]] },
  {
    domain: "seajoycandle.com",
    workdir: ".",
    commands: [["node", ["--test", "repairs/seajoycandle-release-gate/test/release-gate.test.mjs", "repairs/seajoycandle-release-gate/test/staging-safety.test.mjs"]]],
  },
  {
    domain: "seajoysourcing.com",
    workdir: ".",
    commands: [["node", ["--test", "repairs/seajoysourcing-release-gate/test/release-gate.test.mjs", "repairs/seajoysourcing-release-gate/test/staging-safety.test.mjs"]]],
  },
  { domain: "verdascapes.com", workdir: "repairs/verdascapes-rfq-preview", commands: [["npm", ["test"]]] },
  {
    domain: "vestajewelry.com",
    workdir: "repairs/vestajewelry-rfq-preview",
    commands: [
      ["npm", ["test"]],
      ["node", ["--test", "../../test/vestajewelry-deployment-recovery.test.js"]],
    ],
  },
];

function executionQueueFromCockpit() {
  const data = readFileSync(resolve(root, "website-cockpit/app/data.ts"), "utf8");
  const lines = data.split("\n").filter((line) => line.includes('businessUse:"继续运营"'));
  const domains = lines.map((line) => line.match(/domain:"([^"]+)"/)?.[1]).filter(Boolean).sort();

  assert.equal(lines.length, 11, "cockpit must contain exactly 11 continue-operating sites");
  assert.ok(lines.every((line) => line.includes("productionAuthorized:false")), "every continue-operating site must remain production-unauthorized");
  return domains;
}

function parseCount(output, label) {
  const matches = [...output.matchAll(new RegExp(`(?:^|\\n)ℹ ${label} (\\d+)`, "g"))];
  return matches.reduce((sum, match) => sum + Number(match[1]), 0);
}

const expectedDomains = sites.map((site) => site.domain).sort();
assert.deepEqual(executionQueueFromCockpit(), expectedDomains, "portfolio verifier must match the cockpit execution queue exactly");

let testCount = 0;
let passCount = 0;
let commandCount = 0;
const results = [];

for (const site of sites) {
  let siteTests = 0;
  let sitePasses = 0;

  for (const [command, args] of site.commands) {
    commandCount += 1;
    const result = spawnSync(command, args, {
      cwd: resolve(root, site.workdir),
      encoding: "utf8",
      env: process.env,
      maxBuffer: 20 * 1024 * 1024,
    });
    const output = `${result.stdout ?? ""}\n${result.stderr ?? ""}`;
    if (result.status !== 0) {
      process.stderr.write(`\n${site.domain}: ${command} ${args.join(" ")} failed\n${output}\n`);
      process.exit(result.status ?? 1);
    }
    siteTests += parseCount(output, "tests");
    sitePasses += parseCount(output, "pass");
  }

  assert.ok(siteTests > 0, `${site.domain} produced no test count`);
  assert.equal(sitePasses, siteTests, `${site.domain} did not pass every test`);
  testCount += siteTests;
  passCount += sitePasses;
  results.push({ domain: site.domain, tests: siteTests, passes: sitePasses });
}

assert.equal(passCount, testCount, "portfolio gate requires every local test to pass");

process.stdout.write(`${JSON.stringify({
  scope: "continue-operating-only",
  productionChanges: 0,
  productionAuthorized: 0,
  sites: results,
  commandCount,
  testCount,
  passCount,
}, null, 2)}\n`);
