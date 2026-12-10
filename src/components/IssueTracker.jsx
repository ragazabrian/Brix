/* Brix Platform · Brix Sprints & Brix Issues-Style Engineering Issue & Ticket Tracker
 * Create Tickets · List & Drag-and-Drop Board Views · Cycles/Sprints · Subtasks · Comments · localStorage Sync
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Cancel01Icon,
  SparklesIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";

const ISSUES_KEY = "brix_issues_v1";

const STATUSES = ["Backlog", "In Progress", "In Review", "Blocked", "Done"];
const PRIORITIES = [
  { id: "Urgent", color: "#ef4444" },
  { id: "High", color: "#f59e0b" },
  { id: "Medium", color: "#296ef1" },
  { id: "Low", color: "#64748b" }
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
  const [view, setView] = useState("board"); // "board" | "list"
  const [query, setQuery] = useState("");
  const [prioFilter, setPrioFilter] = useState("All");
  const [cycleFilter, setCycleFilter] = useState("All");
  const [createOpen, setCreateOpen] = useState(false);
  const [draft, setDraft] = useState({
    title: "",
    desc: "",
    priority: "High",
    status: "Backlog",
    campus: "DFW 11.034",
    assignee: "Brian Ragaza",
    cycle: "Cycle 14 · Q4 Energization",
    label: "OFCI"
  });
  const [activeIssueId, setActiveIssueId] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [newSubtask, setNewSubtask] = useState("");
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(ISSUES_KEY, JSON.stringify(issues));
    } catch { }
  }, [issues]);

  const activeIssue = issues.find((i) => i.id === activeIssueId) || null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return issues.filter((it) => {
      if (prioFilter !== "All" && it.priority !== prioFilter) return false;
      if (cycleFilter !== "All" && it.cycle !== cycleFilter) return false;
      if (q && !`${it.id} ${it.title} ${it.campus} ${it.assignee} ${it.labels.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [issues, query, prioFilter, cycleFilter]);

  function handleCreateTicket(e) {
    e.preventDefault();
    if (!draft.title.trim()) return;
    const maxNum = issues.reduce((m, it) => Math.max(m, parseInt(it.id.replace(/\D/g, ""), 10) || 100), 100);
    const nextId = `BRX-${maxNum + 1}`;
    const ticket = {
      id: nextId,
      title: draft.title.trim(),
      desc: draft.desc.trim() || "Tracked operational issue in Brix.",
      status: draft.status,
      priority: draft.priority,
      campus: draft.campus,
      assignee: draft.assignee,
      cycle: draft.cycle,
      labels: [draft.label],
      subtasks: [],
      comments: []
    };
    setIssues((prev) => [ticket, ...prev]);
    setDraft({ ...draft, title: "", desc: "" });
    setCreateOpen(false);
    setActiveIssueId(nextId);
    onNotify?.(`Created ticket ${nextId}`);
  }

  function updateIssue(id, patch) {
    setIssues((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }

  const prioColor = (p) => PRIORITIES.find((x) => x.id === p)?.color || "#64748b";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 className="brix-card__title">Tickets, Issues &amp; Sprints (Brix Sprints / Brix Issues)</h2>
            <p className="brix-card__sub">
              Create engineering, OFCI, BIM, and field tickets; drag across Kanban columns, manage sprint cycles, subtasks, and triage with Brix AI.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <div className="brix-seg">
              <button type="button" className={`brix-seg__btn ${view === "board" ? "is-active" : ""}`} onClick={() => setView("board")}>
                Board
              </button>
              <button type="button" className={`brix-seg__btn ${view === "list" ? "is-active" : ""}`} onClick={() => setView("list")}>
                List ({filtered.length})
              </button>
            </div>
            <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setCreateOpen((v) => !v)}>
              <HugeiconsIcon icon={Add01Icon} size={14} /> New Ticket
            </button>
          </div>
        </div>

        {/* Inline New Ticket Creator */}
        {createOpen && (
          <form
            onSubmit={handleCreateTicket}
            className="brix-inner-row"
            style={{ flexDirection: "column", alignItems: "stretch", gap: 10, padding: 16, marginBottom: 14, borderColor: "var(--brix-accent)" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: 15 }}>Create New Ticket</strong>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setCreateOpen(false)} aria-label="Close">
                <HugeiconsIcon icon={Cancel01Icon} size={14} />
              </button>
            </div>
            <input
              type="text"
              required
              placeholder="Ticket title (e.g. Verify Hall 4 4000A busway thermal scan)..."
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              style={{ minHeight: 40, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 14, fontWeight: 600 }}
            />
            <textarea
              rows={2}
              placeholder="Technical description, acceptance criteria, or P6/BIM reference..."
              value={draft.desc}
              onChange={(e) => setDraft({ ...draft, desc: e.target.value })}
              style={{ padding: 10, borderRadius: 10, border: "1px solid var(--brix-border)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
            />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <select className="brix-project-select" value={draft.priority} onChange={(e) => setDraft({ ...draft, priority: e.target.value })} style={{ minHeight: 34, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}>
                {PRIORITIES.map((p) => <option key={p.id} value={p.id}>Priority: {p.id}</option>)}
              </select>
              <select className="brix-project-select" value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })} style={{ minHeight: 34, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}>
                {STATUSES.map((s) => <option key={s} value={s}>Status: {s}</option>)}
              </select>
              <select className="brix-project-select" value={draft.campus} onChange={(e) => setDraft({ ...draft, campus: e.target.value })} style={{ minHeight: 34, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}>
                {["DFW 11.034", "IAD 08.112", "CMH 05.019", "PHX 03.008"].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <select className="brix-project-select" value={draft.assignee} onChange={(e) => setDraft({ ...draft, assignee: e.target.value })} style={{ minHeight: 34, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}>
                {["Brian Ragaza", "M. Reyes", "D. Patel", "L. Chen"].map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
              <select className="brix-project-select" value={draft.label} onChange={(e) => setDraft({ ...draft, label: e.target.value })} style={{ minHeight: 34, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}>
                {["OFCI", "Electrical", "MEP", "Structural", "BIM", "Logistics", "Commercial", "Safety"].map((l) => <option key={l} value={l}>Label: {l}</option>)}
              </select>
              <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm" style={{ marginLeft: "auto" }}>
                Create Ticket
              </button>
            </div>
          </form>
        )}

        {/* Filter Toolbar */}
        <div className="brix-db-toolbar-row" style={{ marginBottom: 14 }}>
          <div className="brix-db-toolbar-group">
            <input
              type="search"
              placeholder="Filter BRX tickets..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ minHeight: 34, padding: "0 12px", borderRadius: 9, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13, width: 200 }}
            />
            <div className="brix-seg">
              {["All", "Urgent", "High", "Medium", "Low"].map((p) => (
                <button key={p} type="button" className={`brix-seg__btn ${prioFilter === p ? "is-active" : ""}`} onClick={() => setPrioFilter(p)}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="brix-db-toolbar-group">
            <select
              className="brix-project-select"
              value={cycleFilter}
              onChange={(e) => setCycleFilter(e.target.value)}
              style={{ minHeight: 34, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}
            >
              <option value="All">All Sprints / Cycles</option>
              <option value="Cycle 14 · Q4 Energization">Cycle 14 · Q4 Energization</option>
              <option value="Cycle 15 · L3 Testing">Cycle 15 · L3 Testing</option>
            </select>
          </div>
        </div>

        {/* VIEW 1: DRAG-AND-DROP KANBAN BOARD */}
        {view === "board" && (
          <div className="brix-issue-board">
            {STATUSES.map((col) => {
              const colItems = filtered.filter((i) => i.status === col);
              return (
                <div
                  key={col}
                  className="brix-issue-col"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragId) {
                      updateIssue(dragId, { status: col });
                      onNotify?.(`Moved ${dragId} -> ${col}`);
                      setDragId(null);
                    }
                  }}
                >
                  <div className="brix-issue-col__head">
                    <strong>{col}</strong>
                    <span className="brix-prov tabular">{colItems.length}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {colItems.map((it) => (
                      <article
                        key={it.id}
                        draggable
                        onDragStart={() => setDragId(it.id)}
                        onClick={() => setActiveIssueId(it.id)}
                        className={`brix-issue-card ${activeIssueId === it.id ? "is-selected-row" : ""}`}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                          <span className="tabular" style={{ fontSize: 11.5, fontWeight: 600, color: "var(--brix-quiet)" }}>{it.id}</span>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 600, color: prioColor(it.priority) }}>
                            ● {it.priority}
                          </span>
                        </div>
                        <strong style={{ fontSize: 13.5, lineHeight: 1.35 }}>{it.title}</strong>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                            {it.labels.map((lb) => <span key={lb} className="brix-prov" style={{ fontSize: 10.5 }}>{lb}</span>)}
                          </div>
                          <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{it.assignee.split(" ")[0]}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW 2: LINEAR-STYLE COMPACT LIST */}
        {view === "list" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {filtered.map((it) => (
              <div
                key={it.id}
                className={`brix-inner-row ${activeIssueId === it.id ? "is-selected-row" : ""}`}
                style={{ cursor: "pointer", padding: "10px 14px", gap: 12 }}
                onClick={() => setActiveIssueId(it.id)}
              >
                <span className="tabular" style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-quiet)", minWidth: 64 }}>{it.id}</span>
                <span style={{ width: 8, height: 8, borderRadius: 999, background: prioColor(it.priority), flexShrink: 0 }} title={it.priority} />
                <strong style={{ flex: 1, fontSize: 13.5, minWidth: 160 }}>{it.title}</strong>
                <span className="brix-prov">{it.campus}</span>
                <span className="brix-prov brix-prov--observed">{it.status}</span>
                <span style={{ fontSize: 12.5, color: "var(--brix-muted)", minWidth: 92, textAlign: "right" }}>{it.assignee}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* TICKET DETAIL SIDE-PEEK INSPECTOR */}
      {activeIssue && (
        <div
          className="brix-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Ticket ${activeIssue.id}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIssueId(null);
          }}
        >
          <div className="brix-drawer">
            <div className="brix-drawer__head">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="brix-prov brix-prov--observed tabular">{activeIssue.id}</span>
                <span className="brix-prov">{activeIssue.campus}</span>
              </div>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setActiveIssueId(null)} aria-label="Close">
                <HugeiconsIcon icon={Cancel01Icon} size={15} />
              </button>
            </div>
            <div className="brix-drawer__body">
              <strong style={{ fontSize: 18, lineHeight: 1.3 }}>{activeIssue.title}</strong>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--brix-muted)", lineHeight: 1.55 }}>{activeIssue.desc}</p>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <select className="brix-project-select" value={activeIssue.status} onChange={(e) => updateIssue(activeIssue.id, { status: e.target.value })} style={{ minHeight: 34, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <select className="brix-project-select" value={activeIssue.priority} onChange={(e) => updateIssue(activeIssue.id, { priority: e.target.value })} style={{ minHeight: 34, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}>
                  {PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.id}</option>)}
                </select>
                <select className="brix-project-select" value={activeIssue.assignee} onChange={(e) => updateIssue(activeIssue.id, { assignee: e.target.value })} style={{ minHeight: 34, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}>
                  {["Brian Ragaza", "M. Reyes", "D. Patel", "L. Chen"].map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>

              {/* Subtasks */}
              <strong style={{ fontSize: 13, marginTop: 6 }}>Subtasks ({activeIssue.subtasks.length})</strong>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {activeIssue.subtasks.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={`brix-agent-task-row ${st.done ? "is-done" : ""}`}
                    onClick={() =>
                      updateIssue(activeIssue.id, {
                        subtasks: activeIssue.subtasks.map((x) => (x.id === st.id ? { ...x, done: !x.done } : x))
                      })
                    }
                  >
                    <span className={`brix-agent-check ${st.done ? "is-done" : ""}`}>
                      {st.done && <HugeiconsIcon icon={Tick02Icon} size={10} strokeWidth={2.5} />}
                    </span>
                    <span>{st.label}</span>
                  </button>
                ))}
                <form
                  style={{ display: "flex", gap: 6 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newSubtask.trim()) return;
                    updateIssue(activeIssue.id, {
                      subtasks: [...activeIssue.subtasks, { id: `st-${Date.now()}`, label: newSubtask.trim(), done: false }]
                    });
                    setNewSubtask("");
                  }}
                >
                  <input
                    type="text"
                    placeholder="Add subtask..."
                    value={newSubtask}
                    onChange={(e) => setNewSubtask(e.target.value)}
                    style={{ flex: 1, minHeight: 34, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                  />
                  <button type="submit" className="brix-btn brix-btn--ghost brix-btn--sm">Add</button>
                </form>
              </div>

              {/* Comments */}
              <strong style={{ fontSize: 13, marginTop: 6 }}>Comments ({activeIssue.comments.length})</strong>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {activeIssue.comments.map((cm) => (
                  <div key={cm.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 3, padding: "9px 12px" }}>
                    <span style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}><strong>{cm.author}</strong> · {cm.time}</span>
                    <span style={{ fontSize: 13 }}>{cm.text}</span>
                  </div>
                ))}
                <form
                  style={{ display: "flex", gap: 6 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newComment.trim()) return;
                    updateIssue(activeIssue.id, {
                      comments: [...activeIssue.comments, { id: `cm-${Date.now()}`, author: "Brian Ragaza", time: "Just now", text: newComment.trim() }]
                    });
                    setNewComment("");
                  }}
                >
                  <input
                    type="text"
                    placeholder="Add comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    style={{ flex: 1, minHeight: 34, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                  />
                  <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Post</button>
                </form>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginTop: 10 }}>
                <button
                  type="button"
                  className="brix-btn brix-btn--primary brix-btn--sm"
                  onClick={() => {
                    setActiveIssueId(null);
                    onAskAi?.(`Triage ticket ${activeIssue.id} (${activeIssue.title}) and suggest next engineering action.`);
                  }}
                >
                  <HugeiconsIcon icon={SparklesIcon} size={13} /> Triage with AI
                </button>
                <button
                  type="button"
                  className="brix-btn brix-btn--danger brix-btn--sm"
                  onClick={() => {
                    setIssues((prev) => prev.filter((x) => x.id !== activeIssue.id));
                    setActiveIssueId(null);
                    onNotify?.(`Archived ticket ${activeIssue.id}`);
                  }}
                >
                  Delete Ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
