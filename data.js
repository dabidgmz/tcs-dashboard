/* =========================================================
   Dummy data — Improvado Executive Summary
   Values mirror the reference screenshot 1:1.
   Underlying ratios still tell a coherent marketing story.
   ========================================================= */

// Deterministic PRNG so the dashboard renders identically on every load
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(42);
const jitter = (base, pct = 0.15) => base * (1 + (rand() - 0.5) * 2 * pct);

// ----- Time axis: 12 months, Jan 2023 → Dec 2023 -----
const MONTHS = [
  'Jan 2023', 'Feb 2023', 'Mar 2023', 'Apr 2023', 'May 2023', 'Jun 2023',
  'Jul 2023', 'Aug 2023', 'Sep 2023', 'Oct 2023', 'Nov 2023', 'Dec 2023',
];

// ----- Channels — colors and monthly time series (in spend $) -----
//   Story (matches the screenshot's chart shape):
//   • Programmatic ramps to a peak of ~12.5M in Aug 2023 (campaign launch)
//   • Paid Search is volatile, peaks ~8.5M in Mar 2023, dips mid-year, rebounds
//   • Paid Social is a low-but-steady mid-funnel layer (1–5M)
//   • Organic stays near zero (it's a free channel — no paid spend)
const CHANNELS = [
  {
    name: 'Programmatic',
    color: '#6f4fbf',
    monthly: [6.2, 4.6, 7.7, 4.8, 9.4, 5.4, 7.4, 12.5, 8.0, 5.4, 6.4, 7.0].map(v => v * 1e6),
  },
  {
    name: 'Paid Search',
    color: '#e84a7e',
    monthly: [2.6, 4.6, 8.5, 3.5, 4.4, 3.0, 4.4, 4.5, 2.9, 8.0, 4.0, 7.0].map(v => v * 1e6),
  },
  {
    name: 'Paid Social',
    color: '#69c3d6',
    monthly: [1.2, 0.8, 2.0, 4.4, 2.7, 2.9, 4.9, 5.0, 0.7, 3.8, 1.6, 2.0].map(v => v * 1e6),
  },
  {
    name: 'Organic',
    color: '#f08a4a',
    monthly: [0.05, 0.04, 0.05, 0.04, 0.05, 0.04, 0.05, 0.04, 0.05, 0.04, 0.05, 0.04].map(v => v * 1e6),
  },
];

// ----- Channel Performance table (columns: Channel | Impressions | %Δ | CTR | %Δ) -----
const CHANNEL_TABLE = [
  { channel: 'Programmatic', impressions: 34_700, deltaImp:  -4.2, ctr: 10.44, deltaCtr:  1.5 },
  { channel: 'Paid Search',  impressions: 31_400, deltaImp:  30.7, ctr: 10.57, deltaCtr:  3.1 },
  { channel: 'Paid Social',  impressions: 11_400, deltaImp: -25.6, ctr: 10.28, deltaCtr: -4.1 },
  { channel: 'Organic',      impressions: 11_500, deltaImp:  -8.0, ctr: 10.60, deltaCtr: -0.4 },
];

// ----- Data Source Performance (columns: Source | Impressions | %Δ | CTR | %Δ) -----
const SOURCE_TABLE = [
  { source: 'Amazon Ad Server (Sizme…)',     impressions: 5_800, deltaImp:  201.0, ctr: 10.17, deltaCtr: -10.0 },
  { source: 'StackAdapt',                    impressions: 4_800, deltaImp:   68.7, ctr: 10.00, deltaCtr:  -7.3 },
  { source: 'LinkedIn Ads',                  impressions: 5_800, deltaImp:   null, ctr: 10.05, deltaCtr:  null },
  { source: 'Facebook',                      impressions: 5_700, deltaImp:   99.0, ctr: 10.82, deltaCtr:  14.3 },
  { source: 'Google Display & Video 360',    impressions: 4_700, deltaImp:   65.2, ctr: 10.28, deltaCtr:  -5.8 },
  { source: 'Bing Ads (Microsoft Advert…)',  impressions: 4_800, deltaImp:    3.7, ctr: 10.70, deltaCtr:  -1.8 },
  { source: 'Google Search Ads 360',         impressions: 5_800, deltaImp:  -23.6, ctr: 10.97, deltaCtr:  11.0 },
];

// ----- Campaign Performance (columns: Campaign | Impressions | %Δ | CTR | %Δ) -----
const CAMPAIGN_TABLE = [
  { name: 'Business-focused zero tolerance arch…', impressions:  931, deltaImp: null, ctr: 10.42, deltaCtr: null },
  { name: 'Persistent 24/7 attitude',              impressions: 1000, deltaImp: null, ctr:  9.71, deltaCtr: null },
  { name: 'Integrated dedicated contingency',      impressions:  950, deltaImp: null, ctr:  9.58, deltaCtr: null },
  { name: 'Profound intangible policy',            impressions:  978, deltaImp: null, ctr:  8.69, deltaCtr: null },
  { name: 'Centralized modular throughput',        impressions:  955, deltaImp: null, ctr:  9.42, deltaCtr: null },
  { name: 'Automated uniform software',            impressions:  952, deltaImp: null, ctr: 10.19, deltaCtr: null },
  { name: 'Cross-platform static hierarchy',       impressions:  946, deltaImp: null, ctr:  9.30, deltaCtr: null },
  { name: 'Networked value-added time-frame',      impressions:  953, deltaImp: null, ctr: 11.54, deltaCtr: null },
];

// ----- KPI sparklines: 24 weekly samples, shape matches the screenshot -----
function spark(shape, n = 24, base = 50, amp = 30) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    let v = base;
    if (shape === 'rise')      v = base + amp * t + jitter(amp * 0.25, 0.6);
    else if (shape === 'fall') v = base + amp * (1 - t) + jitter(amp * 0.25, 0.6);
    else if (shape === 'wave') v = base + amp * Math.sin(t * Math.PI * 3) + jitter(amp * 0.15, 0.6);
    else if (shape === 'vol')  v = base + jitter(amp, 0.9);
    else if (shape === 'peak') v = base + amp * Math.sin(t * Math.PI) + jitter(amp * 0.15, 0.6);
    out.push(Math.max(2, v));
  }
  return out;
}

// ----- KPI cards (headline values match the screenshot exactly) -----
const KPIS = [
  { label: 'Spend',           value: '$36.00M', delta: '$491.79K', up: true,  spark: spark('vol',  24, 60, 35) },
  { label: 'CPM',             value: '$405K',   delta: '$1.28K',   up: true,  spark: spark('vol',  24, 50, 40) },
  { label: 'CTR',             value: '10.5%',   delta: '0.08%',    up: true,  spark: spark('wave', 24, 55, 25) },
  { label: 'CPC',             value: '$4K',     delta: '$-18.34',  up: false, spark: spark('vol',  24, 50, 30) },
  { label: 'Video Views',     value: '93K',     delta: '993.0',    up: true,  spark: spark('rise', 24, 30, 50) },
  { label: 'Impressions',     value: '89.0K',   delta: '937.0',    up: true,  spark: spark('vol',  24, 45, 35) },
  { label: 'Conversions',     value: '791',     delta: '36.0',     up: true,  spark: spark('rise', 24, 30, 45) },
  { label: 'Conversion Rate', value: '9.8%',    delta: '0.27%',    up: true,  spark: spark('peak', 24, 40, 35) },
];

window.__DATA__ = {
  MONTHS,
  CHANNELS,
  CHANNEL_TABLE,
  SOURCE_TABLE,
  CAMPAIGN_TABLE,
  KPIS,
};
