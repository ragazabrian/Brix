/* Brix Executive Analytics Suite · Brix Studio / Brix SSO / Meta Telemetry Grade
 * Interactive Multi-Series Crosshair Chart · OEM Leaderboard · 12-Week Delivery Heatmap · Cycle Waterfall
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useMemo, useState } from "react";

const TIMEFRAMES = {
  "7D": {
    label: "Last 7 Days",
    labels: ["Dec 5", "Dec 6", "Dec 7", "Dec 8", "Dec 9", "Dec 10", "Dec 11"],
    actual: [91.2, 92.0, 91.8, 93.1, 93.6, 94.0, 94.4],
    baseline: [90.0, 90.4, 90.8, 91.2, 91.5, 92.0, 92.4],
    spend: "$148.2M",
    spendDelta: "+4.8%",
    otd: "94.4%",
    otdDelta: "+2.0 pts",
    cycle: "18.4d",
    cycleDelta: "-2.1d faster",
    riskExp: "$22.4M",
    riskDelta: "-11.2%"
  },
  "30D": {
    label: "Last 30 Days",
    labels: ["Nov 14", "Nov 19", "Nov 24", "Nov 29", "Dec 3", "Dec 7", "Dec 11"],
    actual: [87.4, 88.9, 90.1, 91.0, 92.4, 93.5, 94.4],
    baseline: [88.0, 88.8, 89.6, 90.4, 91.1, 91.8, 92.4],
    spend: "$612.8M",
    spendDelta: "+8.2%",
    otd: "94.4%",
    otdDelta: "+7.0 pts",
    cycle: "19.2d",
    cycleDelta: "-3.4d faster",
    riskExp: "$48.6M",
    riskDelta: "-16.4%"
  },
  "90D": {
    label: "Last 90 Days",
    labels: ["Sep 15", "Oct 1", "Oct 15", "Nov 1", "Nov 15", "Dec 1", "Dec 11"],
    actual: [82.1, 84.5, 86.2, 88.0, 90.4, 92.8, 94.4],
    baseline: [84.0, 85.4, 86.8, 88.2, 89.6, 91.0, 92.4],
    spend: "$1.84B",
    spendDelta: "+14.1%",
    otd: "94.4%",
    otdDelta: "+12.3 pts",
    cycle: "21.6d",
    cycleDelta: "-5.2d faster",
    riskExp: "$84.0M",
    riskDelta: "-22.8%"
  },
  YTD: {
    label: "Year to Date",
    labels: ["Q1", "Apr", "May", "Jul", "Sep", "Nov", "Dec"],
    actual: [76.0, 79.4, 82.8, 85.6, 89.1, 92.2, 94.4],
    baseline: [78.0, 80.5, 83.0, 85.5, 88.0, 90.2, 92.4],
    spend: "$4.48B",
    spendDelta: "+19.6%",
    otd: "94.4%",
    otdDelta: "+18.4 pts",
    cycle: "23.1d",
    cycleDelta: "-6.8d faster",
    riskExp: "$112.5M",
    riskDelta: "-28.4%"
  }
};

const VENDOR_SCORECARD = [
  { name: "Helios Switchgear", spend: "$842M", otd: 97, lead: "26w", packages: 184, tone: "#22c55e" },
  { name: "CryoCore Systems", spend: "$910M", otd: 95, lead: "34w", packages: 196, tone: "#296ef1" },
  { name: "Aether Thermal", spend: "$760M", otd: 91, lead: "38w", packages: 158, tone: "#06b6d4" },
  { name: "VoltaGrid Power", spend: "$1.04B", otd: 84, lead: "42w", packages: 214, tone: "#f59e0b" },
  { name: "IronPeak Generation", spend: "$620M", otd: 88, lead: "52w", packages: 132, tone: "#6366f1" },
  { name: "Kuroda Power", spend: "$308M", otd: 89, lead: "39w", packages: 116, tone: "#8b5cf6" }
];

const FUNNEL_STAGES = [
  { stage: "PO Issued", count: 1000, pct: 100, days: "0d" },
  { stage: "Submittal Approved", count: 924, pct: 92, days: "14d" },
  { stage: "Factory Test (FAT)", count: 812, pct: 81, days: "48d" },
  { stage: "Shipped from OEM", count: 792, pct: 79, days: "62d" },
  { stage: "Gate Checked-In", count: 648, pct: 65, days: "71d" },
  { stage: "Commissioned", count: 472, pct: 47, days: "89d" }
];

// Deterministic 12x7 (84-day) delivery heatmap
const HEATMAP_CELLS = Array.from({ length: 84 }, (_, idx) => {
  const week = Math.floor(idx / 7);
  const day = idx % 7;
  const count = day === 0 || day === 6
    ? (idx % 3 === 0 ? 2 : 0)
    : 3 + ((idx * 7 + week * 5) % 14);
  const level = count === 0 ? 0 : count < 5 ? 1 : count < 9 ? 2 : count < 13 ? 3 : 4;
  return { idx, week, day, count, level, label: `Wk ${week + 1} · ${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][day]}` };
});

export default function ExecutiveAnalytics({ onExportReport, onAskAi }) {
  const [tf, setTf] = useState("30D");
  const [hoverIdx, setHoverIdx] = useState(5);
  const [hoverHeat, setHoverHeat] = useState(HEATMAP_CELLS[66]);

  const series = TIMEFRAMES[tf];

  const chartGeom = useMemo(() => {
    const W = 680;
    const H = 210;
    const padL = 36;
    const padR = 16;
    const padT = 18;
    const padB = 28;
    const minV = 72;
    const maxV = 100;
    const n = series.actual.length;

    const toX = (i) => padL + (i / (n - 1)) * (W - padL - padR);
    const toY = (v) => padT + ((maxV - v) / (maxV - minV)) * (H - padT - padB);

    const actualPts = series.actual.map((v, i) => ({ x: toX(i), y: toY(v), v, label: series.labels[i] }));
    const basePts = series.baseline.map((v, i) => ({ x: toX(i), y: toY(v), v }));

    const linePath = (pts) => pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const areaPath = `${linePath(actualPts)} L${actualPts[n - 1].x.toFixed(1)},${(H - padB).toFixed(1)} L${actualPts[0].x.toFixed(1)},${(H - padB).toFixed(1)} Z`;

    return { W, H, padL, padR, padT, padB, actualPts, basePts, actualLine: linePath(actualPts), baseLine: linePath(basePts), areaPath };
  }, [series]);

  const activePt = chartGeom.actualPts[hoverIdx] || chartGeom.actualPts[chartGeom.actualPts.length - 1];
  const activeBase = chartGeom.basePts[hoverIdx] || chartGeom.basePts[chartGeom.basePts.length - 1];
  const variance = +(activePt.v - activeBase.v).toFixed(1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Executive Header Strip with Timeframe Segmented Control */}
      <div className="brix-card__head" style={{ marginBottom: -4 }}>
        <div>
          <h2 className="brix-card__title" style={{ fontSize: 18 }}>Executive Telemetry &amp; Portfolio Analytics</h2>
          <p className="brix-card__sub">Unified portfolio telemetry across active campuses · {series.label}</p>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          <div className="brix-seg">
            {Object.keys(TIMEFRAMES).map((k) => (
              <button
                key={k}
                type="button"
                className={`brix-seg__btn ${tf === k ? "is-active" : ""}`}
                onClick={() => setTf(k)}
              >
                {k}
              </button>
            ))}
          </div>
          {onExportReport && (
            <button
              type="button"
              className="brix-btn brix-btn--ghost brix-btn--sm"
              onClick={() => onExportReport(tf, series)}
            >
              Export Telemetry CSV ↓
            </button>
          )}
        </div>
      </div>

      {/* 4 Brix Studio / Brix SSO Executive KPI Cards */}
      <div className="brix-grid-4">
        {[
          { label: "Committed Spend", val: series.spend, delta: series.spendDelta, positive: true },
          { label: "On-Time Delivery Rate", val: series.otd, delta: series.otdDelta, positive: true },
          { label: "Median Submittal Cycle", val: series.cycle, delta: series.cycleDelta, positive: true },
          { label: "Critical Float Exposure", val: series.riskExp, delta: series.riskDelta, positive: true }
        ].map((kpi) => (
          <article key={kpi.label} className="brix-card" style={{ gap: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: "var(--brix-muted)" }}>{kpi.label}</span>
            <div className="brix-kpi-val tabular" style={{ fontSize: 30 }}>{kpi.val}</div>
            <div className="tabular" style={{ fontSize: 12, fontWeight: 600, color: kpi.positive ? "var(--brix-track)" : "var(--brix-critical)" }}>
              {kpi.delta} vs prior window
            </div>
          </article>
        ))}
      </div>

      {/* Main Multi-Series Interactive Crosshair Area Chart */}
      <section className="brix-card">
        <div className="brix-card__head">
          <div>
            <h3 className="brix-card__title">Portfolio Readiness vs. Baseline Forecast</h3>
            <p className="brix-card__sub">Hover or scrub any interval to inspect actual delivery rate against planned P6 baseline.</p>
          </div>
          <div className="brix-chart-readout tabular">
            <span><strong>{activePt.label}</strong></span>
            <span style={{ color: "var(--brix-accent)" }}>Actual {activePt.v.toFixed(1)}%</span>
            <span style={{ color: "var(--brix-muted)" }}>Plan {activeBase.v.toFixed(1)}%</span>
            <span style={{ color: variance >= 0 ? "var(--brix-track)" : "var(--brix-critical)", fontWeight: 600 }}>
              {variance >= 0 ? `+${variance}` : variance} pts
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${chartGeom.W} ${chartGeom.H}`}
          width="100%"
          height="220"
          role="img"
          aria-label="Portfolio readiness multi-series area chart"
          style={{ display: "block", overflow: "visible" }}
        >
          <defs>
            <linearGradient id="brixAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#296ef1" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#296ef1" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Y gridlines */}
          {[75, 85, 95].map((tickVal) => {
            const y = chartGeom.padT + ((100 - tickVal) / 28) * (chartGeom.H - chartGeom.padT - chartGeom.padB);
            return (
              <g key={tickVal}>
                <line x1={chartGeom.padL} x2={chartGeom.W - chartGeom.padR} y1={y} y2={y} stroke="var(--brix-border)" strokeDasharray="3 4" />
                <text x={chartGeom.padL - 8} y={y + 4} textAnchor="end" fill="var(--brix-muted)" fontSize="10.5">
                  {tickVal}%
                </text>
              </g>
            );
          })}

          {/* Baseline dashed curve */}
          <path d={chartGeom.baseLine} fill="none" stroke="var(--brix-muted)" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.7" />

          {/* Actual shaded area & crisp stroke */}
          <path d={chartGeom.areaPath} fill="url(#brixAreaGrad)" />
          <path d={chartGeom.actualLine} fill="none" stroke="#296ef1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Active vertical crosshair */}
          <line x1={activePt.x} x2={activePt.x} y1={chartGeom.padT} y2={chartGeom.H - chartGeom.padB} stroke="#296ef1" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <circle cx={activePt.x} cy={activePt.y} r="6" fill="#296ef1" opacity="0.22" />
          <circle cx={activePt.x} cy={activePt.y} r="3.8" fill="#296ef1" stroke="#ffffff" strokeWidth="1.8" />

          {/* X-axis labels & invisible hover hit zones */}
          {chartGeom.actualPts.map((pt, i) => (
            <g key={pt.label}>
              <text x={pt.x} y={chartGeom.H - 6} textAnchor="middle" fill={i === hoverIdx ? "var(--brix-ink)" : "var(--brix-muted)"} fontSize="11" fontWeight={i === hoverIdx ? "600" : "400"}>
                {pt.label}
              </text>
              <rect
                x={pt.x - 42}
                y={0}
                width={84}
                height={chartGeom.H}
                fill="transparent"
                style={{ cursor: "crosshair" }}
                onMouseEnter={() => setHoverIdx(i)}
                onClick={() => setHoverIdx(i)}
              />
            </g>
          ))}
        </svg>
      </section>

      {/* 2-Up Analytical Row: OEM Leaderboard + 12-Week Delivery Heatmap */}
      <div className="brix-grid-2">
        <section className="brix-card">
          <div className="brix-card__head">
            <div>
              <h3 className="brix-card__title">OEM Vendor Reliability Scorecard</h3>
              <p className="brix-card__sub">Click any OEM to trace risk &amp; lead-time variance with Brix AI.</p>
            </div>
            <span className="brix-prov">6 Core OEMs</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {VENDOR_SCORECARD.map((v) => (
              <button
                key={v.name}
                type="button"
                className="brix-inner-row"
                style={{ width: "100%", textAlign: "left", cursor: "pointer", flexDirection: "column", alignItems: "stretch", gap: 6 }}
                onClick={() => onAskAi?.(`Benchmark ${v.name} (${v.otd}% OTD, ${v.lead} lead time) across active campuses`)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, fontSize: 13 }}>
                  <strong>{v.name}</strong>
                  <span className="tabular" style={{ color: "var(--brix-muted)", fontSize: 12 }}>
                    {v.spend} · {v.packages} pkgs · <strong>{v.otd}% OTD</strong>
                  </span>
                </div>
                <div className="brix-bar-track" style={{ height: 6 }}>
                  <div className="brix-bar-fill" style={{ width: `${v.otd}%`, background: v.tone }} />
                </div>
              </button>
            ))}
          </div>
        </section>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <section className="brix-card">
            <div className="brix-card__head">
              <div>
                <h3 className="brix-card__title">12-Week Site Delivery Density</h3>
                <p className="brix-card__sub tabular">
                  {hoverHeat ? `${hoverHeat.label}: ${hoverHeat.count} heavy-haul arrivals` : "Hover any day cell"}
                </p>
              </div>
              <span className="brix-prov">84-Day Matrix</span>
            </div>
            <div className="brix-heatmap" role="grid" aria-label="12-week delivery density heatmap">
              {HEATMAP_CELLS.map((cell) => (
                <button
                  key={cell.idx}
                  type="button"
                  className={`brix-heat-cell brix-heat--${cell.level}`}
                  aria-label={`${cell.label}: ${cell.count} deliveries`}
                  onMouseEnter={() => setHoverHeat(cell)}
                  onFocus={() => setHoverHeat(cell)}
                />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11.5, color: "var(--brix-muted)" }}>
              <span>12 weeks ago</span>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((lv) => (
                  <span key={lv} className={`brix-heat-cell brix-heat--${lv}`} style={{ width: 11, height: 11, display: "inline-block" }} />
                ))}
                <span>More</span>
              </div>
              <span>Today</span>
            </div>
          </section>

          <section className="brix-card">
            <div className="brix-card__head">
              <h3 className="brix-card__title">Stage Conversion &amp; Cycle Waterfall</h3>
              <span className="brix-prov tabular">89d avg PO-to-Site</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {FUNNEL_STAGES.map((st) => (
                <div key={st.stage} style={{ display: "grid", gridTemplateColumns: "minmax(92px, 136px) minmax(0, 1fr) auto", alignItems: "center", gap: 10, fontSize: 12.5 }}>
                  <span style={{ color: "var(--brix-muted)" }}>{st.stage}</span>
                  <div className="brix-bar-track" style={{ height: 8 }}>
                    <div className="brix-bar-fill" style={{ width: `${st.pct}%`, background: "#296ef1" }} />
                  </div>
                  <span className="tabular" style={{ textAlign: "right", fontWeight: 600 }}>
                    {st.count} · {st.days}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
