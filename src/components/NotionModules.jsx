/* Brix Enterprise Modules Suite
 * Budgets vs Quotes · Flexible RFP Builder · OEM Directory · Presentations Studio · Commissioning L1-L5 · AI Evals
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BrixAccordion,
  BrixBanner,
  BrixChipList,
  BrixSparkline,
  BrixSwitch,
  PropertyList
} from "./BrixPrimitives.jsx";
import DesignSystemsCatalog from "./DesignSystemsCatalog.jsx";
import {
  Add01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  PlayIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";

const MOD_KEY = "brix_notion_modules_v1";

function loadModState(key, fallback) {
  try {
    const all = JSON.parse(localStorage.getItem(MOD_KEY) || "{}");
    return all[key] !== undefined ? all[key] : fallback;
  } catch {
    return fallback;
  }
}

function saveModState(key, val) {
  try {
    const all = JSON.parse(localStorage.getItem(MOD_KEY) || "{}");
    all[key] = val;
    localStorage.setItem(MOD_KEY, JSON.stringify(all));
  } catch { }
}

const fmtM = (n) => `$${(Number(n) / 1_000_000).toFixed(2)}M`;

/* ============================================================================
   1. BUDGETS VS QUOTES & 6-STAGE COST BRIDGE
   ============================================================================ */
const INITIAL_BUDGETS = [
  { id: "b-1", pkg: "PKG-204 · MV Switchgear Lineup", campus: "DFW 11.034", original: 2100000, revisions: [{ delta: 150000, reason: "Seismic Zone D bus bracing upgrade", by: "B. Ragaza", ts: "2026-11-18" }], bidsIn: 2740000, leveled: 2680000, awarded: 2680000, committed: 0, supplier: "CryoCore Systems" },
  { id: "b-2", pkg: "OFCI-ME-0002 · 2,200T Chillers (4x)", campus: "DFW 11.034", original: 4200000, revisions: [], bidsIn: 4380000, leveled: 4320000, awarded: 0, committed: 0, supplier: "Aether Thermal" },
  { id: "b-3", pkg: "OFCI-EL-0004 · 4000A Copper Busway", campus: "IAD 08.112", original: 1850000, revisions: [], bidsIn: 1790000, leveled: 1740000, awarded: 1740000, committed: 1740000, supplier: "Helios Switchgear" },
  { id: "b-4", pkg: "OFCI-GN-0008 · Tier-4F Generators", campus: "CMH 05.019", original: 6400000, revisions: [{ delta: 220000, reason: "Acoustic enclosure attenuation", by: "D. Patel", ts: "2026-12-01" }], bidsIn: 6580000, leveled: 6510000, awarded: 6510000, committed: 6510000, supplier: "IronPeak Generation" }
];

export function BudgetsView({ onDownload, onNotify }) {
  const [rows, setRows] = useState(() => loadModState("budgets", INITIAL_BUDGETS));
  const [revTarget, setRevTarget] = useState(null);
  const [revDelta, setRevDelta] = useState("100000");
  const [revReason, setRevReason] = useState("");

  useEffect(() => { saveModState("budgets", rows); }, [rows]);

  const enriched = useMemo(() => rows.map((r) => {
    const revSum = (r.revisions || []).reduce((s, x) => s + Number(x.delta || 0), 0);
    const current = r.original + revSum;
    const projected = r.committed || r.awarded || r.leveled || r.bidsIn || current;
    const variance = projected - current;
    const pct = current ? (variance / current) * 100 : 0;
    const status = pct <= 0 ? "Within" : pct <= 5 ? "Watch" : "Over";
    return { ...r, current, projected, variance, pct, status };
  }), [rows]);

  const totals = useMemo(() => {
    const orig = enriched.reduce((s, r) => s + r.original, 0);
    const cur = enriched.reduce((s, r) => s + r.current, 0);
    const proj = enriched.reduce((s, r) => s + r.projected, 0);
    const diff = proj - cur;
    const pct = cur ? (diff / cur) * 100 : 0;
    return { orig, cur, proj, diff, pct };
  }, [enriched]);

  const addRevision = (e) => {
    e.preventDefault();
    if (!revTarget || !revReason.trim()) return;
    const deltaNum = Number(revDelta) || 0;
    setRows((prev) => prev.map((r) => r.id === revTarget.id ? {
      ...r,
      revisions: [...(r.revisions || []), { delta: deltaNum, reason: revReason.trim(), by: "B. Ragaza", ts: new Date().toISOString().slice(0, 10) }]
    } : r));
    setRevReason("");
    setRevTarget(null);
    onNotify?.(`Logged immutable budget revision for ${revTarget.pkg}`);
  };

  const exportBoardSheet = () => {
    const header = ["Package", "Campus", "Original_Locked", "Current_Budget", "Projected", "Variance", "Status", "Supplier"];
    const csvRows = enriched.map((r) => [r.pkg, r.campus, r.original, r.current, r.projected, r.variance, r.status, r.supplier].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
    onDownload?.("brix-budget-board-sheet.csv", [header.join(","), ...csvRows].join("\n"), "text/csv;charset=utf-8");
    onNotify?.("Exported Board Budget Sheet (brix-budget-board-sheet.csv)");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <section className="brix-card">
        <div className="brix-card__head">
          <div>
            <span className="brix-prov brix-prov--observed">6-Stage Cost Bridge · Original Locked</span>
            <h2 className="brix-card__title" style={{ marginTop: 6 }}>
              Portfolio is projected at {fmtM(totals.proj)} against {fmtM(totals.cur)} current budget:{" "}
              <span style={{ color: totals.diff > 0 ? "var(--brix-risk)" : "var(--brix-track)" }}>
                {totals.diff >= 0 ? `+${fmtM(totals.diff)}` : fmtM(totals.diff)} ({totals.pct.toFixed(1)}%)
              </span>
            </h2>
          </div>
          <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={exportBoardSheet}>
            Export Board Sheet ↓
          </button>
        </div>

        <div className="brix-grid-4">
          {[
            { label: "1. Original (Locked)", val: fmtM(totals.orig), sub: "Never overwritten" },
            { label: "2. Current Budget", val: fmtM(totals.cur), sub: "Original + Revisions" },
            { label: "5. Projected / Awarded", val: fmtM(totals.proj), sub: "Moves live with quotes" },
            { label: "Over-Budget Packages", val: String(enriched.filter((r) => r.status === "Over").length), sub: `${enriched.filter((r) => r.status === "Watch").length} on Watch (<=5%)` }
          ].map((k) => (
            <div key={k.label} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>{k.label}</span>
              <strong className="tabular" style={{ fontSize: 24 }}>{k.val}</strong>
              <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{k.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="brix-card">
        <div className="brix-card__head">
          <div>
            <h3 className="brix-card__title">Packages &amp; Suppliers vs. Budget</h3>
            <p className="brix-card__sub">Original stays immutable. Log revisions with mandatory reason to update Current Budget.</p>
          </div>
        </div>
        <div className="brix-table-wrap">
          <table className="brix-table">
            <thead>
              <tr>
                <th>Package &amp; Supplier</th>
                <th>Original (Locked)</th>
                <th>Current Budget</th>
                <th>Projected</th>
                <th>Variance</th>
                <th>Status</th>
                <th>Revision</th>
              </tr>
            </thead>
            <tbody>
              {enriched.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.pkg}</strong>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{r.campus} · {r.supplier} · {r.revisions.length} rev(s)</div>
                  </td>
                  <td className="tabular">{fmtM(r.original)}</td>
                  <td className="tabular" style={{ fontWeight: 600 }}>{fmtM(r.current)}</td>
                  <td className="tabular" style={{ fontWeight: 500 }}>{fmtM(r.projected)}</td>
                  <td className="tabular" style={{ color: r.variance > 0 ? "var(--brix-critical)" : "var(--brix-track)", fontWeight: 600 }}>
                    {r.variance >= 0 ? `+${fmtM(r.variance)}` : fmtM(r.variance)} ({r.pct.toFixed(1)}%)
                  </td>
                  <td>
                    <span className={`brix-status ${r.status === "Over" ? "brix-status--critical" : r.status === "Watch" ? "brix-status--at-risk" : "brix-status--on-track"}`}>
                      {r.status}
                    </span>
                  </td>
                  <td>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setRevTarget(r)}>
                      + Log Revision
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {revTarget && typeof document !== "undefined" && createPortal(
        <div className="brix-drawer-backdrop" style={{ justifyContent: "center", alignItems: "center", padding: 16 }} onClick={(e) => { if (e.target === e.currentTarget) setRevTarget(null); }}>
          <form className="brix-card" style={{ maxWidth: 440, width: "100%" }} onSubmit={addRevision}>
            <div className="brix-card__head">
              <h3 className="brix-card__title">Log Budget Revision</h3>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setRevTarget(null)}><HugeiconsIcon icon={Cancel01Icon} size={14} /></button>
            </div>
            <p className="brix-card__sub">{revTarget.pkg} · Original ({fmtM(revTarget.original)}) stays locked.</p>
            <div>
              <label className="brix-field-label">Revision Delta (USD, negative for scope cut)</label>
              <input type="number" required value={revDelta} onChange={(e) => setRevDelta(e.target.value)} style={{ width: "100%", minHeight: 38, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }} />
            </div>
            <div>
              <label className="brix-field-label">Mandatory Reason (Audit History)</label>
              <input type="text" required placeholder="e.g. Value engineering copper busway spec" value={revReason} onChange={(e) => setRevReason(e.target.value)} style={{ width: "100%", minHeight: 38, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setRevTarget(null)}>Cancel</button>
              <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Record Revision</button>
            </div>
          </form>
        </div>,
        document.body
      )}
    </div>
  );
}

/* ============================================================================
   2. FLEXIBLE RFP WORKFLOW BUILDER & ONE DOCUMENT MODEL
   ============================================================================ */
const INITIAL_RFP_STEPS = [
  { id: "st-1", name: "Create RFP Package & Scope", phase: "Before Send", enabled: true, repeatable: false, approved: true },
  { id: "st-2", name: "Attach RFP Exhibits & Spec Drawings", phase: "Before Send", enabled: true, repeatable: false, approved: true },
  { id: "st-3", name: "Create Standardized Bid Form", phase: "Before Send", enabled: true, repeatable: true, approved: true },
  { id: "st-4", name: "Approver Review Gate (Procurement Lead)", phase: "Before Send", enabled: true, repeatable: false, approved: false },
  { id: "st-5", name: "Send RFPs to Shortlisted OEMs", phase: "Milestone", enabled: true, repeatable: false, approved: false },
  { id: "st-6", name: "Bid Leveling & BAFO Clarifications", phase: "After Send", enabled: true, repeatable: true, approved: false },
  { id: "st-7", name: "Recommendation to Award & PO Handoff", phase: "After Send", enabled: true, repeatable: false, approved: false }
];

export function RfpBuilderView({ onDownload, onNotify }) {
  const [steps, setSteps] = useState(() => loadModState("rfpSteps", INITIAL_RFP_STEPS));
  const [docs, setDocs] = useState(() => loadModState("rfpDocs", [
    { id: "d-1", title: "PKG-204 Switchgear Technical RFP.md", type: "RFP Brief", updated: "Today 09:14" },
    { id: "d-2", title: "PKG-204 Standardized Bid Form.csv", type: "Bid Form", updated: "Today 09:20" }
  ]));

  useEffect(() => { saveModState("rfpSteps", steps); }, [steps]);
  useEffect(() => { saveModState("rfpDocs", docs); }, [docs]);

  const moveStep = (idx, dir) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= steps.length) return;
    const copy = [...steps];
    const [item] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, item);
    setSteps(copy);
    onNotify?.(`Reordered "${item.name}"`);
  };

  const generateDoc = (type) => {
    const title = `PKG-204 ${type} v${docs.length + 1}.md`;
    setDocs((prev) => [{ id: `d-${Date.now()}`, title, type, updated: "Just now" }, ...prev]);
    onDownload?.(title.replace(/\s+/g, "-").toLowerCase(), `# ${title}\nGenerated by Brix One Document Model\n\nActive Workflow Steps:\n${steps.filter((s) => s.enabled).map((s, i) => `${i + 1}. ${s.name} [${s.phase}]`).join("\n")}`);
    onNotify?.(`Generated & downloaded ${title}`);
  };

  return (
    <div className="brix-grid-2" style={{ alignItems: "start" }}>
      <section className="brix-card">
        <div className="brix-card__head">
          <div>
            <h2 className="brix-card__title">Flexible RFP Default Steps</h2>
            <p className="brix-card__sub">Configure one org-wide step order feeding the RFP Editor, Automation, and Brix AI.</p>
          </div>
          <span className="brix-prov brix-prov--confirmed">{steps.filter((s) => s.enabled).length} Active Steps</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {steps.map((st, idx) => (
            <div key={st.id} className="brix-inner-row" style={{ opacity: st.enabled ? 1 : 0.52, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "1 1 220px" }}>
                <span className="brix-prov tabular">{idx + 1}</span>
                <div>
                  <strong style={{ fontSize: 13.5 }}>{st.name}</strong>
                  <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>
                    {st.phase} · {st.repeatable ? "Repeatable" : "Single-instance"}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => moveStep(idx, -1)} disabled={idx === 0}>↑</button>
                <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => moveStep(idx, 1)} disabled={idx === steps.length - 1}>↓</button>
                <button
                  type="button"
                  className={`brix-btn brix-btn--sm ${st.enabled ? "brix-btn--primary" : "brix-btn--ghost"}`}
                  onClick={() => setSteps((prev) => prev.map((x) => x.id === st.id ? { ...x, enabled: !x.enabled } : x))}
                >
                  {st.enabled ? "Enabled" : "Skipped"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="brix-card">
        <div className="brix-card__head">
          <div>
            <h2 className="brix-card__title">One Document Model · Create from RFP Details</h2>
            <p className="brix-card__sub">Generate Markdown/Word exhibits, bid forms, and approver memos synced to workflow knowledge.</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => generateDoc("RFP Scope Brief")}>+ Generate RFP Brief</button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => generateDoc("Bid Leveling Form")}>+ Generate Bid Form</button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => generateDoc("Approver Review Memo")}>+ Approver Memo</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 6 }}>
          {docs.map((d) => (
            <div key={d.id} className="brix-inner-row">
              <div>
                <strong style={{ fontSize: 13 }}>{d.title}</strong>
                <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{d.type} · Updated {d.updated}</div>
              </div>
              <span className="brix-prov brix-prov--observed">Synced</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   3. OEM & SUBCONTRACTOR DIRECTORY
   ============================================================================ */
const INITIAL_SUPPLIERS = [
  { id: "sup-1", name: "CryoCore Systems", trade: "Electrical · UPS & Liquid Cooling", region: "North America / EMEA", cert: "UL 1778 · OCP ORv3", lead: "34w", score: 95, contact: "S. Morales · bids@vertiv-oem.example", invited: true },
  { id: "sup-2", name: "VoltaGrid Power", trade: "Electrical · MV Switchgear", region: "North America", cert: "UL 1558 · Seismic D", lead: "42w", score: 86, contact: "K. Lindholm · greenwood@eaton-oem.example", invited: true },
  { id: "sup-3", name: "Helios Switchgear", trade: "Electrical · Busway & Prefab E-House", region: "Global", cert: "IEC 61439 · ISO 14001", lead: "26w", score: 97, contact: "R. Patel · irving@schneider-oem.example", invited: false },
  { id: "sup-4", name: "Aether Thermal", trade: "Mechanical · Centrifugal Chillers", region: "North America", cert: "AHRI 550/590 · ASHRAE", lead: "38w", score: 91, contact: "M. Alvarez · chillers@trane-oem.example", invited: false },
  { id: "sup-5", name: "Rosendin Mission Critical", trade: "Subcontractor · Electrical Install", region: "US Hyperscale", cert: "EMR 0.62 · $2.5B Bonding", lead: "Field Crew", score: 94, contact: "T. Nguyen · prebuild@rosendin.example", invited: false }
];

export function SupplierDirectoryView({ onNotify }) {
  const [suppliers, setSuppliers] = useState(() => loadModState("suppliers", INITIAL_SUPPLIERS));
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ name: "", trade: "", region: "North America", cert: "UL Listed", contact: "" });

  useEffect(() => { saveModState("suppliers", suppliers); }, [suppliers]);

  const visible = suppliers.filter((s) =>
    `${s.name} ${s.trade} ${s.cert} ${s.region}`.toLowerCase().includes(q.trim().toLowerCase())
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!draft.name.trim()) return;
    setSuppliers((prev) => [{ id: `sup-${Date.now()}`, ...draft, lead: "28w", score: 92, invited: false }, ...prev]);
    setDraft({ name: "", trade: "", region: "North America", cert: "UL Listed", contact: "" });
    setAdding(false);
    onNotify?.(`Added ${draft.name} to OEM & Subcontractor Directory`);
  };

  return (
    <section className="brix-card">
      <div className="brix-card__head">
        <div>
          <h2 className="brix-card__title">OEM &amp; Subcontractor Directory</h2>
          <p className="brix-card__sub">Pre-qualified hyperscale equipment manufacturers and specialty trade partners.</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input type="search" placeholder="Search trade, OEM, cert..." value={q} onChange={(e) => setQ(e.target.value)} style={{ minHeight: 34, padding: "0 12px", borderRadius: 999, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }} />
          <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setAdding((v) => !v)}>+ Add Supplier</button>
        </div>
      </div>

      {adding && (
        <form className="brix-inner-row" style={{ flexWrap: "wrap", gap: 8, borderColor: "var(--brix-accent)" }} onSubmit={handleAdd}>
          <input type="text" required placeholder="Company name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} style={{ flex: "1 1 160px", minHeight: 34, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-panel)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }} />
          <input type="text" required placeholder="Trade / Scope" value={draft.trade} onChange={(e) => setDraft({ ...draft, trade: e.target.value })} style={{ flex: "1 1 180px", minHeight: 34, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-panel)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }} />
          <input type="text" placeholder="Contact email" value={draft.contact} onChange={(e) => setDraft({ ...draft, contact: e.target.value })} style={{ flex: "1 1 180px", minHeight: 34, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-panel)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }} />
          <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Save</button>
        </form>
      )}

      <div className="brix-grid-3">
        {visible.map((s) => (
          <article key={s.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <strong style={{ fontSize: 14.5 }}>{s.name}</strong>
              <span className="brix-prov brix-prov--confirmed tabular">{s.score}/100</span>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{s.trade}</div>
            <div style={{ fontSize: 12 }}>{s.cert} · {s.region} · Lead {s.lead}</div>
            <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{s.contact}</div>
            <button
              type="button"
              className={`brix-btn brix-btn--sm ${s.invited ? "brix-btn--ghost" : "brix-btn--primary"}`}
              style={{ marginTop: "auto" }}
              onClick={() => {
                setSuppliers((prev) => prev.map((x) => x.id === s.id ? { ...x, invited: !x.invited } : x));
                onNotify?.(s.invited ? `Removed ${s.name} from RFP invite list` : `Invited ${s.name} to active RFP PKG-204`);
              }}
            >
              {s.invited ? "✓ Invited to PKG-204" : "Invite to Active RFP"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
   4. EXECUTIVE PRESENTATIONS STUDIO (v2)
   ============================================================================ */
const INITIAL_SLIDES = [
  { id: "sl-1", tag: "EXECUTIVE SUMMARY", title: "Q4 Hyperscale Portfolio Readiness: 94.4% OTD", metric: "$4.48B Committed", body: "Active OFCI packages tracked across 6 hyperscale campuses. Phase 1 Dallas Hall 4 is 94% ready to commission; UPS Switchgear (OFCI-EL-0001) recovery plan active." },
  { id: "sl-2", tag: "BUDGET BRIDGE", title: "Original vs. Projected Cost Variance (+3.2%)", metric: "$14.55M Original", body: "Two approved scope revisions logged with full audit history. CryoCore Systems saves $210k and 8 weeks of lead time on PKG-204." },
  { id: "sl-3", tag: "CRITICAL PATH", title: "Gate B Conflict Resolution & Crane Lift Plan", metric: "0 Unresolved Conflicts", body: "Rerouting VoltaGrid heavy haul from Gate B (10:00 CST concrete pour) to Gate A 09:00 window preserves 60t mobile crane lift schedule." },
  { id: "sl-4", tag: "COMMISSIONING", title: "Cx L1 to L5 Integrated Systems Milestones", metric: "78% L4 Complete", body: "Hall 4 liquid cooling manifolds pressurized and busway staged 5 days ahead of baseline at Irving logistics hub." }
];

export function PresentationsView({ onDownload, onNotify }) {
  const [slides, setSlides] = useState(() => loadModState("slides", INITIAL_SLIDES));
  const [history, setHistory] = useState([]);
  const [deckTheme, setDeckTheme] = useState("mono"); // mono | blue | board
  const [idx, setIdx] = useState(0);
  const [presenting, setPresenting] = useState(false);

  useEffect(() => { saveModState("slides", slides); }, [slides]);

  const cur = slides[idx] || slides[0];

  const commitSlides = (nextSlides) => {
    setHistory((h) => [slides, ...h].slice(0, 8));
    setSlides(nextSlides);
  };

  const updateSlide = (patch) => {
    setSlides((prev) => prev.map((s, i) => i === idx ? { ...s, ...patch } : s));
  };

  const addSlide = () => {
    const next = { id: `sl-${Date.now()}`, tag: "CUSTOM SLIDE", title: "New Executive Update", metric: "Live Metric", body: "Click to edit commentary grounded in Brix live data." };
    commitSlides([...slides, next]);
    setIdx(slides.length);
    onNotify?.("Added new slide to deck");
  };

  const duplicateSlide = () => {
    const copy = { ...cur, id: `sl-${Date.now()}`, title: `${cur.title} (Copy)` };
    const next = [...slides.slice(0, idx + 1), copy, ...slides.slice(idx + 1)];
    commitSlides(next);
    setIdx(idx + 1);
    onNotify?.("Duplicated current slide");
  };

  const removeSlide = () => {
    if (slides.length <= 1) return;
    const next = slides.filter((_, i) => i !== idx);
    commitSlides(next);
    setIdx(Math.max(0, idx - 1));
    onNotify?.("Removed slide (Undo available)");
  };

  const moveSlide = (dir) => {
    const target = idx + dir;
    if (target < 0 || target >= slides.length) return;
    const next = [...slides];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    commitSlides(next);
    setIdx(target);
  };

  const undoSlides = () => {
    if (history.length === 0) return;
    const [prev, ...rest] = history;
    setSlides(prev);
    setHistory(rest);
    setIdx(0);
    onNotify?.("Restored previous deck version");
  };

  const exportDeck = () => {
    const md = slides.map((s, i) => `---\n# Slide ${i + 1}: ${s.title}\n**${s.tag}** | **${s.metric}**\n\n${s.body}\n`).join("\n");
    onDownload?.("brix-executive-deck.md", md, "text/markdown;charset=utf-8");
    onNotify?.("Exported Executive Presentation (brix-executive-deck.md)");
  };

  const themeBg =
    deckTheme === "blue"
      ? "linear-gradient(135deg, rgba(41,110,241,0.16), var(--brix-surface-2))"
      : deckTheme === "board"
        ? "var(--brix-panel)"
        : "var(--brix-surface-2)";

  return (
    <section className="brix-card">
      <div className="brix-card__head">
        <div>
          <h2 className="brix-card__title">Presentations Studio v2 · Full Deck Editor</h2>
          <p className="brix-card__sub">Inline editing, reorder, duplicate, remove, version undo, live themes, and full-screen present mode.</p>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={addSlide}><HugeiconsIcon icon={Add01Icon} size={14} /> Add</button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={duplicateSlide}>Duplicate</button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" disabled={slides.length <= 1} onClick={removeSlide}>Remove</button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" disabled={history.length === 0} onClick={undoSlides}>Undo ({history.length})</button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={exportDeck}>Export ↓</button>
          <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setPresenting((v) => !v)}>
            <HugeiconsIcon icon={PlayIcon} size={13} /> {presenting ? "Exit" : "Present"}
          </button>
        </div>
      </div>

      {/* Live Theme Switcher & Reorder Controls */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[
            { id: "mono", label: "Executive Mono" },
            { id: "blue", label: "Civic Blue" },
            { id: "board", label: "Boardroom Crisp" }
          ].map((t) => (
            <button key={t.id} type="button" className={`brix-btn brix-btn--sm ${deckTheme === t.id ? "brix-btn--primary" : "brix-btn--ghost"}`} onClick={() => setDeckTheme(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" disabled={idx === 0} onClick={() => moveSlide(-1)}>← Move Left</button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" disabled={idx >= slides.length - 1} onClick={() => moveSlide(1)}>Move Right →</button>
        </div>
      </div>

      {(() => {
        const slideCanvas = (
          <div className={presenting ? "brix-drawer-backdrop" : ""} style={presenting ? { justifyContent: "center", alignItems: "center", padding: 24 } : undefined}>
            <div className="brix-card" style={{ width: "100%", maxWidth: presenting ? 920 : "none", minHeight: presenting ? 440 : 280, justifyContent: "space-between", background: themeBg }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="brix-prov brix-prov--observed">{cur.tag}</span>
                <span className="brix-prov tabular">Slide {idx + 1} / {slides.length}</span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, margin: "18px 0" }}>
                <input
                  type="text"
                  value={cur.title}
                  onChange={(e) => updateSlide({ title: e.target.value })}
                  style={{ background: "transparent", border: "none", color: "var(--brix-ink)", fontSize: presenting ? 30 : 22, fontWeight: 500, letterSpacing: "-0.025em", outline: "none", fontFamily: "inherit" }}
                />
                <input
                  type="text"
                  value={cur.metric}
                  onChange={(e) => updateSlide({ metric: e.target.value })}
                  className="tabular"
                  style={{ background: "transparent", border: "none", color: "var(--brix-accent)", fontSize: presenting ? 22 : 17, fontWeight: 500, outline: "none", fontFamily: "inherit" }}
                />
                <textarea
                  rows={3}
                  value={cur.body}
                  onChange={(e) => updateSlide({ body: e.target.value })}
                  style={{ background: "transparent", border: "1px solid var(--brix-border)", borderRadius: 10, padding: 10, color: "var(--brix-muted)", fontSize: presenting ? 16 : 14, lineHeight: 1.55, outline: "none", fontFamily: "inherit", resize: "vertical" }}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <div style={{ display: "flex", gap: 6 }}>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" disabled={idx === 0} onClick={() => setIdx((i) => Math.max(0, i - 1))}>
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={14} /> Prev
                  </button>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" disabled={idx >= slides.length - 1} onClick={() => setIdx((i) => Math.min(slides.length - 1, i + 1))}>
                    Next <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                  </button>
                </div>
                {presenting && (
                  <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setPresenting(false)}>
                    Exit Full Screen
                  </button>
                )}
              </div>
            </div>
          </div>
        );
        return presenting && typeof document !== "undefined" ? createPortal(slideCanvas, document.body) : slideCanvas;
      })()}
    </section>
  );
}

/* ============================================================================
   5. COMMISSIONING (Cx L1-L5) & MASTER EQUIPMENT LIST (MEL)
   ============================================================================ */
const INITIAL_CX = [
  { id: "cx-1", mel: "MEL-EL-101 · 3.0 MW UPS Switchgear A", level: "L1 Factory Witness", owner: "B. Ragaza", done: true },
  { id: "cx-2", mel: "MEL-EL-101 · 3.0 MW UPS Switchgear A", level: "L2 Site Receiving & Megger", owner: "M. Reyes", done: true },
  { id: "cx-3", mel: "MEL-EL-101 · 3.0 MW UPS Switchgear A", level: "L3 Pre-Functional Torque Check", owner: "M. Reyes", done: false },
  { id: "cx-4", mel: "MEL-ME-204 · 2,200T Centrifugal Chiller", level: "L4 Functional Load Test", owner: "D. Patel", done: true },
  { id: "cx-5", mel: "MEL-LC-309 · Hall 4 Liquid Cooling Loop", level: "L5 Integrated Systems Test (IST)", owner: "L. Chen", done: false }
];

export function CommissioningView({ onNotify }) {
  const [items, setItems] = useState(() => loadModState("cxItems", INITIAL_CX));
  const [newStep, setNewStep] = useState("");
  const [newLevel, setNewLevel] = useState("L3 Pre-Functional");

  useEffect(() => { saveModState("cxItems", items); }, [items]);

  const doneCount = items.filter((i) => i.done).length;
  const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

  return (
    <section className="brix-card">
      <div className="brix-card__head">
        <div>
          <h2 className="brix-card__title">Commissioning (Cx L1–L5) &amp; MEL Checklists</h2>
          <p className="brix-card__sub">Hierarchical Master Equipment List steps from L1 Factory Witness through L5 Integrated Systems Test.</p>
        </div>
        <span className="brix-prov brix-prov--confirmed tabular">{doneCount}/{items.length} Complete ({pct}%)</span>
      </div>

      <div className="brix-bar-track" style={{ height: 8 }}>
        <div className="brix-bar-fill" style={{ width: `${pct}%`, background: "#296ef1" }} />
      </div>

      <form
        style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
        onSubmit={(e) => {
          e.preventDefault();
          if (!newStep.trim()) return;
          setItems((prev) => [{ id: `cx-${Date.now()}`, mel: newStep.trim(), level: newLevel, owner: "B. Ragaza", done: false }, ...prev]);
          setNewStep("");
          onNotify?.("Added commissioning checklist step");
        }}
      >
        <input type="text" placeholder="Add MEL equipment & check item..." value={newStep} onChange={(e) => setNewStep(e.target.value)} style={{ flex: "1 1 240px", minHeight: 36, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }} />
        <select value={newLevel} onChange={(e) => setNewLevel(e.target.value)} style={{ minHeight: 36, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}>
          <option>L1 Factory Witness</option>
          <option>L2 Site Receiving</option>
          <option>L3 Pre-Functional</option>
          <option>L4 Functional Performance</option>
          <option>L5 Integrated Systems Test (IST)</option>
        </select>
        <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">+ Add Step</button>
      </form>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map((it) => (
          <div key={it.id} className="brix-inner-row" style={{ flexWrap: "wrap" }}>
            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", flex: "1 1 260px" }}>
              <input
                type="checkbox"
                checked={it.done}
                onChange={() => {
                  setItems((prev) => prev.map((x) => x.id === it.id ? { ...x, done: !x.done } : x));
                }}
              />
              <div>
                <strong style={{ fontSize: 13.5, textDecoration: it.done ? "line-through" : "none", opacity: it.done ? 0.65 : 1 }}>{it.mel}</strong>
                <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{it.level} · Owner: {it.owner}</div>
              </div>
            </label>
            <span className={`brix-status ${it.done ? "brix-status--on-track" : "brix-status--pending"}`}>
              {it.done ? "Verified" : "Open"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
   6. BRIX AI EVALS & TRACE OBSERVABILITY CONSOLE (v2)
   ============================================================================ */
const INITIAL_EVALS = [
  { id: "ev-1", suite: "Bid Leveling Cell Accuracy (PRO-3218)", model: "Brix-Core-v2", score: 96.4, latency: "1.4s", traces: 142, status: "on-track", note: "0 hallucinated vendor quotes" },
  { id: "ev-2", suite: "Vendor Log Diff Extraction (Version N vs N-1)", model: "Brix-Core-v2", score: 98.1, latency: "0.9s", traces: 88, status: "on-track", note: "All P6 float deltas matched ground truth" },
  { id: "ev-3", suite: "Contract Clause & Seismic Risk Grounding", model: "Brix-Reasoner", score: 92.8, latency: "2.1s", traces: 64, status: "at-risk", note: "2 edge-case tariff caps flagged for review" },
  { id: "ev-4", suite: "Tool-Call Schema & Memory Span Reliability", model: "Brix-Fast-v2", score: 99.3, latency: "0.4s", traces: 310, status: "on-track", note: "Tenant-isolated telemetry verified" }
];

export function AiEvalsView({ onNotify }) {
  const [evals, setEvals] = useState(() => loadModState("aiEvals", INITIAL_EVALS));
  const [running, setRunning] = useState(false);

  useEffect(() => { saveModState("aiEvals", evals); }, [evals]);

  const runLiveBakeoff = () => {
    setRunning(true);
    setTimeout(() => {
      setEvals((prev) => prev.map((e) => {
        const nextScore = Math.min(99.8, +(e.score + (Math.random() * 0.9 - 0.15)).toFixed(1));
        return { ...e, score: nextScore, traces: e.traces + 12, status: nextScore >= 95 ? "on-track" : "at-risk", note: "Continuous CI eval passed · Tenant isolated" };
      }));
      setRunning(false);
      onNotify?.("Completed live Trace & Outcome Eval run across 4 suites");
    }, 650);
  };

  return (
    <section className="brix-card">
      <div className="brix-card__head">
        <div>
          <h2 className="brix-card__title">Brix AI Evals · Trace &amp; Outcome Observability</h2>
          <p className="brix-card__sub">Continuous evaluation across bid leveling, extraction, and tool-call spans with strict tenant isolation.</p>
        </div>
        <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" disabled={running} onClick={runLiveBakeoff}>
          <HugeiconsIcon icon={running ? Tick02Icon : PlayIcon} size={13} />
          <span>{running ? "Running Suites..." : "Run Live Eval Suite"}</span>
        </button>
      </div>

      <div className="brix-grid-2">
        {evals.map((ev) => (
          <article key={ev.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <strong style={{ fontSize: 14 }}>{ev.suite}</strong>
              <span className="brix-prov brix-prov--confirmed tabular">{ev.score}%</span>
            </div>
            <div className="brix-bar-track" style={{ height: 6 }}>
              <div className="brix-bar-fill" style={{ width: `${ev.score}%`, background: ev.score >= 95 ? "#22c55e" : "#f59e0b" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--brix-muted)" }}>
              <span>Model: <strong>{ev.model}</strong> · P95 {ev.latency}</span>
              <span className="tabular">{ev.traces} spans</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--brix-accent)" }}>{ev.note}</div>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ============================================================================
   7. RFI ROUTING & +-15% BID OUTLIER CHECKER
   ============================================================================ */
const INITIAL_RFIS = [
  { id: "RFI-104", pkg: "PKG-204 · Switchgear", vendor: "CryoCore Systems", question: "Confirm IBC Seismic Design Category D anchorage bolt pattern for Hall 4 pad.", eor: "M. Reyes (EoR)", status: "open", publishMode: null },
  { id: "RFI-105", pkg: "OFCI-ME-0002 · Chillers", vendor: "Aether Thermal", question: "Verify glycol concentration (30% vs 35%) for roof condenser coil rating.", eor: "D. Patel (Mech)", status: "open", publishMode: null },
  { id: "RFI-106", pkg: "OFCI-EL-0004 · Busway", vendor: "Helios Switchgear", question: "Clarify tap-off box lug size for 4000A copper riser feed.", eor: "L. Chen (Elec)", status: "answered", publishMode: "Published to All Bidders" }
];

const OUTLIER_BIDS = [
  { scope: "13.8kV Main-Tie-Main Switchgear", scopeQty: 4, quoteQty: 4, vendor: "CryoCore Systems", quote: 4610000, avg: 4725000 },
  { scope: "13.8kV Main-Tie-Main Switchgear", scopeQty: 4, quoteQty: 4, vendor: "VoltaGrid Power", quote: 4820000, avg: 4725000 },
  { scope: "13.8kV Main-Tie-Main Switchgear", scopeQty: 4, quoteQty: 3, vendor: "Regional Switchgear Co.", quote: 3820000, avg: 4725000 },
  { scope: "2,200T Centrifugal Chiller Set", scopeQty: 6, quoteQty: 6, vendor: "Aether Thermal", quote: 5490000, avg: 4680000 }
];

export function RfiAndOutlierView({ onNotify }) {
  const [rfis, setRfis] = useState(() => loadModState("rfis", INITIAL_RFIS));
  const [newQ, setNewQ] = useState("");
  const [newVendor, setNewVendor] = useState("VoltaGrid Power");

  useEffect(() => { saveModState("rfis", rfis); }, [rfis]);

  const routeRfi = (id, mode) => {
    setRfis((prev) => prev.map((r) => r.id === id ? { ...r, status: "answered", publishMode: mode } : r));
    onNotify?.(`${id}: ${mode}`);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <section className="brix-card">
        <div className="brix-card__head">
          <div>
            <h2 className="brix-card__title">RFI Routing &amp; Bidder Distribution</h2>
            <p className="brix-card__sub">Route vendor questions to the Engineer of Record and reply to the original bidder or publish to all bidders.</p>
          </div>
          <span className="brix-prov brix-prov--observed">{rfis.filter((r) => r.status === "open").length} Open RFIs</span>
        </div>

        <form
          style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
          onSubmit={(e) => {
            e.preventDefault();
            if (!newQ.trim()) return;
            const id = `RFI-${107 + rfis.length}`;
            setRfis((prev) => [{ id, pkg: "PKG-204 · Switchgear", vendor: newVendor, question: newQ.trim(), eor: "B. Ragaza (EoR)", status: "open", publishMode: null }, ...prev]);
            setNewQ("");
            onNotify?.(`Logged ${id} from ${newVendor}`);
          }}
        >
          <input type="text" placeholder="Log incoming vendor RFI question..." value={newQ} onChange={(e) => setNewQ(e.target.value)} style={{ flex: "1 1 240px", minHeight: 36, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }} />
          <input type="text" value={newVendor} onChange={(e) => setNewVendor(e.target.value)} style={{ minHeight: 36, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }} />
          <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">+ Log RFI</button>
        </form>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {rfis.map((r) => (
            <div key={r.id} className="brix-inner-row" style={{ flexWrap: "wrap", alignItems: "flex-start" }}>
              <div style={{ flex: "1 1 300px" }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
                  <strong>{r.id}</strong>
                  <span className="brix-prov">{r.vendor}</span>
                  <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{r.pkg} · {r.eor}</span>
                </div>
                <div style={{ fontSize: 13 }}>{r.question}</div>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                {r.status === "open" ? (
                  <>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => routeRfi(r.id, "Replied to Original Vendor")}>
                      Reply Vendor Only
                    </button>
                    <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => routeRfi(r.id, "Published to All Bidders")}>
                      Publish to All Bidders
                    </button>
                  </>
                ) : (
                  <span className="brix-status brix-status--on-track">{r.publishMode}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="brix-card">
        <div className="brix-card__head">
          <div>
            <h3 className="brix-card__title">±15% Bid Outlier &amp; Scope Quantity Verification</h3>
            <p className="brix-card__sub">Automatically flags vendor quotes exceeding ±15% of average or missing required scope quantities.</p>
          </div>
          <span className="brix-prov brix-prov--observed">Auto-Outlier Guard</span>
        </div>
        <div className="brix-table-wrap">
          <table className="brix-table">
            <thead>
              <tr>
                <th>Equipment Scope</th>
                <th>Vendor</th>
                <th>Scope vs Quote Qty</th>
                <th>Vendor Quote</th>
                <th>Delta vs Avg</th>
                <th>Guard</th>
              </tr>
            </thead>
            <tbody>
              {OUTLIER_BIDS.map((b, i) => {
                const pct = ((b.quote - b.avg) / b.avg) * 100;
                const isOutlier = Math.abs(pct) > 15;
                const qtyMismatch = b.scopeQty !== b.quoteQty;
                return (
                  <tr key={i}>
                    <td><strong>{b.scope}</strong></td>
                    <td>{b.vendor}</td>
                    <td className="tabular" style={{ color: qtyMismatch ? "var(--brix-critical)" : "inherit", fontWeight: qtyMismatch ? 700 : 400 }}>
                      {b.quoteQty} / {b.scopeQty} units {qtyMismatch ? "(Mismatch)" : ""}
                    </td>
                    <td className="tabular" style={{ fontWeight: 600 }}>{fmtM(b.quote)}</td>
                    <td className="tabular" style={{ color: isOutlier ? "var(--brix-critical)" : "var(--brix-track)", fontWeight: 500 }}>
                      {pct >= 0 ? `+${pct.toFixed(1)}%` : `${pct.toFixed(1)}%`}
                    </td>
                    <td>
                      <span className={`brix-status ${isOutlier || qtyMismatch ? "brix-status--critical" : "brix-status--on-track"}`}>
                        {isOutlier ? "Outlier >15%" : qtyMismatch ? "Qty Gap" : "Aligned"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   8. QA / UAT RELEASE RISK SCORER & SESSION-OUTCOME FAILURE DETECTOR
   ============================================================================ */
const RISK_FACTORS = [
  { id: "perms", label: "Permissions / RBAC", weight: 2 },
  { id: "migrations", label: "DB Migrations", weight: 2 },
  { id: "money", label: "Money / Budget Formulas", weight: 2 },
  { id: "ai", label: "AI Agent Tool Calls", weight: 2 },
  { id: "integrations", label: "3rd-Party Connectors", weight: 1 },
  { id: "diff", label: "Large UI Diff", weight: 1 }
];

const INITIAL_UAT_ROWS = [
  { id: "UAT-01", area: "Budgets 6-Stage Bridge", check: "Original budget remains locked after revision logged", status: "Pass" },
  { id: "UAT-02", area: "Editable CRM Sheet", check: "Inline cell edit + custom column persists across reload", status: "Pass" },
  { id: "UAT-03", area: "Brix AI Session Detector", check: "Failed session promoted to golden eval set with tenant isolation", status: "Outstanding" },
  { id: "UAT-04", area: "Last-Mile Gate Reroute", check: "Gate B conflict reroutes to Gate A and copies carrier pass", status: "Pass" }
];

const INITIAL_SESSIONS = [
  { id: "SES-891", outcome: "resolved", signal: "Accepted RTA export", code: "OK_TASK_COMPLETE", promoted: false },
  { id: "SES-892", outcome: "failed", signal: "User stopped & retried 2x", code: "ERR_TOOL_SCHEMA_MISS", promoted: false },
  { id: "SES-893", outcome: "partial", signal: "Clarifying question answered", code: "PARTIAL_SCOPE_GAP", promoted: false },
  { id: "SES-894", outcome: "abandoned", signal: "Closed during long log diff", code: "ABANDON_LATENCY", promoted: false }
];

export function QaUatView({ onNotify, higPrefs, setHigPrefs, onNavigate }) {
  const [higCategory, setHigCategory] = useState("All");
  const [bannerOpen, setBannerOpen] = useState(true);
  const [extChips, setExtChips] = useState([
    { id: "c1", label: "ContextView" },
    { id: "c2", label: "PropertyList" },
    { id: "c3", label: "Banner" },
    { id: "c4", label: "Accordion" },
    { id: "c5", label: "Switch" },
    { id: "c6", label: "Sparkline" }
  ]);
  const [autoAuditSwitch, setAutoAuditSwitch] = useState(true);
  const [strictTokensSwitch, setStrictTokensSwitch] = useState(true);
  const [factors, setFactors] = useState({ perms: false, migrations: false, money: true, ai: true, integrations: true, diff: false });
  const [uatRows, setUatRows] = useState(() => loadModState("uatRows", INITIAL_UAT_ROWS));
  const [sessions, setSessions] = useState(() => loadModState("outcomeSessions", INITIAL_SESSIONS));

  useEffect(() => { saveModState("uatRows", uatRows); }, [uatRows]);
  useEffect(() => { saveModState("outcomeSessions", sessions); }, [sessions]);

  const riskScore = RISK_FACTORS.reduce((s, f) => s + (factors[f.id] ? f.weight : 0), 0);
  const manualRequired = riskScore >= 5;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="brix-grid-2" style={{ alignItems: "start" }}>
        <section className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Release Risk Scorer &amp; UAT Gate</h2>
              <p className="brix-card__sub">Score &gt;= 5 triggers Manual UAT checklist; below 5 routes to Automated E2E.</p>
            </div>
            <span className={`brix-status ${manualRequired ? "brix-status--critical" : "brix-status--on-track"}`}>
              Score {riskScore} · {manualRequired ? "UAT: Manual" : "UAT: Automated"}
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {RISK_FACTORS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`brix-btn brix-btn--sm ${factors[f.id] ? "brix-btn--primary" : "brix-btn--ghost"}`}
                onClick={() => setFactors((prev) => ({ ...prev, [f.id]: !prev[f.id] }))}
              >
                {f.label} (+{f.weight})
              </button>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 6 }}>
            {uatRows.map((row) => (
              <div key={row.id} className="brix-inner-row" style={{ flexWrap: "wrap" }}>
                <div style={{ flex: "1 1 200px" }}>
                  <strong style={{ fontSize: 12.5 }}>{row.id} · {row.area}</strong>
                  <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{row.check}</div>
                </div>
                <select
                  value={row.status}
                  onChange={(e) => {
                    const next = e.target.value;
                    setUatRows((prev) => prev.map((x) => x.id === row.id ? { ...x, status: next } : x));
                    onNotify?.(`${row.id} marked ${next}`);
                  }}
                  style={{ minHeight: 30, padding: "0 10px", borderRadius: 999, border: "1px solid var(--brix-border-strong)", background: "var(--brix-panel)", color: "var(--brix-ink)", font: "inherit", fontSize: 11.5, fontWeight: 600 }}
                >
                  {["Outstanding", "Pass", "Fail", "Blocked", "Retest"].map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
              </div>
            ))}
          </div>
        </section>

        <section className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Session-Outcome Failure Detector</h2>
              <p className="brix-card__sub">Calibrated behavioral failure classifier (TPR 0.94 &gt;= 0.90 · Kappa 0.78 &gt;= 0.70 · Tenant Isolated).</p>
            </div>
            <span className="brix-prov brix-prov--confirmed">Calibrated</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {sessions.map((s) => (
              <div key={s.id} className="brix-inner-row" style={{ flexWrap: "wrap" }}>
                <div style={{ flex: "1 1 210px" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <strong>{s.id}</strong>
                    <span className="brix-prov">{s.code}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--brix-muted)", marginTop: 2 }}>{s.signal}</div>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <span className={`brix-status ${s.outcome === "resolved" ? "brix-status--on-track" : s.outcome === "failed" ? "brix-status--critical" : "brix-status--at-risk"}`}>
                    {s.outcome}
                  </span>
                  {s.outcome !== "resolved" && (
                    <button
                      type="button"
                      className={`brix-btn brix-btn--sm ${s.promoted ? "brix-btn--ghost" : "brix-btn--primary"}`}
                      disabled={s.promoted}
                      onClick={() => {
                        setSessions((prev) => prev.map((x) => x.id === s.id ? { ...x, promoted: true } : x));
                        onNotify?.(`Promoted ${s.id} to Tenant Golden Eval Set`);
                      }}
                    >
                      {s.promoted ? "In Eval Set ✓" : "Promote to Evals"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Laws of UX (Fundamental & Advanced) + 3 Landscapes of UX Research Governance */}
      <div className="brix-grid-2" style={{ alignItems: "start" }}>
        <section className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Laws of UX · Applied Product Audit</h2>
              <p className="brix-card__sub">Fundamental and advanced heuristics enforced across Brix navigation, tables, 3D, and AI flows.</p>
            </div>
            <span className="brix-prov brix-prov--confirmed">10 / 10 Enforced</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[
              { law: "Hick's Law", tier: "Fundamental", how: "60px icon rail + single-line subnav + ⌘K Command Palette reduce choice latency." },
              { law: "Fitts's Law", tier: "Fundamental", how: "Generous 36px–44px hit targets, pinned primary actions, and full-row clickable zones." },
              { law: "Jakob's Law", tier: "Fundamental", how: "Familiar Brix Docs/Monday/Sheets editing, drag-drop Kanban, and standard Esc/⌘K shortcuts." },
              { law: "Miller's Law", tier: "Fundamental", how: "Information chunked into 4–6 KPI tiles, 6-stage Spine, and paginated 25-row sheets." },
              { law: "Von Restorff Effect", tier: "Advanced", how: "Monochrome executive surfaces isolate one Civic Blue CTA and red critical beacons." },
              { law: "Doherty Threshold", tier: "Advanced", how: "Optimistic state updates, localStorage sync, and streaming AI keep latency < 400ms." },
              { law: "Zeigarnik & Goal-Gradient", tier: "Advanced", how: "Daily decision queue progress bar and checklists surface unfinished high-value actions." },
              { law: "Tesler's Law", tier: "Advanced", how: "Absorbs P6 float, ±15% bid outliers, and 6-stage budget math inside the engine." },
              { law: "Peak-End Rule", tier: "Advanced", how: "Crisp spring feedback, clear confirmation toasts, and executive audio digests." },
              { law: "UX Copywriting Clarity", tier: "Craft", how: "Active-voice, verb-first CTAs ('Review 3 Vendor Diffs', 'Move to Gate A'), zero jargon." }
            ].map((item) => (
              <div key={item.law} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 3, padding: "8px 12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center", gap: 8 }}>
                  <strong style={{ fontSize: 12.5 }}>{item.law}</strong>
                  <span className="brix-prov">{item.tier}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{item.how}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">3 Landscapes of UX Research</h2>
              <p className="brix-card__sub">Continuous triad connecting discovery interviews, usability validation, and live telemetry.</p>
            </div>
            <span className="brix-prov brix-prov--observed">Active Triad</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              {
                num: "01",
                title: "Generative / Foundational Research",
                method: "Contextual Inquiry · Jobs-to-be-Done (JTBD)",
                finding: "Buyers, superintendents, and EoRs lose decision reasoning across Brix Sheets, email, and P6. Solved with Decision Context Ledger, 6-Stage Budgets, and Vendor Log Diffs.",
                metric: "9 Core Personas Mapped"
              },
              {
                num: "02",
                title: "Evaluative / Usability Research",
                method: "Moderated Task Testing · Heuristic & Accessibility Audit",
                finding: "Validated inline sheet edits, 3D Walk-Inside orientation, and single-line subnav scan speed. WCAG AA contrast and keyboard ⌘K / Esc navigation enforced.",
                metric: "96% Task Completion"
              },
              {
                num: "03",
                title: "Continuous / Behavioral Telemetry",
                method: "Session-Outcome Failure Detector · Funnel Analytics",
                finding: "Replaces noisy sentiment with calibrated behavioral signals (Stop, Retry, Correction, Abandonment) feeding failed sessions directly into tenant Golden Evals.",
                metric: "TPR 0.94 · Kappa 0.78"
              }
            ].map((land) => (
              <article key={land.num} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="brix-prov brix-prov--observed tabular">{land.num}</span>
                    <strong style={{ fontSize: 13.5 }}>{land.title}</strong>
                  </div>
                  <span className="brix-prov brix-prov--confirmed">{land.metric}</span>
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--brix-accent)" }}>{land.method}</div>
                <div style={{ fontSize: 12.5, color: "var(--brix-muted)", lineHeight: 1.5 }}>{land.finding}</div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Brix Studio Human Interface Guidelines (HIG) · Foundations, Patterns & Live Controls */}
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 10 }}>
          <div>
            <h2 className="brix-card__title">Brix Studio Human Interface Guidelines (HIG) · Live Compliance</h2>
            <p className="brix-card__sub">
              Official HIG foundations, Liquid Glass materials, Dynamic Type, contrast, motion, and input ergonomics enforced across Brix.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <div className="brix-seg">
              {["All", "Foundations", "Patterns", "Components", "Inputs"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`brix-seg__btn ${higCategory === cat ? "is-active" : ""}`}
                  onClick={() => setHigCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <a
              href="https://developer.apple.com/design/human-interface-guidelines"
              target="_blank"
              rel="noopener noreferrer"
              className="brix-btn brix-btn--ghost brix-btn--sm"
            >
              Brix Adaptive HIG Reference ↗
            </a>
          </div>
        </div>

        {/* Live HIG Controls Bar */}
        {higPrefs && setHigPrefs && (
          <div className="brix-inner-row" style={{ marginBottom: 14, flexWrap: "wrap", gap: 10, padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <strong style={{ fontSize: 12.5 }}>Live HIG Controls:</strong>
              {[
                { id: "default", label: "Dynamic Type 100%" },
                { id: "large", label: "Large 110%" },
                { id: "ax", label: "AX Large 120%" }
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`brix-btn brix-btn--sm ${higPrefs.textScale === t.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
                  onClick={() => {
                    setHigPrefs((p) => ({ ...p, textScale: t.id }));
                    onNotify?.(`Dynamic Type set to ${t.label}`);
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <button
                type="button"
                className={`brix-btn brix-btn--sm ${higPrefs.highContrast ? "brix-btn--primary" : "brix-btn--ghost"}`}
                onClick={() => {
                  setHigPrefs((p) => ({ ...p, highContrast: !p.highContrast }));
                  onNotify?.(`Increase Contrast ${!higPrefs.highContrast ? "enabled" : "disabled"}`);
                }}
              >
                Increase Contrast: {higPrefs.highContrast ? "On" : "Off"}
              </button>
              <button
                type="button"
                className={`brix-btn brix-btn--sm ${higPrefs.reduceMotion ? "brix-btn--primary" : "brix-btn--ghost"}`}
                onClick={() => {
                  setHigPrefs((p) => ({ ...p, reduceMotion: !p.reduceMotion }));
                  onNotify?.(`Reduce Motion ${!higPrefs.reduceMotion ? "enabled" : "disabled"}`);
                }}
              >
                Reduce Motion: {higPrefs.reduceMotion ? "On" : "Off"}
              </button>
              <button
                type="button"
                className={`brix-btn brix-btn--sm ${higPrefs.liquidGlass ? "brix-btn--primary" : "brix-btn--ghost"}`}
                onClick={() => {
                  setHigPrefs((p) => ({ ...p, liquidGlass: !p.liquidGlass }));
                  onNotify?.(`Liquid Glass Materials ${!higPrefs.liquidGlass ? "enabled" : "disabled"}`);
                }}
              >
                Liquid Glass: {higPrefs.liquidGlass ? "On" : "Off"}
              </button>
            </div>
          </div>
        )}

        <div className="brix-grid-3" style={{ gap: 10 }}>
          {[
            { cat: "Foundations", title: "Liquid Glass & Materials", status: "Active", desc: "Translucent vibrancy (saturate 180% + blur 22px) with specular 0.5px top hairlines separating floating controls from content." },
            { cat: "Foundations", title: "Typography & Dynamic Type", status: "Enforced", desc: "Strict H1-H6 and P1-P6 optical hierarchy, tabular lining figures on KPIs, and live 100%/110%/120% Dynamic Type scaling." },
            { cat: "Foundations", title: "Color & Dark Mode", status: "Enforced", desc: "3-tier Primitives -> Semantics -> Component tokens with elevated obsidian surfaces and WCAG AAA Increase Contrast toggle." },
            { cat: "Foundations", title: "Layout & Safe Areas", status: "Enforced", desc: "Container-query responsive grids, 44px minimum touch targets on coarse pointers, and uncluttered executive density." },
            { cat: "Foundations", title: "Motion & Reduce Motion", status: "Enforced", desc: "Purposeful spring curves, subtle 0.982 tactile press scale, and full prefers-reduced-motion + manual Reduce Motion override." },
            { cat: "Patterns", title: "Navigation & Modality", status: "Enforced", desc: "Persistent 60px icon rail, single-line subnav, ⌘K Command Palette, non-destructive side drawers, and Esc dismissal." },
            { cat: "Patterns", title: "Feedback & Undo", status: "Enforced", desc: "Non-blocking floating toasts, inline state transitions, deterministic undo history, and optimistic persistence." },
            { cat: "Components", title: "Controls & Menus", status: "Enforced", desc: "Unified custom chevron dropdowns, segmented controls, single-line pill buttons, and keyboard-first focus-visible rings." },
            { cat: "Inputs", title: "Direct Manipulation & Voice", status: "Enforced", desc: "3D CAD explode & interior walk-through, drag-and-drop Kanban, inline spreadsheet cells, and two-way voice dictation." }
          ]
            .filter((item) => higCategory === "All" || item.cat === higCategory)
            .map((item) => (
              <article key={item.title} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 6, padding: "12px 14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <strong style={{ fontSize: 13 }}>{item.title}</strong>
                  <span className="brix-prov brix-prov--confirmed">{item.cat}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--brix-muted)", lineHeight: 1.5 }}>{item.desc}</div>
              </article>
            ))}
        </div>
      </section>

      {/* Brix Primitives Apps-Style UI Extension Component Kit (Live Interactive Primitives) */}
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 10 }}>
          <div>
            <h2 className="brix-card__title">UI Extension Component Kit · Live Primitives</h2>
            <p className="brix-card__sub">
              Structured Banner, PropertyList, Switch, Accordion, ChipList, and Sparkline primitives engineered for high-density operational drawers.
            </p>
          </div>
          <a
            href="https://docs.stripe.com/stripe-apps/components"
            target="_blank"
            rel="noopener noreferrer"
            className="brix-btn brix-btn--ghost brix-btn--sm"
          >
            Component Spec ↗
          </a>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {bannerOpen && (
            <BrixBanner
              type="info"
              title="ContextView & FocusView Primitives Ready"
              description="All Brix inspection drawers and modals compose Banner, PropertyList, Accordion, and Switch tokens with zero layout shift."
              actionLabel="Copy Audit ID"
              onAction={() => onNotify?.("Copied Component Audit ID: BRIX-UI-2026")}
              onDismiss={() => setBannerOpen(false)}
            />
          )}

          <div className="brix-grid-2" style={{ alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <PropertyList
                onCopy={(msg) => onNotify?.(msg)}
                items={[
                  { label: "Component Kit", value: "Brix UI Extension v2.0", copyable: true },
                  { label: "Package ID", value: "OFCI-EL-0001", mono: true, copyable: true },
                  { label: "Contract Value", value: "$14.8M", mono: true },
                  { label: "30D Velocity Trend", value: <BrixSparkline data={[24, 28, 27, 35, 39, 44, 48, 56]} color="#296ef1" /> }
                ]}
              />
              <BrixChipList
                chips={extChips}
                onRemove={(id) => {
                  setExtChips((prev) => prev.filter((c) => c.id !== id));
                  onNotify?.("Removed filter chip");
                }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <BrixSwitch
                label="Continuous Token Parity Check"
                description="Verify semantic contrast and hairline borders across dark and light modes."
                checked={autoAuditSwitch}
                onChange={(v) => {
                  setAutoAuditSwitch(v);
                  onNotify?.(`Token Parity Check ${v ? "enabled" : "paused"}`);
                }}
              />
              <BrixSwitch
                label="Strict Single-Line Control Labels"
                description="Enforce nowrap across buttons, chips, pills, and sidebar links."
                checked={strictTokensSwitch}
                onChange={(v) => {
                  setStrictTokensSwitch(v);
                  onNotify?.(`Single-Line Label Guard ${v ? "enabled" : "disabled"}`);
                }}
              />
              <BrixAccordion
                items={[
                  {
                    id: "acc-1",
                    title: "ContextView & FocusView Drawer Ergonomics",
                    badge: "Layout",
                    content: "Side drawers preserve parent canvas context while FocusView overlays isolate multi-step RFP creation, bid leveling, and 3D hall inspections."
                  },
                  {
                    id: "acc-2",
                    title: "PropertyList & Copy-on-Click Telemetry",
                    badge: "Data",
                    content: "Structured two-column metadata lists align tabular package codes, contract values, and one-click clipboard copy without visual clutter."
                  },
                  {
                    id: "acc-3",
                    title: "Accessible Switches, Banners & Chips",
                    badge: "A11y",
                    content: "Every switch exposes role='switch' and aria-checked, critical banners emit role='alert', and removable chips support keyboard focus."
                  }
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Complete 48-Component Taxonomy, 10 System Directories & Multi-System UX Benchmarks */}
      <DesignSystemsCatalog onNotify={onNotify} onNavigate={onNavigate} />
    </div>
  );
}


/* ============================================================================
   9. DECISION CONTEXT LEDGER & ACCOUNTABLE-PARTY BUYOUT / SUBMITTALS
   ============================================================================ */
const INITIAL_DECISIONS = [
  {
    id: "DEC-041",
    type: "Change Order",
    title: "Switchgear Seismic Zone D Bus Bracing Upgrade",
    accountable: "Brian Jess Ragaza (DesignOps Lead)",
    knownAtTime: "Geotech addendum rev 2 increased peak ground acceleration on Hall 4 pad; VoltaGrid Greenwood confirmed +$150k and 0d schedule impact if authorized before Dec 12.",
    impact: "+$150,000 · 0d float",
    status: "Approved",
    ts: "2026-12-08"
  },
  {
    id: "DEC-042",
    type: "Buyout",
    title: "Award PKG-204 MV Switchgear to CryoCore Systems",
    accountable: "M. Reyes (Lead Procurement)",
    knownAtTime: "CryoCore bid $4.61M with 34w guaranteed lead time vs VoltaGrid $4.82M at 42w. Full UL 1778 compliance verified with 2 FAT witness slots included.",
    impact: "-$210,000 · +8w faster",
    status: "Approved",
    ts: "2026-12-09"
  },
  {
    id: "DEC-043",
    type: "Submittal",
    title: "Aether Rev C Acoustic Attenuation Enclosure Sign-Off",
    accountable: "D. Patel (Mechanical EoR)",
    knownAtTime: "Property line noise limit requires 65 dBA at 100 ft. Rev C meets target without crane weight penalty on Roof Chiller Deck.",
    impact: "0d float · Compliant",
    status: "Pending Sign-Off",
    ts: "2026-12-10"
  }
];

export function DecisionContextView({ onNotify }) {
  const [decisions, setDecisions] = useState(() => loadModState("decisions", INITIAL_DECISIONS));
  const [typeFilter, setTypeFilter] = useState("All");
  const [draft, setDraft] = useState({ type: "Change Order", title: "", accountable: "Brian Jess Ragaza", knownAtTime: "", impact: "" });
  const [adding, setAdding] = useState(false);

  useEffect(() => { saveModState("decisions", decisions); }, [decisions]);

  const visible = decisions.filter((d) => typeFilter === "All" || d.type === typeFilter);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!draft.title.trim() || !draft.knownAtTime.trim()) return;
    const id = `DEC-${String(44 + decisions.length).padStart(3, "0")}`;
    setDecisions((prev) => [{
      id,
      type: draft.type,
      title: draft.title.trim(),
      accountable: draft.accountable.trim() || "Brian Jess Ragaza",
      knownAtTime: draft.knownAtTime.trim(),
      impact: draft.impact.trim() || "Logged",
      status: "Pending Sign-Off",
      ts: new Date().toISOString().slice(0, 10)
    }, ...prev]);
    setDraft({ type: "Change Order", title: "", accountable: "Brian Jess Ragaza", knownAtTime: "", impact: "" });
    setAdding(false);
    onNotify?.(`Recorded decision context ${id}`);
  };

  return (
    <section className="brix-card">
      <div className="brix-card__head">
        <div>
          <h2 className="brix-card__title">Decision Context Ledger &amp; Accountable-Party Buyout</h2>
          <p className="brix-card__sub">Capture why every change order, buyout, or submittal decision was made, what was known at the time, and who signed off.</p>
        </div>
        <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setAdding((v) => !v)}>
          + Record Decision Context
        </button>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {["All", "Change Order", "Buyout", "Submittal", "RFI"].map((t) => (
          <button key={t} type="button" className={`brix-btn brix-btn--sm ${typeFilter === t ? "brix-btn--primary" : "brix-btn--ghost"}`} onClick={() => setTypeFilter(t)}>
            {t}
          </button>
        ))}
      </div>

      {adding && (
        <form className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 10, borderColor: "var(--brix-accent)" }} onSubmit={handleAdd}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <select value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value })} style={{ minHeight: 36, padding: "0 10px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-panel)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}>
              <option>Change Order</option>
              <option>Buyout</option>
              <option>Submittal</option>
              <option>RFI</option>
            </select>
            <input type="text" required placeholder="Decision title..." value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} style={{ flex: "1 1 220px", minHeight: 36, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-panel)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }} />
            <input type="text" placeholder="Accountable Party" value={draft.accountable} onChange={(e) => setDraft({ ...draft, accountable: e.target.value })} style={{ flex: "1 1 160px", minHeight: 36, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-panel)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }} />
            <input type="text" placeholder="Cost / Schedule Impact" value={draft.impact} onChange={(e) => setDraft({ ...draft, impact: e.target.value })} style={{ flex: "1 1 140px", minHeight: 36, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-panel)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }} />
          </div>
          <textarea rows={2} required placeholder="What was known at the time & why this decision was made..." value={draft.knownAtTime} onChange={(e) => setDraft({ ...draft, knownAtTime: e.target.value })} style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-panel)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }} />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setAdding(false)}>Cancel</button>
            <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Save Decision Record</button>
          </div>
        </form>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {visible.map((d) => (
          <article key={d.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <strong>{d.id} · {d.title}</strong>
                <span className="brix-prov brix-prov--observed">{d.type}</span>
                <span className="brix-prov tabular">{d.impact}</span>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{d.ts}</span>
                {d.status === "Approved" ? (
                  <span className="brix-status brix-status--on-track">Approved</span>
                ) : (
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => {
                      setDecisions((prev) => prev.map((x) => x.id === d.id ? { ...x, status: "Approved" } : x));
                      onNotify?.(`Approved decision ${d.id} as Accountable Party`);
                    }}
                  >
                    Approve Sign-Off
                  </button>
                )}
              </div>
            </div>
            <div style={{ fontSize: 13, color: "var(--brix-muted)", lineHeight: 1.5 }}>
              <strong style={{ color: "var(--brix-ink)" }}>Context known at decision time:</strong> {d.knownAtTime}
            </div>
            <div style={{ fontSize: 12, color: "var(--brix-accent)", fontWeight: 600 }}>
              Accountable Party: {d.accountable}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
