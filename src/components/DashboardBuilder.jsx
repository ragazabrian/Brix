/* Brix Platform · AI & Template Custom Dashboard Builder
 * Generate Dashboards via Natural-Language AI Prompt or Pre-Built Industry Templates · Live Widget Editor
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  SparklesIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";
import { BrixSparkline } from "./BrixPrimitives.jsx";

const DASH_STORAGE_KEY = "brix_custom_dashboards_v1";

const WIDGET_LIBRARY = [
  { type: "kpi", label: "KPI Metric Tile", defaultTitle: "Active IT Capacity", value: "1.27 GW", delta: "+14% QoQ", span: 1 },
  { type: "spark", label: "Velocity Sparkline", defaultTitle: "Weekly Submittal Velocity", value: "94.2%", delta: "+3.4 pts", data: [64, 71, 69, 78, 84, 89, 94], span: 1 },
  { type: "progress", label: "Commissioning Bars", defaultTitle: "Brix Commissioning L1-L5 Readiness", items: [{ k: "L1 Factory Witness", v: 98 }, { k: "L2 Pre-Commissioning", v: 91 }, { k: "L3 Functional Test", v: 78 }], span: 1 },
  { type: "alerts", label: "Live Alerts Feed", defaultTitle: "Critical Path Escalations", alerts: ["OFCI-EL-0001 Switchgear (+15d slip)", "Gate B 10:00 CST concrete overlap", "VoltaGrid Clause 11.2 warranty exception"], span: 1 },
  { type: "oem", label: "OEM Lead-Time Watch", defaultTitle: "Vendor SLA Monitor", rows: [{ name: "Helios Switchgear", val: "26w · 97% OTD", ok: true }, { name: "CryoCore Systems", val: "34w · 95% OTD", ok: true }, { name: "VoltaGrid Power", val: "42w · 84% OTD", ok: false }], span: 2 },
  { type: "notes", label: "Executive Notes", defaultTitle: "Board Decisions & Action Items", text: "1. Sign CryoCore PKG-204 RTA ($210k savings).\n2. Reroute Gate B pour to Gate A at 09:00 CST.\n3. Confirm Hall 3-4 BX-200 cold aisle L3 test.", span: 2 }
];

const PRESET_TEMPLATES = [
  {
    id: "tpl-exec",
    name: "Hyperscale Executive Board",
    desc: "Portfolio MW capacity, velocity trend, OEM SLA health, and top escalations.",
    widgets: [
      { id: "w1", type: "kpi", title: "Committed OFCI Capital", value: "$5.35B", delta: "94.2% On-Schedule", span: 1 },
      { id: "w2", type: "spark", title: "Portfolio Delivery Velocity", value: "94.2%", delta: "+4.1 pts vs Plan", data: [72, 75, 79, 83, 88, 91, 94], span: 1 },
      { id: "w3", type: "alerts", title: "Critical Path Escalations", alerts: ["OFCI-EL-0001 MV Switchgear +15d slip", "Gate B crane lift overlap (10:00 CST)", "CryoCore PKG-204 RTA ready for sign-off"], span: 1 },
      { id: "w4", type: "progress", title: "Brix Commissioning L1-L5 Commissioning", items: [{ k: "L1 Factory Witness", v: 98 }, { k: "L3 Functional Testing", v: 78 }, { k: "L5 Handover", v: 48 }], span: 1 },
      { id: "w5", type: "oem", title: "OEM Lead-Time & OTD Matrix", rows: [{ name: "Helios Switchgear", val: "26w · 97% OTD", ok: true }, { name: "CryoCore Systems", val: "34w · 95% OTD", ok: true }, { name: "VoltaGrid Power", val: "42w · 84% OTD", ok: false }], span: 2 }
    ]
  },
  {
    id: "tpl-cx",
    name: "Commissioning L1-L5 War Room",
    desc: "Live BX-200 liquid cooling, cold aisle thermal telemetry, and handover punchlist.",
    widgets: [
      { id: "cx1", type: "kpi", title: "BX-200 Cold Aisle Temp", value: "68.0°F", delta: "150 PSI Verified", span: 1 },
      { id: "cx2", type: "kpi", title: "DFW Phase 1 Handover", value: "19 Days", delta: "92% Ready", span: 1 },
      { id: "cx3", type: "progress", title: "Hall 3-4 Commissioning Stages", items: [{ k: "L1 FAT Signed", v: 100 }, { k: "L2 Busbar & IVC", v: 96 }, { k: "L3 CDU Loop FPT", v: 92 }, { k: "L4 IST Failover", v: 84 }], span: 2 },
      { id: "cx4", type: "notes", title: "Commissioning Lead Sign-Off Notes", text: "All 12 liquid-cooled GPU cabinet rows pressurized. Ready for N+2 UPS load-bank pull on Thursday.", span: 2 }
    ]
  },
  {
    id: "tpl-procure",
    name: "Procurement & Commercial Control",
    desc: "Bid leveling savings, contract redline risk, and OEM tail lead-time watch.",
    widgets: [
      { id: "pr1", type: "kpi", title: "Verified Buyout Savings", value: "$18.4M", delta: "+$210k PKG-204", span: 1 },
      { id: "pr2", type: "spark", title: "Bid Cycle Speed (Days)", value: "11.2d", delta: "-38% faster", data: [24, 21, 19, 17, 15, 13, 11], span: 1 },
      { id: "pr3", type: "oem", title: "Active OEM Commercial Exposure", rows: [{ name: "CryoCore Systems", val: "94/100 · Recommended", ok: true }, { name: "Aether Thermal", val: "Cap LME Copper at 3%", ok: true }, { name: "VoltaGrid Power", val: "Clause 11.2 Redline", ok: false }], span: 2 }
    ]
  },
  {
    id: "tpl-field",
    name: "Field Logistics & Site Safety",
    desc: "Gate B crane windows, active QR material passes, and safety compliance.",
    widgets: [
      { id: "fl1", type: "kpi", title: "PPE & Site Safety Score", value: "99.1%", delta: "0 Lost-Time", span: 1 },
      { id: "fl2", type: "kpi", title: "Active QR Gate Passes", value: "14 Today", delta: "Gates A, B, C Open", span: 1 },
      { id: "fl3", type: "alerts", title: "Live Gate & Crane Alerts", alerts: ["Gate B 10:00 CST pour -> Reroute to Gate A", "Carrier Barnhart checked in (OTP 482-910)", "Hall 4 60t crane swing radius cleared"], span: 2 }
    ]
  }
];

function generateAiDashboardFromPrompt(promptText) {
  const q = promptText.toLowerCase();
  const ts = Date.now();
  const widgets = [];

  if (q.includes("thermal") || q.includes("commission") || q.includes("cooling") || q.includes("gb200")) {
    widgets.push(
      { id: `ai-${ts}-1`, type: "kpi", title: "Rack Thermal Density", value: "120 kW/Rack", delta: "Cold Aisle 68°F", span: 1 },
      { id: `ai-${ts}-2`, type: "progress", title: "Brix Commissioning L1-L5 Readiness", items: [{ k: "L1 Factory Witness", v: 100 }, { k: "L3 Liquid Cooling FPT", v: 92 }, { k: "L4 Integrated Systems", v: 84 }], span: 1 }
    );
  } else if (q.includes("cost") || q.includes("budget") || q.includes("bid") || q.includes("procure") || q.includes("finance")) {
    widgets.push(
      { id: `ai-${ts}-1`, type: "kpi", title: "Committed Capital", value: "$5.35B", delta: "$18.4M Under Budget", span: 1 },
      { id: `ai-${ts}-2`, type: "oem", title: "OEM Commercial Risk & OTD", rows: [{ name: "CryoCore Systems", val: "94/100 · $210k under", ok: true }, { name: "VoltaGrid Power", val: "Clause 11.2 + 42w lead", ok: false }], span: 1 }
    );
  } else if (q.includes("safety") || q.includes("gate") || q.includes("logistics") || q.includes("field")) {
    widgets.push(
      { id: `ai-${ts}-1`, type: "kpi", title: "Field Safety & PPE", value: "99.1%", delta: "6 Campuses Clear", span: 1 },
      { id: `ai-${ts}-2`, type: "alerts", title: "Active Gate & Crane Advisories", alerts: ["Gate B 10:00 CST pour rerouted to Gate A", "MP-2041 Copper Busway verified at Gate A"], span: 1 }
    );
  } else {
    widgets.push(
      { id: `ai-${ts}-1`, type: "kpi", title: "Portfolio IT Capacity", value: "1.27 GW", delta: "6 Active Campuses", span: 1 },
      { id: `ai-${ts}-2`, type: "spark", title: "Execution Velocity", value: "94.2%", delta: "+3.8 pts vs Baseline", data: [70, 74, 78, 82, 86, 90, 94], span: 1 }
    );
  }

  widgets.push(
    { id: `ai-${ts}-3`, type: "alerts", title: "AI-Detected Priority Signals", alerts: ["OFCI-EL-0001 VoltaGrid v14 (+15d float impact)", "PKG-204 CryoCore Recommendation to Award ready", "Hall 3-4 IFC4 Rev 14 clash-free"], span: 1 },
    { id: `ai-${ts}-4`, type: "notes", title: `AI Brief · ${promptText.slice(0, 42)}`, text: `Generated live workspace for "${promptText}". Connected to FieldCore, Chronos Schedule, Brix Commissioning, and 3D Campus Telemetry. Edit any widget or save as a team template.`, span: 1 }
  );

  return {
    id: `dash-${ts}`,
    name: promptText.length > 34 ? `${promptText.slice(0, 34)}…` : promptText,
    createdBy: "Brix AI",
    widgets
  };
}

export default function DashboardBuilder({ onNotify }) {
  const saved = useMemo(() => {
    try {
      const raw = localStorage.getItem(DASH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const [dashboards, setDashboards] = useState(() => saved?.dashboards || [
    { id: "dash-default", name: PRESET_TEMPLATES[0].name, createdBy: "Template", widgets: PRESET_TEMPLATES[0].widgets }
  ]);
  const [activeId, setActiveId] = useState(() => saved?.activeId || "dash-default");
  const [aiPrompt, setAiPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(DASH_STORAGE_KEY, JSON.stringify({ dashboards, activeId }));
    } catch { }
  }, [dashboards, activeId]);

  const activeDash = dashboards.find((d) => d.id === activeId) || dashboards[0];

  function handleAiGenerate(e) {
    e.preventDefault();
    const text = aiPrompt.trim();
    if (!text) return;
    setGenerating(true);
    setTimeout(() => {
      const created = generateAiDashboardFromPrompt(text);
      setDashboards((prev) => [created, ...prev]);
      setActiveId(created.id);
      setAiPrompt("");
      setGenerating(false);
      onNotify?.(`AI generated dashboard: ${created.name}`);
    }, 320);
  }

  function applyPreset(tpl) {
    const copy = {
      id: `dash-${Date.now()}`,
      name: tpl.name,
      createdBy: "Template",
      widgets: tpl.widgets.map((w, idx) => ({ ...w, id: `w-${Date.now()}-${idx}` }))
    };
    setDashboards((prev) => [copy, ...prev]);
    setActiveId(copy.id);
    onNotify?.(`Created dashboard from "${tpl.name}" template`);
  }

  function addWidget(spec) {
    const nw = {
      id: `w-${Date.now()}`,
      type: spec.type,
      title: spec.defaultTitle,
      value: spec.value,
      delta: spec.delta,
      data: spec.data,
      items: spec.items,
      alerts: spec.alerts,
      rows: spec.rows,
      text: spec.text,
      span: spec.span || 1
    };
    setDashboards((prev) => prev.map((d) => (d.id === activeDash.id ? { ...d, widgets: [...d.widgets, nw] } : d)));
    setPickerOpen(false);
    onNotify?.(`Added "${spec.label}" widget`);
  }

  function removeWidget(wid) {
    setDashboards((prev) => prev.map((d) => (d.id === activeDash.id ? { ...d, widgets: d.widgets.filter((w) => w.id !== wid) } : d)));
  }

  function toggleSpan(wid) {
    setDashboards((prev) =>
      prev.map((d) =>
        d.id === activeDash.id
          ? { ...d, widgets: d.widgets.map((w) => (w.id === wid ? { ...w, span: w.span === 2 ? 1 : 2 } : w)) }
          : d
      )
    );
  }

  function moveWidget(idx, dir) {
    setDashboards((prev) =>
      prev.map((d) => {
        if (d.id !== activeDash.id) return d;
        const list = [...d.widgets];
        const nextIdx = idx + dir;
        if (nextIdx < 0 || nextIdx >= list.length) return d;
        const [moved] = list.splice(idx, 1);
        list.splice(nextIdx, 0, moved);
        return { ...d, widgets: list };
      })
    );
  }

  function exportDashboardJson() {
    const blob = new Blob([JSON.stringify(activeDash, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeDash.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-template.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onNotify?.("Exported reusable dashboard template (.json)");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* AI Dashboard Generator + Template Gallery */}
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 className="brix-card__title">AI &amp; Template Dashboard Builder</h2>
            <p className="brix-card__sub">
              Describe any operational dashboard for Brix AI to generate live, or start from an industry template and customize widgets.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setPickerOpen((v) => !v)}>
              <HugeiconsIcon icon={Add01Icon} size={14} /> Add Widget
            </button>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={exportDashboardJson}>
              Export Template JSON ↓
            </button>
          </div>
        </div>

        {/* AI Prompt Bar */}
        <form onSubmit={handleAiGenerate} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
          <input
            type="text"
            placeholder="Describe a dashboard to build with AI (e.g. 'BX-200 Commissioning & Thermal War Room for DFW')..."
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            style={{ flex: "1 1 320px", minHeight: 42, padding: "0 14px", borderRadius: 12, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13.5 }}
          />
          <button type="submit" className="brix-btn brix-btn--primary" disabled={generating}>
            <HugeiconsIcon icon={SparklesIcon} size={15} />
            <span>{generating ? "Generating..." : "Generate with AI"}</span>
          </button>
        </form>

        {/* Quick Industry Templates */}
        <div className="brix-grid-2" style={{ gap: 10 }}>
          {PRESET_TEMPLATES.map((tpl) => (
            <div key={tpl.id} className="brix-inner-row" style={{ padding: "12px 14px" }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <strong style={{ fontSize: 13.5 }}>{tpl.name}</strong>
                <div style={{ fontSize: 12, color: "var(--brix-muted)", marginTop: 2 }}>{tpl.desc}</div>
              </div>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => applyPreset(tpl)}>
                Use Template
              </button>
            </div>
          ))}
        </div>

        {/* Widget Picker Drawer */}
        {pickerOpen && (
          <div className="brix-inner-row" style={{ marginTop: 12, flexDirection: "column", alignItems: "stretch", gap: 10, borderColor: "var(--brix-accent)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: 13.5 }}>Add Live Widget to "{activeDash.name}"</strong>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setPickerOpen(false)}>Close</button>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {WIDGET_LIBRARY.map((w) => (
                <button key={w.type} type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => addWidget(w)}>
                  + {w.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Saved Dashboards Switcher + Live Editable Canvas */}
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            {dashboards.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`brix-btn brix-btn--sm ${d.id === activeDash.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
                onClick={() => setActiveId(d.id)}
              >
                {d.name}
              </button>
            ))}
          </div>
          <span className="brix-prov brix-prov--confirmed" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <HugeiconsIcon icon={Tick02Icon} size={12} /> Auto-Saved ({activeDash.widgets.length} widgets)
          </span>
        </div>

        <div className="brix-builder-grid">
          {activeDash.widgets.map((w, idx) => (
            <article key={w.id} className={`brix-builder-widget ${w.span === 2 ? "is-wide" : ""}`}>
              <div className="brix-builder-widget__head">
                <input
                  type="text"
                  value={w.title}
                  onChange={(e) => {
                    const v = e.target.value;
                    setDashboards((prev) =>
                      prev.map((d) =>
                        d.id === activeDash.id
                          ? { ...d, widgets: d.widgets.map((x) => (x.id === w.id ? { ...x, title: v } : x)) }
                          : d
                      )
                    );
                  }}
                  style={{ flex: 1, border: 0, background: "transparent", color: "var(--brix-ink)", font: "inherit", fontSize: 14.5, fontWeight: 600, outline: "none" }}
                />
                <div style={{ display: "flex", gap: 4 }}>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" style={{ padding: "0 7px", minHeight: 28 }} onClick={() => moveWidget(idx, -1)} aria-label="Move left">
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={12} />
                  </button>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" style={{ padding: "0 7px", minHeight: 28 }} onClick={() => moveWidget(idx, 1)} aria-label="Move right">
                    <HugeiconsIcon icon={ArrowRight01Icon} size={12} />
                  </button>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" style={{ padding: "0 8px", minHeight: 28, fontSize: 11.5 }} onClick={() => toggleSpan(w.id)}>
                    {w.span === 2 ? "1-Col" : "Wide"}
                  </button>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" style={{ padding: "0 7px", minHeight: 28 }} onClick={() => removeWidget(w.id)} aria-label="Remove widget">
                    <HugeiconsIcon icon={Cancel01Icon} size={12} />
                  </button>
                </div>
              </div>

              {w.type === "kpi" && (
                <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 8 }}>
                  <strong className="tabular" style={{ fontSize: 34, letterSpacing: "-0.03em" }}>{w.value}</strong>
                  <span className="brix-prov brix-prov--confirmed">{w.delta}</span>
                </div>
              )}

              {w.type === "spark" && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 8 }}>
                  <div>
                    <strong className="tabular" style={{ fontSize: 28 }}>{w.value}</strong>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{w.delta}</div>
                  </div>
                  <BrixSparkline data={w.data || [65, 72, 78, 84, 90, 94]} width={140} height={38} color="#296ef1" />
                </div>
              )}

              {w.type === "progress" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                  {(w.items || []).map((it) => (
                    <div key={it.k}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}>
                        <span>{it.k}</span>
                        <strong className="tabular">{it.v}%</strong>
                      </div>
                      <div className="brix-bar-track">
                        <div className="brix-bar-fill" style={{ width: `${it.v}%`, background: "#296ef1" }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {w.type === "alerts" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
                  {(w.alerts || []).map((al, i) => (
                    <div key={i} className="brix-inner-row" style={{ padding: "8px 10px", fontSize: 12.5 }}>
                      <span>{al}</span>
                    </div>
                  ))}
                </div>
              )}

              {w.type === "oem" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
                  {(w.rows || []).map((r) => (
                    <div key={r.name} className="brix-inner-row" style={{ padding: "8px 12px" }}>
                      <strong style={{ fontSize: 13 }}>{r.name}</strong>
                      <span className={`brix-prov ${r.ok ? "brix-prov--confirmed" : ""}`}>{r.val}</span>
                    </div>
                  ))}
                </div>
              )}

              {w.type === "notes" && (
                <textarea
                  value={w.text || ""}
                  rows={3}
                  onChange={(e) => {
                    const v = e.target.value;
                    setDashboards((prev) =>
                      prev.map((d) =>
                        d.id === activeDash.id
                          ? { ...d, widgets: d.widgets.map((x) => (x.id === w.id ? { ...x, text: v } : x)) }
                          : d
                      )
                    );
                  }}
                  style={{ width: "100%", marginTop: 8, padding: 10, borderRadius: 10, border: "1px solid var(--brix-border)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 13, lineHeight: 1.5 }}
                />
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
