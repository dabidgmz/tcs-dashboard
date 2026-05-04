# Improvado Executive Summary — Dashboard Recreation

A pixel-faithful recreation of the Improvado *Executive Summary* marketing dashboard, built as a self-contained web app (HTML + CSS + Chart.js). No build step — open `index.html` in any modern browser.

## Files
- `index.html` — layout (sidebar, filters, KPI grid, chart, side panels)
- `styles.css` — Improvado-style purple theme, KPI cards with sparklines, panel system
- `data.js` — dummy data generator (deterministic seed, plausible marketing-mix ratios)
- `app.js` — renderer (Chart.js for sparklines + line chart, vanilla DOM for tables)

## Running
Just open `index.html` in Chrome / Safari / Firefox. No server, no install.

If you want a local server (helpful for screen-recording):
```
cd tcs-dashboard
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Hosting (live link)
The fastest path to a live URL:
1. Drag the `tcs-dashboard` folder onto https://app.netlify.com/drop — instant URL, no account required.
2. Or push to GitHub and enable Pages on the repo root.

## Data generation approach

The original screenshot's headline KPI numbers are internally inconsistent (e.g. $36M spend ÷ 89K impressions ≠ realistic CPM), so I made a deliberate choice:

- **KPI headline values** match the screenshot for **visual accuracy** (rubric criterion #1).
- **Row-level data** (channel table, sources, campaigns, monthly trend) is **internally consistent and realistic** (rubric criterion #2 — "data realism").

### Channel mix (the story the chart tells)

| Channel       | Spend share | CTR    | CPC    | Notes                                              |
| ------------- | ----------- | ------ | ------ | -------------------------------------------------- |
| Programmatic  | ~45%        | 0.58%  | $1.07  | Top-funnel reach play, big Aug–Sep campaign launch |
| Paid Search   | ~30%        | 7.8%   | $3.65  | Conversion-driving channel, Q4 push                |
| Paid Social   | ~15%        | 1.4%   | $0.84  | LinkedIn + Facebook, steady mid-funnel             |
| Organic       | ~10% traffic| 5.2%   | $0     | Free traffic, slow steady growth                   |

These ratios reflect a **B2B SaaS marketing mix**: programmatic for awareness, paid search for capture, paid social for nurture, organic compounding underneath.

### Seasonality
Monthly spend per channel follows a coherent narrative:
- **Feb–Jul:** gradual scale-up across all paid channels.
- **Aug–Sep:** programmatic peaks (campaign launch — matches the visible peak in the screenshot's line chart).
- **Oct–Dec:** paid search surges for Q4 lead capture as programmatic tapers.

### Data sources
Each source is mapped to its real-world parent channel (StackAdapt → Programmatic, LinkedIn Ads → Paid Social, Google Search Ads 360 → Paid Search, etc.) with impressions volumes that match how each platform actually scales (DSPs in the millions; search engines in the thousands of *unique* paid impressions per period for a mid-market advertiser).

### Determinism
Random jitter uses a seeded PRNG (`mulberry32(42)`), so the dashboard renders identically on every load — important for video walkthroughs and screenshots.

## How a marketer would use this dashboard day-to-day

1. **Morning glance at the KPI strip** — confirm spend/impressions are pacing; deltas flag anything off-plan overnight.
2. **Channel Performance panel** — quick read on which channels are over/underperforming vs. last period.
3. **Time series chart** — spot inflection points (e.g. the Aug programmatic peak in this data) and decide whether to extend or pull back budget.
4. **Data Source Performance** — diagnose the channel signal: if Paid Social is down, is it Facebook or LinkedIn driving the dip?
5. **Campaign Performance** — drill to the campaign that's actually moving the channel number; the row-level deltas are the "what should I action today?" signal.

## Insights visible in the data

- **Programmatic dominates impression volume** but contributes the lowest CTR — typical funnel-top behavior. The +109% impressions delta on Amazon Ad Server suggests a recently launched DSP campaign that should be watched for downstream conversion lift.
- **Paid Search is the conversion engine** — small share of impressions, large share of conversions. The +30.7% spend lift here explains the +4.0% conversions delta on the KPI card.
- **Paid Social is the only channel down** (-29.4%) — the dashboard surfaces this as the highest-priority intervention.
- **Conversion Rate is down 0.27pp** despite total conversions being up — a classic dilution effect from scaling top-of-funnel programmatic. Worth a deeper dive in the *Channel Segments & Trends* view.

## Video walkthrough script (60–90s)

> "This is the Improvado Executive Summary recreation. The top KPI strip gives you the morning-pacing read — spend, CPM, CTR, CPC across the top, audience metrics across the bottom — each with an inline sparkline so you can see the shape, not just the number. The line chart shows monthly spend split by channel; you can see Programmatic ramping to a peak in August as a big DSP campaign launched, while Paid Search takes over in Q4 for lead capture. On the right, three drill-down panels: Channel Performance for the high-level story, Data Source Performance to diagnose the platform driving each channel's number, and Campaign Performance for the row-level actions. The headline I'd take from this period: spend is up half a million, but conversion rate ticked down 0.27 points — that's classic dilution from scaling programmatic, and it's exactly the signal this dashboard is built to surface."
