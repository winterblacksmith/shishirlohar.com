# Changelog

## 2026-12-23

- Added the options pricer and the weekday Linux and Nginx deploys to the Orion card, and
  updated the résumé to match.
- Replaced PANDA's project image with its home screen.
- Published the new résumé as `Shishir Lohar RESUME Dec 22.pdf` and matched the research role
  to it.
- When the daily SPY refresh fails, the deploy keeps the prices already live instead of stopping.
- Quant Lab pages now link to whichever résumé the home page uses.

## 2026-12-22

- Renamed CardLab to Poker & Blackjack Bot. Its address is still `/cardlab/`.
- Added the Kalshi Trading Bot and the AI Research Assistant role starting January 2027.
- Ended the Warnell internship in December 2026, added KTPI's AWS deploy pipeline, and
  replaced the résumé.

## 2026-10-15

- Pinned the reviewed Orion Quant Lab release with the moving-average backtest and
  European options pricer. Updated portfolio links and deployment checkout to the
  current `winterblacksmith/quant-lab` repository.
- Updated public and workflow labels to Orion Quant Lab.

## 2026-10-14

- Established Orion Quant Lab as the public project name across the portfolio and lab.

## 2026-10-02
Added the research lab as a static module within the portfolio.
Includes a sourced SPY historical snapshot, daily CSV import, reusable backtesting
engine, configurable momentum and buy-and-hold strategies, proportional transaction
costs, equity chart, risk metrics, trade history, and local experiment storage.
JSON exports include source data and configuration; CSV exports daily equity.

Validation: `npm run check` includes local link checks, syntax checks, and eight
numerical/validation tests. Learning note: `learning/001-backtesting.md`.

The initial implementation uses the site's existing JavaScript stack; React,
FastAPI, shared database storage, and daily automation remain future work.

Fixed the portfolio name hover animation to color the actual text, removing
the offset duplicate-letter overlay.

### Daily market data
- Added an API refresh for completed SPY daily adjusted prices, with retry, validation,
  full-history replacement, freshness checks and a dataset hash.
- Added weekday production refreshes at 23:30 UTC (active after merge to main).
- Release packages use content-derived IDs so data-only updates deploy correctly.
- Added visible data-through/retrieval dates, stale-data status and update checking.
- Added six refresh tests covering unfinished sessions, weekends, bad/missing data,
  stale data, duplicate dates and preserving the previous file after failure.

### Free-service constraint
Verified the repository is public and uses a free standard GitHub Actions runner.
Added a job-level visibility guard to skip deployments if the repository becomes
private, plus a ten-minute timeout. Documented that data refreshes have no paid
fallback and continue to use existing hosting.

## 2026-10-12 — Guided introduction
Rebuilt the Quant Lab landing page as a five-chapter exhibit: backtesting basics,
strategies, execution timing, metrics and a first-run guide. Includes data/cost
assumptions, CSV and export instructions, accessible chapter links, and an explicitly
illustrative chart. Dedicated exhibit styles preserve the lab interface.
Validation: site checks and 14 tests; browser navigation and mobile overflow checks.

## 2026-10-13 — Independent lab and animated workshop

- Replaced the homepage atom with a sequenced assembly, testing, and delivery animation.
- Added pause, visibility, and reduced-motion handling for the workshop.
- Moved lab source and tests to winterblacksmith/quant-lab; pin a tested release here.
- Preserved the lab URLs and the free weekday data refresh on the existing server.
- Added the quant lab homepage navigation link and formatted HTML throughout.

## 2026-10-13 — Continuous feedback loop

- Delivery now returns feedback to assembly, with no idle hold between cycles.
- Removed offscreen auto-pausing; explicit pause and reduced motion remain supported.
- Revalidate pages after releases to prevent stale Projects/Experience navigation.

## 2026-12-22 — AI-first portfolio copy

- Lead with PANDA and KTPI on the home and projects pages; added a link to the live PANDA app.
- Corrected the M.S. start date to January 2027.
- Describe KTPI as built today. MCP access and Discord notifications are listed as planned.
- Describe PANDA's move from local models to GPT-OSS and Gemini.
- Replaced the published résumé.
