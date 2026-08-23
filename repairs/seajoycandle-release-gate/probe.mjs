import { createHash } from "node:crypto";

const origin = new URL(process.argv[2] || "https://seajoycandle.com");
if (!["http:", "https:"].includes(origin.protocol)) throw new Error("Origin must use http or https");

const sha256 = (value) => createHash("sha256").update(value).digest("hex");

async function get(path, accept = "text/html") {
  const response = await fetch(new URL(path, origin), {
    redirect: "follow",
    headers: { accept, "user-agent": "SeaJoyCandle-Release-Gate/1.0" },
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
  try {
    value = JSON.parse(item.body);
  } catch {
    throw new Error(`${label} did not return JSON`);
  }
  if (!Array.isArray(value)) throw new Error(`${label} did not return an array`);
  return value;
}

function count(value, pattern) {
  return (value.match(pattern) || []).length;
}

function hasNoindex(item) {
  return /<meta\b[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex|<meta\b[^>]+content=["'][^"']*noindex[^>]+name=["']robots["']/i.test(item.body)
    || /noindex/i.test(item.response.headers.get("x-robots-tag") || "");
}

const [home, contact, notFound, robots, sitemap, llms, pages, products, posts, navigation] = await Promise.all([
  get("/"),
  get("/contact/"),
  get("/__release-gate-not-found-20260823/"),
  get("/robots.txt", "text/plain"),
  get("/wp-sitemap.xml", "application/xml"),
  get("/llms.txt", "text/plain"),
  get("/wp-json/wp/v2/pages?per_page=100", "application/json"),
  get("/wp-json/wp/v2/product?per_page=100", "application/json"),
  get("/wp-json/wp/v2/posts?per_page=100", "application/json"),
  get("/wp-json/wp/v2/navigation?per_page=100", "application/json"),
]);

const pageRecords = jsonArray(pages, "pages");
const productRecords = jsonArray(products, "products");
const postRecords = jsonArray(posts, "posts");
const navigationRecords = jsonArray(navigation, "navigation");
const contentCorpus = JSON.stringify([pageRecords, productRecords, postRecords, navigationRecords]);
const visibleHtml = `${home.body}\n${contact.body}`;
const header = (name) => home.response.headers.get(name) || "";

const result = {
  schemaVersion: 1,
  mode: "public-get-only",
  origin: origin.origin,
  capturedAt: new Date().toISOString(),
  noFormsSubmitted: true,
  content: {
    pages: pageRecords.length,
    products: productRecords.length,
    posts: postRecords.length,
    navigation: navigationRecords.length,
  },
  conversion: {
    homeForms: count(home.body, /<form\b/gi),
    contactForms: count(contact.body, /<form\b/gi),
  },
  quality: {
    homeH1: count(home.body, /<h1\b/gi),
    contactH1: count(contact.body, /<h1\b/gi),
    loremIpsum: count(visibleHtml, /Lorem Ipsum/gi),
    wrongBrand: count(contentCorpus, /Seedy Candle/gi),
    internalHttpReferences: count(`${contentCorpus}\n${visibleHtml}`, /http:\/\/seajoycandle\.com/gi),
  },
  indexing: {
    homeNoindex: hasNoindex(home),
    contactNoindex: hasNoindex(contact),
    notFoundNoindex: hasNoindex(notFound),
    sitemapStatus: sitemap.response.status,
    llmsStatus: llms.response.status,
    notFoundStatus: notFound.response.status,
  },
  discoverability: {
    tracking: /googletagmanager\.com\/(?:gtag\/js\?id=G-|gtm\.js\?id=GTM-)|clarity\.ms\/(?:tag|s)\//i.test(visibleHtml),
    jsonLd: /<script\b[^>]+type=["']application\/ld\+json["']/i.test(home.body),
  },
  securityHeaders: {
    hsts: Boolean(header("strict-transport-security")),
    nosniff: /nosniff/i.test(header("x-content-type-options")),
    referrerPolicy: Boolean(header("referrer-policy")),
    permissionsPolicy: Boolean(header("permissions-policy")),
  },
  responses: [home, contact, notFound, robots, sitemap, llms, pages, products, posts, navigation]
    .map((item) => item.evidence),
};

process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
