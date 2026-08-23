import { createHash } from "node:crypto";

const origin = new URL(process.argv[2] || "https://giplastic.com");
const allowedProtocol = new Set(["http:", "https:"]);
if (!allowedProtocol.has(origin.protocol)) {
  throw new Error("Origin must use http or https");
}

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

async function get(path, accept = "text/html") {
  const url = new URL(path, origin);
  const response = await fetch(url, {
    redirect: "follow",
    headers: { accept, "user-agent": "GIPlastic-Staging-Readiness/1.0" },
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

function attribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, "i"))?.[1] || "";
}

function metaTags(html) {
  return [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => match[0]);
}

function generators(html) {
  return metaTags(html)
    .filter((tag) => attribute(tag, "name").toLowerCase() === "generator")
    .map((tag) => attribute(tag, "content"))
    .filter(Boolean);
}

function countRecords(body, label) {
  let parsed;
  try {
    parsed = JSON.parse(body);
  } catch {
    throw new Error(`${label} did not return JSON`);
  }
  if (!Array.isArray(parsed)) throw new Error(`${label} did not return an array`);
  return parsed.length;
}

const [home, contact, robots, sitemap, pages, products, posts] = await Promise.all([
  get("/"),
  get("/contact/"),
  get("/robots.txt", "text/plain"),
  get("/wp-sitemap.xml", "application/xml"),
  get("/wp-json/wp/v2/pages?per_page=100", "application/json"),
  get("/wp-json/wp/v2/product?per_page=100", "application/json"),
  get("/wp-json/wp/v2/posts?per_page=100", "application/json"),
]);

const allHtml = `${home.body}\n${contact.body}`;
const homeMeta = metaTags(home.body);
const result = {
  schemaVersion: 1,
  mode: "public-get-only",
  origin: origin.origin,
  capturedAt: new Date().toISOString(),
  noFormsSubmitted: true,
  counts: {
    pages: countRecords(pages.body, "pages"),
    products: countRecords(products.body, "products"),
    posts: countRecords(posts.body, "posts"),
    contactForms: (contact.body.match(/<form\b/gi) || []).length,
    elementorContactForms: (contact.body.match(/<form\b[^>]*elementor-form/gi) || []).length,
  },
  technology: {
    generators: generators(home.body),
    phpHeader: home.response.headers.get("x-powered-by") || "",
    platformHeader: home.response.headers.get("platform") || "",
    panelHeader: home.response.headers.get("panel") || "",
    serverHeader: home.response.headers.get("server") || "",
  },
  tracking: {
    ga4: /googletagmanager\.com\/gtag\/js\?id=G-[A-Z0-9]+|gtag\(\s*["']config["']\s*,\s*["']G-[A-Z0-9]+/i.test(allHtml),
    gtm: /googletagmanager\.com\/gtm\.js\?id=GTM-[A-Z0-9]+/i.test(allHtml),
    clarity: /clarity\.ms\/(?:tag|s)\//i.test(allHtml),
  },
  metadata: {
    description: homeMeta.some((tag) => attribute(tag, "name").toLowerCase() === "description"),
    openGraph: homeMeta.some((tag) => attribute(tag, "property").toLowerCase().startsWith("og:")),
    twitterCard: homeMeta.some((tag) => attribute(tag, "name").toLowerCase().startsWith("twitter:")),
    jsonLd: /<script[^>]+type=["']application\/ld\+json["']/i.test(home.body),
  },
  responses: [home, contact, robots, sitemap, pages, products, posts].map((item) => item.evidence),
};

process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
