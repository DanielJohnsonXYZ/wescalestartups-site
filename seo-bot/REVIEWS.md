# Open reviews and page locks (both sites)

One row per change still waiting for a verdict. A page in an open row is locked until its last review date. When a verdict is given, delete the row here and record the verdict in that day's changelog and the Notion row. Full baselines and reasoning are in `changelog/<date>-run<N>.md`.

Search verdicts need 3 weeks, citation verdicts 4. Judge on: non-brand clicks to the page, then clicks and book-call clicks from it, then AI mentions and citations, then impressions and position.

| Run | Site | Page | Change (commit) | Baseline (short) | Search review | Citation review |
| --- | --- | --- | --- | --- | --- | --- |
| 55 | WSS | /facts/daniel-johnson (+ /workshops) | 15 years, quick facts, who-he-works-with FAQ (`303dd50`) | 28d 0 clicks / 14 @4.6; Perplexity #9 absent | done (no effect) | 2026-12-14 |
| 57 | WSS | /insights/b2b-saas-gtm-strategy | PLG scaling section + FAQ (`bfef448`) | 90d 0 clicks / 33 @14.3 | done (no effect) | 2026-12-18 |
| 58 | WSS | /founder-led-growth | priced "where to start" + handoff guide link (`8acdf8c`) | 28d 0 impr | done (insufficient volume) | 2026-12-21 |
| 59 | WSS | / | founder story 15 years (`94316df`) | 28d 21 clicks / 1,368 @16.0; organic book_call 2 | 2026-12-16 | 2026-12-23 |
| 60 | WSS | /pricing | cost-comparison FAQ + UK cost guide link (`ebb54bb`) | 28d 0 clicks / 100 @10.9; Perplexity #4 absent | 2026-12-18 | 2026-12-25 |
| 61 | WSS | /insights/when-to-hire-fractional-cmo | three-way title, meta, opening (`2044047`) | 28d 0 clicks / 30 @4.2; Series A question 14 @2.0 | 2026-12-21 | 2026-12-28 |
| 62 | djx | /resources/fractional-cmo-vs-full-time-cmo/ | year-one cost title/meta/TL;DR, NI 15%, director FAQ (`76b0dea`) | 28d 0 clicks / 732 @12.7 | 2026-12-22 | 2026-12-29 |
| 63 | djx | /resources/fractional-cmo-vs-agency/ | cost-and-fit title/meta/TL;DR, WSS pricing link (`81c99cd`) | 28d 0 clicks / 141 @8.8; AI Mode + Perplexity #7 absent | 2026-12-23 | 2026-12-30 |
| 64 | djx→WSS | djx /resources/fractional-cmo-cost-uk/ 301 to WSS /insights/fractional-cmo-cost-uk | redirect + internal links moved (djx `9691c38`, `9a3048b`) | djx page 28d 0 clicks / 365 @11.9; WSS guide clicks in same window | 2026-12-23 | 2026-12-30 |
| 65 | WSS | /when-growth-plateaus | in-page links to /services/growth-diagnosis (£2k–£4k) and /pricing (`f8c7895`) | 28d 4 sessions, 0 cta_click/book_call; GSC 0 clicks / 9 impr; AI Mode #8 cites page (5 refs), Perplexity #8 absent | 2026-12-24 | 2026-12-31 |

## Decisions waiting on a review date
- Runs 62, 63 and 64 (djx): danieljohnson.xyz has been parked since the domain lapsed on 2026-12-09 (still parked 12-11). At review, exclude the outage days or mark Inconclusive if the domain was down for most of the window.
- Run 62 and 63 djx comparison pages: if still 0 clicks at review, 301 them to WSS (vs-agency to /fractional-cmo-vs-agency; vs-full-time needs a WSS page or a section first). Decided 12-02 (run 64): consolidate on WSS step by step, cost guide first.

## Growth-bot locks
Read OPEN rows in `growth-bot/EXPERIMENTS.md` every run. None open on 2026-12-04.
