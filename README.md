# FINCASE — 12-Quarter Economics & Finance Case Study Simulator

A modern, client-side, zero-backend interactive Economics & Finance Case Study Simulator built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**—engineered for multi-year (12-quarter / 3-year) strategic decision-making.

## Features

- **12-Quarter Campaign Timeline (`Y1 • Q1` – `Y3 • Q4`):** Each quarter runs through 3 structured executive phases:
  1. **Core Quarter Event:** Scheduled or flag-gated story beat, including automatic **Branching Consequences** from prior quarters (e.g., delaying suppliers in Q2 triggers a defective batch penalty in Q3; taking a floating TRY loan in Q2 amplifies Q4’s 500 bps rate shock).
  2. **Dynamic Market Shock (Conditional Event Pool):** Automatically drawn from the scenario’s `eventPool` based on live metrics (`liquidity < 35`, `risk > 65`, `profitability < 35`, `marketTrust > 65`) or default macro events, with non-repeating pool tracking.
  3. **End-of-Quarter Board Allocation (Quarterly Stances):** Select *Aggressive Debt Paydown*, *Working Capital Buffer*, *R&D & Export Expansion*, or *Cost Cutting & Margin Defense* to shift base metrics and activate temporary next-quarter modifiers.
- **Interactive Macro & Balance Sheet Mini-Ledger:** Collapsible HUD bar displaying live `USD/TRY Rate`, `Policy Interest Rate`, `Debt-to-Equity`, `Order Backlog`, the 12-quarter timeline, and active `storyFlags`.
- **Instant Bilingual Support & 35-Term Glossary:** Toggle `EN | TR | EN+TR` anytime and tap highlighted financial terms to open the Glossary drawer and persist learned terms in `localStorage`.

## Running Locally

```bash
npm install
npm run dev
```

## Expanding Year 2 (Q5–Q8) & Year 3 (Q9–Q12)

Open `src/data/scenarios.ts` and paste new `QuarterDefinition` objects into `SCENARIO_1_YEAR_2_QUARTERS` and `SCENARIO_1_YEAR_3_QUARTERS`. The simulation engine, 12-quarter timeline HUD, branching flags, dynamic event pool, and scorecard scale automatically without touching any UI code.
