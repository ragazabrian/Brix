/* Brix Platform · Sprint Groups Board, Drag-and-Drop Kanban & Multi-Mode Item Peek Workspace
 * Zero Divider Lines · Inline Add Rows · Color Status Blocks · Subitems · Updates · Files · Activity Log
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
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
  File02Icon,
  Flag02Icon,
  Layers01Icon,
  Location01Icon,
  SparklesIcon,
  Tag01Icon,
  Tick02Icon,
  Time02Icon,
  UserCircleIcon
} from "@hugeicons/core-free-icons";
import { BRIX_SPRING } from "../utils/brixMotion.js";
import FileTypeLogo from "./FileTypeLogo.jsx";

const ISSUES_KEY = "brix_issues_v1";

const STATUS_META = [
  { id: "Backlog", label: "Not Started", color: "#64748b", bg: "#64748b" },
  { id: "In Progress", label: "Working on it", color: "#f59e0b", bg: "#f59e0b" },
  { id: "In Review", label: "In Review", color: "#8b5cf6", bg: "#8b5cf6" },
  { id: "Blocked", label: "Stuck", color: "#ef4444", bg: "#ef4444" },
  { id: "Done", label: "Done", color: "#22c55e", bg: "#22c55e" }
];

const PRIORITIES = [
  { id: "Urgent", color: "#ef4444" },
  { id: "High", color: "#f59e0b" },
  { id: "Medium", color: "#296ef1" },
  { id: "Low", color: "#64748b" }
];

const SPRINT_GROUPS = [
  { id: "Cycle 14 · Q4 Energization", color: "#296ef1" },
  { id: "Cycle 15 · L3 Testing", color: "#8b5cf6" }
];

const TEAM_MEMBERS = ["Brian Ragaza", "M. Reyes", "D. Patel", "L. Chen", "S. Okafor"];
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
      { id: "a2", actor: "L. Chen", action: "attached DFW11_Hall2_Switchgear_OneLine.pdf", time: "Yesterday 16:40" },
      { id: "a3", actor: "Brian Ragaza", action: "created item BRX-101 in Cycle 14", time: "Dec 08" }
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
    files: [
      { id: "f5", name: "DFW11_GateA_Logistics_Plan.dwg", size: "3.4 MB", uploader: "D. Patel", date: "Dec 10" }
    ],
    activity: [
      { id: "a5", actor: "D. Patel", action: "completed subtask Notify Gate A security", time: "Today 07:45" }
    ]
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
    files: [
      { id: "f6", name: "Hall34_BX200_L3_Script.pdf", size: "2.1 MB", uploader: "D. Patel", date: "Dec 10" }
    ],
    activity: [
      { id: "a6", actor: "D. Patel", action: "started L3 functional soak sequence", time: "Today 06:50" }
    ]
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
    files: [
      { id: "f7", name: "CMH05_RoofChiller_Model.rvt", size: "28.4 MB", uploader: "L. Chen", date: "Dec 08" }
    ],
    activity: [
      { id: "a7", actor: "L. Chen", action: "uploaded CMH05_RoofChiller_Model.rvt", time: "Dec 08" }
    ]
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
    activity: [
      { id: "a8", actor: "Brian Ragaza", action: "marked item Done", time: "Yesterday 14:15" }
    ]
  }
];

function initialsOf(name = "") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("") || "BR";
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
  const [view, setView] = useState("groups"); // "groups" | "kanban"
  const [query, setQuery] = useState("");
  const [prioFilter, setPrioFilter] = useState("All");
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [inlineDrafts, setInlineDrafts] = useState({});
  const [activeIssueId, setActiveIssueId] = useState(null);
  const [peekMode, setPeekMode] = useState("side"); // "side" | "center" | "full"
  const [drawerTab, setDrawerTab] = useState("overview"); // "overview" | "updates" | "files" | "activity"
  const [statusMenuOpen, setStatusMenuOpen] = useState(false);
  const [prioMenuOpen, setPrioMenuOpen] = useState(false);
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
    if (!activeIssueId) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setStatusMenuOpen(false);
        setPrioMenuOpen(false);
        setActiveIssueId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIssueId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return issues.filter((it) => {
      if (prioFilter !== "All" && it.priority !== prioFilter) return false;
      if (!q) return true;
      return `${it.id} ${it.title} ${it.campus} ${it.assignee} ${(it.labels || []).join(" ")}`.toLowerCase().includes(q);
    });
  }, [issues, query, prioFilter]);

  const activeIssue = issues.find((i) => i.id === activeIssueId) || null;

  function openTicket(id) {
    setActiveIssueId(id);
    setDrawerTab("overview");
    setStatusMenuOpen(false);
    setPrioMenuOpen(false);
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

  function deleteIssue(id) {
    setIssues((prev) => prev.filter((it) => it.id !== id));
    setActiveIssueId(null);
    onNotify?.(`Deleted ${id}`);
  }

  function cycleStatus(it) {
    const idx = STATUS_META.findIndex((s) => s.id === it.status);
    const next = STATUS_META[(idx + 1) % STATUS_META.length];
    updateIssue(it.id, { status: next.id }, `changed Status to ${next.label}`);
    onNotify?.(`${it.id} -> ${next.label}`);
  }

  function cyclePriority(it) {
    const idx = PRIORITIES.findIndex((p) => p.id === it.priority);
    const next = PRIORITIES[(idx + 1) % PRIORITIES.length];
    updateIssue(it.id, { priority: next.id }, `set Priority to ${next.id}`);
  }

  function addInlineItem(cycleName, statusDefault = "Backlog") {
    const text = (inlineDrafts[cycleName] || "").trim();
    if (!text) return;
    const maxNum = issues.reduce((mx, it) => Math.max(mx, Number(String(it.id).replace(/\D/g, "")) || 100), 100);
    const created = {
      id: `BRX-${maxNum + 1}`,
      title: text,
      desc: "Add project scope, engineering specs, or field notes here.",
      callout: "Key Decision: Add blocker or owner handoff notes.",
      status: statusDefault,
      priority: "Medium",
      campus: "DFW 11.034",
      assignee: "Brian Ragaza",
      points: 3,
      startDate: "2026-12-11",
      dueDate: "2026-12-18",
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
    onNotify?.(`Created ${created.id} in ${cycleName}`);
  }

  function handleAddSubtask(e) {
    e.preventDefault();
    if (!activeIssue || !newSubtask.trim()) return;
    const label = newSubtask.trim();
    updateIssue(
      activeIssue.id,
      {
        subtasks: [...(activeIssue.subtasks || []), { id: `sub-${Date.now()}`, label, done: false, owner: activeIssue.assignee }]
      },
      `added subitem "${label}"`
    );
    setNewSubtask("");
  }

  function handleAddComment(e) {
    e.preventDefault();
    if (!activeIssue || !newComment.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const text = newComment.trim();
    updateIssue(
      activeIssue.id,
      {
        comments: [
          { id: `cm-${Date.now()}`, author: "Brian Ragaza", time: now, text, likes: 0, liked: false, replies: [] },
          ...(activeIssue.comments || [])
        ]
      },
      "posted an update"
    );
    setNewComment("");
  }

  function toggleLikeComment(commentId) {
    if (!activeIssue) return;
    updateIssue(activeIssue.id, {
      comments: (activeIssue.comments || []).map((c) =>
        c.id === commentId ? { ...c, liked: !c.liked, likes: (c.likes || 0) + (c.liked ? -1 : 1) } : c
      )
    });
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
          c.id === commentId
            ? { ...c, replies: [...(c.replies || []), { id: `rep-${Date.now()}`, author: "Brian Ragaza", time: now, text }] }
            : c
        )
      },
      "replied to an update"
    );
    setReplyDrafts((p) => ({ ...p, [commentId]: "" }));
    setOpenReplyFor(null);
  }

  function handleAddTag(e) {
    e.preventDefault();
    const t = newTag.trim();
    if (!activeIssue || !t) return;
    const existing = activeIssue.labels || [];
    if (!existing.includes(t)) {
      updateIssue(activeIssue.id, { labels: [...existing, t] }, `added tag #${t}`);
    }
    setNewTag("");
  }

  function handleFileAttach(e) {
    const file = e.target.files?.[0];
    if (!file || !activeIssue) return;
    const mb = file.size > 1024 * 1024 ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    const entry = {
      id: `f-${Date.now()}`,
      name: file.name,
      size: mb,
      uploader: "Brian Ragaza",
      date: "Just now"
    };
    updateIssue(activeIssue.id, { files: [entry, ...(activeIssue.files || [])] }, `attached ${file.name}`);
    onNotify?.(`Attached ${file.name} to ${activeIssue.id}`);
    e.target.value = "";
  }

  const totalPoints = filtered.reduce((acc, it) => acc + (it.points || 3), 0);
  const donePoints = filtered.filter((it) => it.status === "Done").reduce((acc, it) => acc + (it.points || 3), 0);
  const sprintPct = totalPoints ? Math.round((donePoints / totalPoints) * 100) : 0;

  const activeStatusMeta = activeIssue ? STATUS_META.find((s) => s.id === activeIssue.status) || STATUS_META[0] : STATUS_META[0];
  const activePrioMeta = activeIssue ? PRIORITIES.find((p) => p.id === activeIssue.priority) || PRIORITIES[2] : PRIORITIES[2];
  const activeGroupMeta = activeIssue ? SPRINT_GROUPS.find((g) => g.id === activeIssue.cycle) || SPRINT_GROUPS[0] : SPRINT_GROUPS[0];
  const activeSubtasks = activeIssue?.subtasks || [];
  const activeDoneSubs = activeSubtasks.filter((s) => s.done).length;
  const activeSubPct = activeSubtasks.length ? Math.round((activeDoneSubs / activeSubtasks.length) * 100) : 0;

  return (
    <section className="brix-section-stack">
      {/* Workspace Header */}
      <div className="brix-welcome-bar" style={{ paddingBottom: 4 }}>
        <div>
          <h1 className="brix-page-h1">Tickets &amp; Sprints</h1>
          <p className="brix-card__sub" style={{ marginTop: 4 }}>
            Grouped sprint boards, clickable color status blocks, drag-and-drop Kanban, and interactive record pages.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <div className="brix-seg">
            <button type="button" className={`brix-seg__btn ${view === "groups" ? "is-active" : ""}`} onClick={() => setView("groups")}>
              Sprint Board
            </button>
            <button type="button" className={`brix-seg__btn ${view === "kanban" ? "is-active" : ""}`} onClick={() => setView("kanban")}>
              Kanban
            </button>
          </div>
          <input
            type="search"
            placeholder="Search tickets..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ minHeight: 36, padding: "0 14px", borderRadius: 999, border: 0, background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
          />
          <select
            value={prioFilter}
            aria-label="Filter by priority"
            onChange={(e) => setPrioFilter(e.target.value)}
            style={{ minHeight: 36, padding: "0 12px", borderRadius: 999, border: 0, background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
          >
            <option value="All">All Priorities</option>
            {PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.id}</option>)}
          </select>
        </div>
      </div>

      {/* Sprint Velocity Summary Strip */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div className="brix-inner-row" style={{ gap: 12, padding: "10px 16px" }}>
          <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>Active Sprint Velocity</span>
          <div style={{ width: 120, height: 7, borderRadius: 999, background: "rgba(41,110,241,0.16)", overflow: "hidden" }}>
            <div style={{ width: `${sprintPct}%`, height: "100%", borderRadius: 999, background: "#296ef1" }} />
          </div>
          <span className="tabular" style={{ fontSize: 13 }}>{donePoints}/{totalPoints} pts ({sprintPct}%)</span>
        </div>
        <span className="brix-prov brix-prov--observed">{filtered.length} Active Items</span>
        <span className="brix-prov">{filtered.filter((i) => i.status === "Blocked").length} Stuck</span>
      </div>

      {/* ===================== VIEW 1: GROUPED SPRINT BOARD ===================== */}
      {view === "groups" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {SPRINT_GROUPS.map((grp) => {
            const grpRows = filtered.filter((i) => i.cycle === grp.id);
            const isCollapsed = Boolean(collapsedGroups[grp.id]);
            return (
              <div key={grp.id} className="brix-sprint-group">
                <button
                  type="button"
                  className="brix-sprint-group__head"
                  onClick={() => setCollapsedGroups((p) => ({ ...p, [grp.id]: !p[grp.id] }))}
                >
                  <span style={{ color: grp.color, fontSize: 15 }}>{isCollapsed ? "▸" : "▾"}</span>
                  <h2 style={{ margin: 0, fontSize: 17, color: grp.color }}>{grp.id}</h2>
                  <span className="brix-prov tabular">{grpRows.length} items</span>
                </button>

                {!isCollapsed && (
                  <div className="brix-sprint-rows">
                    <div className="brix-sprint-colheads">
                      <span>Item</span>
                      <span>Owner</span>
                      <span>Status</span>
                      <span>Priority</span>
                      <span>Campus</span>
                      <span>Pts</span>
                    </div>

                    {grpRows.map((it) => {
                      const stMeta = STATUS_META.find((s) => s.id === it.status) || STATUS_META[0];
                      const prMeta = PRIORITIES.find((p) => p.id === it.priority) || PRIORITIES[2];
                      const doneSubs = (it.subtasks || []).filter((s) => s.done).length;
                      const updatesCount = (it.comments || []).length;
                      return (
                        <div
                          key={it.id}
                          className="brix-sprint-row"
                          style={{ borderLeft: `4px solid ${grp.color}` }}
                        >
                          <button
                            type="button"
                            className="brix-sprint-row__title"
                            onClick={() => openTicket(it.id)}
                          >
                            <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)", flexShrink: 0 }}>{it.id}</span>
                            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.title}</span>
                            {(it.subtasks?.length || 0) > 0 && (
                              <span className="brix-prov tabular" style={{ flexShrink: 0 }}>{doneSubs}/{it.subtasks.length}</span>
                            )}
                            {updatesCount > 0 && (
                              <span className="brix-prov tabular" style={{ flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 4 }}>
                                <HugeiconsIcon icon={Comment01Icon} size={11} /> {updatesCount}
                              </span>
                            )}
                          </button>

                          <div className="brix-sprint-cell">
                            <span className="brix-owner-pill">{it.assignee.split(" ")[0]}</span>
                          </div>

                          <button
                            type="button"
                            className="brix-color-block"
                            style={{ background: stMeta.bg }}
                            onClick={() => cycleStatus(it)}
                            title="Click to cycle status"
                          >
                            {stMeta.label}
                          </button>

                          <button
                            type="button"
                            className="brix-color-block"
                            style={{ background: prMeta.color, opacity: 0.9 }}
                            onClick={() => cyclePriority(it)}
                            title="Click to cycle priority"
                          >
                            {prMeta.id}
                          </button>

                          <div className="brix-sprint-cell" style={{ fontSize: 12, color: "var(--brix-muted)" }}>
                            {it.campus}
                          </div>

                          <div className="brix-sprint-cell tabular" style={{ fontSize: 12.5 }}>
                            {it.points || 3}
                          </div>
                        </div>
                      );
                    })}

                    {/* Inline + Add Item Row */}
                    <form
                      className="brix-sprint-add"
                      style={{ borderLeft: `4px solid ${grp.color}` }}
                      onSubmit={(e) => {
                        e.preventDefault();
                        addInlineItem(grp.id);
                      }}
                    >
                      <HugeiconsIcon icon={Add01Icon} size={14} color="var(--brix-quiet)" />
                      <input
                        type="text"
                        placeholder={`+ Add item to ${grp.id}...`}
                        value={inlineDrafts[grp.id] || ""}
                        onChange={(e) => setInlineDrafts((p) => ({ ...p, [grp.id]: e.target.value }))}
                      />
                      {(inlineDrafts[grp.id] || "").trim() && (
                        <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm" style={{ minHeight: 28 }}>
                          Add
                        </button>
                      )}
                    </form>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ===================== VIEW 2: DRAG-AND-DROP KANBAN BOARD ===================== */}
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
                  <span className="brix-color-dot" style={{ background: st.color }} />
                  <span style={{ fontSize: 13.5 }}>{st.label}</span>
                  <span className="tabular" style={{ fontSize: 12, color: "var(--brix-quiet)" }}>{colItems.length}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {colItems.map((it) => {
                    const pr = PRIORITIES.find((p) => p.id === it.priority) || PRIORITIES[2];
                    const doneSubs = (it.subtasks || []).filter((s) => s.done).length;
                    return (
                      <motion.article
                        key={it.id}
                        draggable
                        whileHover={{ y: -2 }}
                        onDragStart={() => setDragId(it.id)}
                        className="brix-kanban-card"
                        onClick={() => openTicket(it.id)}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                          <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{it.id}</span>
                          <span className="brix-color-dot" style={{ background: pr.color }} title={pr.id} />
                        </div>
                        <div style={{ fontSize: 13.5, lineHeight: 1.38 }}>{it.title}</div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11.5, color: "var(--brix-muted)" }}>
                          <span>{it.campus}</span>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            {(it.subtasks?.length || 0) > 0 && <span className="tabular">{doneSubs}/{it.subtasks.length}</span>}
                            <span className="brix-owner-pill" style={{ padding: "2px 8px", fontSize: 11 }}>{it.assignee.split(" ")[0]}</span>
                          </div>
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

      {/* ===================== MULTI-MODE ITEM PEEK WORKSPACE (SIDE / CENTER / FULL PAGE) ===================== */}
      <AnimatePresence>
        {activeIssue && (
          <div
            className={`brix-peek-backdrop brix-peek-backdrop--${peekMode}`}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setStatusMenuOpen(false);
                setPrioMenuOpen(false);
                setActiveIssueId(null);
              }
            }}
          >
            <motion.aside
              key={`brix-peek-${peekMode}`}
              className={`brix-peek-sheet brix-peek-sheet--${peekMode}`}
              initial={peekMode === "side" ? { opacity: 0, x: 42 } : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: 0 }}
              exit={peekMode === "side" ? { opacity: 0, x: 42 } : { opacity: 0, scale: 0.96, y: 16 }}
              transition={BRIX_SPRING.drawer}
            >
              {/* Top Utility Bar (Peek Mode Switcher + Breadcrumb + Actions) */}
              <div className="brix-peek-topbar">
                <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => setActiveIssueId(null)}
                    aria-label="Close record"
                    title="Close (Esc)"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={14} />
                  </button>
                  <div className="brix-seg" style={{ padding: 2 }}>
                    <button
                      type="button"
                      className={`brix-seg__btn ${peekMode === "side" ? "is-active" : ""}`}
                      style={{ minHeight: 26, padding: "0 10px", fontSize: 11.5 }}
                      onClick={() => setPeekMode("side")}
                    >
                      Side Peek
                    </button>
                    <button
                      type="button"
                      className={`brix-seg__btn ${peekMode === "center" ? "is-active" : ""}`}
                      style={{ minHeight: 26, padding: "0 10px", fontSize: 11.5 }}
                      onClick={() => setPeekMode("center")}
                    >
                      Center
                    </button>
                    <button
                      type="button"
                      className={`brix-seg__btn ${peekMode === "full" ? "is-active" : ""}`}
                      style={{ minHeight: 26, padding: "0 10px", fontSize: 11.5 }}
                      onClick={() => setPeekMode("full")}
                    >
                      Full Page
                    </button>
                  </div>
                  <span className="brix-peek-crumb">
                    {activeIssue.cycle.split(" · ")[0]} / <span className="tabular">{activeIssue.id}</span>
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => updateIssue(activeIssue.id, { starred: !activeIssue.starred }, activeIssue.starred ? "removed from favorites" : "starred item")}
                    aria-label="Star item"
                    style={{ color: activeIssue.starred ? "#f59e0b" : "var(--brix-muted)" }}
                  >
                    <HugeiconsIcon icon={FavouriteIcon} size={14} />
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => onAskAi?.(`Analyze and recommend next actions for ${activeIssue.id} (${activeIssue.status}): ${activeIssue.title}`)}
                  >
                    <HugeiconsIcon icon={SparklesIcon} size={13} /> Ask AI
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => deleteIssue(activeIssue.id)}
                    aria-label="Delete item"
                    title="Delete item"
                  >
                    <HugeiconsIcon icon={Delete02Icon} size={14} />
                  </button>
                </div>
              </div>

              {/* Scrollable Record Body */}
              <div className="brix-peek-body">
                {/* Subtle Cover Accent Strip */}
                <div
                  className="brix-peek-cover"
                  style={{
                    background: `linear-gradient(120deg, ${activeGroupMeta.color}26 0%, ${activeStatusMeta.bg}22 100%)`
                  }}
                >
                  <span className="brix-prov tabular" style={{ background: "var(--brix-surface)", color: activeGroupMeta.color }}>
                    {activeIssue.id}
                  </span>
                  <span className="brix-prov" style={{ background: activeStatusMeta.bg, color: "#ffffff" }}>
                    {activeStatusMeta.label}
                  </span>
                </div>

                {/* Large Editable Page Title */}
                <textarea
                  rows={2}
                  className="brix-peek-title"
                  value={activeIssue.title}
                  onChange={(e) => updateIssue(activeIssue.id, { title: e.target.value })}
                  placeholder="Untitled item"
                />

                {/* Structured Key-Value Properties Table (Zero Divider Lines) */}
                <div className="brix-peek-props">
                  {/* Status Row */}
                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key">
                      <HugeiconsIcon icon={Layers01Icon} size={14} /> Status
                    </span>
                    <div className="brix-peek-prop__val" style={{ position: "relative" }}>
                      <button
                        type="button"
                        className="brix-color-block"
                        style={{ background: activeStatusMeta.bg, minWidth: 136, padding: "6px 14px" }}
                        onClick={() => {
                          setStatusMenuOpen((v) => !v);
                          setPrioMenuOpen(false);
                        }}
                      >
                        {activeStatusMeta.label} ▾
                      </button>
                      {statusMenuOpen && (
                        <div className="brix-peek-popover">
                          {STATUS_META.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              className="brix-color-block"
                              style={{ background: s.bg, width: "100%", padding: "7px 12px" }}
                              onClick={() => {
                                updateIssue(activeIssue.id, { status: s.id }, `changed Status to ${s.label}`);
                                setStatusMenuOpen(false);
                              }}
                            >
                              {s.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Priority Row */}
                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key">
                      <HugeiconsIcon icon={Flag02Icon} size={14} /> Priority
                    </span>
                    <div className="brix-peek-prop__val" style={{ position: "relative" }}>
                      <button
                        type="button"
                        className="brix-color-block"
                        style={{ background: activePrioMeta.color, minWidth: 112, padding: "6px 14px" }}
                        onClick={() => {
                          setPrioMenuOpen((v) => !v);
                          setStatusMenuOpen(false);
                        }}
                      >
                        {activePrioMeta.id} ▾
                      </button>
                      {prioMenuOpen && (
                        <div className="brix-peek-popover">
                          {PRIORITIES.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              className="brix-color-block"
                              style={{ background: p.color, width: "100%", padding: "7px 12px" }}
                              onClick={() => {
                                updateIssue(activeIssue.id, { priority: p.id }, `set Priority to ${p.id}`);
                                setPrioMenuOpen(false);
                              }}
                            >
                              {p.id}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Owner Row */}
                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key">
                      <HugeiconsIcon icon={UserCircleIcon} size={14} /> Owner
                    </span>
                    <div className="brix-peek-prop__val">
                      <span className="brix-peek-avatar">{initialsOf(activeIssue.assignee)}</span>
                      <select
                        className="brix-peek-select"
                        value={activeIssue.assignee}
                        onChange={(e) => updateIssue(activeIssue.id, { assignee: e.target.value }, `assigned owner to ${e.target.value}`)}
                      >
                        {TEAM_MEMBERS.map((m) => <option key={m} value={m}>{m}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Sprint Cycle Row */}
                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key">
                      <HugeiconsIcon icon={Time02Icon} size={14} /> Sprint
                    </span>
                    <div className="brix-peek-prop__val">
                      <select
                        className="brix-peek-select"
                        value={activeIssue.cycle}
                        onChange={(e) => updateIssue(activeIssue.id, { cycle: e.target.value }, `moved to ${e.target.value}`)}
                      >
                        {SPRINT_GROUPS.map((g) => <option key={g.id} value={g.id}>{g.id}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Campus Row */}
                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key">
                      <HugeiconsIcon icon={Location01Icon} size={14} /> Campus
                    </span>
                    <div className="brix-peek-prop__val">
                      <select
                        className="brix-peek-select"
                        value={activeIssue.campus}
                        onChange={(e) => updateIssue(activeIssue.id, { campus: e.target.value }, `set Campus to ${e.target.value}`)}
                      >
                        {CAMPUSES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Timeline Row */}
                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key">
                      <HugeiconsIcon icon={Calendar03Icon} size={14} /> Timeline
                    </span>
                    <div className="brix-peek-prop__val" style={{ gap: 6, flexWrap: "wrap" }}>
                      <input
                        type="date"
                        className="brix-peek-date"
                        value={activeIssue.startDate || "2026-12-10"}
                        onChange={(e) => updateIssue(activeIssue.id, { startDate: e.target.value }, `updated start date to ${e.target.value}`)}
                      />
                      <span style={{ color: "var(--brix-quiet)", fontSize: 12 }}>to</span>
                      <input
                        type="date"
                        className="brix-peek-date"
                        value={activeIssue.dueDate || "2026-12-18"}
                        onChange={(e) => updateIssue(activeIssue.id, { dueDate: e.target.value }, `updated due date to ${e.target.value}`)}
                      />
                    </div>
                  </div>

                  {/* Story Points Row */}
                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key">
                      <HugeiconsIcon icon={CheckListIcon} size={14} /> Points
                    </span>
                    <div className="brix-peek-prop__val" style={{ gap: 6, flexWrap: "wrap" }}>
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

                  {/* Tags Row */}
                  <div className="brix-peek-prop">
                    <span className="brix-peek-prop__key">
                      <HugeiconsIcon icon={Tag01Icon} size={14} /> Tags
                    </span>
                    <div className="brix-peek-prop__val" style={{ gap: 6, flexWrap: "wrap" }}>
                      {(activeIssue.labels || []).map((tag) => (
                        <span key={tag} className="brix-peek-tag">
                          {tag}
                          <button
                            type="button"
                            onClick={() => updateIssue(activeIssue.id, { labels: (activeIssue.labels || []).filter((x) => x !== tag) })}
                            aria-label={`Remove ${tag}`}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <form onSubmit={handleAddTag} style={{ display: "inline-flex" }}>
                        <input
                          type="text"
                          className="brix-peek-tag-input"
                          placeholder="+ Tag"
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                        />
                      </form>
                    </div>
                  </div>
                </div>

                {/* Multi-Tab Item Workspace Navigation */}
                <div className="brix-seg" style={{ width: "fit-content" }}>
                  <button
                    type="button"
                    className={`brix-seg__btn ${drawerTab === "overview" ? "is-active" : ""}`}
                    onClick={() => setDrawerTab("overview")}
                  >
                    Overview &amp; Subitems
                  </button>
                  <button
                    type="button"
                    className={`brix-seg__btn ${drawerTab === "updates" ? "is-active" : ""}`}
                    onClick={() => setDrawerTab("updates")}
                  >
                    Updates ({(activeIssue.comments || []).length})
                  </button>
                  <button
                    type="button"
                    className={`brix-seg__btn ${drawerTab === "files" ? "is-active" : ""}`}
                    onClick={() => setDrawerTab("files")}
                  >
                    Files ({(activeIssue.files || []).length})
                  </button>
                  <button
                    type="button"
                    className={`brix-seg__btn ${drawerTab === "activity" ? "is-active" : ""}`}
                    onClick={() => setDrawerTab("activity")}
                  >
                    Activity Log
                  </button>
                </div>

                {/* TAB 1: OVERVIEW, CALLOUT & SUBITEMS */}
                {drawerTab === "overview" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {/* Editable Callout Block */}
                    <div className="brix-peek-callout">
                      <span className="brix-peek-callout__dot" style={{ background: activeStatusMeta.bg }} />
                      <input
                        type="text"
                        className="brix-peek-callout__input"
                        value={activeIssue.callout || ""}
                        onChange={(e) => updateIssue(activeIssue.id, { callout: e.target.value })}
                        placeholder="Add key decision, safety window, or blocker callout..."
                      />
                    </div>

                    {/* Rich Page Brief / Notes */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>Specification &amp; Notes</span>
                      <textarea
                        rows={4}
                        className="brix-peek-notes"
                        value={activeIssue.desc}
                        onChange={(e) => updateIssue(activeIssue.id, { desc: e.target.value })}
                        placeholder="Write project context, engineering notes, or acceptance criteria..."
                      />
                    </div>

                    {/* Subitems Table with Live Progress Bar */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 13.5, fontWeight: 500 }}>
                          Subitems ({activeDoneSubs}/{activeSubtasks.length})
                        </span>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 96, height: 6, borderRadius: 999, background: "rgba(41,110,241,0.16)", overflow: "hidden" }}>
                            <div style={{ width: `${activeSubPct}%`, height: "100%", borderRadius: 999, background: "#296ef1", transition: "width 0.2s ease" }} />
                          </div>
                          <span className="tabular" style={{ fontSize: 12, color: "var(--brix-muted)" }}>{activeSubPct}%</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {activeSubtasks.map((st) => (
                          <div key={st.id} className="brix-peek-subitem">
                            <button
                              type="button"
                              className="brix-peek-subitem__check"
                              style={{ background: st.done ? "#296ef1" : "var(--brix-surface)", color: "#fff" }}
                              onClick={() =>
                                updateIssue(
                                  activeIssue.id,
                                  { subtasks: activeSubtasks.map((x) => (x.id === st.id ? { ...x, done: !x.done } : x)) },
                                  `${st.done ? "reopened" : "completed"} subitem "${st.label}"`
                                )
                              }
                            >
                              {st.done && <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.5} />}
                            </button>
                            <span style={{ flex: 1, fontSize: 13, textDecoration: st.done ? "line-through" : "none", opacity: st.done ? 0.58 : 1 }}>
                              {st.label}
                            </span>
                            <span className="brix-owner-pill" style={{ fontSize: 11 }}>{(st.owner || activeIssue.assignee).split(" ")[0]}</span>
                            <span
                              className="brix-color-block"
                              style={{ background: st.done ? "#22c55e" : "#f59e0b", padding: "3px 9px", fontSize: 11, borderRadius: 8 }}
                            >
                              {st.done ? "Done" : "Working"}
                            </span>
                            <button
                              type="button"
                              className="brix-btn brix-btn--ghost brix-btn--sm"
                              style={{ minHeight: 26, padding: "0 6px" }}
                              onClick={() => updateIssue(activeIssue.id, { subtasks: activeSubtasks.filter((x) => x.id !== st.id) })}
                              aria-label="Remove subitem"
                            >
                              <HugeiconsIcon icon={Cancel01Icon} size={12} />
                            </button>
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleAddSubtask} className="brix-sprint-add" style={{ background: "var(--brix-surface-2)" }}>
                        <HugeiconsIcon icon={Add01Icon} size={14} color="var(--brix-quiet)" />
                        <input
                          type="text"
                          placeholder="+ Add subitem..."
                          value={newSubtask}
                          onChange={(e) => setNewSubtask(e.target.value)}
                        />
                        {newSubtask.trim() && (
                          <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm" style={{ minHeight: 28 }}>
                            Add
                          </button>
                        )}
                      </form>
                    </div>
                  </div>
                )}

                {/* TAB 2: UPDATES FEED (COMPOSER + LIKES + THREADED REPLIES) */}
                {drawerTab === "updates" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <form onSubmit={handleAddComment} className="brix-peek-composer">
                      <textarea
                        rows={3}
                        placeholder="Write an update and mention teammates with @..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                      />
                      <div className="brix-peek-composer__foot">
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {["@M. Reyes", "@D. Patel", "Field Update"].map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              className="brix-peek-chip"
                              onClick={() => setNewComment((p) => (p ? `${p} ${chip} ` : `${chip} `))}
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                        <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">
                          Post Update
                        </button>
                      </div>
                    </form>

                    {(activeIssue.comments || []).length === 0 ? (
                      <div className="brix-inner-row" style={{ justifyContent: "center", padding: 24, color: "var(--brix-muted)", fontSize: 13 }}>
                        No updates yet. Post a status note or @mention a teammate above.
                      </div>
                    ) : (
                      (activeIssue.comments || []).map((c) => (
                        <div key={c.id} className="brix-peek-update-card">
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <span className="brix-peek-avatar">{initialsOf(c.author)}</span>
                              <span style={{ fontSize: 13, fontWeight: 500 }}>{c.author}</span>
                            </div>
                            <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{c.time}</span>
                          </div>
                          <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5 }}>{c.text}</p>
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <button
                              type="button"
                              className="brix-peek-action-link"
                              style={{ color: c.liked ? "#296ef1" : "var(--brix-muted)" }}
                              onClick={() => toggleLikeComment(c.id)}
                            >
                              Like {(c.likes || 0) > 0 ? `(${c.likes})` : ""}
                            </button>
                            <button
                              type="button"
                              className="brix-peek-action-link"
                              onClick={() => setOpenReplyFor((prev) => (prev === c.id ? null : c.id))}
                            >
                              Reply {(c.replies?.length || 0) > 0 ? `(${c.replies.length})` : ""}
                            </button>
                          </div>

                          {/* Threaded Replies */}
                          {(c.replies || []).length > 0 && (
                            <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingLeft: 14 }}>
                              {c.replies.map((r) => (
                                <div key={r.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4, background: "var(--brix-surface)" }}>
                                  <div style={{ display: "flex", gap: 8, fontSize: 11.5, color: "var(--brix-muted)" }}>
                                    <span style={{ fontWeight: 500, color: "var(--brix-ink)" }}>{r.author}</span>
                                    <span>{r.time}</span>
                                  </div>
                                  <div style={{ fontSize: 13 }}>{r.text}</div>
                                </div>
                              ))}
                            </div>
                          )}

                          {openReplyFor === c.id && (
                            <form onSubmit={(e) => handleAddReply(e, c.id)} style={{ display: "flex", gap: 8 }}>
                              <input
                                type="text"
                                placeholder="Write a reply..."
                                value={replyDrafts[c.id] || ""}
                                onChange={(e) => setReplyDrafts((p) => ({ ...p, [c.id]: e.target.value }))}
                                style={{ flex: 1, minHeight: 34, padding: "0 12px", borderRadius: 12, border: 0, background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
                              />
                              <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Reply</button>
                            </form>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* TAB 3: FILES GALLERY WITH SVG FORMAT LOGOS */}
                {drawerTab === "files" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--brix-muted)" }}>Attached Engineering Submittals &amp; Drawings</span>
                      <div>
                        <input ref={fileInputRef} type="file" hidden onChange={handleFileAttach} />
                        <button
                          type="button"
                          className="brix-btn brix-btn--primary brix-btn--sm"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <HugeiconsIcon icon={Attachment01Icon} size={13} /> Attach File
                        </button>
                      </div>
                    </div>

                    {(activeIssue.files || []).length === 0 ? (
                      <div className="brix-inner-row" style={{ justifyContent: "center", padding: 24, color: "var(--brix-muted)", fontSize: 13 }}>
                        No files attached yet. Upload PDFs, Revit models, spreadsheets, or CAD drawings.
                      </div>
                    ) : (
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
                        {(activeIssue.files || []).map((f) => (
                          <div key={f.id} className="brix-peek-file-card">
                            <FileTypeLogo filename={f.name} size={36} />
                            <div style={{ minWidth: 0, flex: 1 }}>
                              <div style={{ fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</div>
                              <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{f.size} · {f.uploader} · {f.date}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 4: REAL-TIME ACTIVITY LOG */}
                {drawerTab === "activity" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {(activeIssue.activity || []).length === 0 ? (
                      <div className="brix-inner-row" style={{ justifyContent: "center", padding: 24, color: "var(--brix-muted)", fontSize: 13 }}>
                        No recorded activity yet.
                      </div>
                    ) : (
                      (activeIssue.activity || []).map((a) => (
                        <div key={a.id} className="brix-inner-row" style={{ justifyContent: "space-between", background: "var(--brix-surface-2)" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span className="brix-peek-avatar" style={{ width: 24, height: 24, fontSize: 10 }}>{initialsOf(a.actor)}</span>
                            <span style={{ fontSize: 13 }}>
                              <span style={{ fontWeight: 500 }}>{a.actor}</span> {a.action}
                            </span>
                          </div>
                          <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{a.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
