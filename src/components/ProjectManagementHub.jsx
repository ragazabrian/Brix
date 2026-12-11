/* Brix Platform · Project Management & Controls Hub (Powered by Messner Construction Mgmt, Infrastructure Mgmt 3rd Ed & Industrial Eng)
 * Interactive CPM Forward/Backward Pass · EVM & Delivery Method Scorer · Infrastructure LCCA/NPV · Lean OEE & Little's Law
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, SparklesIcon } from "@hugeicons/core-free-icons";

const INITIAL_CPM = [
  { id: "A", name: "Site Grading & Pad Compaction", dur: 12, preds: "" },
  { id: "B", name: "Substation Concrete & Ductbank", dur: 18, preds: "A" },
  { id: "C", name: "3.0 MW MV Switchgear (OFCI-EL-0001)", dur: 28, preds: "B" },
  { id: "D", name: "Hall 2 Steel & Roof Chiller Deck", dur: 20, preds: "A" },
  { id: "E", name: "BX-200 Liquid Cooling & 4000A Busway", dur: 16, preds: "C,D" },
  { id: "F", name: "Brix Commissioning L3–L5 Energization", dur: 14, preds: "E" }
];

const DELIVERY_METHODS = [
  { id: "ipd", name: "Integrated Project Delivery (IPD)", speed: 95, costCert: 88, ownerCtrl: 92, bestFor: "Hyperscale AI campuses with early OFCI OEM lock-in" },
  { id: "db", name: "Design-Build (DB)", speed: 90, costCert: 84, ownerCtrl: 76, bestFor: "Fast-track shell & core + standardized MEP halls" },
  { id: "cmar", name: "CM at Risk (CMaR / GMP)", speed: 82, costCert: 91, ownerCtrl: 86, bestFor: "Complex phased retrofits with Guaranteed Maximum Price" },
  { id: "dbb", name: "Design-Bid-Build (DBB)", speed: 58, costCert: 78, ownerCtrl: 94, bestFor: "Public infrastructure requiring low-bid lump sum" }
];

function computeCpm(activities) {
  const byId = new Map();
  activities.forEach((a) => byId.set(a.id.toUpperCase(), { ...a, id: a.id.toUpperCase(), dur: Math.max(1, Number(a.dur) || 1), predList: String(a.preds || "").split(",").map((s) => s.trim().toUpperCase()).filter(Boolean), es: 0, ef: 0, ls: 0, lf: 0, tf: 0, critical: false }));

  // Forward pass (multi-sweep handles any row order)
  for (let pass = 0; pass < activities.length; pass += 1) {
    byId.forEach((node) => {
      let maxPredEf = 0;
      node.predList.forEach((pid) => {
        const p = byId.get(pid);
        if (p && p.ef > maxPredEf) maxPredEf = p.ef;
      });
      node.es = maxPredEf;
      node.ef = node.es + node.dur;
    });
  }

  let projectDuration = 0;
  byId.forEach((n) => { if (n.ef > projectDuration) projectDuration = n.ef; });

  // Backward pass
  byId.forEach((n) => { n.lf = projectDuration; n.ls = projectDuration - n.dur; });
  for (let pass = 0; pass < activities.length; pass += 1) {
    byId.forEach((node) => {
      const succs = [];
      byId.forEach((cand) => { if (cand.predList.includes(node.id)) succs.push(cand); });
      if (succs.length) {
        const minSuccLs = Math.min(...succs.map((s) => s.ls));
        node.lf = minSuccLs;
        node.ls = node.lf - node.dur;
      }
      node.tf = node.ls - node.es;
      node.critical = node.tf === 0;
    });
  }

  const list = [...byId.values()];
  const criticalPath = list.filter((n) => n.critical).map((n) => n.id).join(" -> ");
  return { list, projectDuration, criticalPath };
}

export default function ProjectManagementHub({ onNotify, onAskAi }) {
  const [tab, setTab] = useState("cpm"); // "cpm" | "evm" | "lcca" | "lean"

  // 1. CPM State
  const [cpmRows, setCpmRows] = useState(INITIAL_CPM);
  const [newActName, setNewActName] = useState("");
  const [newActDur, setNewActDur] = useState(10);
  const [newActPred, setNewActPred] = useState("F");
  const cpm = useMemo(() => computeCpm(cpmRows), [cpmRows]);

  // 2. EVM & Delivery Method State
  const [evm, setEvm] = useState({ bac: 940, pvPct: 68, evPct: 64, ac: 615 });
  const [weights, setWeights] = useState({ speed: 45, cost: 30, ctrl: 25 });
  const evmStats = useMemo(() => {
    const pv = (evm.bac * evm.pvPct) / 100;
    const ev = (evm.bac * evm.evPct) / 100;
    const cpi = evm.ac > 0 ? ev / evm.ac : 1;
    const spi = pv > 0 ? ev / pv : 1;
    const eac = cpi > 0 ? evm.bac / cpi : evm.bac;
    const vac = evm.bac - eac;
    const tcpi = (evm.bac - evm.ac) > 0 ? (evm.bac - ev) / (evm.bac - evm.ac) : 1;
    return { pv: pv.toFixed(1), ev: ev.toFixed(1), cpi: cpi.toFixed(2), spi: spi.toFixed(2), eac: eac.toFixed(1), vac: vac.toFixed(1), tcpi: tcpi.toFixed(2) };
  }, [evm]);

  const rankedDelivery = useMemo(() => {
    const sumW = Math.max(1, weights.speed + weights.cost + weights.ctrl);
    return DELIVERY_METHODS.map((m) => ({
      ...m,
      score: Math.round((m.speed * weights.speed + m.costCert * weights.cost + m.ownerCtrl * weights.ctrl) / sumW)
    })).sort((a, b) => b.score - a.score);
  }, [weights]);

  // 3. Infrastructure LCCA (NPV & EUAC)
  const [lcca, setLcca] = useState({ ratePct: 6.5, years: 20, capexA: 12.4, opexA: 1.95, capexB: 15.2, opexB: 1.32 });
  const lccaRes = useMemo(() => {
    const r = Math.max(0.001, lcca.ratePct / 100);
    const n = Math.max(1, lcca.years);
    const pvFactor = (1 - Math.pow(1 + r, -n)) / r;
    const crf = (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const npvA = lcca.capexA + lcca.opexA * pvFactor;
    const npvB = lcca.capexB + lcca.opexB * pvFactor;
    const euacA = npvA * crf;
    const euacB = npvB * crf;
    const savings = npvA - npvB;
    return { npvA: npvA.toFixed(2), npvB: npvB.toFixed(2), euacA: euacA.toFixed(2), euacB: euacB.toFixed(2), savings: savings.toFixed(2), winner: npvB < npvA ? "Option B (High-Efficiency OFCI)" : "Option A (Standard CapEx)" };
  }, [lcca]);

  // 4. Industrial Eng: Lean OEE, Takt Time & Little's Law
  const [lean, setLean] = useState({ availPct: 92, perfPct: 88, qualPct: 97, shiftMin: 480, dailyDemand: 24, arrivalPerHr: 6, waitHours: 0.75 });
  const leanRes = useMemo(() => {
    const oee = ((lean.availPct / 100) * (lean.perfPct / 100) * (lean.qualPct / 100) * 100).toFixed(1);
    const taktMin = lean.dailyDemand > 0 ? (lean.shiftMin / lean.dailyDemand).toFixed(1) : "0";
    const wip = (lean.arrivalPerHr * lean.waitHours).toFixed(1);
    return { oee, taktMin, wip, worldClass: Number(oee) >= 85 };
  }, [lean]);

  function addCpmActivity(e) {
    e.preventDefault();
    if (!newActName.trim()) return;
    const nextLetter = String.fromCharCode(65 + cpmRows.length);
    setCpmRows((prev) => [...prev, { id: nextLetter, name: newActName.trim(), dur: Math.max(1, Number(newActDur) || 5), preds: newActPred.trim().toUpperCase() }]);
    setNewActName("");
    onNotify?.(`Added CPM activity ${nextLetter}`);
  }

  return (
    <section className="brix-section-stack">
      <div className="brix-welcome-bar">
        <div>
          <h1 className="brix-page-h1" style={{ margin: 0 }}>Project Management &amp; Controls</h1>
          <p className="brix-card__sub" style={{ marginTop: 4 }}>
            CPM Critical Path scheduling, Earned Value (EVM), Infrastructure LCCA/NPV, and Lean OEE powered by your indexed management textbooks.
          </p>
        </div>
        <button
          type="button"
          className="brix-btn brix-btn--primary brix-btn--sm"
          onClick={() => onAskAi?.(`Audit our Critical Path (${cpm.criticalPath}, ${cpm.projectDuration}d) and EVM (CPI ${evmStats.cpi}, SPI ${evmStats.spi}) using Building Construction Management & Infrastructure Management principles.`)}
        >
          <HugeiconsIcon icon={SparklesIcon} size={13} /> Ask AI PM Coach
        </button>
      </div>

      {/* Underline View Tabs */}
      <div className="brix-board-tabs" role="tablist">
        {[
          { id: "cpm", label: "CPM Critical Path" },
          { id: "evm", label: "EVM & Delivery Methods" },
          { id: "lcca", label: "Infrastructure LCCA & RUL" },
          { id: "lean", label: "Lean OEE, Takt & Queueing" }
        ].map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={`brix-board-tab ${tab === t.id ? "is-active" : ""}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ===================== 1. CPM FORWARD / BACKWARD PASS ===================== */}
      {tab === "cpm" && (
        <div className="brix-section-stack">
          <div className="brix-grid-3">
            <div className="brix-card">
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Total Project Duration</span>
              <div className="tabular" style={{ fontSize: 32, fontWeight: 500 }}>{cpm.projectDuration} days</div>
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Forward/Backward Pass Live</span>
            </div>
            <div className="brix-card">
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Critical Path (Zero Float)</span>
              <div style={{ fontSize: 22, fontWeight: 500, color: "#e2445c" }}>{cpm.criticalPath}</div>
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Any slip delays energization</span>
            </div>
            <div className="brix-card">
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Textbook Method</span>
              <div style={{ fontSize: 16, fontWeight: 500 }}>Messner · Construction Mgmt</div>
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>TF = LS − ES · Critical if TF = 0</span>
            </div>
          </div>

          <div className="brix-card">
            <div className="brix-table-wrap">
              <table className="brix-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>WBS Activity</th>
                    <th>Dur (d)</th>
                    <th>Preds</th>
                    <th>ES</th>
                    <th>EF</th>
                    <th>LS</th>
                    <th>LF</th>
                    <th>Float</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {cpm.list.map((n) => (
                    <tr key={n.id}>
                      <td className="tabular" style={{ fontWeight: 500 }}>{n.id}</td>
                      <td>{n.name}</td>
                      <td>
                        <input
                          type="number"
                          min={1}
                          value={n.dur}
                          onChange={(e) => setCpmRows((p) => p.map((r) => (r.id === n.id ? { ...r, dur: Math.max(1, Number(e.target.value) || 1) } : r)))}
                          style={{ width: 58, padding: "4px 8px", borderRadius: 8, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={n.preds}
                          onChange={(e) => setCpmRows((p) => p.map((r) => (r.id === n.id ? { ...r, preds: e.target.value.toUpperCase() } : r)))}
                          style={{ width: 64, padding: "4px 8px", borderRadius: 8, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
                        />
                      </td>
                      <td className="tabular">{n.es}</td>
                      <td className="tabular">{n.ef}</td>
                      <td className="tabular">{n.ls}</td>
                      <td className="tabular">{n.lf}</td>
                      <td className="tabular" style={{ color: n.critical ? "#e2445c" : "#00c875", fontWeight: 500 }}>{n.tf}d</td>
                      <td>
                        <span className="brix-mstatus brix-mstatus--mini" style={{ background: n.critical ? "#e2445c" : "#00c875" }}>
                          {n.critical ? "Critical" : "Float OK"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <form onSubmit={addCpmActivity} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <input type="text" placeholder="+ Add WBS activity name..." value={newActName} onChange={(e) => setNewActName(e.target.value)} style={{ flex: "1 1 220px", minHeight: 36, padding: "0 12px", borderRadius: 10, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }} />
              <input type="number" min={1} value={newActDur} onChange={(e) => setNewActDur(e.target.value)} aria-label="Duration" style={{ width: 76, minHeight: 36, padding: "0 10px", borderRadius: 10, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }} />
              <input type="text" placeholder="Preds (e.g. C,D)" value={newActPred} onChange={(e) => setNewActPred(e.target.value)} style={{ width: 110, minHeight: 36, padding: "0 10px", borderRadius: 10, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }} />
              <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm"><HugeiconsIcon icon={Add01Icon} size={13} /> Add Activity</button>
            </form>
          </div>
        </div>
      )}

      {/* ===================== 2. EVM & PROJECT DELIVERY SELECTOR ===================== */}
      {tab === "evm" && (
        <div className="brix-grid-2">
          <div className="brix-card">
            <h2 className="brix-card__title">Earned Value Management (EVM)</h2>
            <p className="brix-card__sub">Real-time Cost &amp; Schedule Performance Index (Messner, Building Construction Management).</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              {[
                { label: "Budget at Completion ($M)", key: "bac" },
                { label: "Actual Cost AC ($M)", key: "ac" },
                { label: "Planned Value (%)", key: "pvPct" },
                { label: "Earned Value (%)", key: "evPct" }
              ].map((f) => (
                <label key={f.key} style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "var(--brix-muted)" }}>
                  {f.label}
                  <input
                    type="number"
                    value={evm[f.key]}
                    onChange={(e) => setEvm((p) => ({ ...p, [f.key]: Number(e.target.value) || 0 }))}
                    style={{ minHeight: 36, padding: "0 12px", borderRadius: 10, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 14 }}
                  />
                </label>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}><span style={{ fontSize: 11, color: "var(--brix-muted)" }}>CPI</span><strong className="tabular" style={{ fontSize: 22, color: Number(evmStats.cpi) >= 1 ? "#00c875" : "#fdab3d" }}>{evmStats.cpi}</strong></div>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}><span style={{ fontSize: 11, color: "var(--brix-muted)" }}>SPI</span><strong className="tabular" style={{ fontSize: 22, color: Number(evmStats.spi) >= 1 ? "#00c875" : "#e2445c" }}>{evmStats.spi}</strong></div>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}><span style={{ fontSize: 11, color: "var(--brix-muted)" }}>EAC ($M)</span><strong className="tabular" style={{ fontSize: 22 }}>${evmStats.eac}M</strong></div>
            </div>
          </div>

          <div className="brix-card">
            <h2 className="brix-card__title">Project Delivery Method Scorer</h2>
            <p className="brix-card__sub">Adjust executive priorities to rank IPD, Design-Build, CM-at-Risk, and Design-Bid-Build.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {[
                { key: "speed", label: "Speed Weight" },
                { key: "cost", label: "Cost Certainty" },
                { key: "ctrl", label: "Owner Control" }
              ].map((w) => (
                <label key={w.key} style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "var(--brix-muted)" }}>
                  {w.label}: {weights[w.key]}%
                  <input type="range" min={0} max={100} value={weights[w.key]} onChange={(e) => setWeights((p) => ({ ...p, [w.key]: Number(e.target.value) }))} />
                </label>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {rankedDelivery.map((m, idx) => (
                <div key={m.id} className="brix-inner-row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500 }}>{idx === 0 ? "★ " : ""}{m.name}</div>
                    <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{m.bestFor}</div>
                  </div>
                  <span className="brix-mstatus brix-mstatus--mini tabular" style={{ background: idx === 0 ? "#296ef1" : "#64748b", padding: "5px 10px" }}>
                    {m.score}/100
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================== 3. INFRASTRUCTURE LCCA & ASSET LIFECYCLE ===================== */}
      {tab === "lcca" && (
        <div className="brix-grid-2">
          <div className="brix-card">
            <h2 className="brix-card__title">Life-Cycle Cost Analysis (NPV &amp; EUAC)</h2>
            <p className="brix-card__sub">Fundamentals of Infrastructure Management (3rd Ed) · Compare CapEx vs 20-year OpEx.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              {[
                { key: "ratePct", label: "Discount Rate (%)" },
                { key: "years", label: "Asset Horizon (Years)" },
                { key: "capexA", label: "Option A CapEx ($M)" },
                { key: "opexA", label: "Option A Annual OpEx ($M)" },
                { key: "capexB", label: "Option B CapEx ($M)" },
                { key: "opexB", label: "Option B Annual OpEx ($M)" }
              ].map((f) => (
                <label key={f.key} style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "var(--brix-muted)" }}>
                  {f.label}
                  <input type="number" step="0.1" value={lcca[f.key]} onChange={(e) => setLcca((p) => ({ ...p, [f.key]: Number(e.target.value) || 0 }))} style={{ minHeight: 34, padding: "0 10px", borderRadius: 10, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13.5 }} />
                </label>
              ))}
            </div>
          </div>

          <div className="brix-card">
            <h2 className="brix-card__title">Lifecycle Recommendation</h2>
            <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Lowest Total Lifecycle Cost</span>
              <div style={{ fontSize: 22, fontWeight: 500, color: "#00c875" }}>{lccaRes.winner}</div>
              <span className="tabular" style={{ fontSize: 13 }}>Net Present Savings: ${Math.abs(Number(lccaRes.savings)).toFixed(2)}M over {lcca.years} yrs</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>Option A NPV / EUAC</span>
                <strong className="tabular" style={{ fontSize: 20 }}>${lccaRes.npvA}M</strong>
                <span className="tabular" style={{ fontSize: 12, color: "var(--brix-muted)" }}>${lccaRes.euacA}M / yr</span>
              </div>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>Option B NPV / EUAC</span>
                <strong className="tabular" style={{ fontSize: 20, color: "#296ef1" }}>${lccaRes.npvB}M</strong>
                <span className="tabular" style={{ fontSize: 12, color: "var(--brix-muted)" }}>${lccaRes.euacB}M / yr</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== 4. LEAN OEE, TAKT TIME & LITTLE'S LAW ===================== */}
      {tab === "lean" && (
        <div className="brix-grid-2">
          <div className="brix-card">
            <h2 className="brix-card__title">Lean Operations &amp; Gate Queueing</h2>
            <p className="brix-card__sub">Introduction to Industrial Engineering · OEE, Takt Time, and Little&apos;s Law (L = λW).</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              {[
                { key: "availPct", label: "Availability (%)" },
                { key: "perfPct", label: "Performance (%)" },
                { key: "qualPct", label: "Quality Yield (%)" },
                { key: "dailyDemand", label: "Daily Rack/Gate Demand" },
                { key: "arrivalPerHr", label: "Truck Arrival Rate λ (/hr)" },
                { key: "waitHours", label: "Avg Unload Time W (hr)" }
              ].map((f) => (
                <label key={f.key} style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "var(--brix-muted)" }}>
                  {f.label}
                  <input type="number" step="0.05" value={lean[f.key]} onChange={(e) => setLean((p) => ({ ...p, [f.key]: Number(e.target.value) || 0 }))} style={{ minHeight: 34, padding: "0 10px", borderRadius: 10, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13.5 }} />
                </label>
              ))}
            </div>
          </div>

          <div className="brix-card">
            <h2 className="brix-card__title">Live Industrial Controls Telemetry</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>Overall Equipment Effectiveness</span>
                <strong className="tabular" style={{ fontSize: 28, color: leanRes.worldClass ? "#00c875" : "#fdab3d" }}>{leanRes.oee}%</strong>
                <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{leanRes.worldClass ? "World-Class (≥85%)" : "Optimization Target"}</span>
              </div>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>Takt Time (480 min shift)</span>
                <strong className="tabular" style={{ fontSize: 28, color: "#296ef1" }}>{leanRes.taktMin} min</strong>
                <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>Target cadence per unit</span>
              </div>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gridColumn: "1 / -1" }}>
                <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>Little&apos;s Law Gate Queue WIP (L = λ × W)</span>
                <strong className="tabular" style={{ fontSize: 26 }}>{leanRes.wip} trucks in yard</strong>
                <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Average concurrent vehicles requiring staging bays at Gate A/B</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
