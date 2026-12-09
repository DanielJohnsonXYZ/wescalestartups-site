# Search & AI operator: playbook

Reference only. The scheduled task prompt (copy in `seo-bot/TASK-PROMPT.md`) is the brief and wins on any conflict. Open this file to look up a trap, a standing decision or a backlog item; don't read it in full every run. Slimmed on 2026-12-09: superseded cadence rules, panel history and frozen files were removed (all still in git history).

## State files
- `seo-bot/REVIEWS.md`: open reviews and page locks for both sites.
- `seo-bot/changelog/YYYY-MM-DD-runN.md`: one file per run (use it for the 60-day repeat check).
- `seo-bot/OFFSITE.md`: off-site tracker; copy drafts in `seo-bot/outreach/`.
- `seo-bot/ai-visibility/readings.csv`: every AI reading. The ten panel prompts are listed in `ai-visibility/2026-12-01-panel.md`.
- `seo-bot/checks/booking-check.mjs`: booking-path check (step 0).
- `seo-bot/RESEARCH.md`: public source data for original-research content.
- `growth-bot/EXPERIMENTS.md`: growth-bot locks (OPEN rows lock pages for both bots).

## Source-of-truth in the code
- `src/site.ts` holds pricing, proof and FAQ copy; page copy must match `pricingTiers` (which also carries durations, e.g. Growth Diagnosis "1 week"). Numeric ranges for structured data: `servicePriceRanges` in `src/lastmod.ts`.
- Founding year 2016 lives in `src/lib/schema.ts`.
- `/insights/fractional-cmo-cost-uk` is canonical for the agency (£6k–£20k/mo) and full-time (£120k–£180k) bands; reuse, don't mint new ones.
- `src/data/growthTools.ts` is canonical for the free tools. The Scorecard is 12 questions, about 4 minutes, scoring founder dependency.
- `/facts/*` freshness dates come from the generated `staticPathLastModified` map; never switch them to `siteConfig.lastUpdated`.
- The sitemap's static-path list (`src/pages/sitemap.xml.ts`) is hand-maintained: a new top-level page does not add itself. After any structural change check built pages minus noindexed = sitemap `<loc>` count.
- Never run the full `refresh:lastmod` (it regresses /insights, /services, /services/fractional-cmo); edit the one route's line in `src/lastmod.ts`.

## Traps (each cost at least one run)
- **Brand vs non-brand.** Most clicks are anonymised queries; non-brand clicks = total minus brand-regex clicks, not the named-query table. "Anonymised" proves rare, not non-brand.
- **Collisions.** `wescale.com`, other WeScale firms, other Daniel Johnsons; `scale startup` is Scale AI; `acquisition` pulls property-development queries. Sum a page's named queries and check for collisions before reading its position, CTR or clicks.
- **Brand sitelink artefacts.** Profile pages (/proof, /press, /contact, /podcast) collect `we scale startups` impressions at 1.0. Don't chase them.
- **Windows.** Check the end date and how many days two windows share before comparing. Never read the site-wide average position as a ranking signal (it's page mix).
- **Fan-out queries.** Machine-issued, conversational Bing/Google queries don't click. Serve them for citation; never justify a change by a fan-out ranking.
- **AI readings.** One reading of one prompt is a sample. A failed prompt is "unavailable", never "absent". Signed-in Perplexity namings are soft. AI Mode personalises on the signed-in Google account. Don't take two panel readings of the same prompt in one day. Prompt 6 contains an em dash: URL-encode it (`%E2%80%94`). Judge namings by reading them, not by regex (a second-person answer means account contamination).
- **Off-site targets.** Open the page before classifying it; most UK "best fractional CMO" lists are run by competitors who rank themselves first and take no submissions.
- **Verify before acting.** Fourteen false facts came from secondary sources nobody re-checked. Grep the repo, fetch the live URL or open the platform first, and delete the wrong line when you correct one.
- **Mentoring is not client work.** Google for Startups, Techstars and GrowthMentor are mentoring relationships. Never present them as clients or client results.
- **`/services/90-day-growth-sprint`:** don't re-optimise it for provider intent; the collapse of its provider queries is not a regression.
- **Scope before harmonising numbers.** The sprint's 6–8 experiments and `first-30-days`' 3–5 are both right, for different periods.
- **Hub pages must not restate their spokes;** check whether an existing page already holds a query before writing a new one (self-competing pairs).
- **Connector quirks.** GA4: one date range per call. GSC URL inspection failures are not evidence about the URL. Bing site URL is `https://wescalestartups.com` (not `sc-domain:`). GSC in Chrome: `?authuser=daniel@wescalestartups.com`; the inspect deep link with `&id=` 404s, use the search box.
- **Cloudflare.** djx HTML respects origin (BYPASS) since 12-08; cal.wescalestartups.com `/_next/static/*` is cached, everything else on Cal bypasses. Don't hammer the Cal server with repeated booking checks (12-08: 2,500 requests in 15 minutes).

## Standing decisions (Daniel)
- No Companies House registration; WSS is never "Ltd". Display name stays "Daniel Johnson".
- No cold outreach to competitors; Growth Division's listicle is closed for good.
- Don't buy the Daily Business advertorial. Paid listings or upgrades (e.g. Fractional C-Suite EUR 985 expedited) only with Daniel's explicit yes.
- The bot never requests client reviews or testimonials (Daniel, 10-12). Existing public reviews can be quoted with attribution, but never as Review/AggregateRating schema.
- Listed Fractional keeps its £1M–£20M ARR wording (12-07).
- DesignRush minimum budget $1,000–$10,000 is correct (the £2k Diagnosis falls in it). Its hourly-rate field is required; the $99 figure stays until Daniel gives a number.
- djx booking uses the same Cal calendar as WSS; leave the flow as it is.
- Comparison and cost content consolidates on WSS: djx cost guide 301'd (12-02); djx vs-agency and vs-full-time decided at their review dates (301 if still 0 clicks).
- Bing is a diagnostic mirror, not a channel; don't optimise for it.
- robots.txt `ai-train=yes` is correct.
- Prompt 4 (fractional CMO cost UK) has little search demand; don't build for it on search grounds.
- `/insights/venture-capital-marketing` serves VC firms, not the ICP.

## Writing
- Keep the "point them somewhere better" voice: every comparison names when a competitor or another model is the right buy.
- Never state unsourced market statistics; anchor cost claims on WSS's published ranges.
- Direct answer in the first 30% of the page (measure in dist).

## Backlog (open)
- 12. `/agency-brief-template` doesn't rank for its own name (≈90 impr @34); the download is an 83-word skeleton. If worked, thicken the deliverable.
- 6. Homepage non-brand category cluster (~600 impr, page 2–3). Fixing it means re-anchoring on "agency", which is prohibited; revisit only if another page picks these queries up.
- Proof: no post-PMF B2B SaaS/AI case study with a revenue or pipeline number exists. Waiting on Daniel for cleared client results.
