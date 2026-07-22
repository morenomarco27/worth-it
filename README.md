# Worth It v1.0 Foundation

Worth It is a decision companion that creates a pause between an impulse and an action. This build evolves Future Marco into a two-mode behavior and opportunity-cost tracker.

## Included

- Simple mode: fast item, price, future-value comparison, swipe decision, optional one-tap goal allocation
- Advanced mode: categories, triggers, split-ready allocation model, confirmation of actual transfers, goals, stocks/ETFs, yields and planning links
- Interactive opportunity timeline with touch/mouse tooltip
- Cash and projected future-value chart views
- 7-day, 30-day, 1-year and all-time chart ranges
- Goal filtering
- Separate protected, bought-anyway and confirmed-moved totals
- Local-first storage using localStorage
- JSON backup export
- PWA manifest, icon and service worker
- Live quote adapter with a safe serverless endpoint configuration

## Deploy to GitHub Pages

Replace the files in your existing repository with this folder, commit, and push. Because the service-worker cache name changed, reopen the PWA once online to receive the new build. If the installed app stays stale, close it fully and open the website in Chrome once.

## Live stock quotes

The app works without a stock API. In that case, Refresh price prompts for a manual quote.

For live quotes:

1. Deploy the example Cloudflare Worker in `worker/worker.js`.
2. Add your market-data API key as a Worker secret named `MARKET_API_KEY`.
3. Set `marketDataEndpoint` in `config.js` to the Worker URL.

The frontend expects JSON shaped like:

```json
{"symbol":"SCHD","price":29.14,"timestamp":"2026-07-20T18:00:00Z"}
```

Never place a paid API key directly in `config.js` or `app.js`.

## Data model notes

A skipped decision can be:

- protected, meaning the purchase was avoided
- allocated, meaning the user assigned the opportunity to a goal
- confirmed, meaning the user reports that money was actually moved

These remain separate to avoid claiming that an avoided purchase automatically became savings.

## Next refinement candidates

- allocation editing and multi-goal split UI
- recurring contribution and DRIP ledger
- dividend event history
- CSV import/export
- encrypted cloud sync and sign-in
- bank/brokerage connectors after privacy and compliance design
