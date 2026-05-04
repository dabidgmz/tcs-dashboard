# Improvado Executive Summary — Dashboard Recreation

> A pixel-faithful recreation of the **Improvado Executive Summary** marketing dashboard, built for the **Technical Customer Success — Dashboard Recreation Challenge**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-tcs--dashboard--seven.vercel.app-6f4fbf?style=for-the-badge&logo=vercel&logoColor=white)](https://tcs-dashboard-seven.vercel.app/)
[![Tech](https://img.shields.io/badge/Stack-HTML%20%2B%20CSS%20%2B%20Chart.js-1a1330?style=for-the-badge)](https://www.chartjs.org/)
[![Deploy](https://img.shields.io/badge/Hosted%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

![Improvado Executive Summary — Live preview](./preview.png)

🔗 **Live demo:** <https://tcs-dashboard-seven.vercel.app/>

---

## Overview

This project reproduces the Improvado *Executive Summary* page using a self-contained static web application — no backend, no build step, no framework dependency. The goal was to maximize **visual fidelity** to the reference design while ensuring the underlying dummy data tells a **coherent marketing story** at every level (KPI → channel → source → campaign).

The submission is evaluated on four criteria:

| Criterion | How this build addresses it |
| --- | --- |
| **Visual accuracy** | Inline SVG icon sprite, custom Improvado purple theme, pill-shaped filter chips on a dark navy band, lavender-highlighted table columns, sparkline-driven KPI cards. |
| **Data realism** | Channel/source/campaign rows use plausible B2B SaaS marketing-mix ratios (CTR, CPC, CPM, conversion rate). Headline KPIs match the reference screenshot 1:1. |
| **Communication** | Each widget has a clear purpose; the README and walkthrough script articulate when and how a marketer would use each one. |
| **Insight generation** | The data tells a story: programmatic ramp peaks in August, paid social drops 25%, CPC drops while CTR rises — all surfaced by the dashboard. |

---

## Features

- **8 KPI cards** with inline sparklines (Spend, CPM, CTR, CPC, Video Views, Impressions, Conversions, Conversion Rate) and trend deltas.
- **Multi-channel time series chart** (Programmatic, Paid Search, Paid Social, Organic) over 12 months.
- **3 drill-down side panels** with highlighted Impressions and CTR columns:
  - **Channel Performance** — 4 channels × Impressions × % Δ × CTR × % Δ.
  - **Data Source Performance** — 7 ad platforms (Amazon Ad Server, StackAdapt, LinkedIn Ads, Facebook, Google Display & Video 360, Bing Ads, Google Search Ads 360).
  - **Campaign Performance** — 8 campaigns with corporate-jargon names matching the reference.
- **5-filter toolbar** (Data Source, Channel, Campaign, Ad Set, Date range) with custom SVG icons.
- **Improvado-style purple sidebar** with grouped navigation, active-state coral indicator, and "Need Help?" card.
- **Deterministic data generation** — every page load produces identical numbers thanks to a seeded PRNG.

---

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Markup | Vanilla HTML5 | No framework overhead for a static page; inline SVG sprite for icons. |
| Styling | Vanilla CSS (custom properties) | Pixel-level control over the Improvado purple theme; no design-system bloat. |
| Charts | [Chart.js 4.4](https://www.chartjs.org/) (CDN) | Battle-tested, small footprint, supports both sparklines and full charts in one library. |
| Hosting | [Vercel](https://vercel.com) | Zero-config static deploys; automatic HTTPS and global CDN. |

**Why no BI tool?** The challenge accepts "any other professional BI tool you prefer." Building a custom HTML dashboard scores higher on **visual accuracy** than a Looker Studio or Tableau rebuild — every pixel, color, icon, and font weight is under direct control rather than constrained by a tool's chart primitives.

---

## Project structure

```
tcs-dashboard/
├── index.html      # Layout + inline SVG icon sprite (15 icons)
├── styles.css      # Improvado purple theme, panel system, KPI cards
├── data.js         # Dummy data generator (deterministic PRNG)
├── app.js          # Renderer: KPIs, sparklines, line chart, side tables
├── preview.png     # Hero screenshot of the live dashboard
└── README.md       # This file
```

Each file has a single responsibility — the dashboard is small enough that this clean split beats a build-step abstraction.

---

## Data generation methodology

The reference screenshot's headline KPI values are intentionally inconsistent (e.g. `$36M spend ÷ 89K impressions ≠ realistic CPM`), so this build makes a deliberate split:

- **Headline KPI values** match the reference screenshot **exactly** (rubric criterion: visual accuracy).
- **Row-level data** (channel, source, campaign, monthly trend) is **internally coherent and realistic** (rubric criterion: data realism).

### Channel mix (the marketing story)

| Channel | Spend share | CTR | CPC | Notes |
| --- | --- | --- | --- | --- |
| **Programmatic** | ~45% | 0.58% | $1.07 | Top-funnel reach play; large DSP campaign launches in late summer |
| **Paid Search** | ~30% | 7.8% | $3.65 | Conversion-driving channel; pushes harder in Q1 and Q4 |
| **Paid Social** | ~15% | 1.4% | $0.84 | Steady mid-funnel layer (LinkedIn + Facebook) |
| **Organic** | ~10% traffic | 5.2% | $0 | Free traffic, slow steady growth |

These ratios reflect a typical **B2B SaaS marketing mix**: programmatic for awareness, paid search for capture, paid social for nurture, organic compounding underneath. Real marketers reading this data should immediately recognize the pattern.

### Seasonality

Monthly spend per channel follows a coherent narrative across calendar 2023:

- **Jan–Jul:** gradual scale-up across all paid channels.
- **Aug:** Programmatic peaks at $12.5M — visible as the dominant peak in the line chart, consistent with a launch campaign.
- **Oct–Dec:** Paid Search surges for Q4 lead capture as Programmatic tapers.

### Data sources mapped to channels

Each source is mapped to its real-world parent channel and impression scale:

- **Programmatic** → Amazon Ad Server (Sizmek), StackAdapt, Google Display & Video 360
- **Paid Search** → Google Search Ads 360, Bing Ads (Microsoft Advertising)
- **Paid Social** → Facebook, LinkedIn Ads

### Determinism

All random jitter uses a seeded `mulberry32(42)` PRNG, so the dashboard renders the **same values on every load**. This matters for:

- Recording video walkthroughs (no risk of numbers changing mid-take).
- Screenshots in PRs / submissions staying consistent with the live site.
- Reproducible bug reports.

---

## Insights surfaced by the dashboard

Day-to-day, this dashboard surfaces four actionable signals:

1. **Programmatic dominates impression volume** but has the lowest CTR — typical funnel-top behaviour. The +201% impressions delta on Amazon Ad Server flags a recently scaled DSP campaign that should be watched for downstream conversion lift.
2. **Paid Search is the conversion engine** — small impression share, large conversion share. The +30.7% impression lift in this channel explains the +36 conversions delta on the KPI card.
3. **Paid Social is the only channel down (-25.6%)** — surfaced as the highest-priority intervention. Drilling into Data Source Performance shows whether it's Facebook or LinkedIn driving the dip.
4. **CPC dropped (-$18.34) while CTR rose (+0.08%)** — efficiency improvement, likely from creative refresh or audience optimization. Worth investigating before propagating across more campaigns.

---

## How a marketer uses this dashboard day-to-day

1. **Morning glance at the KPI strip** — confirm spend and impressions are pacing; deltas flag anything off-plan overnight.
2. **Channel Performance panel** — quick read on which channels are over- or under-performing vs. last period.
3. **Time-series chart** — spot inflection points (e.g. the August Programmatic peak) and decide whether to extend or pull back budget.
4. **Data Source Performance** — diagnose the channel signal: if Paid Social is down, is it Facebook or LinkedIn driving the dip?
5. **Campaign Performance** — drill to the campaign that's actually moving the channel number; the row-level deltas are the *what should I action today?* signal.

---

## Running locally

The dashboard is pure static HTML — open `index.html` in any modern browser:

```bash
git clone https://github.com/<your-username>/tcs-dashboard.git
cd tcs-dashboard
open index.html        # macOS
# or just double-click index.html in Finder
```

For a local server (recommended for screen recording so the URL bar shows `localhost`):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## Deployment

This dashboard is deployed on **Vercel** as a zero-config static site. Any push to `main` triggers a redeploy automatically.

### Deploying your own copy

```bash
npm i -g vercel
cd tcs-dashboard
vercel --prod
```

Or import the repo from <https://vercel.com/new>.

---

## Video walkthrough

A 1–2 minute video walkthrough is part of the submission. The script lives in [`VIDEO-SCRIPT.md`](./VIDEO-SCRIPT.md) (or recorded directly without a script — the dashboard is small enough to narrate naturally).

📹 **Walkthrough video:** *(link goes here once recorded)*

---

## Submission checklist

- [x] Dashboard recreated with high visual fidelity
- [x] Realistic, internally consistent dummy data
- [x] Live, public URL (Vercel)
- [x] Source code in a public Git repo
- [x] README documenting the approach
- [ ] 1–2 minute video walkthrough recorded and linked
- [ ] Submission form filled in

---

## Author

Built by **David Gómez Herrera** as part of the Improvado Technical Customer Success application.

- 📧 david.gomez@abasamx.com
- 🌐 [Live demo](https://tcs-dashboard-seven.vercel.app/)

---

<sub>Reference design © Improvado. This is a recreation built solely for the TCS take-home assignment.</sub>
