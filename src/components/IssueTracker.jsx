/* Brix Platform · Precision Sprint Board, Inline Subitems, Status Battery Summaries, Kanban, Timeline & Page Peek
 * Crafted for zero clutter, multi-select bulk actions, inline cell popovers, and editorial page editing
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Attachment01Icon,
  Calendar03Icon,
  Cancel01Icon,
  CheckListIcon,
  Comment01Icon,
  Delete02Icon,
  FavouriteIcon,
  Flag02Icon,
  Layers01Icon,
  Location01Icon,
  Search01Icon,
  SparklesIcon,
  Tag01Icon,
  Tick02Icon,
  Time02Icon,
  UserCircleIcon
} from "@hugeicons/core-free-icons";
import { BRIX_SPRING } from "../utils/brixMotion.js";
import FileTypeLogo from "./FileTypeLogo.jsx";
import { isoOffsetDays } from "../hooks/useRealTimeClock.js";

const ISSUES_KEY = "brix_issues_v2";

const STATUS_META = [
  { id: "Done", label: "Done", bg: "#00c875" },
  { id: "In Progress", label: "Working on it", bg: "#fdab3d" },
  { id: "In Review", label: "In Review", bg: "#a25ddc" },
  { id: "Blocked", label: "Stuck", bg: "#e2445c" },
  { id: "Backlog", label: "Not Started", bg: "#8c93a3" }
];

const PRIORITIES = [
  { id: "Urgent", bg: "#e2445c" },
  { id: "High", bg: "#fdab3d" },
  { id: "Medium", bg: "#579bfc" },
  { id: "Low", bg: "#9cd326" }
];

const SPRINT_GROUPS = [
  { id: "Cycle 14 · Q4 Energization", short: "Cycle 14", dates: "Dec 6 – Dec 19", color: "#296ef1" },
  { id: "Cycle 15 · L3 Testing", short: "Cycle 15", dates: "Dec 20 – Jan 2", color: "#a25ddc" }
];

const TEAM_MEMBERS = [
  { name: "Brian Ragaza", initials: "BR", color: "#296ef1" },
  { name: "M. Reyes", initials: "MR", color: "#00c875" },
  { name: "D. Patel", initials: "DP", color: "#fdab3d" },
  { name: "L. Chen", initials: "LC", color: "#a25ddc" },
  { name: "S. Okafor", initials: "SO", color: "#e2445c" }
];

const CAMPUSES = ["DFW 11.034", "IAD 08.112", "CMH 05.019", "PHX 03.008", "PDX 09.041", "SLC 06.022"];
const POINT_OPTIONS = [1, 2, 3, 5, 8, 13];

const INITIAL_ISSUES = [
  {
    id: "BRX-101",
    title: "Resolve VoltaGrid Greenwood Log v14 +15d MV Switchgear Slip",
    desc: "Copper busbar sub-tier delay impacts DFW 11.034 Hall 2 energization. Expedite staging via Irving Hub and align Barnhart air-ride convoy for Friday night offload.",
    callout: "Decision Needed: Authorize $42k expedited air-ride freight to protect the Nov 18 energization float.",
    status: "Blocked",
    priority: "Urgent",
    campus: "DFW 11.034",
    assignee: "M. Reyes",
    points: 8,
    startDate: "2026-12-08",
    dueDate: "2026-12-16",
    starred: true,
    cycle: "Cycle 14 · Q4 Energization",
    labels: ["OFCI", "Electrical"],
    subtasks: [
      { id: "s1", label: "Verify Irving Hub staging bay availability", done: true, owner: "M. Reyes" },
      { id: "s2", label: "Issue expedited freight PO to Barnhart Heavy Haul", done: false, owner: "Brian Ragaza" },
      { id: "s2b", label: "Confirm Hall 2 crane pad clearance with GC", done: false, owner: "D. Patel" }
    ],
    comments: [
      {
        id: "c1",
        author: "M. Reyes",
        time: "09:14",
        text: "VoltaGrid confirmed factory witness test completes Friday 14:00 CST; air-ride truck is reserved on standby.",
        likes: 2,
        liked: false,
        replies: [
          { id: "r1", author: "Brian Ragaza", time: "09:22", text: "Approved standby hold. Send updated Bill of Lading as soon as it clears QA." }
        ]
      }
    ],
    files: [
      { id: "f1", name: "VoltaGrid_Greenwood_Log_v14.xlsx", size: "1.8 MB", uploader: "M. Reyes", date: "Dec 10" },
      { id: "f2", name: "DFW11_Hall2_Switchgear_OneLine.pdf", size: "4.2 MB", uploader: "L. Chen", date: "Dec 09" }
    ],
    activity: [
      { id: "a1", actor: "M. Reyes", action: "changed Status to Stuck", time: "Today 09:14" },
      { id: "a2", actor: "L. Chen", action: "attached DFW11_Hall2_Switchgear_OneLine.pdf", time: "Yesterday 16:40" }
    ]
  },
  {
    id: "BRX-102",
    title: "Sign CryoCore Systems PKG-204 Recommendation to Award",
    desc: "CryoCore leads bid matrix at 94/100 ($210k under VoltaGrid and 8 weeks faster lead time) with full Seismic Zone D certification.",
    callout: "Commercial Note: Lock pricing before Friday 17:00 EST to preserve Q1 slot reservation.",
    status: "In Review",
    priority: "High",
    campus: "IAD 08.112",
    assignee: "Brian Ragaza",
    points: 5,
    startDate: "2026-12-09",
    dueDate: "2026-12-14",
    starred: false,
    cycle: "Cycle 14 · Q4 Energization",
    labels: ["Commercial", "OFCI"],
    subtasks: [
      { id: "s3", label: "Confirm seismic Zone D compliance certificate", done: true, owner: "L. Chen" },
      { id: "s4", label: "Executive signature on Recommendation to Award", done: false, owner: "Brian Ragaza" }
    ],
    comments: [],
    files: [
      { id: "f3", name: "PKG204_CryoCore_BidLeveling.xlsx", size: "940 KB", uploader: "Brian Ragaza", date: "Dec 10" },
      { id: "f4", name: "CryoCore_CDU_Submittal_RevC.pdf", size: "6.1 MB", uploader: "S. Okafor", date: "Dec 09" }
    ],
    activity: [
      { id: "a4", actor: "Brian Ragaza", action: "moved status to In Review", time: "Today 08:30" }
    ]
  },
  {
    id: "BRX-103",
    title: "Reroute Gate B 10:00 CST Concrete Pour to Gate A",
    desc: "Eliminate overlap with 60t mobile crane lift window on Hall 4 steel erection.",
    callout: "Safety Window: Gate A marshaling yard opens at 09:15 CST with QR pass verification.",
    status: "In Progress",
    priority: "High",
    campus: "DFW 11.034",
    assignee: "D. Patel",
    points: 3,
    startDate: "2026-12-10",
    dueDate: "2026-12-12",
    starred: false,
    cycle: "Cycle 14 · Q4 Energization",
    labels: ["Logistics", "Safety"],
    subtasks: [{ id: "s5", label: "Notify Gate A security & issue QR pass", done: true, owner: "D. Patel" }],
    comments: [],
    files: [{ id: "f5", name: "DFW11_GateA_Logistics_Plan.dwg", size: "3.4 MB", uploader: "D. Patel", date: "Dec 10" }],
    activity: [{ id: "a5", actor: "D. Patel", action: "completed subtask Notify Gate A security", time: "Today 07:45" }]
  },
  {
    id: "BRX-104",
    title: "Complete Hall 3-4 BX-200 Cold Aisle L3 Functional Testing",
    desc: "Verify 120 kW/rack direct-to-chip CDU pressure stability at 68°F cold aisle.",
    callout: "Commissioning Target: Zero pressure drop > 1.5 PSI across 4-hour thermal soak.",
    status: "In Progress",
    priority: "Medium",
    campus: "DFW 11.034",
    assignee: "D. Patel",
    points: 5,
    startDate: "2026-12-11",
    dueDate: "2026-12-19",
    starred: false,
    cycle: "Cycle 15 · L3 Testing",
    labels: ["MEP", "Commissioning"],
    subtasks: [{ id: "s6", label: "150 PSI manifold hydrostatic test", done: true, owner: "D. Patel" }],
    comments: [],
    files: [{ id: "f6", name: "Hall34_BX200_L3_Script.pdf", size: "2.1 MB", uploader: "D. Patel", date: "Dec 10" }],
    activity: [{ id: "a6", actor: "D. Patel", action: "started L3 functional soak sequence", time: "Today 06:50" }]
  },
  {
    id: "BRX-105",
    title: "Audit IBC Seismic Design Category D Anchorage on Roof Chillers",
    desc: "Require PE-stamped seismic calculations from Aether Thermal before submittal approval.",
    callout: "Structural Hold: Roof steel curb welding cannot proceed until PE stamp is logged.",
    status: "Backlog",
    priority: "Medium",
    campus: "CMH 05.019",
    assignee: "L. Chen",
    points: 5,
    startDate: "2026-12-12",
    dueDate: "2026-12-22",
    starred: false,
    cycle: "Cycle 15 · L3 Testing",
    labels: ["Structural", "BIM"],
    subtasks: [],
    comments: [],
    files: [{ id: "f7", name: "CMH05_RoofChiller_Model.rvt", size: "28.4 MB", uploader: "L. Chen", date: "Dec 08" }],
    activity: [{ id: "a7", actor: "L. Chen", action: "uploaded CMH05_RoofChiller_Model.rvt", time: "Dec 08" }]
  },
  {
    id: "BRX-106",
    title: "Verify 4000A Copper Busway Crate Clearance at Gate A",
    desc: "14 crates delivered by Barnhart Heavy Haul via QR Pass MP-2041.",
    callout: "All 14 crates inspected and staged in Hall 1 Dry Storage Bay C.",
    status: "Done",
    priority: "Low",
    campus: "DFW 11.034",
    assignee: "Brian Ragaza",
    points: 2,
    startDate: "2026-12-06",
    dueDate: "2026-12-10",
    starred: false,
    cycle: "Cycle 14 · Q4 Energization",
    labels: ["Logistics", "OFCI"],
    subtasks: [],
    comments: [],
    files: [],
    activity: [{ id: "a8", actor: "Brian Ragaza", action: "marked item Done", time: "Yesterday 14:15" }]
  }
];

function memberOf(name = "") {
  return TEAM_MEMBERS.find((m) => m.name === name) || {
    name,
    initials: name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("") || "BR",
    color: "#296ef1"
  };
}

function fmtShortRange(start, end) {
  const fmt = (iso) => {
    if (!iso) return "";
    const [, m, d] = iso.split("-");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[(Number(m) || 12) - 1]} ${Number(d) || 1}`;
  };
  return `${fmt(start || "2026-12-10")} – ${fmt(end || "2026-12-18")}`;
}

function nowStamp() {
  return `Today ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
}

export default function IssueTracker({ onNotify, onAskAi }) {
  const [issues, setIssues] = useState(() => {
    try {
      const raw = localStorage.getItem(ISSUES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
      return INITIAL_ISSUES;
    } catch {
      return INITIAL_ISSUES;
    }
  });

  const [view, setView] = useState("table"); // "table" | "kanban" | "timeline"
  const [query, setQuery] = useState("");
  const [ownerFilter, setOwnerFilter] = useState("All");
  const [prioFilter, setPrioFilter] = useState("All");
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [expandedSubs, setExpandedSubs] = useState({ "BRX-101": true });
  const [selectedIds, setSelectedIds] = useState([]);
  const [inlineDrafts, setInlineDrafts] = useState({});
  const [inlineSubDrafts, setInlineSubDrafts] = useState({});
  const [cellPopover, setCellPopover] = useState(null); // { id, field: "status"|"priority"|"owner" }
  const [activeIssueId, setActiveIssueId] = useState(null);
  const [peekMode, setPeekMode] = useState("side"); // "side" | "center" | "full"
  const [drawerTab, setDrawerTab] = useState("overview");
  const [dragId, setDragId] = useState(null);
  const [newSubtask, setNewSubtask] = useState("");
  const [newComment, setNewComment] = useState("");
  const [newTag, setNewTag] = useState("");
  const [replyDrafts, setReplyDrafts] = useState({});
  const [openReplyFor, setOpenReplyFor] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    try { localStorage.setItem(ISSUES_KEY, JSON.stringify(issues)); } catch { }
  }, [issues]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setCellPopover(null);
        setActiveIssueId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return issues.filter((it) => {
      if (ownerFilter !== "All" && it.assignee !== ownerFilter) return false;
      if (prioFilter !== "All" && it.priority !== prioFilter) return false;
      if (!q) return true;
      return `${it.id} ${it.title} ${it.campus} ${it.assignee} ${(it.labels || []).join(" ")}`.toLowerCase().includes(q);
    });
  }, [issues, query, ownerFilter, prioFilter]);

  const activeIssue = issues.find((i) => i.id === activeIssueId) || null;

  function openTicket(id, initialTab = "overview") {
    setCellPopover(null);
    setActiveIssueId(id);
    setDrawerTab(initialTab);
  }

  function updateIssue(id, patch, auditAction) {
    setIssues((prev) =>
      prev.map((it) => {
        if (it.id !== id) return it;
        const nextActivity = auditAction
          ? [{ id: `act-${Date.now()}`, actor: "Brian Ragaza", action: auditAction, time: nowStamp() }, ...(it.activity || [])]
          : it.activity || [];
        return { ...it, ...patch, activity: nextActivity };
      })
    );
  }

  function createTicket(cycleName = SPRINT_GROUPS[0].id, titleText = "") {
    const clean = titleText.trim() || "New OFCI Sprint Action Item";
    const maxNum = issues.reduce((mx, it) => Math.max(mx, Number(String(it.id).replace(/\D/g, "")) || 100), 100);
    const created = {
      id: `BRX-${maxNum + 1}`,
      title: clean,
      desc: "Add scope, technical notes, or field criteria here.",
      callout: "Decision / Owner Handoff: Add key milestone note.",
      status: "Backlog",
      priority: "Medium",
      campus: "DFW 11.034",
      assignee: "Brian Ragaza",
      points: 3,
      startDate: isoOffsetDays(0),
      dueDate: isoOffsetDays(7),
      starred: false,
      cycle: cycleName,
      labels: ["OFCI"],
      subtasks: [],
      comments: [],
      files: [],
      activity: [{ id: `act-${Date.now()}`, actor: "Brian Ragaza", action: `created item in ${cycleName}`, time: nowStamp() }]
    };
    setIssues((prev) => [created, ...prev]);
    setInlineDrafts((p) => ({ ...p, [cycleName]: "" }));
    onNotify?.(`Created ${created.id}`);
    return created.id;
  }

  function toggleSelect(id) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function applyBulkStatus(statusId) {
    const label = STATUS_META.find((s) => s.id === statusId)?.label || statusId;
    setIssues((prev) =>
      prev.map((it) =>
        selectedIds.includes(it.id)
          ? { ...it, status: statusId, activity: [{ id: `act-${Date.now()}-${it.id}`, actor: "Brian Ragaza", action: `bulk set Status to ${label}`, time: nowStamp() }, ...(it.activity || [])] }
          : it
      )
    );
    onNotify?.(`Updated ${selectedIds.length} items -> ${label}`);
    setSelectedIds([]);
  }

  function deleteSelected() {
    setIssues((prev) => prev.filter((it) => !selectedIds.includes(it.id)));
    onNotify?.(`Deleted ${selectedIds.length} items`);
    setSelectedIds([]);
  }

  function addInlineSubitem(issueId) {
    const text = (inlineSubDrafts[issueId] || "").trim();
    if (!text) return;
    const parent = issues.find((x) => x.id === issueId);
    if (!parent) return;
    updateIssue(
      issueId,
      { subtasks: [...(parent.subtasks || []), { id: `sub-${Date.now()}`, label: text, done: false, owner: parent.assignee }] },
      `added subitem "${text}"`
    );
    setInlineSubDrafts((p) => ({ ...p, [issueId]: "" }));
  }

  function handleAddComment(e) {
    e.preventDefault();
    if (!activeIssue || !newComment.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    updateIssue(
      activeIssue.id,
      {
        comments: [{ id: `cm-${Date.now()}`, author: "Brian Ragaza", time: now, text: newComment.trim(), likes: 0, liked: false, replies: [] }, ...(activeIssue.comments || [])]
      },
      "posted an update"
    );
    setNewComment("");
  }

  function handleAddReply(e, commentId) {
    e.preventDefault();
    const text = (replyDrafts[commentId] || "").trim();
    if (!activeIssue || !text) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    updateIssue(
      activeIssue.id,
      {
        comments: (activeIssue.comments || []).map((c) =>
          c.id === commentId ? { ...c, replies: [...(c.replies || []), { id: `rep-${Date.now()}`, author: "Brian Ragaza", time: now, text }] } : c
        )
      },
      "replied to an update"
    );
    setReplyDrafts((p) => ({ ...p, [commentId]: "" }));
    setOpenReplyFor(null);
  }

  function handleFileAttach(e) {
    const file = e.target.files?.[0];
    if (!file || !activeIssue) return;
    const mb = file.size > 1024 * 1024 ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    updateIssue(activeIssue.id, { files: [{ id: `f-${Date.now()}`, name: file.name, size: mb, uploader: "Brian Ragaza", date: "Just now" }, ...(activeIssue.files || [])] }, `attached ${file.name}`);
    onNotify?.(`Attached ${file.name}`);
    e.target.value = "";
  }

  const totalPoints = filtered.reduce((acc, it) => acc + (it.points || 3), 0);
  const donePoints = filtered.filter((it) => it.status === "Done").reduce((acc, it) => acc + (it.points || 3), 0);
  const sprintPct = totalPoints ? Math.round((donePoints / totalPoints) * 100) : 0;

  const activeStatusMeta = activeIssue ? STATUS_META.find((s) => s.id === activeIssue.status) || STATUS_META[4] : STATUS_META[4];
  const activePrioMeta = activeIssue ? PRIORITIES.find((p) => p.id === activeIssue.priority) || PRIORITIES[2] : PRIORITIES[2];
  const activeSubtasks = activeIssue?.subtasks || [];
  const activeDoneSubs = activeSubtasks.filter((s) => s.done).length;
  const activeSubPct = activeSubtasks.length ? Math.round((activeDoneSubs / activeSubtasks.length) * 100) : 0;

  return (
    <section className="brix-section-stack brix-board-page" onClick={() => cellPopover && setCellPopover(null)}>
      {/* 1. Editorial Board Header + View Tabs */}
      <div className="brix-board-header">
        <div className="brix-board-header__top">
          <div>
            <h1 className="brix-page-h1" style={{ margin: 0 }}>Sprints &amp; Tickets</h1>
            <p className="brix-card__sub" style={{ marginTop: 4 }}>
              Active delivery cycles, inline subitems, status batteries, and editorial item pages.
            </p>
          </div>
          <div className="brix-board-velocity">
            <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Cycle 14–15 Velocity</span>
            <div className="brix-board-velocity__bar">
              <div style={{ width: `${sprintPct}%`, background: "#00c875" }} />
            </div>
            <span className="tabular" style={{ fontSize: 12.5, fontWeight: 500 }}>{donePoints}/{totalPoints} pts</span>
          </div>
        </div>

        {/* View Tabs (Underline Indicator) */}
        <div className="brix-board-tabs" role="tablist">
          {[
            { id: "table", label: "Main Table" },
            { id: "kanban", label: "Kanban" },
            { id: "timeline", label: "Timeline" }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={view === t.id}
              className={`brix-board-tab ${view === t.id ? "is-active" : ""}`}
              onClick={() => setView(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Compact Action Toolbar */}
        <div className="brix-board-toolbar">
          <button
            type="button"
            className="brix-btn brix-btn--primary brix-btn--sm"
            onClick={() => {
              const id = createTicket(SPRINT_GROUPS[0].id, "");
              openTicket(id, "overview");
            }}
          >
            <HugeiconsIcon icon={Add01Icon} size={14} /> New item
          </button>

          <div className="brix-board-search">
            <HugeiconsIcon icon={Search01Icon} size={14} color="var(--brix-muted)" />
            <input
              type="search"
              placeholder="Search items..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="brix-board-filter"
            aria-label="Filter by person"
            value={ownerFilter}
            onChange={(e) => setOwnerFilter(e.target.value)}
          >
            <option value="All">Person: All</option>
            {TEAM_MEMBERS.map((m) => <option key={m.name} value={m.name}>{m.name}</option>)}
          </select>

          <select
            className="brix-board-filter"
            aria-label="Filter by priority"
            value={prioFilter}
            onChange={(e) => setPrioFilter(e.target.value)}
          >
            <option value="All">Priority: All</option>
            {PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.id}</option>)}
          </select>
        </div>
      </div>

      {/* ===================== VIEW 1: GROUPED MAIN TABLE WITH INLINE SUBITEMS & BATTERY SUMMARIES ===================== */}
      {view === "table" && (
        <div className="brix-mboard-stack">
          {SPRINT_GROUPS.map((grp) => {
            const grpRows = filtered.filter((i) => i.cycle === grp.id);
            const isCollapsed = Boolean(collapsedGroups[grp.id]);
            const grpPoints = grpRows.reduce((s, r) => s + (r.points || 3), 0);

            return (
              <div key={grp.id} className="brix-mgroup">
                <div className="brix-mgroup__head">
                  <button
                    type="button"
                    className="brix-mgroup__toggle"
                    style={{ color: grp.color }}
                    onClick={() => setCollapsedGroups((p) => ({ ...p, [grp.id]: !p[grp.id] }))}
                  >
                    <span>{isCollapsed ? "▸" : "▾"}</span>
                    <span>{grp.id}</span>
                  </button>
                  <span className="brix-mgroup__meta tabular">{grpRows.length} items · {grp.dates}</span>
                </div>

                {!isCollapsed && (
                  <div className="brix-mtable-wrap">
                    <div className="brix-mtable">
                      {/* Column Headers */}
                      <div className="brix-mtable__head" style={{ borderLeft: `5px solid ${grp.color}` }}>
                        <span className="brix-mcell brix-mcell--chk" />
                        <span className="brix-mcell brix-mcell--item">Item</span>
                        <span className="brix-mcell brix-mcell--center">Owner</span>
                        <span className="brix-mcell brix-mcell--center">Status</span>
                        <span className="brix-mcell brix-mcell--center">Priority</span>
                        <span className="brix-mcell brix-mcell--center">Timeline</span>
                        <span className="brix-mcell brix-mcell--center">Pts</span>
                      </div>

                      {/* Item Rows */}
                      {grpRows.map((it) => {
                        const stMeta = STATUS_META.find((s) => s.id === it.status) || STATUS_META[4];
                        const prMeta = PRIORITIES.find((p) => p.id === it.priority) || PRIORITIES[2];
                        const owner = memberOf(it.assignee);
                        const subs = it.subtasks || [];
                        const doneSubs = subs.filter((s) => s.done).length;
                        const isExpanded = Boolean(expandedSubs[it.id]);
                        const isSelected = selectedIds.includes(it.id);

                        return (
                          <React.Fragment key={it.id}>
                            <div
                              className={`brix-mtable__row ${isSelected ? "is-selected" : ""}`}
                              style={{ borderLeft: `5px solid ${grp.color}` }}
                            >
                              {/* Checkbox */}
                              <div className="brix-mcell brix-mcell--chk">
                                <button
                                  type="button"
                                  className={`brix-mchk ${isSelected ? "is-checked" : ""}`}
                                  onClick={() => toggleSelect(it.id)}
                                  aria-label={`Select ${it.id}`}
                                >
                                  {isSelected && <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.5} />}
                                </button>
                              </div>

                              {/* Item Title + Expand Subitems + Updates Icon */}
                              <div className="brix-mcell brix-mcell--item">
                                <button
                                  type="button"
                                  className="brix-msub-toggle"
                                  onClick={() => setExpandedSubs((p) => ({ ...p, [it.id]: !p[it.id] }))}
                                  title="Toggle subitems"
                                  aria-label="Toggle subitems"
                                >
                                  {isExpanded ? "▾" : "▸"}
                                </button>
                                <button
                                  type="button"
                                  className="brix-mitem-open"
                                  onClick={() => openTicket(it.id, "overview")}
                                >
                                  <span className="brix-mitem-id tabular">{it.id}</span>
                                  <span className="brix-mitem-name">{it.title}</span>
                                </button>
                                {subs.length > 0 && (
                                  <span className="brix-mitem-subbadge tabular" title={`${doneSubs} of ${subs.length} subitems done`}>
                                    {doneSubs}/{subs.length}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  className={`brix-mitem-chat ${(it.comments?.length || 0) > 0 ? "has-notes" : ""}`}
                                  onClick={() => openTicket(it.id, "updates")}
                                  title="Open updates"
                                  aria-label="Open updates"
                                >
                                  <HugeiconsIcon icon={Comment01Icon} size={14} />
                                  {(it.comments?.length || 0) > 0 && <span className="tabular">{it.comments.length}</span>}
                                </button>
                              </div>

                              {/* Owner Avatar Cell */}
                              <div className="brix-mcell brix-mcell--center" style={{ position: "relative" }}>
                                <button
                                  type="button"
                                  className="brix-mavatar"
                                  style={{ background: owner.color }}
                                  title={owner.name}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCellPopover((p) => (p?.id === it.id && p?.field === "owner" ? null : { id: it.id, field: "owner" }));
                                  }}
                                >
                                  {owner.initials}
                                </button>
                                {cellPopover?.id === it.id && cellPopover?.field === "owner" && (
                                  <div className="brix-mcell-pop" onClick={(e) => e.stopPropagation()}>
                                    {TEAM_MEMBERS.map((m) => (
                                      <button
                                        key={m.name}
                                        type="button"
                                        className="brix-mcell-pop__owner"
                                        onClick={() => {
                                          updateIssue(it.id, { assignee: m.name }, `assigned owner to ${m.name}`);
                                          setCellPopover(null);
                                        }}
                                      >
                                        <span className="brix-mavatar" style={{ background: m.color, width: 22, height: 22, fontSize: 10 }}>{m.initials}</span>
                                        <span>{m.name}</span>
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Edge-to-Edge Status Color Block + Palette Picker */}
                              <div className="brix-mcell brix-mcell--fill" style={{ position: "relative" }}>
                                <button
                                  type="button"
                                  className="brix-mstatus"
                                  style={{ background: stMeta.bg }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCellPopover((p) => (p?.id === it.id && p?.field === "status" ? null : { id: it.id, field: "status" }));
                                  }}
                                >
                                  {stMeta.label}
                                </button>
                                {cellPopover?.id === it.id && cellPopover?.field === "status" && (
                                  <div className="brix-mcell-pop" onClick={(e) => e.stopPropagation()}>
                                    {STATUS_META.map((s) => (
                                      <button
                                        key={s.id}
                                        type="button"
                                        className="brix-mstatus brix-mstatus--opt"
                                        style={{ background: s.bg }}
                                        onClick={() => {
                                          updateIssue(it.id, { status: s.id }, `changed Status to ${s.label}`);
                                          setCellPopover(null);
                                        }}
                                      >
                                        {s.label}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Edge-to-Edge Priority Color Block + Palette Picker */}
                              <div className="brix-mcell brix-mcell--fill" style={{ position: "relative" }}>
                                <button
                                  type="button"
                                  className="brix-mstatus"
                                  style={{ background: prMeta.bg }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCellPopover((p) => (p?.id === it.id && p?.field === "priority" ? null : { id: it.id, field: "priority" }));
                                  }}
                                >
                                  {prMeta.id}
                                </button>
                                {cellPopover?.id === it.id && cellPopover?.field === "priority" && (
                                  <div className="brix-mcell-pop" onClick={(e) => e.stopPropagation()}>
                                    {PRIORITIES.map((p) => (
                                      <button
                                        key={p.id}
                                        type="button"
                                        className="brix-mstatus brix-mstatus--opt"
                                        style={{ background: p.bg }}
                                        onClick={() => {
                                          updateIssue(it.id, { priority: p.id }, `set Priority to ${p.id}`);
                                          setCellPopover(null);
                                        }}
                                      >
                                        {p.id}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Timeline Pill Bar */}
                              <div className="brix-mcell brix-mcell--center">
                                <button
                                  type="button"
                                  className="brix-mtimeline-pill tabular"
                                  style={{ background: `${grp.color}22`, color: grp.color }}
                                  onClick={() => openTicket(it.id, "overview")}
                                >
                                  {fmtShortRange(it.startDate, it.dueDate)}
                                </button>
                              </div>

                              {/* Story Points */}
                              <div className="brix-mcell brix-mcell--center tabular" style={{ fontSize: 13 }}>
                                {it.points || 3}
                              </div>
                            </div>

                            {/* Expanded Nested Subitems Table (Inline inside Board!) */}
                            {isExpanded && (
                              <div className="brix-msub-block">
                                {subs.map((st) => {
                                  const subOwner = memberOf(st.owner || it.assignee);
                                  return (
                                    <div key={st.id} className="brix-msub-row">
                                      <button
                                        type="button"
                                        className={`brix-mchk ${st.done ? "is-checked" : ""}`}
                                        onClick={() =>
                                          updateIssue(
                                            it.id,
                                            { subtasks: subs.map((x) => (x.id === st.id ? { ...x, done: !x.done } : x)) },
                                            `${st.done ? "reopened" : "completed"} subitem "${st.label}"`
                                          )
                                        }
                                      >
                                        {st.done && <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.5} />}
                                      </button>
                                      <span style={{ flex: 1, fontSize: 12.5, textDecoration: st.done ? "line-through" : "none", opacity: st.done ? 0.55 : 1 }}>
                                        {st.label}
                                      </span>
                                      <span className="brix-mavatar" style={{ background: subOwner.color, width: 22, height: 22, fontSize: 10 }}>
                                        {subOwner.initials}
                                      </span>
                                      <span className="brix-mstatus brix-mstatus--mini" style={{ background: st.done ? "#00c875" : "#fdab3d" }}>
                                        {st.done ? "Done" : "Working"}
                                      </span>
                                    </div>
                                  );
                                })}
                                <form
                                  className="brix-msub-add"
                                  onSubmit={(e) => {
                                    e.preventDefault();
                                    addInlineSubitem(it.id);
                                  }}
                                >
                                  <HugeiconsIcon icon={Add01Icon} size={12} color="var(--brix-quiet)" />
                                  <input
                                    type="text"
                                    placeholder="+ Add subitem"
                                    value={inlineSubDrafts[it.id] || ""}
                                    onChange={(e) => setInlineSubDrafts((p) => ({ ...p, [it.id]: e.target.value }))}
                                  />
                                </form>
                              </div>
                            )}
                          </React.Fragment>
                        );
                      })}

                      {/* Inline + Add Item Row */}
                      <form
                        className="brix-mtable__add"
                        style={{ borderLeft: `5px solid ${grp.color}66` }}
                        onSubmit={(e) => {
                          e.preventDefault();
                          if ((inlineDrafts[grp.id] || "").trim()) createTicket(grp.id, inlineDrafts[grp.id]);
                        }}
                      >
                        <HugeiconsIcon icon={Add01Icon} size={14} color="var(--brix-quiet)" />
                        <input
                          type="text"
                          placeholder="+ Add item"
                          value={inlineDrafts[grp.id] || ""}
                          onChange={(e) => setInlineDrafts((p) => ({ ...p, [grp.id]: e.target.value }))}
                        />
                        {(inlineDrafts[grp.id] || "").trim() && (
                          <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm" style={{ minHeight: 26, padding: "0 10px" }}>
                            Add
                          </button>
                        )}
                      </form>

                      {/* Group Summary Footer with Stacked Status & Priority Battery Bars */}
                      <div className="brix-mtable__summary">
                        <span />
                        <span />
                        <span />
                        <div className="brix-mbattery" title="Status distribution">
                          {STATUS_META.map((s) => {
                            const count = grpRows.filter((r) => r.status === s.id).length;
                            if (!count) return null;
                            return <span key={s.id} style={{ flex: count, background: s.bg }} title={`${s.label}: ${count}`} />;
                          })}
                        </div>
                        <div className="brix-mbattery" title="Priority distribution">
                          {PRIORITIES.map((p) => {
                            const count = grpRows.filter((r) => r.priority === p.id).length;
                            if (!count) return null;
                            return <span key={p.id} style={{ flex: count, background: p.bg }} title={`${p.id}: ${count}`} />;
                          })}
                        </div>
                        <div className="brix-mcell brix-mcell--center">
                          <span className="brix-mtimeline-pill tabular" style={{ background: grp.color, color: "#fff" }}>
                            {grp.dates}
                          </span>
                        </div>
                        <div className="brix-mcell brix-mcell--center tabular" style={{ fontSize: 12.5, fontWeight: 500 }}>
                          {grpPoints}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ===================== VIEW 2: DRAG-AND-DROP KANBAN ===================== */}
      {view === "kanban" && (
        <div className="brix-kanban-scroll">
          {STATUS_META.map((st) => {
            const colItems = filtered.filter((it) => it.status === st.id);
            return (
              <div
                key={st.id}
                className="brix-kanban-col"
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragId) {
                    updateIssue(dragId, { status: st.id }, `moved status to ${st.label}`);
                    onNotify?.(`Moved ${dragId} -> ${st.label}`);
                    setDragId(null);
                  }
                }}
              >
                <div className="brix-kanban-col__head">
                  <span className="brix-mstatus brix-mstatus--mini" style={{ background: st.bg, padding: "4px 10px" }}>{st.label}</span>
                  <span className="tabular" style={{ fontSize: 12, color: "var(--brix-quiet)" }}>{colItems.length}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {colItems.map((it) => {
                    const pr = PRIORITIES.find((p) => p.id === it.priority) || PRIORITIES[2];
                    const owner = memberOf(it.assignee);
                    return (
                      <motion.article
                        key={it.id}
                        draggable
                        whileHover={{ y: -2 }}
                        onDragStart={() => setDragId(it.id)}
                        className="brix-kanban-card"
                        onClick={() => openTicket(it.id, "overview")}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{it.id}</span>
                          <span className="brix-mstatus brix-mstatus--mini" style={{ background: pr.bg }}>{pr.id}</span>
                        </div>
                        <div style={{ fontSize: 13.5, lineHeight: 1.4 }}>{it.title}</div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11.5, color: "var(--brix-muted)" }}>
                          <span>{it.campus}</span>
                          <span className="brix-mavatar" style={{ background: owner.color, width: 22, height: 22, fontSize: 10 }}>{owner.initials}</span>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================== VIEW 3: SPRINT TIMELINE ===================== */}
      {view === "timeline" && (
        <div className="brix-card" style={{ gap: 12 }}>
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Sprint Gantt Timeline (Dec 2026)</h2>
              <p className="brix-card__sub">Click any schedule bar to inspect or adjust milestone dates in the side-peek page.</p>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {filtered.map((it) => {
              const st = STATUS_META.find((s) => s.id === it.status) || STATUS_META[4];
              const startDay = Number((it.startDate || "2026-12-08").split("-")[2]) || 8;
              const endDay = Number((it.dueDate || "2026-12-16").split("-")[2]) || 16;
              const leftPct = Math.max(0, Math.min(72, ((startDay - 5) / 22) * 100));
              const widthPct = Math.max(14, Math.min(100 - leftPct, ((Math.max(endDay, startDay + 2) - startDay) / 22) * 100));
              return (
                <button
                  key={it.id}
                  type="button"
                  className="brix-timeline-row"
                  onClick={() => openTicket(it.id, "overview")}
                >
                  <div className="brix-timeline-row__label">
                    <span className="tabular" style={{ fontSize: 11, color: "var(--brix-quiet)" }}>{it.id}</span>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.title}</span>
                  </div>
                  <div className="brix-timeline-row__track">
                    <div className="brix-timeline-row__bar" style={{ left: `${leftPct}%`, width: `${widthPct}%`, background: st.bg }}>
                      <span>{fmtShortRange(it.startDate, it.dueDate)}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Multi-Select Bulk Action Bar */}
      <AnimatePresence>
        {selectedIds.length > 0 && (
          <motion.div
            className="brix-bulk-bar"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={BRIX_SPRING.snappy}
          >
            <span className="brix-bulk-bar__count tabular">{selectedIds.length}</span>
            <span style={{ fontSize: 13 }}>Items selected</span>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {STATUS_META.slice(0, 4).map((s) => (
                <button key={s.id} type="button" className="brix-mstatus brix-mstatus--mini" style={{ background: s.bg, padding: "5px 10px" }} onClick={() => applyBulkStatus(s.id)}>
                  {s.label}
                </button>
              ))}
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={deleteSelected}>
                <HugeiconsIcon icon={Delete02Icon} size={13} /> Delete
              </button>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setSelectedIds([])}>
                <HugeiconsIcon icon={Cancel01Icon} size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================== EDITORIAL RECORD PAGE PEEK (SIDE / CENTER / FULL PAGE) ===================== */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {activeIssue && (
            <div
              className={`brix-peek-backdrop brix-peek-backdrop--${peekMode}`}
              onClick={(e) => { if (e.target === e.currentTarget) setActiveIssueId(null); }}
            >
            <motion.aside
              key={`brix-peek-${peekMode}`}
              className={`brix-peek-sheet brix-peek-sheet--${peekMode}`}
              initial={peekMode === "side" ? { opacity: 0, x: 40 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: 0 }}
              exit={peekMode === "side" ? { opacity: 0, x: 40 } : { opacity: 0, scale: 0.96, y: 14 }}
              transition={BRIX_SPRING.drawer}
            >
              {/* Clean Editorial Top Bar */}
              <div className="brix-peek-topbar">
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setActiveIssueId(null)} aria-label="Close">
                    <HugeiconsIcon icon={Cancel01Icon} size={14} />
                  </button>
                  <div className="brix-board-tabs" style={{ margin: 0, gap: 4 }}>
                    {[
                      { id: "side", label: "Side peek" },
                      { id: "center", label: "Center peek" },
                      { id: "full", label: "Full page" }
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={`brix-board-tab ${peekMode === m.id ? "is-active" : ""}`}
                        style={{ padding: "4px 8px", fontSize: 12 }}
                        onClick={() => setPeekMode(m.id)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => updateIssue(activeIssue.id, { starred: !activeIssue.starred })}
                    style={{ color: activeIssue.starred ? "#fdab3d" : "var(--brix-muted)" }}
                    aria-label="Favorite"
                  >
                    <HugeiconsIcon icon={FavouriteIcon} size={14} />
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => onAskAi?.(`Help resolve ${activeIssue.id} (${activeIssue.status}): ${activeIssue.title}`)}
                  >
                    <HugeiconsIcon icon={SparklesIcon} size={13} /> Ask AI
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => {
                      setIssues((prev) => prev.filter((x) => x.id !== activeIssue.id));
                      setActiveIssueId(null);
                      onNotify?.(`Deleted ${activeIssue.id}`);
                    }}
                    aria-label="Delete"
                  >
                    <HugeiconsIcon icon={Delete02Icon} size={14} />
                  </button>
                </div>
              </div>

              {/* Clean Editorial Page Canvas (No Tacky Gradient Banners) */}
              <div className="brix-peek-body brix-peek-body--editorial">
                <div style={{ fontSize: 12, color: "var(--brix-quiet)" }}>
                  {activeIssue.cycle} / <span className="tabular">{activeIssue.id}</span>
                </div>

                <textarea
                  rows={2}
                  className="brix-peek-title brix-peek-title--editorial"
                  value={activeIssue.title}
                  onChange={(e) => updateIssue(activeIssue.id, { title: e.target.value })}
                  placeholder="Untitled"
                />

                {/* Flat Key-Value Properties Table (Direct on Canvas, Zero Boxes) */}
                <div className="brix-peek-props brix-peek-props--flat">
                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key"><HugeiconsIcon icon={Layers01Icon} size={14} /> Status</span>
                    <div className="brix-peek-prop__val">
                      <select
                        className="brix-mstatus"
                        style={{ background: activeStatusMeta.bg, width: "auto", minWidth: 136, padding: "6px 28px 6px 12px", borderRadius: 8 }}
                        value={activeIssue.status}
                        onChange={(e) => updateIssue(activeIssue.id, { status: e.target.value }, `changed Status to ${STATUS_META.find((s) => s.id === e.target.value)?.label}`)}
                      >
                        {STATUS_META.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key"><HugeiconsIcon icon={Flag02Icon} size={14} /> Priority</span>
                    <div className="brix-peek-prop__val">
                      <select
                        className="brix-mstatus"
                        style={{ background: activePrioMeta.bg, width: "auto", minWidth: 112, padding: "6px 28px 6px 12px", borderRadius: 8 }}
                        value={activeIssue.priority}
                        onChange={(e) => updateIssue(activeIssue.id, { priority: e.target.value }, `set Priority to ${e.target.value}`)}
                      >
                        {PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.id}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key"><HugeiconsIcon icon={UserCircleIcon} size={14} /> Owner</span>
                    <div className="brix-peek-prop__val">
                      <span className="brix-mavatar" style={{ background: memberOf(activeIssue.assignee).color, width: 22, height: 22, fontSize: 10 }}>
                        {memberOf(activeIssue.assignee).initials}
                      </span>
                      <select
                        className="brix-peek-flat-select"
                        value={activeIssue.assignee}
                        onChange={(e) => updateIssue(activeIssue.id, { assignee: e.target.value }, `assigned owner to ${e.target.value}`)}
                      >
                        {TEAM_MEMBERS.map((m) => <option key={m.name} value={m.name}>{m.name}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key"><HugeiconsIcon icon={Time02Icon} size={14} /> Sprint</span>
                    <div className="brix-peek-prop__val">
                      <select
                        className="brix-peek-flat-select"
                        value={activeIssue.cycle}
                        onChange={(e) => updateIssue(activeIssue.id, { cycle: e.target.value }, `moved to ${e.target.value}`)}
                      >
                        {SPRINT_GROUPS.map((g) => <option key={g.id} value={g.id}>{g.id}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key"><HugeiconsIcon icon={Location01Icon} size={14} /> Campus</span>
                    <div className="brix-peek-prop__val">
                      <select
                        className="brix-peek-flat-select"
                        value={activeIssue.campus}
                        onChange={(e) => updateIssue(activeIssue.id, { campus: e.target.value }, `set Campus to ${e.target.value}`)}
                      >
                        {CAMPUSES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key"><HugeiconsIcon icon={Calendar03Icon} size={14} /> Timeline</span>
                    <div className="brix-peek-prop__val" style={{ gap: 6, flexWrap: "wrap" }}>
                      <input type="date" className="brix-peek-flat-select" value={activeIssue.startDate || "2026-12-10"} onChange={(e) => updateIssue(activeIssue.id, { startDate: e.target.value })} />
                      <span style={{ color: "var(--brix-quiet)", fontSize: 12 }}>→</span>
                      <input type="date" className="brix-peek-flat-select" value={activeIssue.dueDate || "2026-12-18"} onChange={(e) => updateIssue(activeIssue.id, { dueDate: e.target.value })} />
                    </div>
                  </div>

                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key"><HugeiconsIcon icon={CheckListIcon} size={14} /> Points</span>
                    <div className="brix-peek-prop__val" style={{ gap: 4 }}>
                      {POINT_OPTIONS.map((pt) => (
                        <button
                          key={pt}
                          type="button"
                          className={`brix-peek-pt ${Number(activeIssue.points) === pt ? "is-active" : ""}`}
                          onClick={() => updateIssue(activeIssue.id, { points: pt }, `set estimate to ${pt} pts`)}
                        >
                          {pt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key"><HugeiconsIcon icon={Tag01Icon} size={14} /> Tags</span>
                    <div className="brix-peek-prop__val" style={{ gap: 6, flexWrap: "wrap" }}>
                      {(activeIssue.labels || []).map((tag) => (
                        <span key={tag} className="brix-peek-tag">
                          {tag}
                          <button type="button" onClick={() => updateIssue(activeIssue.id, { labels: (activeIssue.labels || []).filter((x) => x !== tag) })}>×</button>
                        </span>
                      ))}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const t = newTag.trim();
                          if (t && !(activeIssue.labels || []).includes(t)) updateIssue(activeIssue.id, { labels: [...(activeIssue.labels || []), t] });
                          setNewTag("");
                        }}
                      >
                        <input type="text" className="brix-peek-tag-input" placeholder="+ Tag" value={newTag} onChange={(e) => setNewTag(e.target.value)} />
                      </form>
                    </div>
                  </div>
                </div>

                {/* Underline Section Tabs */}
                <div className="brix-board-tabs" style={{ marginTop: 4 }}>
                  {[
                    { id: "overview", label: "Page & Subitems" },
                    { id: "updates", label: `Updates (${(activeIssue.comments || []).length})` },
                    { id: "files", label: `Files (${(activeIssue.files || []).length})` },
                    { id: "activity", label: "Activity Log" }
                  ].map((t) => (
                    <button key={t.id} type="button" className={`brix-board-tab ${drawerTab === t.id ? "is-active" : ""}`} onClick={() => setDrawerTab(t.id)}>
                      {t.label}
                    </button>
                  ))}
                </div>

                {drawerTab === "overview" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div className="brix-peek-callout">
                      <span className="brix-peek-callout__dot" style={{ background: activeStatusMeta.bg }} />
                      <input
                        type="text"
                        className="brix-peek-callout__input"
                        value={activeIssue.callout || ""}
                        onChange={(e) => updateIssue(activeIssue.id, { callout: e.target.value })}
                        placeholder="Add key decision or blocker callout..."
                      />
                    </div>

                    <textarea
                      rows={4}
                      className="brix-peek-notes"
                      value={activeIssue.desc}
                      onChange={(e) => updateIssue(activeIssue.id, { desc: e.target.value })}
                      placeholder="Write notes, technical specs, or acceptance criteria..."
                    />

                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 13, fontWeight: 500 }}>Subitems ({activeDoneSubs}/{activeSubtasks.length})</span>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 90, height: 6, borderRadius: 999, background: "rgba(0,200,117,0.16)", overflow: "hidden" }}>
                            <div style={{ width: `${activeSubPct}%`, height: "100%", background: "#00c875" }} />
                          </div>
                          <span className="tabular" style={{ fontSize: 12, color: "var(--brix-muted)" }}>{activeSubPct}%</span>
                        </div>
                      </div>
                      {activeSubtasks.map((st) => (
                        <div key={st.id} className="brix-msub-row" style={{ borderRadius: 10 }}>
                          <button
                            type="button"
                            className={`brix-mchk ${st.done ? "is-checked" : ""}`}
                            onClick={() => updateIssue(activeIssue.id, { subtasks: activeSubtasks.map((x) => (x.id === st.id ? { ...x, done: !x.done } : x)) })}
                          >
                            {st.done && <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.5} />}
                          </button>
                          <span style={{ flex: 1, fontSize: 13, textDecoration: st.done ? "line-through" : "none", opacity: st.done ? 0.55 : 1 }}>{st.label}</span>
                          <span className="brix-mstatus brix-mstatus--mini" style={{ background: st.done ? "#00c875" : "#fdab3d" }}>{st.done ? "Done" : "Working"}</span>
                        </div>
                      ))}
                      <form
                        className="brix-msub-add"
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!newSubtask.trim()) return;
                          updateIssue(activeIssue.id, { subtasks: [...activeSubtasks, { id: `sub-${Date.now()}`, label: newSubtask.trim(), done: false, owner: activeIssue.assignee }] });
                          setNewSubtask("");
                        }}
                      >
                        <HugeiconsIcon icon={Add01Icon} size={13} color="var(--brix-quiet)" />
                        <input type="text" placeholder="+ Add subitem..." value={newSubtask} onChange={(e) => setNewSubtask(e.target.value)} />
                      </form>
                    </div>
                  </div>
                )}

                {drawerTab === "updates" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <form onSubmit={handleAddComment} className="brix-peek-composer">
                      <textarea rows={3} placeholder="Write an update..." value={newComment} onChange={(e) => setNewComment(e.target.value)} />
                      <div className="brix-peek-composer__foot">
                        <div style={{ display: "flex", gap: 6 }}>
                          {["@M. Reyes", "@D. Patel", "Field Update"].map((c) => (
                            <button key={c} type="button" className="brix-peek-chip" onClick={() => setNewComment((p) => (p ? `${p} ${c} ` : `${c} `))}>{c}</button>
                          ))}
                        </div>
                        <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Update</button>
                      </div>
                    </form>
                    {(activeIssue.comments || []).map((c) => (
                      <div key={c.id} className="brix-peek-update-card">
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span className="brix-mavatar" style={{ background: memberOf(c.author).color, width: 24, height: 24, fontSize: 10 }}>{memberOf(c.author).initials}</span>
                            <span style={{ fontSize: 13, fontWeight: 500 }}>{c.author}</span>
                          </div>
                          <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{c.time}</span>
                        </div>
                        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5 }}>{c.text}</p>
                        <div style={{ display: "flex", gap: 14 }}>
                          <button type="button" className="brix-peek-action-link" onClick={() => updateIssue(activeIssue.id, { comments: (activeIssue.comments || []).map((x) => (x.id === c.id ? { ...x, liked: !x.liked, likes: (x.likes || 0) + (x.liked ? -1 : 1) } : x)) })}>
                            Like {(c.likes || 0) > 0 ? `(${c.likes})` : ""}
                          </button>
                          <button type="button" className="brix-peek-action-link" onClick={() => setOpenReplyFor((p) => (p === c.id ? null : c.id))}>
                            Reply {(c.replies?.length || 0) > 0 ? `(${c.replies.length})` : ""}
                          </button>
                        </div>
                        {(c.replies || []).map((r) => (
                          <div key={r.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4, marginLeft: 16 }}>
                            <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{r.author} · {r.time}</span>
                            <span style={{ fontSize: 13 }}>{r.text}</span>
                          </div>
                        ))}
                        {openReplyFor === c.id && (
                          <form onSubmit={(e) => handleAddReply(e, c.id)} style={{ display: "flex", gap: 8 }}>
                            <input type="text" placeholder="Write a reply..." value={replyDrafts[c.id] || ""} onChange={(e) => setReplyDrafts((p) => ({ ...p, [c.id]: e.target.value }))} style={{ flex: 1, minHeight: 32, padding: "0 10px", borderRadius: 10, border: 0, background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }} />
                            <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Reply</button>
                          </form>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {drawerTab === "files" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>Attached Files</span>
                      <div>
                        <input ref={fileInputRef} type="file" hidden onChange={handleFileAttach} />
                        <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => fileInputRef.current?.click()}>
                          <HugeiconsIcon icon={Attachment01Icon} size={13} /> Attach File
                        </button>
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 10 }}>
                      {(activeIssue.files || []).map((f) => (
                        <div key={f.id} className="brix-peek-file-card">
                          <FileTypeLogo filename={f.name} size={34} />
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</div>
                            <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{f.size} · {f.date}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {drawerTab === "activity" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {(activeIssue.activity || []).map((a) => (
                      <div key={a.id} className="brix-inner-row" style={{ justifyContent: "space-between" }}>
                        <span style={{ fontSize: 13 }}>{a.actor} {a.action}</span>
                        <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{a.time}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
