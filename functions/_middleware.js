// Canonical-host redirect: www.evautopro.com -> evautopro.com
//
// Both hosts are attached to the same Pages project, so Pages serves each one directly and the
// site answers on two URLs. `_redirects` cannot fix this: its source patterns match paths only,
// so a rule written as `https://www.evautopro.com/*` is silently ignored. A Pages Function runs
// before static assets and can see the Host header, so the redirect lives here — in the repo,
// deployed with the site, rather than as dashboard state nobody can see from the code.

// Google Search Console HTML-file verification.
//
// Pages strips the .html extension and 308s to the extensionless path, but Google fetches the
// exact URL it issued and treats a redirect as a failed check. Serving this one path directly
// keeps the file-based method working alongside the meta tags in BaseLayout.
//
// Deliberately pinned to the single filename Google issued for this property: responding to any
// /google*.html would let anyone who guesses a token verify themselves as an owner of the site.
const GSC_VERIFICATION_FILE = '/googled9758e3866703a65.html';

const CANONICAL_HOST = 'evautopro.com';
const REDIRECT_HOSTS = new Set(['www.evautopro.com']);

export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (REDIRECT_HOSTS.has(url.hostname)) {
    url.hostname = CANONICAL_HOST;
    // 301: permanent, so search engines consolidate ranking signals on the apex.
    return Response.redirect(url.toString(), 301);
  }

  if (url.pathname === GSC_VERIFICATION_FILE) {
    return new Response(`google-site-verification: ${GSC_VERIFICATION_FILE.slice(1)}`, {
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
  }

  // Preview hosts must never be indexed (2026-09-20).
  //
  // evautopro.pages.dev and every branch alias (<branch>.evautopro.pages.dev) serve a full copy of
  // the site. The canonical tag points at the apex, but a canonical is a hint, not a directive, and
  // the copy still eats crawl budget. X-Robots-Tag is a directive. Production hosts are untouched.
  if (url.hostname.endsWith('.pages.dev')) {
    const res = await context.next();
    const out = new Response(res.body, res);
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return out;
  }

  return context.next();
}
