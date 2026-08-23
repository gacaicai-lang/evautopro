#!/usr/bin/env node

import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [domain, candidateArgument] = process.argv.slice(2);

if (!domain || !candidateArgument) {
  process.stderr.write("usage: node scripts/check-static-source-output.mjs <domain> /absolute/path/to/candidate-output\n");
  process.exit(2);
}
if (!isAbsolute(candidateArgument)) {
  process.stderr.write("candidate output path must be absolute\n");
  process.exit(2);
}

const contracts = JSON.parse(await readFile(join(root, "audits", "static-source-contracts.json"), "utf8"));
const contract = contracts[domain];
if (!contract) {
  process.stderr.write(`no reviewed static-source contract for ${domain}\n`);
  process.exit(2);
}
if (contract.businessUse !== "继续运营") {
  throw new Error(`${domain} is frozen because it is not classified as continue operating`);
}

async function walkFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walkFiles(absolute));
    if (entry.isFile()) files.push(absolute);
  }
  return files;
}

async function readableFile(path, minBytes = 1) {
  try {
    const info = await stat(path);
    return info.isFile() && info.size >= minBytes;
  } catch (error) {
    if (error?.code === "ENOENT") return false;
    throw error;
  }
}

const snapshotRoot = resolve(root, contract.snapshotPages);
const excluded = new Set(contract.exclude ?? []);
const expectedFiles = (await walkFiles(snapshotRoot))
  .filter((file) => file.endsWith(`${sep}index.html`) || file.endsWith("index.html"))
  .map((file) => relative(snapshotRoot, file).split(sep).join("/"))
  .filter((file) => !excluded.has(file))
  .sort();

if (expectedFiles.length !== contract.expectedPages) {
  throw new Error(`${domain} contract expected ${contract.expectedPages} pages but snapshot resolves to ${expectedFiles.length}`);
}

const candidateRoot = resolve(candidateArgument);
const missingPages = [];
const invalidPages = [];
for (const file of expectedFiles) {
  const target = resolve(candidateRoot, file);
  const traversal = relative(candidateRoot, target);
  if (traversal.startsWith("..") || isAbsolute(traversal)) throw new Error(`route escaped candidate root: ${file}`);
  if (!await readableFile(target)) {
    missingPages.push(file);
    continue;
  }
  const html = await readFile(target, "utf8");
  if (Buffer.byteLength(html) < 100 || !/<html\b/i.test(html) || !/<h1\b/i.test(html)) invalidPages.push(file);
}

async function firstReadable(paths) {
  for (const file of paths) if (await readableFile(join(candidateRoot, file))) return file;
  return null;
}

const robotsFile = await firstReadable(["robots.txt"]);
const sitemapFile = await firstReadable(["sitemap.xml", "sitemap-index.xml"]);
const llmsFile = await firstReadable(["llms.txt"]);
const notFoundFile = await firstReadable(["404.html", "404/index.html"]);
const robots = robotsFile ? await readFile(join(candidateRoot, robotsFile), "utf8") : "";
const sitemap = sitemapFile ? await readFile(join(candidateRoot, sitemapFile), "utf8") : "";
const llms = llmsFile ? await readFile(join(candidateRoot, llmsFile), "utf8") : "";
const notFound = notFoundFile ? await readFile(join(candidateRoot, notFoundFile), "utf8") : "";

const releaseSurface = {
  robots: Boolean(robotsFile && /^User-agent:/im.test(robots) && !/<html\b/i.test(robots)),
  sitemap: Boolean(sitemapFile && /<(?:urlset|sitemapindex)\b/i.test(sitemap) && !/<html\b/i.test(sitemap)),
  llms: Boolean(llmsFile && /^#\s+/m.test(llms) && !/<html\b/i.test(llms)),
  notFound: Boolean(notFoundFile && /noindex/i.test(notFound) && /<h1\b/i.test(notFound)),
};
const contentComplete = missingPages.length === 0 && invalidPages.length === 0;
const releaseSurfaceComplete = Object.values(releaseSurface).every(Boolean);
const report = {
  ok: contentComplete && releaseSurfaceComplete,
  domain,
  businessUse: contract.businessUse,
  candidateRoot,
  expectedPages: expectedFiles.length,
  contentComplete,
  missingPages,
  invalidPages,
  releaseSurfaceComplete,
  releaseSurface,
  productionAuthorized: false,
  productionChanges: 0,
};

process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
if (!report.ok) process.exitCode = 1;
