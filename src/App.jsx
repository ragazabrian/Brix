/* Brix Platform · AI-Native Construction Supply Chain & Procurement OS
 * Obsidian Studio UI · BetterGov.PH Design System · Hugeicons · 1,000-Package Catalog
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Briefcase01Icon,
  Cancel01Icon,
  Chart01Icon,
  Clock01Icon,
  CloudIcon,
  Database01Icon,
  DeliveryTruck01Icon,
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
  DISCIPLINE_CATEGORIES,
  INITIAL_CONNECTORS,
  INITIAL_PD_ITEMS,
  INITIAL_RUNS,
  LAST_MILE_DELIVERIES,
  LEAD_TIME_INDEX,
  MEETINGS,
  OCP_KNOWLEDGE_SPECS,
  PROJECTS,
  VENDOR_LOG_CHANGES
} from "./data/brixData.js";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home01Icon },
  { id: "supply-chain", label: "Supply Chain (1,000)", icon: Layers01Icon },
  { id: "vendor-logs", label: "Vendor Logs", icon: File01Icon },
  { id: "last-mile", label: "Last-Mile Delivery", icon: DeliveryTruck01Icon },
  { id: "procure", label: "Procure", icon: Briefcase01Icon },
  { id: "knowledge", label: "Lead Time & OCP Graph", icon: Database01Icon },
  { id: "meetings", label: "Meetings", icon: Video01Icon },
  { id: "analytics", label: "Analytics", icon: Chart01Icon },
  { id: "runs", label: "Brix AI", icon: SparklesIcon },
  { id: "integrations", label: "Connectors", icon: Plug01Icon }
];

const PAGE_SIZE = 25;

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
  const [projectId, setProjectId] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");

  // Live domain state
  const [pdItems, setPdItems] = useState(INITIAL_PD_ITEMS);
  const [vendorChanges, setVendorChanges] = useState(VENDOR_LOG_CHANGES);
  const [deliveries, setDeliveries] = useState(LAST_MILE_DELIVERIES);
  const [runs, setRuns] = useState(INITIAL_RUNS);
  const [connectors, setConnectors] = useState(INITIAL_CONNECTORS);
  const [meetings, setMeetings] = useState(MEETINGS);

  // Supply Chain filters & pagination (1,000 records)
  const [disciplineFilter, setDisciplineFilter] = useState("All Disciplines");
  const [statusFilter, setStatusFilter] = useState("all");
  const [pdPage, setPdPage] = useState(1);

  // Home briefing controls
  const [briefPlaying, setBriefPlaying] = useState(false);
  const [changeFilter, setChangeFilter] = useState("platform");
  const [lookaheadMode, setLookaheadMode] = useState("onsite");
  const [quickPrompt, setQuickPrompt] = useState("");

  // Live Simulation
  const [simItemId, setSimItemId] = useState("pd-0001");
  const [simShiftDays, setSimShiftDays] = useState(0);
  const [selectedCell, setSelectedCell] = useState(null);
  const [inspectedWidget, setInspectedWidget] = useState(null);

  // Brix AI Drawer
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState([
    {
      role: "ai",
      tag: "observed",
      text: "Indexed 1,000 OFCI packages across 6 hyperscale campuses. UPS Switchgear (OFCI-EL-0001) slipped 15 days in Eaton Log v14 and is driving critical path on DFW 11.034."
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
    const projCode = projectId === "all" ? null : PROJECTS.find((p) => p.id === projectId)?.code;
    return pdItems.filter((item) => {
      if (projCode && item.project !== projCode) return false;
      if (disciplineFilter !== "All Disciplines" && item.category !== disciplineFilter) return false;
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.spec.toLowerCase().includes(q) ||
        item.csi.toLowerCase().includes(q) ||
        item.vendor.toLowerCase().includes(q) ||
        item.project.toLowerCase().includes(q)
      );
    });
  }, [pdItems, projectId, disciplineFilter, statusFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPdItems.length / PAGE_SIZE));
  const safePage = Math.min(pdPage, totalPages);
  const visiblePdItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredPdItems.slice(start, start + PAGE_SIZE);
  }, [filteredPdItems, safePage]);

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

  const resolveGateConflict = (id) => {
    setDeliveries((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: "on-track", conflict: null, slot: "11:30 – 13:00 CST (Re-slotted)" } : d
      )
    );
    notify("Gate conflict resolved and carrier notified via Brix SMS");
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
        text: `[Context: ${contextLabel} · ${filteredPdItems.length.toLocaleString()} matching packages] OFCI-EL-0001 remains the primary -15d driver. Approve Eaton v14 in Vendor Logs or test recovery in Supply Chain Live Simulation.`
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
                { ts: "Just now", action: "APPROVED pd_log.update(OFCI-EL-0001)", outcome: "Committed · Audit logged" }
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
  const criticalCount = pdItems.filter((i) => i.status === "critical").length;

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
            <div className="brix-select-wrap">
              <select
                className="brix-project-select"
                aria-label="Active project"
                value={projectId}
                onChange={(e) => {
                  setProjectId(e.target.value);
                  setPdPage(1);
                }}
              >
                <option value="all">All 6 Campuses (1,000 OFCI Packages)</option>
                {PROJECTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} · {p.name}
                  </option>
                ))}
              </select>
              <span className="brix-select-wrap__icon" aria-hidden="true">
                <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} />
              </span>
            </div>
          </div>

          <div className="brix-topbar__right">
            <label className="brix-search">
              <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={1.8} />
              <input
                type="search"
                placeholder="Search 1,000 packages, CSI, OEM..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPdPage(1);
                }}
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
              <section className="brix-hero-banner">
                <div>
                  <div className="brix-hero-banner__eyebrow">
                    BRIX WORKSPACE · {projectId === "all" ? "6 HYPERSCALE CAMPUSES (314 MW)" : `${activeProject.code} (${activeProject.mw})`}
                  </div>
                  <h2 className="brix-hero-banner__title">Good to see you, Brian Jess Ragaza</h2>
                  <p className="brix-hero-banner__sub">
                    {criticalCount} critical packages flagged across 1,000 tracked OFCI records. UPS Switchgear
                    (OFCI-EL-0001) slipped 15 days in Eaton Log v14 and is driving critical path on DFW 11.034.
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
                      onClick={() => setPage("supply-chain")}
                    >
                      Browse 1,000 Packages
                    </button>
                  </div>
                </div>
                <div className="brix-hero-orb" aria-hidden="true">
                  <img src="./brix-logo.svg" alt="" />
                </div>
              </section>

              {/* 4 Bare-Icon Enlarged Stat Tiles (Zero Icon Boxes) */}
              <div className="brix-grid-4">
                <button type="button" className="brix-stat-tile" onClick={() => setPage("supply-chain")}>
                  <span className="brix-stat-tile__icon">
                    <HugeiconsIcon icon={Layers01Icon} size={28} strokeWidth={1.7} />
                  </span>
                  <div>
                    <div className="tabular" style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>1,000 active</div>
                    <strong style={{ fontSize: 15 }}>OFCI Packages</strong>
                  </div>
                </button>
                <button type="button" className="brix-stat-tile" onClick={() => setPage("vendor-logs")}>
                  <span className="brix-stat-tile__icon">
                    <HugeiconsIcon icon={File01Icon} size={28} strokeWidth={1.7} />
                  </span>
                  <div>
                    <div className="tabular" style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{pendingDiffs} open</div>
                    <strong style={{ fontSize: 15 }}>Vendor Log Diffs</strong>
                  </div>
                </button>
                <button type="button" className="brix-stat-tile" onClick={() => setPage("last-mile")}>
                  <span className="brix-stat-tile__icon">
                    <HugeiconsIcon icon={DeliveryTruck01Icon} size={28} strokeWidth={1.7} />
                  </span>
                  <div>
                    <div className="tabular" style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{deliveries.length} scheduled</div>
                    <strong style={{ fontSize: 15 }}>Last-Mile Gates</strong>
                  </div>
                </button>
                <button type="button" className="brix-stat-tile" onClick={() => setPage("knowledge")}>
                  <span className="brix-stat-tile__icon">
                    <HugeiconsIcon icon={Database01Icon} size={28} strokeWidth={1.7} />
                  </span>
                  <div>
                    <div className="tabular" style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>9 CSI divisions</div>
                    <strong style={{ fontSize: 15 }}>Lead Time &amp; OCP</strong>
                  </div>
                </button>
              </div>

              <div className="brix-grid-2">
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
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
                      Eaton Greenwood reported a copper busbar sub-tier delay pushing OFCI-EL-0001 to Jan 6. Schneider
                      4000A Busway finished 5 days early and is staged at the Irving hub. Gate B has a 10:00 CST
                      concrete pour conflict requiring Last-Mile re-slot.
                    </p>
                  </section>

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
                            { title: "OFCI-EL-0004 · Delivered to Irving Warehouse", meta: "1h ago · Procore Submittal #408", status: "on-track" },
                            { title: "PKG-204 · 3 vendor bids normalized in Reasoning Matrix", meta: "3h ago · Brix AI Run #412", status: "on-track" }
                          ]
                        : [
                            { title: "Eaton Factory Log v14 · Ship date pushed +15 days", meta: "14m ago · Outlook Ingestion", status: "critical" },
                            { title: "OCP Open Rack v3 · Rev 2.0 spec diff detected", meta: "2h ago · OCP Knowledge Crawl", status: "at-risk" }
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

                  <section className="brix-card">
                    <div className="brix-card__head">
                      <h3 className="brix-card__title">Lookahead (Flagship Packages)</h3>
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
                            <th>Package &amp; Spec</th>
                            <th>Need-By</th>
                            <th>Float</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pdItems
                            .slice(0, 6)
                            .filter((i) =>
                              lookaheadMode === "onsite"
                                ? i.stage.includes("Warehouse") || i.stage.includes("Transit") || i.status === "critical"
                                : i.stage.includes("Submittal") || i.stage.includes("FAT")
                            )
                            .map((item) => (
                              <tr key={item.id}>
                                <td>
                                  <strong>{item.code}</strong> · {item.name}
                                  <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{item.spec}</div>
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

                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <div>
                        <h3 className="brix-card__title">OFCI Portfolio Readiness</h3>
                        <p className="brix-card__sub">1,000 packages · 9 CSI Divisions</p>
                      </div>
                      <span className="brix-prov brix-prov--confirmed">75% ready</span>
                    </div>
                    <div className="brix-ring-wrap">
                      <svg width="124" height="124" viewBox="0 0 124 124" aria-label="75 percent OFCI readiness">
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
                          strokeDashoffset="78"
                          transform="rotate(-90 62 62)"
                        />
                        <text x="62" y="60" textAnchor="middle" fill="var(--brix-ink)" fontSize="24" fontWeight="700">
                          75%
                        </text>
                        <text x="62" y="77" textAnchor="middle" fill="var(--brix-muted)" fontSize="11">
                          on track
                        </text>
                      </svg>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {[
                        { label: "Electrical & Medium Voltage", count: "228 / 300", pct: "76%", color: "#3b82f6" },
                        { label: "Mechanical & OCP Liquid Cooling", count: "194 / 250", pct: "78%", color: "#06b6d4" },
                        { label: "Generation, Fire & BMS", count: "329 / 450", pct: "73%", color: "#4ade80" }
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

                  <section className="brix-card">
                    <div className="brix-card__head">
                      <h3 className="brix-card__title">Weekly Submittal Velocity</h3>
                      <span className="brix-prov">Weekly</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                      <span className="brix-kpi-val tabular">42 pkgs</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--brix-track)" }}>+9 vs last wk</span>
                    </div>
                    <div className="brix-weekly-bars" aria-label="7-day submittal velocity">
                      {[42, 65, 50, 96, 58, 72, 34].map((h, i) => (
                        <div key={i} className={`brix-weekly-bar ${i === 3 ? "is-peak" : ""}`} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </section>

                  <section className="brix-card">
                    <div className="brix-card__head">
                      <div>
                        <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{activeProject.location}</div>
                        <h3 className="brix-card__title">Jobsite Weather · {activeProject.weather}</h3>
                      </div>
                      <HugeiconsIcon icon={CloudIcon} size={26} color="var(--brix-accent)" strokeWidth={1.7} />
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
                        placeholder="Ask Brix AI across all 1,000 packages..."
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

          {/* ======================== 2. SUPPLY CHAIN (1,000 PACKAGES + LIVE SIMULATION) ======================== */}
          {page === "supply-chain" && (
            <>
              <section className="brix-sim-panel" aria-label="Live Schedule Simulation">
                <div className="brix-card__head">
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <HugeiconsIcon icon={SlidersHorizontalIcon} size={22} color="var(--brix-accent)" strokeWidth={1.8} />
                    <div>
                      <h2 className="brix-card__title">Live Schedule Simulation (Non-Destructive Sandbox)</h2>
                      <p className="brix-card__sub">
                        Drag lead-time shift on <strong>{simItem?.code}</strong> ({simItem?.name} · {simItem?.spec}) to preview P6 float.
                      </p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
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
                <div className="brix-sim-controls">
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
                    <h2 className="brix-card__title">Master Procurement &amp; Delivery Log (1,000 Multi-Spec Packages)</h2>
                    <p className="brix-card__sub">Filter by CSI discipline, status, campus, or engineering specification.</p>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                    <div className="brix-select-wrap">
                      <select
                        className="brix-project-select"
                        aria-label="Filter by CSI discipline"
                        value={disciplineFilter}
                        onChange={(e) => {
                          setDisciplineFilter(e.target.value);
                          setPdPage(1);
                        }}
                      >
                        {DISCIPLINE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      <span className="brix-select-wrap__icon" aria-hidden="true">
                        <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} />
                      </span>
                    </div>
                    {["all", "critical", "at-risk", "on-track", "pending"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        className={`brix-btn brix-btn--sm ${statusFilter === st ? "brix-btn--primary" : "brix-btn--ghost"}`}
                        onClick={() => {
                          setStatusFilter(st);
                          setPdPage(1);
                        }}
                      >
                        {st === "all" ? "All" : st === "at-risk" ? "At Risk" : st === "on-track" ? "On Track" : st[0].toUpperCase() + st.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="brix-table-wrap">
                  <table className="brix-table">
                    <thead>
                      <tr>
                        <th>Code &amp; Equipment</th>
                        <th>Engineering Spec &amp; CSI</th>
                        <th>Vendor &amp; Campus</th>
                        <th>Need-By</th>
                        <th>Float</th>
                        <th>Provenance</th>
                        <th>Status</th>
                        <th>Simulate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visiblePdItems.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <strong>{item.code}</strong>
                            <div style={{ fontSize: 13 }}>{item.name}</div>
                            <div className="tabular" style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{item.value} · {item.leadTimeWeeks}w lead</div>
                          </td>
                          <td>
                            <div style={{ fontSize: 12.5, fontWeight: 500 }}>{item.spec}</div>
                            <span className="brix-prov" style={{ marginTop: 3 }}>{item.csi}</span>
                          </td>
                          <td>
                            <div>{item.vendor}</div>
                            <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{item.project} · {item.owner}</div>
                          </td>
                          <td className="tabular">{item.needBy}</td>
                          <td className="tabular" style={{ fontWeight: 700 }}>
                            {item.floatDays > 0 ? `+${item.floatDays}d` : `${item.floatDays}d`}
                          </td>
                          <td>
                            <span className={`brix-prov brix-prov--${item.provenance}`}>{item.provenance}</span>
                            <div style={{ fontSize: 11, color: "var(--brix-muted)", marginTop: 3 }}>{item.sourceNote}</div>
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

                <div className="brix-pagination">
                  <span className="tabular">
                    Showing {filteredPdItems.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
                    {Math.min(safePage * PAGE_SIZE, filteredPdItems.length)} of{" "}
                    <strong>{filteredPdItems.length.toLocaleString()}</strong> packages
                  </span>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      disabled={safePage <= 1}
                      onClick={() => setPdPage((p) => Math.max(1, p - 1))}
                    >
                      <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={2} /> Prev
                    </button>
                    <span className="tabular">Page {safePage} / {totalPages}</span>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      disabled={safePage >= totalPages}
                      onClick={() => setPdPage((p) => Math.min(totalPages, p + 1))}
                    >
                      Next <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
                    </button>
                  </div>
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
                    <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 6 }}>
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
                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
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

          {/* ======================== 4. LAST-MILE DELIVERY & GATE SCHEDULING ======================== */}
          {page === "last-mile" && (
            <section className="brix-card">
              <div className="brix-card__head">
                <div>
                  <h2 className="brix-card__title">Last-Mile Delivery &amp; Gate Schedule</h2>
                  <p className="brix-card__sub">
                    Automated dock/crane conflict detection, carrier SMS coordination, and receiving readiness for OFCI arrivals.
                  </p>
                </div>
                <span className="brix-prov brix-prov--observed">Site Line Active · SMS / Voice</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {deliveries.map((d) => (
                  <div key={d.id} className="brix-inner-row" style={{ flexWrap: "wrap", alignItems: "flex-start" }}>
                    <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 5 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                        <span className="brix-prov tabular">{d.slot}</span>
                        <strong>{d.gate}</strong>
                        <StatusBadge status={d.status} />
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{d.code} · {d.item}</div>
                      <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                        Carrier: {d.carrier} · Unload: {d.equipment}
                      </div>
                      {d.conflict && (
                        <div style={{ fontSize: 12.5, color: "var(--brix-risk)", fontWeight: 600 }}>
                          Conflict detected: {d.conflict}
                        </div>
                      )}
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      {d.conflict ? (
                        <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => resolveGateConflict(d.id)}>
                          Auto-Reslot &amp; Notify Carrier
                        </button>
                      ) : (
                        <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => notify(`Gate instructions sent to ${d.carrier}`)}>
                          Send Gate Pass
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ======================== 5. PROCURE ======================== */}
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

          {/* ======================== 6. LEAD TIME INDEX & OCP KNOWLEDGE GRAPH ======================== */}
          {page === "knowledge" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Live Equipment Lead Time Index (Q4 2026)</h2>
                    <p className="brix-card__sub">Market OEM lead-time benchmarks across hyperscale electrical, generation, and liquid cooling hardware.</p>
                  </div>
                  <span className="brix-prov brix-prov--observed">Updated Dec 2026</span>
                </div>
                <div className="brix-table-wrap">
                  <table className="brix-table">
                    <thead>
                      <tr>
                        <th>Equipment Category</th>
                        <th>Median Lead Time</th>
                        <th>QoQ Trend</th>
                        <th>P90 Tail Risk</th>
                        <th>Market Risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LEAD_TIME_INDEX.map((row) => (
                        <tr key={row.equipment}>
                          <td><strong>{row.equipment}</strong></td>
                          <td className="tabular" style={{ fontWeight: 700 }}>{row.currentWks} weeks</td>
                          <td className="tabular">{row.delta}</td>
                          <td className="tabular" style={{ color: "var(--brix-muted)" }}>{row.p90}</td>
                          <td><StatusBadge status={row.risk} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">OCP Knowledge Graph &amp; Spec Revision Watch</h2>
                    <p className="brix-card__sub">Revision-aware Open Compute Project standards linked to certified suppliers and active RFP packages.</p>
                  </div>
                </div>
                <div className="brix-grid-3">
                  {OCP_KNOWLEDGE_SPECS.map((s) => (
                    <article key={s.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center", gap: 8 }}>
                        <span className="brix-prov brix-prov--observed">{s.rev}</span>
                        <StatusBadge status={s.status} />
                      </div>
                      <strong style={{ fontSize: 14.5 }}>{s.spec}</strong>
                      <p style={{ margin: 0, fontSize: 13, color: "var(--brix-muted)" }}>{s.diff}</p>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-accent)" }}>
                        {s.vendors} certified suppliers indexed
                      </span>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ======================== 7. MEETINGS ======================== */}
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
                      <div key={a.id} className="brix-inner-row" style={{ flexWrap: "wrap" }}>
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

          {/* ======================== 8. ANALYTICS ======================== */}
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

          {/* ======================== 9. BRIX AI RUNS ======================== */}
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
                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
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
                          <div style={{ display: "flex", justifyContent: "space-between", width: "100%", fontSize: 12, gap: 8 }}>
                            <code style={{ fontFamily: "var(--font-code)", wordBreak: "break-word" }}>{ef.action}</code>
                            <span className="tabular" style={{ color: "var(--brix-muted)", flexShrink: 0 }}>{ef.ts}</span>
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

          {/* ======================== 10. CONNECTORS ======================== */}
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
                  ACTIVE CONTEXT · {currentPageTitle.toUpperCase()}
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
