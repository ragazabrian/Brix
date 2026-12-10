/* Brix Platform · AI-Native Construction Supply Chain & Procurement OS
 * Powered by BetterGov.PH Design System & UI Craft Review
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Bell,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  CircleDashed,
  Clock,
  CloudSun,
  FileSpreadsheet,
  GitBranch,
  Home,
  Layers,
  Moon,
  Pause,
  Play,
  Plug,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Video,
  X
} from "lucide-react";
import {
  ANALYTICS_WIDGETS,
  BID_MATRIX,
  INITIAL_CONNECTORS,
  INITIAL_PD_ITEMS,
  INITIAL_RUNS,
  MEETINGS,
  PROJECTS,
  VENDOR_LOG_CHANGES
} from "./data/brixData.js";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "supply-chain", label: "Supply Chain", icon: Layers },
  { id: "vendor-logs", label: "Vendor Logs", icon: FileSpreadsheet },
  { id: "procure", label: "Procure", icon: Briefcase },
  { id: "meetings", label: "Meetings", icon: Video },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "runs", label: "Brix AI", icon: Sparkles },
  { id: "integrations", label: "Connectors", icon: Plug }
];

function StatusBadge({ status }) {
  const map = {
    critical: { label: "Critical", cls: "brix-status--critical", Icon: AlertTriangle },
    "at-risk": { label: "At Risk", cls: "brix-status--at-risk", Icon: Clock },
    "on-track": { label: "On Track", cls: "brix-status--on-track", Icon: CheckCircle2 },
    pending: { label: "Pending", cls: "brix-status--pending", Icon: CircleDashed }
  };
  const item = map[status] || map.pending;
  const Icon = item.Icon;
  return (
    <span className={`brix-status ${item.cls}`}>
      <Icon size={13} aria-hidden="true" />
      <span>{item.label}</span>
    </span>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [theme, setTheme] = useState("light");
  const [projectId, setProjectId] = useState(PROJECTS[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");

  // Live domain state
  const [pdItems, setPdItems] = useState(INITIAL_PD_ITEMS);
  const [vendorChanges, setVendorChanges] = useState(VENDOR_LOG_CHANGES);
  const [runs, setRuns] = useState(INITIAL_RUNS);
  const [connectors, setConnectors] = useState(INITIAL_CONNECTORS);
  const [meetings, setMeetings] = useState(MEETINGS);

  // Home briefing controls
  const [briefPlaying, setBriefPlaying] = useState(false);
  const [changeFilter, setChangeFilter] = useState("platform");
  const [lookaheadMode, setLookaheadMode] = useState("onsite");
  const [rightTab, setRightTab] = useState("brief");
  const [quickPrompt, setQuickPrompt] = useState("");

  // Supply Chain Live Simulation (Krea-style date drag without committing)
  const [simItemId, setSimItemId] = useState("pd-101");
  const [simShiftDays, setSimShiftDays] = useState(0);

  // Procure Reasoning Matrix source inspector
  const [selectedCell, setSelectedCell] = useState(null);

  // Analytics Ask Brix AI drawer
  const [inspectedWidget, setInspectedWidget] = useState(null);

  // Persistent Talk to Brix AI drawer
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState([
    {
      role: "ai",
      tag: "observed",
      text: "Ready on DFW 11.034. UPS Switchgear (OFCI-EL-014) slipped 15 days in Eaton Log v14 and is driving critical path. Want me to draft a recovery schedule request or run a Vertiv parallel-slot scenario?"
    }
  ]);

  const activeProject = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const filteredPdItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pdItems.filter((item) => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.vendor.toLowerCase().includes(q) ||
        item.project.toLowerCase().includes(q)
      );
    });
  }, [pdItems, searchQuery]);

  const simItem = pdItems.find((i) => i.id === simItemId) || pdItems[0];
  const simulatedFloat = simItem ? simItem.floatDays - simShiftDays : 0;
  const simulatedStatus =
    simulatedFloat <= -10 ? "critical" : simulatedFloat < 0 ? "at-risk" : "on-track";

  const commitSimulation = () => {
    if (!simItem || simShiftDays === 0) return;
    setPdItems((prev) =>
      prev.map((it) =>
        it.id === simItem.id
          ? {
              ...it,
              floatDays: simulatedFloat,
              status: simulatedStatus,
              provenance: "user-confirmed",
              sourceNote: `Simulation committed (${simShiftDays > 0 ? `+${simShiftDays}` : simShiftDays}d shift) by B. Ragaza`
            }
          : it
      )
    );
    setSimShiftDays(0);
    notify(`Committed schedule update for ${simItem.code} to P&D Log`);
  };

  const handleVendorDecision = (changeId, decision) => {
    const target = vendorChanges.find((c) => c.id === changeId);
    setVendorChanges((prev) =>
      prev.map((c) => (c.id === changeId ? { ...c, status: decision } : c))
    );
    if (decision === "approved" && target) {
      setPdItems((prev) =>
        prev.map((it) =>
          it.id === target.pdId
            ? {
                ...it,
                deliveryDate: target.newVal,
                provenance: "user-confirmed",
                sourceNote: `Approved ${target.vendor} ${target.logVersion} write-back`
              }
            : it
        )
      );
      notify(`Approved ${target.itemCode}: P&D Master Log updated`);
    } else if (decision === "declined") {
      notify(`Declined ${target?.itemCode} change and logged note`);
    } else {
      notify(`Requested vendor clarification for ${target?.itemCode}`);
    }
  };

  const handleSendAi = (textOverride) => {
    const q = (textOverride ?? aiInput).trim();
    if (!q) return;
    const contextLabel = NAV_ITEMS.find((n) => n.id === page)?.label || "Home";
    setAiMessages((prev) => [
      ...prev,
      { role: "user", text: q },
      {
        role: "ai",
        tag: "source-derived",
        text: `[Context: ${contextLabel} · ${activeProject.code}] Analyzed live P&D records (updated 14m ago). OFCI-EL-014 remains the primary -15d driver. Approve Eaton v14 in Vendor Logs or shift dates in Supply Chain Live Simulation to test recovery.`
      }
    ]);
    setAiInput("");
    setAiOpen(true);
  };

  const approveRunStep = (runId) => {
    setRuns((prev) =>
      prev.map((r) =>
        r.id === runId
          ? {
              ...r,
              status: "running",
              statusLabel: "Completed",
              nextDecision: "All human approvals resolved",
              steps: r.steps.map((s) => ({ ...s, status: "done" })),
              effects: [
                ...r.effects,
                { ts: "Just now", action: "APPROVED pd_log.update(OFCI-EL-014)", outcome: "Committed · Audit logged" }
              ]
            }
          : r
      )
    );
    notify("Approval recorded in append-only Effect Log");
  };

  const toggleConnectorScope = (connId, scopeKey) => {
    setConnectors((prev) =>
      prev.map((c) =>
        c.id === connId
          ? { ...c, status: "connected", scopes: { ...c.scopes, [scopeKey]: !c.scopes[scopeKey] } }
          : c
      )
    );
    notify("Updated connector scope permissions");
  };

  const fileMeetingAction = (actionId) => {
    setMeetings((prev) =>
      prev.map((m) => ({
        ...m,
        actionItems: m.actionItems.map((a) => (a.id === actionId ? { ...a, filed: true } : a))
      }))
    );
    notify("Action item filed to P&D Master Log");
  };

  const currentPageTitle = NAV_ITEMS.find((n) => n.id === page)?.label || "Home";

  return (
    <div className="brix-shell">
      {/* Far-Left Studio Navigation Rail */}
      <aside className="brix-rail" aria-label="Brix primary navigation">
        <a
          href="#home"
          className="brix-brand"
          onClick={(e) => {
            e.preventDefault();
            setPage("home");
          }}
        >
          <span className="brix-brand__mark" aria-hidden="true">
            <img src="./brix-logo.svg" alt="" className="brix-brand__img" />
          </span>
          <span className="brix-brand__name">Brix</span>
        </a>

        <nav className="brix-rail__nav">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`brix-rail__btn ${page === id ? "is-active" : ""}`}
              aria-current={page === id ? "page" : undefined}
              onClick={() => setPage(id)}
            >
              <Icon size={19} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="brix-rail__foot">
          <button
            type="button"
            className="brix-rail__btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title="Toggle Light / Dark Theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            <span>{theme === "light" ? "Dark" : "Light"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Surface */}
      <div className="brix-main">
        <header className="brix-topbar">
          <div className="brix-topbar__left">
            <h1 className="brix-page-title">{currentPageTitle}</h1>
            <select
              className="brix-project-select"
              aria-label="Active project"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
            >
              {PROJECTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.code} · {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="brix-topbar__right">
            <label className="brix-search">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search packages, vendors, RFPs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </label>
            <button
              type="button"
              className="brix-btn brix-btn--ghost"
              onClick={() => notify("Team invite link copied to clipboard")}
            >
              Invite Team
            </button>
            <button
              type="button"
              className="brix-btn brix-btn--ai"
              onClick={() => setAiOpen(true)}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>Talk to Brix AI</span>
            </button>
          </div>
        </header>

        <main className="brix-content">
          {/* ======================== 1. HOME (EXECUTIVE BRIEFING) ======================== */}
          {page === "home" && (
            <>
              <section className="brix-briefing">
                <div>
                  <div className="brix-briefing__eyebrow">
                    Friday, December 11 · {activeProject.code} ({activeProject.mw})
                  </div>
                  <h2 className="brix-briefing__headline">
                    Welcome, Brian. 3 packages need attention this morning.
                  </h2>
                  <p className="brix-briefing__sub">
                    UPS Switchgear (OFCI-EL-014) slipped 15 days in Eaton Log v14 and is now driving critical path on{" "}
                    <strong>{activeProject.code}</strong>, alongside a pending Rev C acoustic submittal on Trane chillers.
                  </p>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary"
                    onClick={() => setPage("vendor-logs")}
                  >
                    Review 3 Vendor Diffs <ArrowUpRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost"
                    onClick={() => setPage("supply-chain")}
                  >
                    Open Live Simulation
                  </button>
                </div>
              </section>

              <div className="brix-grid-2">
                {/* Left Main Column */}
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {/* Audio Executive Summary */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <button
                          type="button"
                          className="brix-btn brix-btn--primary"
                          style={{ width: 48, height: 48, padding: 0 }}
                          aria-label={briefPlaying ? "Pause executive summary" : "Play executive summary"}
                          onClick={() => setBriefPlaying((p) => !p)}
                        >
                          {briefPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
                        </button>
                        <div>
                          <h3 className="brix-card__title">Executive Summary</h3>
                          <p className="brix-card__sub tabular">
                            {briefPlaying ? "Playing briefing · 0:11 / 0:28" : "Audio digest ready · 0:28 · Source-grounded"}
                          </p>
                        </div>
                      </div>
                      <span className="brix-prov brix-prov--observed">observed · 14m ago</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 14.5, color: "var(--brix-muted)" }}>
                      Eaton Greenwood reported a copper busbar sub-tier delay pushing OFCI-EL-014 to Jan 6. Schneider
                      4000A Busway finished 5 days early and is staged at the Irving hub. No rain is forecast at site
                      for the next 16 hours.
                    </p>
                  </section>

                  {/* Recent Changes Feed (Platform | External) */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <h3 className="brix-card__title">Recent Changes</h3>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          type="button"
                          className={`brix-btn brix-btn--sm ${changeFilter === "platform" ? "brix-btn--primary" : "brix-btn--ghost"}`}
                          onClick={() => setChangeFilter("platform")}
                        >
                          Platform
                        </button>
                        <button
                          type="button"
                          className={`brix-btn brix-btn--sm ${changeFilter === "external" ? "brix-btn--primary" : "brix-btn--ghost"}`}
                          onClick={() => setChangeFilter("external")}
                        >
                          External
                        </button>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {(changeFilter === "platform"
                        ? [
                            { title: "OFCI-EL-029 · Delivered to Irving Warehouse", meta: "1 hour ago · Procore Submittal #408", status: "on-track" },
                            { title: "PKG-204 · 3 vendor bids normalized in Reasoning Matrix", meta: "3 hours ago · Brix AI Run #412", status: "on-track" }
                          ]
                        : [
                            { title: "Eaton Factory Log v14 · Ship date pushed +15 days", meta: "14 mins ago · Outlook Ingestion", status: "critical" },
                            { title: "Trane Rev C · Acoustic deviation comment uploaded", meta: "2 hours ago · BuildingConnected", status: "at-risk" }
                          ]
                      ).map((ev) => (
                        <div key={ev.title} className="brix-inner-row">
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{ev.title}</div>
                            <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{ev.meta}</div>
                          </div>
                          <StatusBadge status={ev.status} />
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Lookahead Table (On Site Only | Submittals) */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <h3 className="brix-card__title">Lookahead</h3>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          type="button"
                          className={`brix-btn brix-btn--sm ${lookaheadMode === "onsite" ? "brix-btn--primary" : "brix-btn--ghost"}`}
                          onClick={() => setLookaheadMode("onsite")}
                        >
                          On Site Only
                        </button>
                        <button
                          type="button"
                          className={`brix-btn brix-btn--sm ${lookaheadMode === "submittals" ? "brix-btn--primary" : "brix-btn--ghost"}`}
                          onClick={() => setLookaheadMode("submittals")}
                        >
                          Submittals
                        </button>
                      </div>
                    </div>
                    <div className="brix-table-wrap">
                      <table className="brix-table">
                        <thead>
                          <tr>
                            <th>Package</th>
                            <th>Stage</th>
                            <th>Need-By</th>
                            <th>Float</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pdItems
                            .filter((i) =>
                              lookaheadMode === "onsite"
                                ? i.stage.includes("Warehouse") || i.stage.includes("Transit") || i.status === "critical"
                                : i.stage.includes("Submittal") || i.stage.includes("FAT")
                            )
                            .map((item) => (
                              <tr key={item.id}>
                                <td>
                                  <strong>{item.code}</strong>
                                  <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{item.name}</div>
                                </td>
                                <td>{item.stage}</td>
                                <td className="tabular">{item.needBy}</td>
                                <td className="tabular" style={{ fontWeight: 600 }}>
                                  {item.floatDays > 0 ? `+${item.floatDays}d` : `${item.floatDays}d`}
                                </td>
                                <td>
                                  <StatusBadge status={item.status} />
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>

                {/* Right Contextual Rail */}
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {/* Jobsite Weather Card */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-muted)" }}>{activeProject.location}</div>
                        <h3 className="brix-card__title">Jobsite Weather</h3>
                      </div>
                      <CloudSun size={24} color="var(--brix-accent)" aria-hidden="true" />
                    </div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                      <span className="brix-kpi-val tabular">{activeProject.weather.split("·")[0]}</span>
                      <span style={{ fontSize: 13.5, color: "var(--brix-muted)" }}>
                        No rain expected for next 16 hours · Crane ops clear
                      </span>
                    </div>
                    <div className="brix-grid-3">
                      {[
                        { hr: "1:00 PM", temp: "68°F" },
                        { hr: "2:00 PM", temp: "70°F" },
                        { hr: "3:00 PM", temp: "69°F" }
                      ].map((slot) => (
                        <div key={slot.hr} className="brix-inner-row" style={{ flexDirection: "column", gap: 2, padding: 10 }}>
                          <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{slot.hr}</span>
                          <strong className="tabular">{slot.temp}</strong>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Brief / Adjustments + To-do Stack with Embedded Ask Brix AI */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <h3 className="brix-card__title">Action Queue</h3>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          type="button"
                          className={`brix-btn brix-btn--sm ${rightTab === "brief" ? "brix-btn--primary" : "brix-btn--ghost"}`}
                          onClick={() => setRightTab("brief")}
                        >
                          Brief
                        </button>
                        <button
                          type="button"
                          className={`brix-btn brix-btn--sm ${rightTab === "adjustments" ? "brix-btn--primary" : "brix-btn--ghost"}`}
                          onClick={() => setRightTab("adjustments")}
                        >
                          Adjustments
                        </button>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {(rightTab === "brief"
                        ? [
                            { title: "UPS Switchgear FAT: vendor slipped 15 days", action: () => setPage("vendor-logs"), cta: "Review" },
                            { title: "Trane Rev C Submittal: acoustic sign-off due", action: () => setPage("supply-chain"), cta: "Inspect" },
                            { title: "Brix AI Run #409: waiting on human approval", action: () => setPage("runs"), cta: "Approve" }
                          ]
                        : [
                            { title: "Pull Schneider 4000A Busway receipt forward 5 days", action: () => setPage("vendor-logs"), cta: "Apply" },
                            { title: "Compare Vertiv 34-week slot vs Eaton 42-week slot", action: () => setPage("procure"), cta: "Matrix" }
                          ]
                      ).map((todo) => (
                        <div key={todo.title} className="brix-inner-row">
                          <span style={{ fontSize: 13.5, fontWeight: 500 }}>{todo.title}</span>
                          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={todo.action}>
                            {todo.cta}
                          </button>
                        </div>
                      ))}
                    </div>

                    <form
                      style={{ display: "flex", gap: 8, marginTop: 4 }}
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!quickPrompt.trim()) return;
                        handleSendAi(quickPrompt);
                        setQuickPrompt("");
                      }}
                    >
                      <input
                        type="text"
                        placeholder="Ask Brix AI anything about this project..."
                        value={quickPrompt}
                        onChange={(e) => setQuickPrompt(e.target.value)}
                        style={{
                          flex: 1,
                          minHeight: 40,
                          padding: "0 14px",
                          borderRadius: 999,
                          border: "1.5px solid var(--brix-border-strong)",
                          background: "var(--brix-surface-2)",
                          color: "var(--brix-ink)",
                          font: "inherit",
                          fontSize: 13.5
                        }}
                      />
                      <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm" aria-label="Send to Brix AI">
                        <Send size={14} />
                      </button>
                    </form>
                  </section>

                  {/* Active Brix AI Runs Strip */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <h3 className="brix-card__title">Active Brix AI Runs</h3>
                      <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setPage("runs")}>
                        All Runs
                      </button>
                    </div>
                    {runs.map((run) => (
                      <div key={run.id} className="brix-inner-row">
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13.5 }}>{run.name}</div>
                          <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{run.nextDecision}</div>
                        </div>
                        <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setPage("runs")}>
                          {run.statusLabel}
                        </button>
                      </div>
                    ))}
                  </section>
                </div>
              </div>
            </>
          )}

          {/* ======================== 2. SUPPLY CHAIN (P&D LOG + LIVE SIMULATION) ======================== */}
          {page === "supply-chain" && (
            <>
              {/* Signature Live Simulation Bar */}
              <section className="brix-sim-panel" aria-label="Live Schedule Simulation">
                <div className="brix-card__head">
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <SlidersHorizontal size={18} color="var(--brix-accent)" />
                    <div>
                      <h2 className="brix-card__title">Live Schedule Simulation (Non-Destructive Sandbox)</h2>
                      <p className="brix-card__sub">
                        Drag lead-time shift on <strong>{simItem?.code}</strong> ({simItem?.name}) to preview downstream P6 float before committing.
                      </p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <StatusBadge status={simulatedStatus} />
                    <button
                      type="button"
                      className="brix-btn brix-btn--primary brix-btn--sm"
                      disabled={simShiftDays === 0}
                      onClick={commitSimulation}
                    >
                      Commit via Approval
                    </button>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: 16, alignItems: "center" }}>
                  <input
                    type="range"
                    min={-20}
                    max={20}
                    value={simShiftDays}
                    aria-label="Simulate delivery date shift in days"
                    onChange={(e) => setSimShiftDays(Number(e.target.value))}
                  />
                  <div className="tabular" style={{ fontWeight: 700, fontSize: 14 }}>
                    Shift: {simShiftDays > 0 ? `+${simShiftDays}d` : `${simShiftDays}d`} · Projected Float:{" "}
                    {simulatedFloat > 0 ? `+${simulatedFloat}d` : `${simulatedFloat}d`}
                  </div>
                </div>
              </section>

              {/* Master P&D Table */}
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Master Procurement &amp; Delivery Log (P&amp;D)</h2>
                    <p className="brix-card__sub">System of record across OFCI equipment, submittals, warehouse receiving, and last-mile delivery.</p>
                  </div>
                  <span className="brix-prov brix-prov--observed">{filteredPdItems.length} packages</span>
                </div>
                <div className="brix-table-wrap">
                  <table className="brix-table">
                    <thead>
                      <tr>
                        <th>Code &amp; Equipment</th>
                        <th>Vendor</th>
                        <th>Need-By</th>
                        <th>Projected</th>
                        <th>Float</th>
                        <th>Provenance</th>
                        <th>Status</th>
                        <th>Simulate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPdItems.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <strong>{item.code}</strong>
                            <div style={{ fontSize: 13 }}>{item.name}</div>
                            <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{item.project} · {item.value}</div>
                          </td>
                          <td>
                            <div>{item.vendor}</div>
                            <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>Owner: {item.owner}</div>
                          </td>
                          <td className="tabular">{item.needBy}</td>
                          <td className="tabular">{item.deliveryDate}</td>
                          <td className="tabular" style={{ fontWeight: 700 }}>
                            {item.floatDays > 0 ? `+${item.floatDays}d` : `${item.floatDays}d`}
                          </td>
                          <td>
                            <span className={`brix-prov brix-prov--${item.provenance}`}>{item.provenance}</span>
                            <div style={{ fontSize: 11.5, color: "var(--brix-muted)", marginTop: 3 }}>{item.sourceNote}</div>
                          </td>
                          <td><StatusBadge status={item.status} /></td>
                          <td>
                            <button
                              type="button"
                              className={`brix-btn brix-btn--sm ${simItemId === item.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
                              onClick={() => {
                                setSimItemId(item.id);
                                setSimShiftDays(0);
                              }}
                            >
                              {simItemId === item.id ? "Active" : "Test"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {/* ======================== 3. VENDOR LOGS (CHANGE REVIEW) ======================== */}
          {page === "vendor-logs" && (
            <section className="brix-card">
              <div className="brix-card__head">
                <div>
                  <h2 className="brix-card__title">Vendor Log Change Review (Version N vs N-1)</h2>
                  <p className="brix-card__sub">
                    Showing changed rows only with highlighted cell diffs and P6 float impact. Approving writes directly back to the P&amp;D Master Log.
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {vendorChanges.map((ch) => (
                  <div key={ch.id} className="brix-inner-row" style={{ flexWrap: "wrap", alignItems: "flex-start" }}>
                    <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: 6 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                        <strong>{ch.itemCode} · {ch.itemName}</strong>
                        <span className="brix-prov brix-prov--observed">{ch.vendor} · {ch.logVersion}</span>
                      </div>
                      <div style={{ fontSize: 13.5 }}>
                        <span style={{ color: "var(--brix-muted)" }}>{ch.field}: </span>
                        <span className="brix-diff-old">{ch.oldVal}</span>
                        <span className="brix-diff-new">{ch.newVal}</span>
                      </div>
                      <div style={{ fontSize: 13, color: "var(--brix-muted)" }}>
                        <strong>Float Impact:</strong> {ch.floatImpact} · <strong>Reason:</strong> {ch.reason}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      {ch.status === "pending" ? (
                        <>
                          <button
                            type="button"
                            className="brix-btn brix-btn--primary brix-btn--sm"
                            onClick={() => handleVendorDecision(ch.id, "approved")}
                          >
                            <Check size={14} /> Approve Write-Back
                          </button>
                          <button
                            type="button"
                            className="brix-btn brix-btn--ghost brix-btn--sm"
                            onClick={() => handleVendorDecision(ch.id, "info")}
                          >
                            Request Info
                          </button>
                          <button
                            type="button"
                            className="brix-btn brix-btn--danger brix-btn--sm"
                            onClick={() => handleVendorDecision(ch.id, "declined")}
                          >
                            Decline
                          </button>
                        </>
                      ) : (
                        <StatusBadge status={ch.status === "approved" ? "on-track" : ch.status === "declined" ? "critical" : "pending"} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ======================== 4. PROCURE (BID LEVELING REASONING MATRIX) ======================== */}
          {page === "procure" && (
            <>
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Bid Leveling &amp; Spec Reasoning Matrix</h2>
                    <p className="brix-card__sub">{BID_MATRIX.packageTitle} · Click any cell to inspect exact source passage provenance.</p>
                  </div>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => notify("Generated Recommendation to Award (PDF + PPTX) for Vertiv Critical Power")}
                  >
                    Export Recommendation to Award
                  </button>
                </div>

                <div className="brix-table-wrap">
                  <table className="brix-table">
                    <thead>
                      <tr>
                        <th>Vendor &amp; Score</th>
                        {BID_MATRIX.questions.map((q) => (
                          <th key={q}>{q}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {BID_MATRIX.vendors.map((v) => (
                        <tr key={v.name}>
                          <td>
                            <strong>{v.name}</strong>
                            <div style={{ display: "flex", gap: 6, marginTop: 4, alignItems: "center" }}>
                              <span className="brix-prov brix-prov--confirmed">{v.score}</span>
                              {v.recommended && <StatusBadge status="on-track" />}
                            </div>
                          </td>
                          {v.cells.map((cell, idx) => (
                            <td key={idx}>
                              <button
                                type="button"
                                onClick={() => setSelectedCell({ vendor: v.name, question: BID_MATRIX.questions[idx], ...cell })}
                                style={{
                                  textAlign: "left",
                                  background: "transparent",
                                  border: "1px solid var(--brix-border)",
                                  borderRadius: 10,
                                  padding: "8px 10px",
                                  width: "100%",
                                  cursor: "pointer",
                                  color: "var(--brix-ink)",
                                  font: "inherit"
                                }}
                              >
                                <div style={{ fontWeight: 600, fontSize: 13.5 }}>{cell.val}</div>
                                <span className={`brix-prov brix-prov--${cell.tag}`} style={{ marginTop: 4 }}>{cell.tag}</span>
                              </button>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {selectedCell && (
                  <div className="brix-inner-row" style={{ borderColor: "var(--brix-accent)" }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-accent)" }}>
                        SOURCE PROVENANCE · {selectedCell.vendor} · {selectedCell.question}
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{selectedCell.val}</div>
                      <div style={{ fontSize: 13, color: "var(--brix-muted)", marginTop: 2 }}>{selectedCell.source}</div>
                    </div>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setSelectedCell(null)}>
                      Close
                    </button>
                  </div>
                )}
              </section>
            </>
          )}

          {/* ======================== 5. MEETINGS (LIVE NOTETAKER) ======================== */}
          {page === "meetings" && (
            <section className="brix-card">
              {meetings.map((m) => (
                <div key={m.id} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div className="brix-card__head">
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-accent)" }}>{m.date} · {m.duration}</div>
                      <h2 className="brix-card__title">{m.title}</h2>
                    </div>
                    <StatusBadge status="on-track" />
                  </div>
                  <p style={{ margin: 0, color: "var(--brix-muted)" }}>{m.summary}</p>

                  <div>
                    <h3 className="brix-card__title" style={{ marginBottom: 10 }}>Read-Back Action Items</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {m.actionItems.map((a) => (
                        <div key={a.id} className="brix-inner-row">
                          <div>
                            <strong>{a.idx} · {a.text}</strong>
                            <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>Owner: {a.owner} · Transcript {a.ts}</div>
                          </div>
                          {a.filed ? (
                            <StatusBadge status="on-track" />
                          ) : (
                            <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => fileMeetingAction(a.id)}>
                              File to P&amp;D Log
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="brix-card__title" style={{ marginBottom: 10 }}>Timestamped Transcript</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {m.transcript.map((t) => (
                        <div key={t.ts} className="brix-inner-row" style={{ alignItems: "flex-start" }}>
                          <span className="brix-prov tabular">{t.ts}</span>
                          <div style={{ flex: 1, fontSize: 13.5 }}>
                            <strong>{t.speaker}:</strong> {t.line}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* ======================== 6. ANALYTICS (CUSTOM DASHBOARDS + ASK BRIX AI) ======================== */}
          {page === "analytics" && (
            <>
              <div className="brix-grid-4">
                {ANALYTICS_WIDGETS.map((w) => (
                  <article key={w.id} className="brix-card">
                    <div className="brix-card__head">
                      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--brix-muted)" }}>{w.title}</span>
                      <StatusBadge status={w.tone} />
                    </div>
                    <div className="brix-kpi-val tabular">{w.value}</div>
                    <div style={{ fontSize: 13, color: "var(--brix-muted)" }}>{w.unit} · {w.delta}</div>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={() => setInspectedWidget(w)}
                    >
                      <Sparkles size={13} /> Ask Brix AI
                    </button>
                  </article>
                ))}
              </div>

              {inspectedWidget && (
                <section className="brix-card" style={{ borderColor: "var(--brix-accent)" }}>
                  <div className="brix-card__head">
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-accent)" }}>ONE QUERY ENGINE · ZERO DRIFT</div>
                      <h2 className="brix-card__title">{inspectedWidget.title}: {inspectedWidget.value}</h2>
                    </div>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setInspectedWidget(null)}>
                      Close
                    </button>
                  </div>
                  <div className="brix-grid-2">
                    <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                      <strong>How it is calculated (Definition)</strong>
                      <code style={{ fontFamily: "var(--font-code)", fontSize: 12.5, color: "var(--brix-accent)" }}>
                        {inspectedWidget.calculation}
                      </code>
                    </div>
                    <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                      <strong>What it is now (Execution)</strong>
                      <span style={{ fontSize: 13.5 }}>{inspectedWidget.currentBreakdown}</span>
                      <span className="brix-prov">{inspectedWidget.freshness}</span>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}

          {/* ======================== 7. BRIX AI RUNS (DURABLE OPERATOR BOARD) ======================== */}
          {page === "runs" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {runs.map((run) => (
                <section key={run.id} className="brix-card">
                  <div className="brix-card__head">
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-muted)" }}>
                        Owner: {run.owner} · Started {run.started} · {run.expected}
                      </div>
                      <h2 className="brix-card__title">{run.name}</h2>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <StatusBadge status={run.status === "waiting" ? "at-risk" : "on-track"} />
                      {run.status === "waiting" && (
                        <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => approveRunStep(run.id)}>
                          Approve &amp; Resume
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="brix-grid-2">
                    <div>
                      <h3 className="brix-card__title" style={{ marginBottom: 10 }}>Execution Timeline</h3>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {run.steps.map((s, i) => (
                          <div key={i} className="brix-inner-row">
                            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                              <span className="brix-prov">{s.type}</span>
                              <span style={{ fontSize: 13.5, fontWeight: 500 }}>{s.label}</span>
                            </div>
                            <span className="tabular" style={{ fontSize: 12, color: "var(--brix-muted)" }}>{s.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="brix-card__title" style={{ marginBottom: 10 }}>Append-Only Effect Log</h3>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {run.effects.map((ef, i) => (
                          <div key={i} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", fontSize: 12 }}>
                              <code style={{ fontFamily: "var(--font-code)" }}>{ef.action}</code>
                              <span className="tabular" style={{ color: "var(--brix-muted)" }}>{ef.ts}</span>
                            </div>
                            <span className="brix-prov brix-prov--observed">{ef.outcome}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* ======================== 8. INTEGRATIONS HUB ======================== */}
          {page === "integrations" && (
            <div className="brix-grid-3">
              {connectors.map((conn) => (
                <article key={conn.id} className="brix-card">
                  <div className="brix-card__head">
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-muted)" }}>{conn.category}</div>
                      <h2 className="brix-card__title">{conn.name}</h2>
                    </div>
                    <StatusBadge
                      status={
                        conn.status === "connected" ? "on-track" : conn.status === "reconnect" ? "at-risk" : "pending"
                      }
                    />
                  </div>
                  <p className="brix-card__sub">{conn.detail}</p>
                  <div style={{ fontSize: 12.5, fontFamily: "var(--font-code)", color: "var(--brix-muted)" }}>
                    Account: {conn.account}
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: "auto", paddingTop: 8 }}>
                    <button
                      type="button"
                      className={`brix-btn brix-btn--sm ${conn.scopes.read ? "brix-btn--primary" : "brix-btn--ghost"}`}
                      onClick={() => toggleConnectorScope(conn.id, "read")}
                    >
                      Read: {conn.scopes.read ? "On" : "Off"}
                    </button>
                    <button
                      type="button"
                      className={`brix-btn brix-btn--sm ${conn.scopes.write ? "brix-btn--primary" : "brix-btn--ghost"}`}
                      onClick={() => toggleConnectorScope(conn.id, "write")}
                    >
                      Write: {conn.scopes.write ? "On" : "Off"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Persistent Context-Aware "Talk to Brix AI" Slide-Over Drawer */}
      {aiOpen && (
        <div
          className="brix-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Talk to Brix AI"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAiOpen(false);
          }}
        >
          <div className="brix-drawer">
            <div className="brix-drawer__head">
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--brix-accent)" }}>
                  ACTIVE CONTEXT · {currentPageTitle.toUpperCase()} · {activeProject.code}
                </div>
                <strong style={{ fontSize: 16 }}>Brix AI Operator</strong>
              </div>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => setAiOpen(false)}
                aria-label="Close Brix AI drawer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="brix-drawer__body">
              {aiMessages.map((m, i) => (
                <div key={i} className={`brix-msg ${m.role === "ai" ? "brix-msg--ai" : "brix-msg--user"}`}>
                  {m.tag && (
                    <div style={{ marginBottom: 6 }}>
                      <span className={`brix-prov brix-prov--${m.tag}`}>{m.tag}</span>
                    </div>
                  )}
                  <div>{m.text}</div>
                </div>
              ))}
            </div>

            <form
              className="brix-drawer__foot"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendAi();
              }}
            >
              <input
                type="text"
                placeholder="Ask Brix AI or delegate a run..."
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
              />
              <button type="submit" className="brix-btn brix-btn--primary" aria-label="Send message">
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className="brix-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
