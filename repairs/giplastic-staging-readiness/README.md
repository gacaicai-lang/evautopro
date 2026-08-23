# GI Plastic staging readiness contract

Business gate: continue operating. Production remains read-only.

This package turns the current public site into a repeatable acceptance
contract before any WordPress, WooCommerce, Elementor, theme or PHP upgrade.
The probe performs GET requests only and never submits a form.

The baseline must preserve at least:

- 11 public pages, 8 products and 3 posts;
- three rendered Elementor contact forms until their backend purposes and
  notification paths are understood in staging;
- HTTP 200 for home, contact, robots, sitemap and public REST collections;
- the current public technology evidence and SEO/tracking gaps.

Run a fresh public or protected-staging probe:

```sh
node probe.mjs https://staging.example.invalid
```

Save the JSON outside production, then compare it with `baseline.json`:

```sh
node compare.mjs baseline.json candidate.json
node --test test/readiness.test.mjs
```

The comparator intentionally blocks silent content or form loss. It does not
prove visual fidelity, form delivery, login, media integrity, database health,
checkout behavior or PHP/plugin compatibility; those remain separate staging
checks using virtual data and a mail sink.

## Upgrade ladder candidate

Do not apply this until Hostinger provides a verified full files+database+
media backup and an isolated staging copy.

1. Freeze automatic updates and external side effects; record the installed
   theme/plugin inventory and hashes.
2. While still on PHP 7.4, update the 5.9 branch through a controlled WordPress
   6.2 checkpoint and run the full acceptance suite.
3. Move through a WordPress 6.8 checkpoint, still testing every layer and
   retaining a restore point.
4. Only after plugin/theme compatibility is proven, test PHP 8.1/8.2 in
   staging. Never change PHP and WordPress in the same unverified step.
5. Evaluate WordPress 7.x only after the intermediate checkpoints pass; the
   current official release is not itself proof that this legacy Elementor/
   WooCommerce stack is compatible.

This order follows the current WordPress upgrade handbook and compatibility
matrix, which require a verified database and complete-file backup before an
upgrade and distinguish the 5.3–6.2 and 6.3–6.8 upgrade ranges.
