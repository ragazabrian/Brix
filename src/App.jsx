/* Brix Platform · AI-Native Construction Supply Chain & Procurement OS
 * Obsidian Studio UI · BetterGov.PH Design System · Hugeicons
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowRight01Icon,
  Briefcase01Icon,
  Cancel01Icon,
  Chart01Icon,
  Clock01Icon,
  CloudIcon,
  File01Icon,
  Home01Icon,
  Layers01Icon,
  Moon02Icon,
  PauseIcon,
  PlayIcon,
  Plug01Icon,
  Search01Icon,
  SendIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  Sun01Icon,
  Tick02Icon,
  Video01Icon
} from "@hugeicons/core-free-icons";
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
  { id: "home", label: "Home", icon: Home01Icon },
  { id: "supply-chain", label: "Supply Chain", icon: Layers01Icon },
  { id: "vendor-logs", label: "Vendor Logs", icon: File01Icon },
  { id: "procure", label: "Procure", icon: Briefcase01Icon },
  { id: "meetings", label: "Meetings", icon: Video01Icon },
  { id: "analytics", label: "Analytics", icon: Chart01Icon },
  { id: "runs", label: "Brix AI", icon: SparklesIcon },
  { id: "integrations", label: "Connectors", icon: Plug01Icon }
];

function StatusBadge({ status }) {
  const map = {
    critical: { label: "Critical", cls: "brix-status--critical", icon: Alert02Icon },
    "at-risk": { label: "At Risk", cls: "brix-status--at-risk", icon: Clock01Icon },
    "on-track": { label: "On Track", cls: "brix-status--on-track", icon: Tick02Icon },
    pending: { label: "Pending", cls: "brix-status--pending", icon: Clock01Icon }
  };
  const item = map[status] || map.pending;
  return (
    <span className={`brix-status ${item.cls}`}>
      <HugeiconsIcon icon={item.icon} size={13} strokeWidth={1.9} />
      <span>{item.label}</span>
    </span>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("brix_theme");
      if (saved === "light" || saved === "dark") {
        document.documentElement.setAttribute("data-theme", saved);
        return saved;
      }
    } catch (e) { }
    return "dark";
  });
  const [projectId, setProjectId] = useState(PROJECTS[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");

  const [pdItems, setPdItems] = useState(INITIAL_PD_ITEMS);
  const [vendorChanges, setVendorChanges] = useState(VENDOR_LOG_CHANGES);
  const [runs, setRuns] = useState(INITIAL_RUNS);
  const [connectors, setConnectors] = useState(INITIAL_CONNECTORS);
  const [meetings, setMeetings] = useState(MEETINGS);

  const [briefPlaying, setBriefPlaying] = useState(false);
  const [changeFilter, setChangeFilter] = useState("platform");
  const [lookaheadMode, setLookaheadMode] = useState("onsite");
  const [quickPrompt, setQuickPrompt] = useState("");

  const [simItemId, setSimItemId] = useState("pd-101");
  const [simShiftDays, setSimShiftDays] = useState(0);
  const [selectedCell, setSelectedCell] = useState(null);
  const [inspectedWidget, setInspectedWidget] = useState(null);

  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState([
    {
      role: "ai",
      tag: "observed",
      text: "Ready on DFW 11.034. UPS Switchgear (OFCI-EL-014) slipped 15 days in Eaton Log v14 and is driving critical path. Want me to draft a recovery schedule request or compare Vertiv's 34-week slot?"
    }
  ]);

  const activeProject = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("brix_theme", next);
    } catch (e) { }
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
        text: `[Context: ${contextLabel} · ${activeProject.code}] Analyzed live P&D records (updated 14m ago). OFCI-EL-014 remains the primary -15d driver. Approve Eaton v14 in Vendor Logs or shift dates in Supply Chain Live Simulation.`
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
  const pendingDiffs = vendorChanges.filter((c) => c.status === "pending").length;

  return (
    <div className="brix-shell">
      {/* Strictly Icon-Only Left Rail (Hugeicons, No Text Labels) */}
      <aside className="brix-rail" aria-label="Brix primary navigation">
        <a
          href="#home"
          className="brix-brand"
          aria-label="Brix Home"
          onClick={(e) => {
            e.preventDefault();
            setPage("home");
          }}
        >
          <img src="./brix-logo.svg" alt="Brix" className="brix-brand__img" />
        </a>

        <nav className="brix-rail__nav">
          {NAV_ITEMS.map(({ id, label, icon }) => (
            <button
              key={id}
              type="button"
              className={`brix-rail__btn ${page === id ? "is-active" : ""}`}
              aria-label={label}
              data-tooltip={label}
              aria-current={page === id ? "page" : undefined}
              onClick={() => setPage(id)}
            >
              <HugeiconsIcon icon={icon} size={20} strokeWidth={1.75} />
            </button>
          ))}
        </nav>

        <div className="brix-rail__foot">
          <button
            type="button"
            className="brix-rail__btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            data-tooltip={theme === "dark" ? "Light Mode" : "Dark Mode"}
          >
            <HugeiconsIcon icon={theme === "dark" ? Sun01Icon : Moon02Icon} size={19} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className="brix-rail__btn brix-rail__avatar-btn"
            aria-label="Brian Jess Ragaza"
            data-tooltip="Brian Jess Ragaza"
            onClick={() => notify("Signed in as Brian Jess Ragaza · Workspace Owner")}
          >
            <img src="./profile-brian.jpg" alt="Brian Jess Ragaza" className="brix-rail__avatar" />
          </button>
        </div>
      </aside>

      {/* Main Obsidian Floating Canvas */}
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
              <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={1.8} />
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
              Invite
            </button>
            <button
              type="button"
              className="brix-btn brix-btn--primary"
              onClick={() => setAiOpen(true)}
            >
              <HugeiconsIcon icon={SparklesIcon} size={15} strokeWidth={1.8} />
              <span>Ask Brix AI</span>
            </button>
          </div>
        </header>

        <main className="brix-content">
          {/* ======================== 1. HOME (OBSIDIAN STUDIO COMMAND CENTER) ======================== */}
          {page === "home" && (
            <>
              {/* Hero Workspace Banner */}
              <section className="brix-hero-banner">
                <div>
                  <div className="brix-hero-banner__eyebrow">
                    BRIX WORKSPACE · {activeProject.code} ({activeProject.mw})
                  </div>
                  <h2 className="brix-hero-banner__title">Good to see you, Brian Jess Ragaza</h2>
                  <p className="brix-hero-banner__sub">
                    3 packages need attention this morning. UPS Switchgear (OFCI-EL-014) slipped 15 days in Eaton Log
                    v14 and is driving critical path on {activeProject.code}.
                  </p>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <button type="button" className="brix-btn brix-btn--white" onClick={() => setAiOpen(true)}>
                      <span>Ask the agent</span>
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 999,
                          background: "#111216",
                          color: "#ffffff",
                          display: "grid",
                          placeItems: "center"
                        }}
                      >
                        <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={2.2} />
                      </span>
                    </button>
                    <button
                      type="button"
                      className="brix-btn"
                      style={{ background: "rgba(255,255,255,0.16)", color: "#ffffff", borderColor: "rgba(255,255,255,0.24)" }}
                      onClick={() => setPage("vendor-logs")}
                    >
                      Review {pendingDiffs} Vendor Diffs
                    </button>
                  </div>
                </div>
                <div className="brix-hero-orb" aria-hidden="true">
                  <img src="./brix-logo.svg" alt="" />
                </div>
              </section>

              {/* 4 Compact Stat Tiles */}
              <div className="brix-grid-4">
                <button type="button" className="brix-stat-tile" onClick={() => setPage("supply-chain")}>
                  <span className="brix-stat-tile__icon">
                    <HugeiconsIcon icon={Layers01Icon} size={19} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{pdItems.length} active</div>
                    <strong style={{ fontSize: 14.5 }}>OFCI Packages</strong>
                  </div>
                </button>
                <button type="button" className="brix-stat-tile" onClick={() => setPage("vendor-logs")}>
                  <span className="brix-stat-tile__icon">
                    <HugeiconsIcon icon={File01Icon} size={19} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{pendingDiffs} open</div>
                    <strong style={{ fontSize: 14.5 }}>Vendor Log Diffs</strong>
                  </div>
                </button>
                <button type="button" className="brix-stat-tile" onClick={() => setPage("runs")}>
                  <span className="brix-stat-tile__icon">
                    <HugeiconsIcon icon={SparklesIcon} size={19} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{runs.length} running</div>
                    <strong style={{ fontSize: 14.5 }}>Brix AI Runs</strong>
                  </div>
                </button>
                <button type="button" className="brix-stat-tile" onClick={() => setPage("procure")}>
                  <span className="brix-stat-tile__icon">
                    <HugeiconsIcon icon={Briefcase01Icon} size={19} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>3 bidders</div>
                    <strong style={{ fontSize: 14.5 }}>Bid Leveling Matrix</strong>
                  </div>
                </button>
              </div>

              <div className="brix-grid-2">
                {/* Left Column */}
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {/* Audio Executive Summary */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <button
                          type="button"
                          className="brix-btn brix-btn--primary"
                          style={{ width: 44, height: 44, padding: 0 }}
                          aria-label={briefPlaying ? "Pause executive summary" : "Play executive summary"}
                          onClick={() => setBriefPlaying((p) => !p)}
                        >
                          <HugeiconsIcon icon={briefPlaying ? PauseIcon : PlayIcon} size={17} strokeWidth={2} />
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
                    <p style={{ margin: 0, fontSize: 14, color: "var(--brix-muted)" }}>
                      Eaton Greenwood reported a copper busbar sub-tier delay pushing OFCI-EL-014 to Jan 6. Schneider
                      4000A Busway finished 5 days early and is staged at the Irving hub. No rain forecast for 16 hours.
                    </p>
                  </section>

                  {/* Recent Changes */}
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
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {(changeFilter === "platform"
                        ? [
                            { title: "OFCI-EL-029 · Delivered to Irving Warehouse", meta: "1h ago · Procore Submittal #408", status: "on-track" },
                            { title: "PKG-204 · 3 vendor bids normalized in Reasoning Matrix", meta: "3h ago · Brix AI Run #412", status: "on-track" }
                          ]
                        : [
                            { title: "Eaton Factory Log v14 · Ship date pushed +15 days", meta: "14m ago · Outlook Ingestion", status: "critical" },
                            { title: "Trane Rev C · Acoustic deviation comment uploaded", meta: "2h ago · BuildingConnected", status: "at-risk" }
                          ]
                      ).map((ev) => (
                        <div key={ev.title} className="brix-inner-row">
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13.5 }}>{ev.title}</div>
                            <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{ev.meta}</div>
                          </div>
                          <StatusBadge status={ev.status} />
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Lookahead */}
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
                                  <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{item.name}</div>
                                </td>
                                <td className="tabular">{item.needBy}</td>
                                <td className="tabular" style={{ fontWeight: 600 }}>
                                  {item.floatDays > 0 ? `+${item.floatDays}d` : `${item.floatDays}d`}
                                </td>
                                <td><StatusBadge status={item.status} /></td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>

                {/* Right Column: Progress Ring + Velocity Bars + Weather + Quick Ask */}
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {/* Circular Progress Ring Card (Figma Playground Pattern) */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <div>
                        <h3 className="brix-card__title">OFCI Readiness</h3>
                        <p className="brix-card__sub">{activeProject.code} · Critical Packages</p>
                      </div>
                      <span className="brix-prov brix-prov--confirmed">72% ready</span>
                    </div>
                    <div className="brix-ring-wrap">
                      <svg width="124" height="124" viewBox="0 0 124 124" aria-label="72 percent OFCI readiness">
                        <circle cx="62" cy="62" r="50" fill="none" stroke="var(--brix-surface-2)" strokeWidth="10" />
                        <circle
                          cx="62"
                          cy="62"
                          r="50"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeDasharray="314"
                          strokeDashoffset="88"
                          transform="rotate(-90 62 62)"
                        />
                        <text x="62" y="60" textAnchor="middle" fill="var(--brix-ink)" fontSize="24" fontWeight="700">
                          72%
                        </text>
                        <text x="62" y="77" textAnchor="middle" fill="var(--brix-muted)" fontSize="11">
                          complete
                        </text>
                      </svg>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {[
                        { label: "Electrical", count: "9 / 12", pct: "75%", color: "#3b82f6" },
                        { label: "Mechanical", count: "6 / 8", pct: "75%", color: "#06b6d4" },
                        { label: "Generation", count: "4 / 6", pct: "66%", color: "#4ade80" }
                      ].map((row) => (
                        <div key={row.label}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}>
                            <span>{row.label}</span>
                            <span className="tabular" style={{ color: "var(--brix-muted)" }}>{row.count}</span>
                          </div>
                          <div className="brix-bar-track">
                            <div className="brix-bar-fill" style={{ width: row.pct, background: row.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Weekly Procurement Velocity Card */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <h3 className="brix-card__title">Weekly Submittal Velocity</h3>
                      <span className="brix-prov">Weekly</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                      <span className="brix-kpi-val tabular">18 pkgs</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--brix-track)" }}>+3 vs last wk</span>
                    </div>
                    <div className="brix-weekly-bars" aria-label="7-day submittal velocity">
                      {[42, 65, 50, 96, 58, 72, 34].map((h, i) => (
                        <div key={i} className={`brix-weekly-bar ${i === 3 ? "is-peak" : ""}`} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </section>

                  {/* Jobsite Weather & Embedded Ask Brix AI */}
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <div>
                        <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{activeProject.location}</div>
                        <h3 className="brix-card__title">Jobsite Weather · {activeProject.weather}</h3>
                      </div>
                      <HugeiconsIcon icon={CloudIcon} size={22} color="var(--brix-accent)" strokeWidth={1.75} />
                    </div>
                    <form
                      style={{ display: "flex", gap: 8 }}
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!quickPrompt.trim()) return;
                        handleSendAi(quickPrompt);
                        setQuickPrompt("");
                      }}
                    >
                      <input
                        type="text"
                        placeholder="Ask Brix AI about this site..."
                        value={quickPrompt}
                        onChange={(e) => setQuickPrompt(e.target.value)}
                        style={{
                          flex: 1,
                          minHeight: 38,
                          padding: "0 14px",
                          borderRadius: 999,
                          border: "1px solid var(--brix-border-strong)",
                          background: "var(--brix-surface-2)",
                          color: "var(--brix-ink)",
                          font: "inherit",
                          fontSize: 13
                        }}
                      />
                      <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm" aria-label="Send prompt">
                        <HugeiconsIcon icon={SendIcon} size={14} strokeWidth={1.9} />
                      </button>
                    </form>
                  </section>
                </div>
              </div>
            </>
          )}

          {/* ======================== 2. SUPPLY CHAIN (P&D LOG + LIVE SIMULATION) ======================== */}
          {page === "supply-chain" && (
            <>
              <section className="brix-sim-panel" aria-label="Live Schedule Simulation">
                <div className="brix-card__head">
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <HugeiconsIcon icon={SlidersHorizontalIcon} size={18} color="var(--brix-accent)" strokeWidth={1.8} />
                    <div>
                      <h2 className="brix-card__title">Live Schedule Simulation (Non-Destructive Sandbox)</h2>
                      <p className="brix-card__sub">
                        Drag lead-time shift on <strong>{simItem?.code}</strong> ({simItem?.name}) to preview P6 float before committing.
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
                  <div className="tabular" style={{ fontWeight: 700, fontSize: 13.5 }}>
                    Shift: {simShiftDays > 0 ? `+${simShiftDays}d` : `${simShiftDays}d`} · Projected Float:{" "}
                    {simulatedFloat > 0 ? `+${simulatedFloat}d` : `${simulatedFloat}d`}
                  </div>
                </div>
              </section>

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

          {/* ======================== 3. VENDOR LOGS ======================== */}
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
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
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
                      <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                        <strong>Float Impact:</strong> {ch.floatImpact} · <strong>Reason:</strong> {ch.reason}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      {ch.status === "pending" ? (
                        <>
                          <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => handleVendorDecision(ch.id, "approved")}>
                            <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.2} /> Approve Write-Back
                          </button>
                          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => handleVendorDecision(ch.id, "info")}>
                            Request Info
                          </button>
                          <button type="button" className="brix-btn brix-btn--danger brix-btn--sm" onClick={() => handleVendorDecision(ch.id, "declined")}>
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

          {/* ======================== 4. PROCURE ======================== */}
          {page === "procure" && (
            <section className="brix-card">
              <div className="brix-card__head">
                <div>
                  <h2 className="brix-card__title">Bid Leveling &amp; Spec Reasoning Matrix</h2>
                  <p className="brix-card__sub">{BID_MATRIX.packageTitle} · Click any cell to inspect source passage provenance.</p>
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
                              <div style={{ fontWeight: 600, fontSize: 13 }}>{cell.val}</div>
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
                    <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--brix-accent)" }}>
                      SOURCE PROVENANCE · {selectedCell.vendor} · {selectedCell.question}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{selectedCell.val}</div>
                    <div style={{ fontSize: 12.5, color: "var(--brix-muted)", marginTop: 2 }}>{selectedCell.source}</div>
                  </div>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setSelectedCell(null)}>
                    Close
                  </button>
                </div>
              )}
            </section>
          )}

          {/* ======================== 5. MEETINGS ======================== */}
          {page === "meetings" && (
            <section className="brix-card">
              {meetings.map((m) => (
                <div key={m.id} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div className="brix-card__head">
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-accent)" }}>{m.date} · {m.duration}</div>
                      <h2 className="brix-card__title">{m.title}</h2>
                    </div>
                    <StatusBadge status="on-track" />
                  </div>
                  <p style={{ margin: 0, color: "var(--brix-muted)" }}>{m.summary}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {m.actionItems.map((a) => (
                      <div key={a.id} className="brix-inner-row">
                        <div>
                          <strong>{a.idx} · {a.text}</strong>
                          <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>Owner: {a.owner} · Transcript {a.ts}</div>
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
              ))}
            </section>
          )}

          {/* ======================== 6. ANALYTICS ======================== */}
          {page === "analytics" && (
            <>
              <div className="brix-grid-4">
                {ANALYTICS_WIDGETS.map((w) => (
                  <article key={w.id} className="brix-card">
                    <div className="brix-card__head">
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--brix-muted)" }}>{w.title}</span>
                      <StatusBadge status={w.tone} />
                    </div>
                    <div className="brix-kpi-val tabular">{w.value}</div>
                    <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{w.unit} · {w.delta}</div>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setInspectedWidget(w)}>
                      <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={1.8} /> Ask Brix AI
                    </button>
                  </article>
                ))}
              </div>

              {inspectedWidget && (
                <section className="brix-card" style={{ borderColor: "var(--brix-accent)" }}>
                  <div className="brix-card__head">
                    <div>
                      <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--brix-accent)" }}>ONE QUERY ENGINE · ZERO DRIFT</div>
                      <h2 className="brix-card__title">{inspectedWidget.title}: {inspectedWidget.value}</h2>
                    </div>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setInspectedWidget(null)}>
                      Close
                    </button>
                  </div>
                  <div className="brix-grid-2">
                    <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                      <strong>How it is calculated (Definition)</strong>
                      <code style={{ fontFamily: "var(--font-code)", fontSize: 12, color: "var(--brix-accent)" }}>
                        {inspectedWidget.calculation}
                      </code>
                    </div>
                    <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                      <strong>What it is now (Execution)</strong>
                      <span style={{ fontSize: 13 }}>{inspectedWidget.currentBreakdown}</span>
                      <span className="brix-prov">{inspectedWidget.freshness}</span>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}

          {/* ======================== 7. BRIX AI RUNS ======================== */}
          {page === "runs" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {runs.map((run) => (
                <section key={run.id} className="brix-card">
                  <div className="brix-card__head">
                    <div>
                      <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>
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
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <strong style={{ fontSize: 13.5 }}>Execution Timeline</strong>
                      {run.steps.map((s, i) => (
                        <div key={i} className="brix-inner-row">
                          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                            <span className="brix-prov">{s.type}</span>
                            <span style={{ fontSize: 13 }}>{s.label}</span>
                          </div>
                          <span className="tabular" style={{ fontSize: 12, color: "var(--brix-muted)" }}>{s.time}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <strong style={{ fontSize: 13.5 }}>Append-Only Effect Log</strong>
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
                </section>
              ))}
            </div>
          )}

          {/* ======================== 8. CONNECTORS ======================== */}
          {page === "integrations" && (
            <div className="brix-grid-3">
              {connectors.map((conn) => (
                <article key={conn.id} className="brix-card">
                  <div className="brix-card__head">
                    <div>
                      <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{conn.category}</div>
                      <h2 className="brix-card__title">{conn.name}</h2>
                    </div>
                    <StatusBadge
                      status={conn.status === "connected" ? "on-track" : conn.status === "reconnect" ? "at-risk" : "pending"}
                    />
                  </div>
                  <p className="brix-card__sub">{conn.detail}</p>
                  <div style={{ fontSize: 12, fontFamily: "var(--font-code)", color: "var(--brix-muted)" }}>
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

      {/* Persistent Context-Aware Brix AI Drawer */}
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
                <div style={{ fontSize: 11, fontWeight: 600, color: "var(--brix-accent)" }}>
                  ACTIVE CONTEXT · {currentPageTitle.toUpperCase()} · {activeProject.code}
                </div>
                <strong style={{ fontSize: 15.5 }}>Brix AI Operator</strong>
              </div>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setAiOpen(false)} aria-label="Close">
                <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={2} />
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
                <HugeiconsIcon icon={SendIcon} size={15} strokeWidth={1.9} />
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
