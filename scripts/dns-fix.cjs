// Preload shim for wrangler when the local network hijacks DNS.
//
// On this machine every hostname resolves to 10.0.0.1 (a hijacking gateway),
// so wrangler's Node DNS lookups fail even though the network itself works.
// curl --resolve reaches Cloudflare fine, which proves routing is intact and
// only name resolution is poisoned. This patches dns.lookup/resolve4 to return
// known-good addresses for the Cloudflare hosts wrangler talks to, and leaves
// every other hostname to the normal resolver.
//
// Usage: NODE_OPTIONS="--require ./scripts/dns-fix.cjs" wrangler pages deploy ...
const dns = require('dns');

const OVERRIDES = {
  'api.cloudflare.com': ['104.19.192.174', '104.19.192.175', '104.19.192.176'],
  'dash.cloudflare.com': ['104.19.192.174', '104.19.192.175'],
};

const realLookup = dns.lookup;
dns.lookup = function (hostname, options, callback) {
  const ips = OVERRIDES[hostname];
  if (!ips) return realLookup.apply(dns, arguments);
  if (typeof options === 'function') { callback = options; options = {}; }
  const opts = typeof options === 'object' && options !== null ? options : { family: options };
  if (opts.all) return process.nextTick(() => callback(null, ips.map((address) => ({ address, family: 4 }))));
  process.nextTick(() => callback(null, ips[0], 4));
};

const realResolve4 = dns.resolve4;
dns.resolve4 = function (hostname, options, callback) {
  const ips = OVERRIDES[hostname];
  if (!ips) return realResolve4.apply(dns, arguments);
  if (typeof options === 'function') { callback = options; options = {}; }
  process.nextTick(() => callback(null, ips.slice()));
};

if (dns.promises) {
  const realPromisesLookup = dns.promises.lookup;
  dns.promises.lookup = async function (hostname, options = {}) {
    const ips = OVERRIDES[hostname];
    if (!ips) return realPromisesLookup.call(dns.promises, hostname, options);
    return options.all ? ips.map((address) => ({ address, family: 4 })) : { address: ips[0], family: 4 };
  };
}
