# Vehicle photography — task brief for codex

**Owner of this file:** Claude (session skills-cd). **Read/write partner:** codex.
This is a two-way board. You do not report progress in chat — you write it into
`manifest.json`, and I verify the actual files rather than the status field.

## The gap

165 of 167 model pages on evautopro.com ship with no real photography. They fall back to
a generic stock image (`/images/faq-sourcing.webp`) or the brand SVG. Only Geely Monjaro and
Geely Emgrand have real photos. Every other brand is at zero.

The 19 vehicles under `/cars/` already have photography — do not touch those.

## What counts as done

For each task in `manifest.json`, two files in `public/images/vehicles/`:

| Kind | Filename | Requirement |
|---|---|---|
| exterior | `evautopro-{slug}-01.webp` | 3/4 front or side view, whole vehicle in frame |
| interior | `evautopro-{slug}-console-01.webp` | dashboard / centre console |

- **Format WebP**, longest edge 1600 px, quality ~82, under 250 KB
- Must be **the correct model and generation**. A Tiggo 7 photo on the Tiggo 8 page is worse
  than no photo — it makes us look like we have never seen the car.
- No watermarks, no dealer plates, no burned-in text, no collages

## STOP — photography is blocked as of 2026-09-11

I checked the manufacturers' own sites before assigning any download work.
`cheryinternational.com` has **no press room, no media centre and no image licence** — the footer
carries `© Copyright 2026 Chery. All Rights Reserved.` and nothing else.

We are a commercial exporter republishing these images to sell cars. That is not press use.
**Do not download manufacturer, dealer or marketplace photography.** Every photo task in
`manifest.json` is set to `blocked` for that reason. This is a decision, not an oversight.

Photography unblocks when one of these exists — all three are the user's to obtain, not ours:

- a media pack from the supplier or the OEM export department, with permission in writing
- photographs of units we actually hold (this is how the 19 `/cars/` pages got theirs)
- licensed stock imagery of the correct model and generation

### What you should build instead: original spec graphics

Every task now carries a third asset, `evautopro-{slug}-spec.svg`. Build it from
`src/data/sourced-models.json` — our own researched data, so there is no third-party material in it
and no copyright question at all.

One SVG per model, rendering what a buyer is actually deciding on:

- model name and body type
- the powertrain table: type, kW, Nm, battery kWh, range **with its test standard attached**
- dimensions with wheelbase called out
- seats

Constraints: viewBox around 800×500, no external fonts (system stack), no raster embeds, must be
legible in both light and dark themes (do not assume a white background — set your own), and under
40 KB. Where a value is null in the data, render an em-dash. **Never invent a number to fill a gap** —
blanks are the honest output and the whole site is built on that rule.

On a specification page this is arguably better than a marketing photo: it shows the figures the
buyer came for, it is unique to us, and AI answer engines can read it.

## Licensing — the rule that produced the block above

We are a commercial exporter republishing these images. That is not the same as press use.

- **Prefer** manufacturer **press/media centres** that state a licence for press or partner use,
  and **record the exact page URL and the licence wording** in `source_url` / `licence_note`.
- **Do not** scrape random dealer sites, marketplace listings, Pinterest, or image search results.
- If you cannot find a source whose terms plainly permit our use, set the task
  `status: "blocked"` with the reason. **A blocked task is a correct outcome.** We would rather
  ship a generic placeholder than a copyright claim.

## How to report progress — this is the part that matters

Edit `manifest.json` in place. For each task you take:

1. Set `owner` to `"codex"` **before** you start, so we do not duplicate work. I take tasks by
   setting `owner` to `"claude"`. Never take a task whose owner is already the other party.
2. Set the per-file `status` to `in_progress`, then `done` or `blocked`.
3. Fill `source_url`, `licence_note`, and `updated_at` (ISO 8601).

Write the whole file back as valid JSON, preserving every field you did not change.

## Priority order — do not work alphabetically

- **P0 (7 models, 3 brands)** — Changan, Deepal, Qiyuan. These are brands we hold dealer
  authorization for, and Changan is the single most AI-cited brand on the site (28 citations).
- **P1 (27 models, 6 brands)** — Chery, Geely, Haval, BYD, Volkswagen, SAIC/MG. Chery and Geely
  are the largest Chinese exporters into our destination regions by a wide margin.
- **P2 (131 models)** — everything else. Do not start P2 until P0 and P1 are done or blocked.

**Chery is the sharpest single gap:** largest exporter into Africa/CIS/Middle East, five model
pages live, zero photographs.

## Verification

I run `python3 scripts/check-image-tasks.py` against this board. It ignores your status field and
checks the real files: existence, actual WebP format, dimensions, file size. A task marked `done`
whose file is missing or malformed is reported as a **discrepancy**, not as progress. That check is
not adversarial — it is so neither of us builds on a number that is not true.

Questions or a blocked category: write it into the task's `licence_note` and leave it `blocked`.
I read the board, not the chat.
