/* Brix Platform · Sprint Groups Board, Drag-and-Drop Kanban & Side-Peek Record Workspace
 * Zero Divider Lines · Inline Add Rows · Color Status Blocks · Subtasks · Comments · localStorage Sync
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Cancel01Icon,
  SparklesIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";
import { BRIX_SPRING } from "../utils/brixMotion.js";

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

const INITIAL_ISSUES = [
  {
    id: "BRX-101",
    title: "Resolve VoltaGrid Greenwood Log v14 +15d MV Switchgear Slip",
    desc: "Copper busbar sub-tier delay impacts DFW 11.034 Hall 2 energization. Expedite staging via Irving Hub.",
    status: "Blocked",
    priority: "Urgent",
    campus: "DFW 11.034",
    assignee: "M. Reyes",
    points: 8,
    cycle: "Cycle 14 · Q4 Energization",
    labels: ["OFCI", "Electrical"],
    subtasks: [
      { id: "s1", label: "Verify Irving Hub staging bay availability", done: true },
      { id: "s2", label: "Issue expedited freight PO to Barnhart", done: false }
    ],
    comments: [
      { id: "c1", author: "M. Reyes", time: "09:14", text: "VoltaGrid confirmed factory test completes Friday; air-ride truck reserved." }
    ]
  },
  {
    id: "BRX-102",
    title: "Sign CryoCore Systems PKG-204 Recommendation to Award",
    desc: "CryoCore leads bid matrix at 94/100 ($210k under VoltaGrid and 8 weeks faster lead time).",
    status: "In Review",
    priority: "High",
    campus: "IAD 08.112",
    assignee: "Brian Ragaza",
    points: 5,
    cycle: "Cycle 14 · Q4 Energization",
    labels: ["Commercial", "OFCI"],
    subtasks: [
      { id: "s3", label: "Confirm seismic Zone D compliance", done: true },
      { id: "s4", label: "Executive signature on RTA", done: false }
    ],
    comments: []
  },
  {
    id: "BRX-103",
    title: "Reroute Gate B 10:00 CST Concrete Pour to Gate A",
    desc: "Eliminate overlap with 60t mobile crane lift window on Hall 4 steel erection.",
    status: "In Progress",
    priority: "High",
    campus: "DFW 11.034",
    assignee: "D. Patel",
    points: 3,
    cycle: "Cycle 14 · Q4 Energization",
    labels: ["Logistics", "Safety"],
    subtasks: [{ id: "s5", label: "Notify Gate A security & issue QR pass", done: true }],
    comments: []
  },
  {
    id: "BRX-104",
    title: "Complete Hall 3-4 BX-200 Cold Aisle L3 Functional Testing",
    desc: "Verify 120 kW/rack direct-to-chip CDU pressure stability at 68°F cold aisle.",
    status: "In Progress",
    priority: "Medium",
    campus: "DFW 11.034",
    assignee: "D. Patel",
    points: 5,
    cycle: "Cycle 15 · L3 Testing",
    labels: ["MEP", "Commissioning"],
    subtasks: [{ id: "s6", label: "150 PSI manifold hydrostatic test", done: true }],
    comments: []
  },
  {
    id: "BRX-105",
    title: "Audit IBC Seismic Design Category D Anchorage on Roof Chillers",
    desc: "Require PE-stamped seismic calculations from Aether & Kuroda before submittal approval.",
    status: "Backlog",
    priority: "Medium",
    campus: "CMH 05.019",
    assignee: "L. Chen",
    points: 5,
    cycle: "Cycle 15 · L3 Testing",
    labels: ["Structural", "BIM"],
    subtasks: [],
    comments: []
  },
  {
    id: "BRX-106",
    title: "Verify 4000A Copper Busway Crate Clearance at Gate A",
    desc: "14 crates delivered by Barnhart Heavy Haul via QR Pass MP-2041.",
    status: "Done",
    priority: "Low",
    campus: "DFW 11.034",
    assignee: "Brian Ragaza",
    points: 2,
    cycle: "Cycle 14 · Q4 Energization",
    labels: ["Logistics", "OFCI"],
    subtasks: [],
    comments: []
  }
];

export default function IssueTracker({ onNotify, onAskAi }) {
  const [issues, setIssues] = useState(() => {
    try {
      const raw = localStorage.getItem(ISSUES_KEY);
      return raw ? JSON.parse(raw) : INITIAL_ISSUES;
    } catch {
      return INITIAL_ISSUES;
    }
  });
  const [view, setView] = useState("groups"); // "groups" (Grouped Sprint Board) | "kanban"
  const [query, setQuery] = useState("");
  const [prioFilter, setPrioFilter] = useState("All");
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [inlineDrafts, setInlineDrafts] = useState({});
  const [activeIssueId, setActiveIssueId] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [newSubtask, setNewSubtask] = useState("");
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    try { localStorage.setItem(ISSUES_KEY, JSON.stringify(issues)); } catch { }
  }, [issues]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return issues.filter((it) => {
      if (prioFilter !== "All" && it.priority !== prioFilter) return false;
      if (!q) return true;
      return `${it.id} ${it.title} ${it.campus} ${it.assignee} ${(it.labels || []).join(" ")}`.toLowerCase().includes(q);
    });
  }, [issues, query, prioFilter]);

  const activeIssue = issues.find((i) => i.id === activeIssueId) || null;

  function updateIssue(id, patch) {
    setIssues((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }

  function cycleStatus(it) {
    const idx = STATUS_META.findIndex((s) => s.id === it.status);
    const next = STATUS_META[(idx + 1) % STATUS_META.length];
    updateIssue(it.id, { status: next.id });
    onNotify?.(`${it.id} -> ${next.label}`);
  }

  function cyclePriority(it) {
    const idx = PRIORITIES.findIndex((p) => p.id === it.priority);
    const next = PRIORITIES[(idx + 1) % PRIORITIES.length];
    updateIssue(it.id, { priority: next.id });
  }

  function addInlineItem(cycleName, statusDefault = "Backlog") {
    const text = (inlineDrafts[cycleName] || "").trim();
    if (!text) return;
    const maxNum = issues.reduce((mx, it) => Math.max(mx, Number(String(it.id).replace(/\D/g, "")) || 100), 100);
    const created = {
      id: `BRX-${maxNum + 1}`,
      title: text,
      desc: "Added inline in Sprint Workspace.",
      status: statusDefault,
      priority: "Medium",
      campus: "DFW 11.034",
      assignee: "Brian Ragaza",
      points: 3,
      cycle: cycleName,
      labels: ["OFCI"],
      subtasks: [],
      comments: []
    };
    setIssues((prev) => [created, ...prev]);
    setInlineDrafts((p) => ({ ...p, [cycleName]: "" }));
    onNotify?.(`Created ${created.id} in ${cycleName}`);
  }

  function handleAddSubtask(e) {
    e.preventDefault();
    if (!activeIssue || !newSubtask.trim()) return;
    updateIssue(activeIssue.id, {
      subtasks: [...(activeIssue.subtasks || []), { id: `sub-${Date.now()}`, label: newSubtask.trim(), done: false }]
    });
    setNewSubtask("");
  }

  function handleAddComment(e) {
    e.preventDefault();
    if (!activeIssue || !newComment.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    updateIssue(activeIssue.id, {
      comments: [...(activeIssue.comments || []), { id: `cm-${Date.now()}`, author: "Brian Ragaza", time: now, text: newComment.trim() }]
    });
    setNewComment("");
  }

  const totalPoints = filtered.reduce((acc, it) => acc + (it.points || 3), 0);
  const donePoints = filtered.filter((it) => it.status === "Done").reduce((acc, it) => acc + (it.points || 3), 0);
  const sprintPct = totalPoints ? Math.round((donePoints / totalPoints) * 100) : 0;

  return (
    <section className="brix-section-stack">
      {/* Workspace Header (Zero Line Dividers) */}
      <div className="brix-welcome-bar" style={{ paddingBottom: 4 }}>
        <div>
          <h1 className="brix-page-h1">Tickets &amp; Sprints</h1>
          <p className="brix-card__sub" style={{ marginTop: 4 }}>
            Grouped sprint boards, interactive color status blocks, drag-and-drop Kanban, and side-peek record drawers.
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

      {/* Sprint Velocity Summary Pill Strip */}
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

      {/* ===================== VIEW 1: GROUPED SPRINT BOARD (COLOR STATUS BLOCKS, ZERO DIVIDERS) ===================== */}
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
                      return (
                        <div
                          key={it.id}
                          className="brix-sprint-row"
                          style={{ borderLeft: `4px solid ${grp.color}` }}
                        >
                          <button
                            type="button"
                            className="brix-sprint-row__title"
                            onClick={() => setActiveIssueId(it.id)}
                          >
                            <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)", flexShrink: 0 }}>{it.id}</span>
                            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.title}</span>
                            {(it.subtasks?.length || 0) > 0 && (
                              <span className="brix-prov tabular" style={{ flexShrink: 0 }}>{doneSubs}/{it.subtasks.length}</span>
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

      {/* ===================== VIEW 2: DRAG-AND-DROP KANBAN BOARD (ZERO DIVIDERS) ===================== */}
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
                    updateIssue(dragId, { status: st.id });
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
                    return (
                      <motion.article
                        key={it.id}
                        draggable
                        whileHover={{ y: -2 }}
                        onDragStart={() => setDragId(it.id)}
                        className="brix-kanban-card"
                        onClick={() => setActiveIssueId(it.id)}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                          <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{it.id}</span>
                          <span className="brix-color-dot" style={{ background: pr.color }} title={pr.id} />
                        </div>
                        <div style={{ fontSize: 13.5, lineHeight: 1.38 }}>{it.title}</div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11.5, color: "var(--brix-muted)" }}>
                          <span>{it.campus}</span>
                          <span>{it.assignee.split(" ")[0]}</span>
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

      {/* ===================== SIDE-PEEK RECORD DRAWER (ZERO DIVIDERS) ===================== */}
      <AnimatePresence>
      {activeIssue && (
        <div
          className="brix-drawer-backdrop"
          onClick={(e) => { if (e.target === e.currentTarget) setActiveIssueId(null); }}
        >
          <motion.aside
            key="brix-issue-peek"
            className="brix-drawer"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 36 }}
            transition={BRIX_SPRING.drawer}
            style={{ border: 0 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span className="brix-prov brix-prov--observed">{activeIssue.id}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => onAskAi?.(`Help resolve ticket ${activeIssue.id}: ${activeIssue.title}`)}
                >
                  <HugeiconsIcon icon={SparklesIcon} size={13} /> Ask AI
                </button>
                <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setActiveIssueId(null)} aria-label="Close">
                  <HugeiconsIcon icon={Cancel01Icon} size={14} />
                </button>
              </div>
            </div>

            <input
              type="text"
              value={activeIssue.title}
              onChange={(e) => updateIssue(activeIssue.id, { title: e.target.value })}
              style={{ width: "100%", border: 0, background: "transparent", color: "var(--brix-ink)", fontSize: 20, fontWeight: 500, outline: "none", fontFamily: "inherit" }}
            />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <select
                value={activeIssue.status}
                onChange={(e) => updateIssue(activeIssue.id, { status: e.target.value })}
                style={{ minHeight: 36, padding: "0 12px", borderRadius: 12, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
              >
                {STATUS_META.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <select
                value={activeIssue.priority}
                onChange={(e) => updateIssue(activeIssue.id, { priority: e.target.value })}
                style={{ minHeight: 36, padding: "0 12px", borderRadius: 12, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
              >
                {PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.id}</option>)}
              </select>
            </div>

            <textarea
              rows={3}
              value={activeIssue.desc}
              onChange={(e) => updateIssue(activeIssue.id, { desc: e.target.value })}
              style={{ width: "100%", padding: 12, borderRadius: 14, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13.5, resize: "vertical" }}
            />

            {/* Subtasks */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>Subtasks</span>
              {(activeIssue.subtasks || []).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className="brix-inner-row"
                  style={{ justifyContent: "flex-start", gap: 10, cursor: "pointer" }}
                  onClick={() => updateIssue(activeIssue.id, {
                    subtasks: activeIssue.subtasks.map((x) => (x.id === st.id ? { ...x, done: !x.done } : x))
                  })}
                >
                  <span style={{ width: 18, height: 18, borderRadius: 6, background: st.done ? "#296ef1" : "var(--brix-surface)", display: "grid", placeItems: "center", color: "#fff" }}>
                    {st.done && <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.5} />}
                  </span>
                  <span style={{ fontSize: 13, textDecoration: st.done ? "line-through" : "none", opacity: st.done ? 0.6 : 1 }}>{st.label}</span>
                </button>
              ))}
              <form onSubmit={handleAddSubtask} style={{ display: "flex", gap: 8 }}>
                <input
                  type="text"
                  placeholder="+ Add subtask..."
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  style={{ flex: 1, minHeight: 34, padding: "0 12px", borderRadius: 12, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
                />
                <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Add</button>
              </form>
            </div>

            {/* Comments */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>Comments</span>
              {(activeIssue.comments || []).map((c) => (
                <div key={c.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
                  <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{c.author} · {c.time}</div>
                  <div style={{ fontSize: 13 }}>{c.text}</div>
                </div>
              ))}
              <form onSubmit={handleAddComment} style={{ display: "flex", gap: 8 }}>
                <input
                  type="text"
                  placeholder="Write a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  style={{ flex: 1, minHeight: 34, padding: "0 12px", borderRadius: 12, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
                />
                <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Post</button>
              </form>
            </div>
          </motion.aside>
        </div>
      )}
      </AnimatePresence>
    </section>
  );
}
