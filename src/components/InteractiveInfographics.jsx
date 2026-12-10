/* Brix Platform · Interactive Executive Infographics Suite
 * 1. Capital & Power Sankey Flow · 2. Apple-Style Multi-Ring CxAlloy L1-L5 Gauge
 * 3. MW Capacity vs. Readiness Bubble Matrix · 4. OEM P50-P90 Lead-Time Dumbbell Chart
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useState } from "react";

const SANKEY_DISCIPLINES = [
  { id: "elec", label: "Electrical & MV Switchgear", spend: "$2.18B", share: 41, mw: "520 MW", onTrack: 88, color: "#296ef1", targets: ["dfw", "iad", "cmh"] },
  { id: "cool", label: "GB200 Liquid Cooling & CDU", spend: "$1.42B", share: 27, mw: "340 MW", onTrack: 94, color: "#0ea5e9", targets: ["dfw", "cmh", "phx"] },
  { id: "mech", label: "Mechanical & Adiabatic Chillers", spend: "$1.04B", share: 19, mw: "245 MW", onTrack: 91, color: "#6366f1", targets: ["iad", "phx", "slc"] },
  { id: "gen", label: "Generators & 345kV Substation", spend: "$0.71B", share: 13, mw: "163 MW", onTrack: 96, color: "#22c55e", targets: ["dfw", "pdx", "slc"] }
];

const SANKEY_CAMPUSES = [
  { id: "dfw", label: "DFW 11.034 · Dallas", spend: "$940M", mw: "148 MW", pct: 94 },
  { id: "iad", label: "IAD 08.112 · Ashburn", spend: "$1.12B", mw: "210 MW", pct: 62 },
  { id: "cmh", label: "CMH 05.019 · Columbus", spend: "$1.38B", mw: "330 MW", pct: 38 },
  { id: "phx", label: "PHX 03.008 · Mesa", spend: "$620M", mw: "120 MW", pct: 86 },
  { id: "pdx", label: "PDX 02.041 · Hillsboro", spend: "$510M", mw: "180 MW", pct: 79 },
  { id: "slc", label: "SLC 04.012 · Salt Lake", spend: "$780M", mw: "280 MW", pct: 54 }
];

const CX_PROFILES = {
  all: {
    label: "All 6 Campuses",
    rings: [
      { id: "l1", label: "L1 Factory Witness", pct: 98, color: "#22c55e", note: "142 / 145 FAT packages signed" },
      { id: "l2", label: "L2 Pre-Commissioning", pct: 91, color: "#0ea5e9", note: "118 / 130 IVCs verified on-site" },
      { id: "l3", label: "L3 Functional Testing", pct: 78, color: "#296ef1", note: "Hall 3-4 CDU loop active" },
      { id: "l4", label: "L4 Integrated Systems", pct: 64, color: "#6366f1", note: "Load-bank pull scheduled Q4" },
      { id: "l5", label: "L5 Handover & Live", pct: 48, color: "#f59e0b", note: "DFW Phase 1 energization ready" }
    ]
  },
  dfw: {
    label: "DFW 11.034",
    rings: [
      { id: "l1", label: "L1 Factory Witness", pct: 100, color: "#22c55e", note: "All 38 FATs passed" },
      { id: "l2", label: "L2 Pre-Commissioning", pct: 96, color: "#0ea5e9", note: "Switchgear busbar verified" },
      { id: "l3", label: "L3 Functional Testing", pct: 92, color: "#296ef1", note: "GB200 cold aisle 68°F" },
      { id: "l4", label: "L4 Integrated Systems", pct: 84, color: "#6366f1", note: "N+2 failover test queued" },
      { id: "l5", label: "L5 Handover & Live", pct: 71, color: "#f59e0b", note: "Handover in 19 days" }
    ]
  },
  iad: {
    label: "IAD 08.112",
    rings: [
      { id: "l1", label: "L1 Factory Witness", pct: 95, color: "#22c55e", note: "Vertiv PKG-204 pending award" },
      { id: "l2", label: "L2 Pre-Commissioning", pct: 84, color: "#0ea5e9", note: "Substation energized" },
      { id: "l3", label: "L3 Functional Testing", pct: 68, color: "#296ef1", note: "Phase 2 chilled water flush" },
      { id: "l4", label: "L4 Integrated Systems", pct: 52, color: "#6366f1", note: "Scheduled next month" },
      { id: "l5", label: "L5 Handover & Live", pct: 34, color: "#f59e0b", note: "Q1 target energization" }
    ]
  }
};

const BUBBLE_SITES = [
  { id: "phx-03", short: "PHX", name: "Mesa Edge Facility", mw: 120, ready: 86, spend: 0.62, pue: "1.18", status: "on-track" },
  { id: "dfw-11", short: "DFW", name: "Dallas Hyperscale", mw: 148, ready: 94, spend: 0.94, pue: "1.14", status: "on-track" },
  { id: "pdx-02", short: "PDX", name: "Hillsboro Compute", mw: 180, ready: 79, spend: 0.51, pue: "1.11", status: "on-track" },
  { id: "iad-08", short: "IAD", name: "Ashburn Critical Core", mw: 210, ready: 62, spend: 1.12, pue: "1.16", status: "at-risk" },
  { id: "slc-04", short: "SLC", name: "Salt Lake Mega-Site", mw: 280, ready: 54, spend: 0.78, pue: "1.13", status: "at-risk" },
  { id: "cmh-05", short: "CMH", name: "Columbus AI Cluster", mw: 330, ready: 38, spend: 1.38, pue: "1.15", status: "critical" }
];

const OEM_DUMBBELL = [
  { oem: "Schneider Electric", p50: 26, p90: 31, otd: "97%", spend: "$842M", status: "on-track" },
  { oem: "Vertiv Critical Power", p50: 34, p90: 40, otd: "95%", spend: "$910M", status: "on-track" },
  { oem: "Trane Mission Critical", p50: 38, p90: 46, otd: "91%", spend: "$760M", status: "at-risk" },
  { oem: "Eaton Power Systems", p50: 42, p90: 54, otd: "84%", spend: "$1.04B", status: "critical" },
  { oem: "Caterpillar Power", p50: 52, p90: 64, otd: "88%", spend: "$690M", status: "at-risk" }
];

export default function InteractiveInfographics({ onInspectCampus, onAskAi, onNavigate }) {
  const [activeDisc, setActiveDisc] = useState("elec");
  const [cxKey, setCxKey] = useState("all");
  const [activeRingId, setActiveRingId] = useState("l3");
  const [activeBubble, setActiveBubble] = useState(BUBBLE_SITES[1]);
  const [targetWeeks, setTargetWeeks] = useState(40);
  const [activeOem, setActiveOem] = useState(OEM_DUMBBELL[3]);

  const selectedDisc = SANKEY_DISCIPLINES.find((d) => d.id === activeDisc) || SANKEY_DISCIPLINES[0];
  const cxProfile = CX_PROFILES[cxKey] || CX_PROFILES.all;
  const activeRing = cxProfile.rings.find((r) => r.id === activeRingId) || cxProfile.rings[0];

  const statusColor = (st) => (st === "critical" ? "#ef4444" : st === "at-risk" ? "#f59e0b" : "#22c55e");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* ROW 1: Capital & Power Sankey Flow + Apple-Style Multi-Ring CxAlloy Gauge */}
      <div className="brix-grid-2" style={{ alignItems: "stretch" }}>
        {/* 1. Interactive Capital & Power Flow Sankey */}
        <section className="brix-card">
          <div className="brix-card__head">
            <div>
              <h3 className="brix-card__title">Capital &amp; Power Allocation Flow</h3>
              <p className="brix-card__sub">Click any OFCI discipline to trace $5.35B across active hyperscale campuses.</p>
            </div>
            <span className="brix-prov brix-prov--confirmed tabular">$5.35B · 1.27 GW</span>
          </div>

          <div className="brix-infog-svg-wrap">
            <svg viewBox="0 0 560 270" className="brix-infog-svg" role="img" aria-label="Interactive capital allocation flow diagram">
              {/* Flowing Cubic Bezier Ribbons */}
              {SANKEY_DISCIPLINES.map((d, dIdx) => {
                const y1 = 36 + dIdx * 64;
                const isActive = activeDisc === d.id;
                return d.targets.map((tid) => {
                  const cIdx = SANKEY_CAMPUSES.findIndex((c) => c.id === tid);
                  if (cIdx < 0) return null;
                  const y2 = 24 + cIdx * 43;
                  const pathD = `M 192 ${y1} C 285 ${y1}, 295 ${y2}, 376 ${y2}`;
                  return (
                    <path
                      key={`${d.id}-${tid}`}
                      d={pathD}
                      fill="none"
                      stroke={d.color}
                      strokeWidth={isActive ? Math.max(4, d.share * 0.28) : 2.2}
                      strokeOpacity={isActive ? 0.78 : 0.14}
                      style={{ transition: "stroke-opacity 0.25s ease, stroke-width 0.25s ease" }}
                    />
                  );
                });
              })}

              {/* Left Discipline Nodes */}
              {SANKEY_DISCIPLINES.map((d, idx) => {
                const y = 14 + idx * 64;
                const isActive = activeDisc === d.id;
                return (
                  <g
                    key={d.id}
                    style={{ cursor: "pointer" }}
                    onMouseEnter={() => setActiveDisc(d.id)}
                    onClick={() => setActiveDisc(d.id)}
                  >
                    <rect
                      x={4}
                      y={y}
                      width={188}
                      height={44}
                      rx={10}
                      fill={isActive ? "rgba(41,110,241,0.16)" : "rgba(148,163,184,0.08)"}
                      stroke={isActive ? d.color : "rgba(148,163,184,0.22)"}
                      strokeWidth={isActive ? 1.6 : 1}
                    />
                    <rect x={4} y={y} width={5} height={44} rx={2.5} fill={d.color} />
                    <text x={18} y={y + 18} fill="currentColor" fontSize="11.5" fontWeight="600">
                      {d.label.length > 23 ? `${d.label.slice(0, 22)}…` : d.label}
                    </text>
                    <text x={18} y={y + 34} fill="currentColor" opacity="0.65" fontSize="10.5">
                      {d.spend} · {d.mw} ({d.share}%)
                    </text>
                  </g>
                );
              })}

              {/* Right Campus Nodes */}
              {SANKEY_CAMPUSES.map((c, idx) => {
                const y = 8 + idx * 43;
                const linked = selectedDisc.targets.includes(c.id);
                return (
                  <g
                    key={c.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => onInspectCampus?.(c.id)}
                  >
                    <rect
                      x={376}
                      y={y}
                      width={180}
                      height={32}
                      rx={8}
                      fill={linked ? "rgba(41,110,241,0.14)" : "rgba(148,163,184,0.06)"}
                      stroke={linked ? selectedDisc.color : "rgba(148,163,184,0.18)"}
                      strokeWidth={linked ? 1.4 : 1}
                      opacity={linked ? 1 : 0.45}
                    />
                    <text x={386} y={y + 14} fill="currentColor" fontSize="10.5" fontWeight="600" opacity={linked ? 1 : 0.6}>
                      {c.label}
                    </text>
                    <text x={386} y={y + 26} fill="currentColor" fontSize="9.5" opacity={linked ? 0.72 : 0.45}>
                      {c.spend} · {c.mw} · {c.pct}% ready
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="brix-inner-row" style={{ marginTop: 10, justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <div>
              <strong style={{ fontSize: 13.5 }}>{selectedDisc.label}</strong>
              <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                {selectedDisc.spend} committed · {selectedDisc.mw} IT load · {selectedDisc.onTrack}% on-track
              </div>
            </div>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => onNavigate?.("supply-chain")}>
              Inspect Discipline →
            </button>
          </div>
        </section>

        {/* 2. Apple Activity-Ring Style CxAlloy L1-L5 Commissioning Gauge */}
        <section className="brix-card">
          <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 8 }}>
            <div>
              <h3 className="brix-card__title">CxAlloy L1–L5 Commissioning Rings</h3>
              <p className="brix-card__sub">Interactive concentric progress rings across factory witness to handover.</p>
            </div>
            <div className="brix-seg">
              {[
                { id: "all", label: "All" },
                { id: "dfw", label: "DFW" },
                { id: "iad", label: "IAD" }
              ].map((k) => (
                <button
                  key={k.id}
                  type="button"
                  className={`brix-seg__btn ${cxKey === k.id ? "is-active" : ""}`}
                  onClick={() => setCxKey(k.id)}
                >
                  {k.label}
                </button>
              ))}
            </div>
          </div>

          <div className="brix-rings-layout">
            <svg viewBox="0 0 240 240" className="brix-rings-svg" role="img" aria-label="Commissioning L1 to L5 concentric rings">
              {cxProfile.rings.map((ring, idx) => {
                const r = 100 - idx * 16;
                const circ = 2 * Math.PI * r;
                const dash = (ring.pct / 100) * circ;
                const isSel = activeRing.id === ring.id;
                return (
                  <g
                    key={ring.id}
                    style={{ cursor: "pointer" }}
                    onMouseEnter={() => setActiveRingId(ring.id)}
                    onClick={() => setActiveRingId(ring.id)}
                  >
                    <circle
                      cx={120}
                      cy={120}
                      r={r}
                      fill="none"
                      stroke="rgba(148,163,184,0.16)"
                      strokeWidth={isSel ? 12 : 10}
                    />
                    <circle
                      cx={120}
                      cy={120}
                      r={r}
                      fill="none"
                      stroke={ring.color}
                      strokeWidth={isSel ? 12 : 10}
                      strokeLinecap="round"
                      strokeDasharray={`${dash} ${circ}`}
                      transform="rotate(-90 120 120)"
                      opacity={isSel ? 1 : 0.72}
                      style={{ transition: "stroke-dasharray 0.55s cubic-bezier(0.22,1,0.36,1), stroke-width 0.2s ease, opacity 0.2s ease" }}
                    />
                  </g>
                );
              })}
              <text x={120} y={116} textAnchor="middle" fill="currentColor" fontSize="26" fontWeight="700">
                {activeRing.pct}%
              </text>
              <text x={120} y={134} textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="10.5" fontWeight="600">
                {activeRing.id.toUpperCase()} · {cxProfile.label}
              </text>
            </svg>

            <div className="brix-rings-legend">
              {cxProfile.rings.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`brix-ring-row ${activeRing.id === r.id ? "is-active" : ""}`}
                  onMouseEnter={() => setActiveRingId(r.id)}
                  onClick={() => setActiveRingId(r.id)}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <span className="brix-legend-dot" style={{ background: r.color }} />
                    <span>{r.label}</span>
                  </span>
                  <strong className="tabular">{r.pct}%</strong>
                </button>
              ))}
              <div style={{ fontSize: 12, color: "var(--brix-muted)", padding: "4px 6px" }}>
                {activeRing.note}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ROW 2: MW Capacity vs. Readiness Bubble Matrix + OEM P50-P90 Lead-Time Dumbbell Chart */}
      <div className="brix-grid-2" style={{ alignItems: "stretch" }}>
        {/* 3. Interactive MW Capacity vs. Readiness Bubble Scatter */}
        <section className="brix-card">
          <div className="brix-card__head">
            <div>
              <h3 className="brix-card__title">Hyperscale Capacity vs. Readiness Matrix</h3>
              <p className="brix-card__sub">Bubble size = committed capital ($B). Click any campus to inspect PUE &amp; 3D twin.</p>
            </div>
            <span className="brix-prov tabular">{activeBubble.short} · {activeBubble.mw} MW</span>
          </div>

          <div className="brix-infog-svg-wrap">
            <svg viewBox="0 0 520 245" className="brix-infog-svg" role="img" aria-label="Campus megawatt capacity vs schedule readiness bubble chart">
              {/* Grid lines */}
              {[25, 50, 75, 100].map((yVal) => {
                const py = 205 - (yVal / 100) * 175;
                return (
                  <g key={yVal}>
                    <line x1={48} y1={py} x2={495} y2={py} stroke="rgba(148,163,184,0.16)" strokeDasharray="3 4" />
                    <text x={38} y={py + 4} textAnchor="end" fill="currentColor" opacity="0.55" fontSize="10">{yVal}%</text>
                  </g>
                );
              })}
              {[100, 180, 260, 340].map((xVal) => {
                const px = 48 + ((xVal - 80) / 280) * 440;
                return (
                  <text key={xVal} x={px} y={228} textAnchor="middle" fill="currentColor" opacity="0.55" fontSize="10">
                    {xVal} MW
                  </text>
                );
              })}

              {/* Active Crosshair Reticle */}
              {activeBubble && (() => {
                const cx = 48 + ((activeBubble.mw - 80) / 280) * 440;
                const cy = 205 - (activeBubble.ready / 100) * 175;
                return (
                  <g>
                    <line x1={cx} y1={24} x2={cx} y2={205} stroke="#296ef1" strokeOpacity="0.35" strokeDasharray="3 3" />
                    <line x1={48} y1={cy} x2={495} y2={cy} stroke="#296ef1" strokeOpacity="0.35" strokeDasharray="3 3" />
                  </g>
                );
              })()}

              {/* Campus Bubbles */}
              {BUBBLE_SITES.map((s) => {
                const cx = 48 + ((s.mw - 80) / 280) * 440;
                const cy = 205 - (s.ready / 100) * 175;
                const r = 14 + s.spend * 13;
                const col = statusColor(s.status);
                const isSel = activeBubble?.id === s.id;
                return (
                  <g
                    key={s.id}
                    style={{ cursor: "pointer" }}
                    onMouseEnter={() => setActiveBubble(s)}
                    onClick={() => setActiveBubble(s)}
                  >
                    {isSel && (
                      <circle cx={cx} cy={cy} r={r + 7} fill="none" stroke={col} strokeWidth={1.8} strokeOpacity={0.55} />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill={col}
                      fillOpacity={isSel ? 0.34 : 0.22}
                      stroke={col}
                      strokeWidth={isSel ? 2.4 : 1.5}
                      style={{ transition: "all 0.2s ease" }}
                    />
                    <text x={cx} y={cy + 4} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">
                      {s.short}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="brix-inner-row" style={{ marginTop: 10, justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <div>
              <strong style={{ fontSize: 13.5 }}>{activeBubble.name}</strong>
              <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                {activeBubble.mw} MW · ${activeBubble.spend}B · PUE {activeBubble.pue} · {activeBubble.ready}% ready
              </div>
            </div>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => onInspectCampus?.(activeBubble.id)}>
              Open 3D Twin →
            </button>
          </div>
        </section>

        {/* 4. Interactive OEM P50 vs P90 Lead-Time Dumbbell Chart */}
        <section className="brix-card">
          <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 8 }}>
            <div>
              <h3 className="brix-card__title">OEM Lead-Time Risk Spread (P50 → P90)</h3>
              <p className="brix-card__sub">Slide target need-by threshold to flag exposed equipment vendors.</p>
            </div>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "var(--brix-muted)" }}>
              <span>Target:</span>
              <input
                type="range"
                min={28}
                max={56}
                value={targetWeeks}
                onChange={(e) => setTargetWeeks(Number(e.target.value))}
                style={{ width: 92, accentColor: "#296ef1" }}
              />
              <strong className="tabular" style={{ color: "var(--brix-ink)", minWidth: 34 }}>{targetWeeks}w</strong>
            </label>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
            {OEM_DUMBBELL.map((row) => {
              const p50Pct = ((row.p50 - 20) / 50) * 100;
              const p90Pct = ((row.p90 - 20) / 50) * 100;
              const tgtPct = ((targetWeeks - 20) / 50) * 100;
              const breached = row.p90 > targetWeeks;
              const isSel = activeOem.oem === row.oem;
              return (
                <button
                  key={row.oem}
                  type="button"
                  className={`brix-dumbbell-row ${isSel ? "is-active" : ""}`}
                  onClick={() => setActiveOem(row)}
                >
                  <div className="brix-dumbbell-meta">
                    <strong style={{ fontSize: 13 }}>{row.oem}</strong>
                    <span className="tabular" style={{ fontSize: 12, color: breached ? "#f87171" : "#4ade80", fontWeight: 600 }}>
                      {row.p50}w – {row.p90}w {breached ? `(+${row.p90 - targetWeeks}w risk)` : "Within SLA"}
                    </span>
                  </div>
                  <div className="brix-dumbbell-track">
                    <span className="brix-dumbbell-target" style={{ left: `${tgtPct}%` }} title={`Target threshold: ${targetWeeks}w`} />
                    <span
                      className="brix-dumbbell-bar"
                      style={{
                        left: `${p50Pct}%`,
                        width: `${Math.max(4, p90Pct - p50Pct)}%`,
                        background: breached ? "#ef4444" : "#296ef1"
                      }}
                    />
                    <span className="brix-dumbbell-dot brix-dumbbell-dot--p50" style={{ left: `${p50Pct}%` }} />
                    <span
                      className="brix-dumbbell-dot brix-dumbbell-dot--p90"
                      style={{ left: `${p90Pct}%`, background: breached ? "#ef4444" : "#22c55e" }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="brix-inner-row" style={{ marginTop: 12, justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <div>
              <strong style={{ fontSize: 13.5 }}>{activeOem.oem}</strong>
              <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                {activeOem.otd} OTD · {activeOem.spend} committed · P50 {activeOem.p50}w / P90 {activeOem.p90}w
              </div>
            </div>
            <button
              type="button"
              className="brix-btn brix-btn--primary brix-btn--sm"
              onClick={() => onAskAi?.(`Mitigate ${activeOem.oem} P90 lead time (${activeOem.p90}w) against ${targetWeeks}w target.`)}
            >
              Mitigate with AI
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
