import { createHash } from "node:crypto";

const origin = new URL(process.argv[2] || "https://seajoysourcing.com");
if (!["http:", "https:"].includes(origin.protocol)) throw new Error("Origin must use http or https");

const sha256 = (value) => createHash("sha256").update(value).digest("hex");

async function get(path, accept = "text/html") {
  const response = await fetch(new URL(path, origin), {
    redirect: "follow",
    headers: { accept, "user-agent": "SeaJoySourcing-Release-Gate/1.0" },
    signal: AbortSignal.timeout(20_000),
  });
  const body = await response.text();
  return {
    response,
    body,
    evidence: {
      path,
      status: response.status,
      finalUrl: response.url,
      bytes: Buffer.byteLength(body),
      sha256: sha256(body),
      contentType: response.headers.get("content-type") || "",
    },
  };
}

function jsonArray(item, label) {
  let value;
  try { value = JSON.parse(item.body); } catch { throw new Error(`${label} did not return JSON`); }
  if (!Array.isArray(value)) throw new Error(`${label} did not return an array`);
  return value;
}

const count = (value, pattern) => (value.match(pattern) || []).length;
const hasNoindex = (item) => (
  /<meta\b[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex|<meta\b[^>]+content=["'][^"']*noindex[^>]+name=["']robots["']/i.test(item.body)
  || /noindex/i.test(item.response.headers.get("x-robots-tag") || "")
);
const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((match) => match[1].trim());

const paths = {
  home: "/",
  contact: "/contact/",
  quote: "/contact/get-a-quote/",
  notFound: "/__release-gate-not-found-20260823/",
  robots: "/robots.txt",
  sitemap: "/sitemap_index.xml",
  pageSitemap: "/page-sitemap.xml",
  llms: "/llms.txt",
  pages: "/wp-json/wp/v2/pages?per_page=100",
  navigation: "/wp-json/wp/v2/navigation?per_page=100",
  sns: "/sns-platform/",
  snsPrivacy: "/sns-platform-privacy-policy/",
  snsTerms: "/sns-platform-terms-of-service/",
};

const entries = await Promise.all(Object.entries(paths).map(async ([key, path]) => [
  key,
  await get(path, path.includes("wp-json") ? "application/json" : path.includes("sitemap") ? "application/xml" : "text/html"),
]));
const item = Object.fromEntries(entries);

const pageRecords = jsonArray(item.pages, "pages");
const navigationRecords = jsonArray(item.navigation, "navigation");
const internalSnsPages = pageRecords.filter((page) => {
  const link = String(page.link || "");
  return String(page.slug || "").startsWith("sns-platform") || link.includes("/sns-platform");
});
const businessPages = pageRecords.length - internalSnsPages.length;
const sitemapLocs = [...locs(item.sitemap.body), ...locs(item.pageSitemap.body)];
const htmlCorpus = [item.home.body, item.contact.body, item.quote.body].join("\n");
const contentCorpus = JSON.stringify([pageRecords, navigationRecords]);
const quoteControls = count(item.quote.body, /<(?:input|select|textarea)\b/gi);
const header = (name) => item.home.response.headers.get(name) || "";

const result = {
  schemaVersion: 1,
  mode: "public-get-only",
  origin: origin.origin,
  capturedAt: new Date().toISOString(),
  noFormsSubmitted: true,
  content: {
    pages: pageRecords.length,
    businessPages,
    internalSnsPages: internalSnsPages.length,
    navigation: navigationRecords.length,
  },
  rfq: {
    homeForms: count(item.home.body, /<form\b/gi),
    contactForms: count(item.contact.body, /<form\b/gi),
    quoteForms: count(item.quote.body, /<form\b/gi),
    quoteControls,
    hasFileInput: /<input\b[^>]+type=["']file["']/i.test(item.quote.body),
    hasConsent: /(?:privacy|consent|agree|terms)/i.test(item.quote.body) && /<input\b[^>]+type=["']checkbox["']/i.test(item.quote.body),
    hasAntiSpam: /(?:turnstile|g-recaptcha|hcaptcha|honeypot)/i.test(item.quote.body),
  },
  quality: {
    homeH1: count(item.home.body, /<h1\b/gi),
    contactH1: count(item.contact.body, /<h1\b/gi),
    quoteH1: count(item.quote.body, /<h1\b/gi),
    internalHttpReferences: count(`${contentCorpus}\n${htmlCorpus}\n${item.robots.body}\n${item.sitemap.body}\n${item.pageSitemap.body}`, /http:\/\/seajoysourcing\.com/gi),
  },
  indexing: {
    homeNoindex: hasNoindex(item.home),
    contactNoindex: hasNoindex(item.contact),
    quoteNoindex: hasNoindex(item.quote),
    notFoundNoindex: hasNoindex(item.notFound),
    notFoundStatus: item.notFound.response.status,
    sitemapStatus: item.sitemap.response.status,
    pageSitemapStatus: item.pageSitemap.response.status,
    llmsStatus: item.llms.response.status,
    sitemapLocs: sitemapLocs.length,
    insecureSitemapLocs: sitemapLocs.filter((url) => url.startsWith("http://")).length,
    snsSitemapLocs: sitemapLocs.filter((url) => url.includes("/sns-platform")).length,
  },
  internalSns: {
    statuses: [item.sns, item.snsPrivacy, item.snsTerms].map((entry) => entry.response.status),
    noindex: [item.sns, item.snsPrivacy, item.snsTerms].map(hasNoindex),
  },
  discoverability: {
    tracking: /googletagmanager\.com\/(?:gtag\/js\?id=G-|gtm\.js\?id=GTM-)|clarity\.ms\/(?:tag|s)\//i.test(htmlCorpus),
    jsonLd: /<script\b[^>]+type=["']application\/ld\+json["']/i.test(item.home.body),
  },
  securityHeaders: {
    hsts: Boolean(header("strict-transport-security")),
    nosniff: /nosniff/i.test(header("x-content-type-options")),
    referrerPolicy: Boolean(header("referrer-policy")),
    permissionsPolicy: Boolean(header("permissions-policy")),
  },
  responses: entries.map(([, entry]) => entry.evidence),
};

process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
