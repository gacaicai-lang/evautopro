#!/usr/bin/env node
// 部署前放行闸 · 02A 方法层标准动作
// 用法：node scripts/predeploy-gate.mjs --candidate <候选dist> [--snapshot <生产快照pages>] [--domain <生产域名>]
// 任何 BLOCKER 存在时以退出码 1 结束。

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : null; };
const candidate = opt("candidate");
const snapshot = opt("snapshot");
const domain = opt("domain");

if (!candidate) { console.error("必须给 --candidate <候选dist目录>"); process.exit(2); }

const blockers = [], warnings = [], notes = [];

// ---------- A. _headers 的 noindex 作用域 ----------
const headersPath = join(candidate, "_headers");
if (!existsSync(headersPath)) {
  warnings.push(`没有 _headers 文件 —— 安全响应头（nosniff / Referrer-Policy / X-Frame-Options）全部缺失`);
} else {
  const raw = readFileSync(headersPath, "utf8");
  // 按空行切块，每块第一行是匹配模式，其余是响应头
  const blocks = raw.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  for (const b of blocks) {
    const lines = b.split("\n");
    const pattern = lines[0].trim();
    const hasNoindex = lines.slice(1).some((l) => /x-robots-tag\s*:.*noindex/i.test(l));
    if (!hasNoindex) continue;
    const scopedToPreview = /pages\.dev/i.test(pattern);
    if (scopedToPreview) {
      notes.push(`_headers 段 "${pattern}" 带 noindex —— 正确，只作用于预览域`);
    } else {
      blockers.push(
        `_headers 段 "${pattern}" 带 X-Robots-Tag noindex，会对生产域名全站生效。\n` +
        `      只删 X-Robots-Tag 这一行，同段的 nosniff / Referrer-Policy / X-Frame-Options /\n` +
        `      Permissions-Policy 四条安全头是生产该有的，别连着整段删掉。\n` +
        `      母版：~/Sites/_体系/模板/_headers模板`
      );
    }
  }
}

// ---------- 遍历候选包的 HTML ----------
const walk = (dir) => {
  const out = [];
  const rec = (d) => {
    for (const e of readdirSync(d)) {
      const p = join(d, e);
      statSync(p).isDirectory() ? rec(p) : out.push(p);
    }
  };
  if (existsSync(dir)) rec(dir);
  return out;
};
const routeKey = (base, file) => "/" + relative(base, file).split(sep).join("/").replace(/index\.html$/, "").replace(/\.html$/, "");

const facts = (html) => ({
  title: (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").trim().replace(/\s+/g, " "),
  h1: (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || "").replace(/<[^>]+>/g, "").trim().replace(/\s+/g, " "),
  img: (html.match(/<img\b/gi) || []).length,
  form: (html.match(/<form\b/gi) || []).length,
  wa: (html.match(/wa\.me|api\.whatsapp\.com/gi) || []).length,
  mailto: (html.match(/mailto:/gi) || []).length,
  noindexMeta: /<meta[^>]+name=["']robots["'][^>]*noindex|content=["'][^"']*noindex/i.test(html),
});

const candFiles = walk(candidate).filter((f) => f.endsWith(".html"));
const cand = new Map();
for (const f of candFiles) cand.set(routeKey(candidate, f), facts(readFileSync(f, "utf8")));

// /404 与 /admin 本来就该 noindex，不算问题
const NOINDEX_OK = /^\/(404|admin)(\/|$)/;
for (const [r, f] of cand) {
  if (!f.noindexMeta) continue;
  if (NOINDEX_OK.test(r)) { notes.push(`${r} 带 noindex meta —— 预期内`); continue; }
  blockers.push(`候选路由 ${r} 的 HTML 里带 noindex meta`);
}

// ---------- B. 候选 vs 生产快照 逐路由 diff ----------
if (snapshot) {
  const snapFiles = walk(snapshot).filter((f) => f.endsWith(".html"));
  const snap = new Map();
  for (const f of snapFiles) snap.set(routeKey(snapshot, f), facts(readFileSync(f, "utf8")));

  const missing = [...snap.keys()].filter((r) => !cand.has(r));
  const added = [...cand.keys()].filter((r) => !snap.has(r));
  if (missing.length) blockers.push(`候选包少了 ${missing.length} 个生产已有路由：${missing.join(" ")}\n      每一个都要给出明确理由，否则就是丢页面`);
  if (added.length) notes.push(`候选包新增 ${added.length} 个路由：${added.slice(0, 10).join(" ")}${added.length > 10 ? " …" : ""}`);

  let waLost = 0, mailLost = 0, formLost = 0, titleChg = 0, h1Chg = 0, imgLost = 0;
  for (const [r, s] of snap) {
    const c = cand.get(r); if (!c) continue;
    if (s.wa > 0 && c.wa === 0) waLost++;
    if (s.mailto > 0 && c.mailto === 0) mailLost++;
    if (s.form > 0 && c.form === 0) formLost++;
    if (s.title && s.title !== c.title) titleChg++;
    if (s.h1 && s.h1 !== c.h1) h1Chg++;
    if (s.img > c.img) imgLost++;
  }
  if (waLost) blockers.push(`${waLost} 个路由的 WhatsApp 入口在候选包里消失了`);
  if (mailLost) blockers.push(`${mailLost} 个路由的 mailto 链接在候选包里消失了`);
  if (formLost) blockers.push(`${formLost} 个路由的表单在候选包里消失了`);
  if (imgLost) warnings.push(`${imgLost} 个路由的图片数量比生产少`);
  if (titleChg) warnings.push(`${titleChg} 个路由 title 有变化`);
  if (h1Chg) warnings.push(`${h1Chg} 个路由 H1 有变化`);

  // 静态资源哈希
  const assetHash = (base) => {
    const m = new Map();
    for (const f of walk(base).filter((x) => !x.endsWith(".html"))) {
      m.set(relative(base, f).split(sep).join("/"), createHash("sha256").update(readFileSync(f)).digest("hex"));
    }
    return m;
  };
  const ca = assetHash(candidate), sa = assetHash(snapshot);
  let changed = 0, gone = 0;
  for (const [k, v] of sa) { if (!ca.has(k)) gone++; else if (ca.get(k) !== v) changed++; }
  if (gone) warnings.push(`${gone} 个生产静态资源在候选包里不存在`);
  if (changed) notes.push(`${changed} 个静态资源哈希不同（改过或重新构建）`);
}

// ---------- C. 生产线上实测 ----------
if (domain) {
  try {
    const head = execFileSync("curl", ["-sSI", "-A", "Mozilla/5.0", "--max-time", "20", "-L", `https://${domain}/`], { encoding: "utf8" });
    const xr = head.split("\n").find((l) => /^x-robots-tag/i.test(l));
    notes.push(xr ? `线上 ${domain} 当前响应头带：${xr.trim()}` : `线上 ${domain} 当前无 X-Robots-Tag —— 干净`);
    if (xr && /noindex/i.test(xr)) blockers.push(`线上 ${domain} 已经在发 noindex，先查这是谁放的，别再盖一层`);
  } catch { warnings.push(`线上 ${domain} 探测失败`); }
}

// ---------- 输出 ----------
const line = (s) => console.log(s);
line(`\n部署前放行闸 · 候选包 ${candidate}`);
line(`候选路由 ${cand.size} 个${snapshot ? `｜对照快照 ${snapshot}` : ""}${domain ? `｜线上 ${domain}` : ""}\n`);
if (notes.length) { line("说明"); notes.forEach((n) => line(`  · ${n}`)); line(""); }
if (warnings.length) { line("警告（不拦，但要看过）"); warnings.forEach((w) => line(`  ! ${w}`)); line(""); }
if (blockers.length) {
  line("BLOCKER —— 不许部署");
  blockers.forEach((b) => line(`  ✗ ${b}`));
  line(`\n结果：不放行（${blockers.length} 项阻断）\n`);
  process.exit(1);
}
line("结果：放行\n");
