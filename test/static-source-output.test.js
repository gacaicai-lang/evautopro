import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";

const root = new URL("../", import.meta.url);
const rootPath = decodeURIComponent(root.pathname);
const gate = new URL("scripts/check-static-source-output.mjs", root);
const contracts = JSON.parse(await readFile(new URL("audits/static-source-contracts.json", root), "utf8"));

function run(domain, candidate) {
  return spawnSync(process.execPath, [decodeURIComponent(gate.pathname), domain, candidate], { encoding: "utf8", cwd: rootPath });
}

test("static source contracts cover the three reviewed missing-source sites", () => {
  assert.deepEqual(Object.keys(contracts).sort(), ["auroquartz.com", "caimind.com", "vestajewelry.com"]);
  assert.equal(contracts["auroquartz.com"].expectedPages, 17);
  assert.equal(contracts["caimind.com"].expectedPages, 43);
  assert.equal(contracts["vestajewelry.com"].expectedPages, 78);
  assert.ok(Object.values(contracts).every((contract) => contract.businessUse === "继续运营"));
});

test("all three isolated outputs satisfy content and release-surface contracts", () => {
  const candidates = {
    "auroquartz.com": resolve(rootPath, "repairs/auroquartz-preview/dist"),
    "caimind.com": resolve(rootPath, "repairs/caimind-preview/dist"),
    "vestajewelry.com": resolve(rootPath, "repairs/vestajewelry-rfq-preview/dist"),
  };
  for (const [domain, candidate] of Object.entries(candidates)) {
    const result = run(domain, candidate);
    assert.equal(result.status, 0, `${domain}: ${result.stderr}\n${result.stdout}`);
    const report = JSON.parse(result.stdout);
    assert.equal(report.ok, true, domain);
    assert.equal(report.contentComplete, true, domain);
    assert.equal(report.releaseSurfaceComplete, true, domain);
    assert.equal(report.productionAuthorized, false, domain);
  }
});

test("one missing reviewed route blocks a candidate", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "auroquartz-source-gate-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const snapshotRoot = resolve(rootPath, contracts["auroquartz.com"].snapshotPages);
  const excluded = new Set(contracts["auroquartz.com"].exclude);

  async function walk(directoryPath) {
    const { readdir } = await import("node:fs/promises");
    const entries = await readdir(directoryPath, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
      const path = join(directoryPath, entry.name);
      if (entry.isDirectory()) files.push(...await walk(path));
      if (entry.isFile() && entry.name === "index.html") files.push(path);
    }
    return files;
  }

  const pages = (await walk(snapshotRoot)).map((file) => file.slice(snapshotRoot.length + 1)).filter((file) => !excluded.has(file));
  for (const file of pages.slice(1)) {
    const target = join(directory, file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, `<!doctype html><html><body><h1>${file}</h1>${"x".repeat(120)}</body></html>`);
  }
  await writeFile(join(directory, "robots.txt"), "User-agent: *\nAllow: /\n");
  await writeFile(join(directory, "sitemap.xml"), "<?xml version=\"1.0\"?><urlset></urlset>\n");
  await writeFile(join(directory, "llms.txt"), "# AuroQuartz\n");
  await writeFile(join(directory, "404.html"), "<html><meta name=\"robots\" content=\"noindex\"><h1>Missing</h1></html>");

  const result = run("auroquartz.com", directory);
  assert.equal(result.status, 1, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.contentComplete, false);
  assert.equal(report.missingPages.length, 1);
});

test("relative paths and unreviewed domains fail closed", () => {
  const relative = spawnSync(process.execPath, [decodeURIComponent(gate.pathname), "auroquartz.com", "repairs/auroquartz-preview/dist"], { encoding: "utf8", cwd: rootPath });
  assert.equal(relative.status, 2);
  assert.match(relative.stderr, /must be absolute/);

  const unknown = run("caimind.pro", resolve(rootPath, "repairs/caimind-preview/dist"));
  assert.equal(unknown.status, 2);
  assert.match(unknown.stderr, /no reviewed static-source contract/);
});
