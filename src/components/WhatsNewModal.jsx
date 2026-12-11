/* Brix Platform · What's New & Product Release Notes Drawer
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { BRIX_SPRING } from "../utils/brixMotion.js";

const RELEASES_STORAGE_KEY = "brix_pod_releases_v1";

const DEFAULT_RELEASES = [
  {
    id: "rel-26",
    version: "v2.6",
    date: "2026-12-11",
    pod: "Platform & AI",
    bucket: "New",
    title: "Live Apple Weather Sky, 6-Hour Telemetry & Campus Switcher",
    outcome: "Real-time Open-Meteo campus weather with OSHA crane wind-hold thresholds, concrete pour readiness, and one-click DFW/IAD/CMH/PHX switching right on Overview.",
    targetPage: "weather-cal"
  },
  {
    id: "rel-25",
    version: "v2.5",
    date: "2026-12-11",
    pod: "Platform & AI",
    bucket: "Shipped",
    title: "Full Native Docs, Sheets Workbook & Slides Studio",
    outcome: "Author executive memos with live rulers, run live =SUM/=AVG spreadsheet workbooks across tabs, and present 16:9 decks with speaker notes.",
    targetPage: "studio-docs"
  },
  {
    id: "rel-24",
    version: "v2.4",
    date: "2026-12-10",
    pod: "Procurement",
    bucket: "Shipped",
    title: "Project Management & Controls Hub (CPM, EVM, LCCA & OEE)",
    outcome: "Built-in Critical Path Method forward/backward pass, Earned Value forecasting, infrastructure lifecycle NPV/EUAC, and Lean Takt Time calculators.",
    targetPage: "pm-hub"
  },
  {
    id: "rel-23",
    version: "v2.3",
    date: "2026-12-10",
    pod: "Supply Chain",
    bucket: "Shipped",
    title: "Project-Agnostic Vendor Logs & Live Cash Forecast",
    outcome: "Link one master OEM schedule across multiple campuses with per-column transfer rules, live S-curve cash modeling, and owner read-only sharing.",
    targetPage: "cash-forecast"
  },
  {
    id: "rel-22",
    version: "v2.2",
    date: "2026-12-09",
    pod: "Last-Mile Delivery",
    bucket: "Shipped",
    title: "Live Last-Mile Convoy Tracking & Mobile Live Activity",
    outcome: "Track active Gate A/B crane and switchgear convoys on Overview, with phone-only Dynamic Island ETA tracking and OTP gate verification.",
    targetPage: "last-mile"
  },
  {
    id: "rel-21",
    version: "v2.1",
    date: "2026-12-08",
    pod: "Platform & AI",
    bucket: "Shipped",
    title: "Precision Tickets & Sprints Board + Side/Center/Full Peek",
    outcome: "Grouped color-coded Status & Priority cells, expandable inline subitems, stacked group battery footers, Sprint Gantt Timeline, and editorial record peeks.",
    targetPage: "issues"
  }
];

const PODS = ["All", "Platform & AI", "Supply Chain", "Procurement", "Last-Mile Delivery"];
const LINKABLE_MODULES = [
  { id: "home", label: "Overview Workspace" },
  { id: "weather-cal", label: "Weather & Calendar" },
  { id: "studio-docs", label: "Brix Docs, Sheets, Slides & Vault" },
  { id: "pm-hub", label: "PM & Controls Hub" },
  { id: "cash-forecast", label: "Cash Flow & Procurement" },
  { id: "last-mile", label: "Last-Mile Delivery" },
  { id: "issues", label: "Tickets & Sprints" },
  { id: "sites", label: "3D Sites & Campuses" },
  { id: "sql-db", label: "SQL Database Studio" }
];

export default function WhatsNewModal({ open, onClose, onNavigate, onNotify }) {
  const [podFilter, setPodFilter] = useState("All");
  const [view, setView] = useState("feed"); // "feed" | "create"
  const [draft, setDraft] = useState({
    pod: "Platform & AI",
    version: "v2.7",
    bucket: "New",
    targetPage: "home",
    title: "",
    outcome: ""
  });
  const [releases, setReleases] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RELEASES_STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch { }
    return DEFAULT_RELEASES;
  });

  useEffect(() => {
    if (!open) {
      setView("feed");
      return;
    }
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (view === "create") setView("feed");
        else onClose?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, view, onClose]);

  function handlePublish(e) {
    e.preventDefault();
    const title = draft.title.trim();
    const outcome = draft.outcome.trim();
    if (!title || !outcome) return;
    const entry = {
      id: `rel-${Date.now()}`,
      version: draft.version.trim() || "v2.7",
      date: new Date().toISOString().slice(0, 10),
      pod: draft.pod,
      bucket: draft.bucket || "New",
      title,
      outcome,
      targetPage: draft.targetPage || "home"
    };
    const next = [entry, ...releases];
    setReleases(next);
    try {
      localStorage.setItem(RELEASES_STORAGE_KEY, JSON.stringify(next));
    } catch { }
    setDraft({ pod: draft.pod, version: "v2.7", bucket: "New", targetPage: "home", title: "", outcome: "" });
    setPodFilter("All");
    setView("feed");
    onNotify?.(`Published release note: ${title}`);
  }

  const visible = releases.filter((r) => podFilter === "All" || r.pod === podFilter);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="brix-whatsnew-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
        >
          <motion.aside
            className="brix-whatsnew-panel"
            role="dialog"
            aria-modal="true"
            aria-label={view === "create" ? "Create Product Release Note" : "What's New · Product Release Notes"}
            initial={{ opacity: 0, x: -18, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -14, scale: 0.98 }}
            transition={BRIX_SPRING.snappy}
            onClick={(e) => e.stopPropagation()}
          >
            {view === "create" ? (
              <div className="brix-whatsnew-screen">
                <div className="brix-whatsnew-head">
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <button
                      type="button"
                      className="brix-whatsnew-close"
                      onClick={() => setView("feed")}
                      aria-label="Back to releases"
                    >
                      <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
                    </button>
                    <div>
                      <h2 className="brix-whatsnew-title">Publish Release Note</h2>
                      <p className="brix-whatsnew-sub">Create a new product update for your workspace</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="brix-whatsnew-close"
                    onClick={onClose}
                    aria-label="Close What's New"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={16} />
                  </button>
                </div>

                <form className="brix-whatsnew-create-form" onSubmit={handlePublish}>
                  <div className="brix-whatsnew-field-row">
                    <label className="brix-whatsnew-field" style={{ flex: 1 }}>
                      <span>Product Pod</span>
                      <select
                        value={draft.pod}
                        onChange={(e) => setDraft((p) => ({ ...p, pod: e.target.value }))}
                      >
                        {PODS.filter((p) => p !== "All").map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </label>
                    <label className="brix-whatsnew-field" style={{ width: 92 }}>
                      <span>Version</span>
                      <input
                        type="text"
                        value={draft.version}
                        onChange={(e) => setDraft((p) => ({ ...p, version: e.target.value }))}
                        placeholder="v2.7"
                      />
                    </label>
                  </div>

                  <div className="brix-whatsnew-field-row">
                    <label className="brix-whatsnew-field" style={{ flex: 1 }}>
                      <span>Linked Feature</span>
                      <select
                        value={draft.targetPage}
                        onChange={(e) => setDraft((p) => ({ ...p, targetPage: e.target.value }))}
                      >
                        {LINKABLE_MODULES.map((m) => (
                          <option key={m.id} value={m.id}>{m.label}</option>
                        ))}
                      </select>
                    </label>
                    <label className="brix-whatsnew-field" style={{ width: 112 }}>
                      <span>Tag</span>
                      <select
                        value={draft.bucket}
                        onChange={(e) => setDraft((p) => ({ ...p, bucket: e.target.value }))}
                      >
                        <option value="New">New</option>
                        <option value="Shipped">Shipped</option>
                      </select>
                    </label>
                  </div>

                  <label className="brix-whatsnew-field">
                    <span>Release Headline</span>
                    <input
                      type="text"
                      value={draft.title}
                      onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                      placeholder="e.g. Automated Gate B Crane Wind Alerts"
                      required
                    />
                  </label>

                  <label className="brix-whatsnew-field">
                    <span>What Shipped &amp; Client Impact</span>
                    <textarea
                      rows={5}
                      value={draft.outcome}
                      onChange={(e) => setDraft((p) => ({ ...p, outcome: e.target.value }))}
                      placeholder="Describe the new capability and how teams should use it..."
                      required
                    />
                  </label>

                  <div className="brix-whatsnew-create-foot">
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={() => setView("feed")}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">
                      Publish Release
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <>
                <div className="brix-whatsnew-head">
                  <div>
                    <h2 className="brix-whatsnew-title">What&apos;s New</h2>
                    <p className="brix-whatsnew-sub">Product releases &amp; pod updates across Brix OS</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                    <button
                      type="button"
                      className="brix-btn brix-btn--primary brix-btn--sm"
                      onClick={() => setView("create")}
                    >
                      <HugeiconsIcon icon={Add01Icon} size={13} /> Publish
                    </button>
                    <button
                      type="button"
                      className="brix-whatsnew-close"
                      onClick={onClose}
                      aria-label="Close What's New"
                    >
                      <HugeiconsIcon icon={Cancel01Icon} size={16} />
                    </button>
                  </div>
                </div>

                <div className="brix-whatsnew-filters" role="tablist" aria-label="Filter releases by pod">
                  {PODS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      role="tab"
                      aria-selected={podFilter === p}
                      className={`brix-whatsnew-chip ${podFilter === p ? "is-active" : ""}`}
                      onClick={() => setPodFilter(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <div className="brix-whatsnew-list">
                  {visible.map((r) => (
                    <article key={r.id} className="brix-whatsnew-item">
                      <div className="brix-whatsnew-item__meta">
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          {r.version && <span className="brix-whatsnew-ver tabular">{r.version}</span>}
                          <span className="brix-whatsnew-pod">{r.pod}</span>
                          {r.bucket === "New" && <span className="brix-whatsnew-new">New</span>}
                        </div>
                        <span className="brix-whatsnew-date tabular">{r.date}</span>
                      </div>
                      <h3 className="brix-whatsnew-item__title">{r.title}</h3>
                      <p className="brix-whatsnew-item__body">{r.outcome}</p>
                      {r.targetPage && (
                        <button
                          type="button"
                          className="brix-whatsnew-try"
                          onClick={() => {
                            onNavigate?.(r.targetPage);
                            onClose?.();
                          }}
                        >
                          <span>Open feature</span>
                          <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
                        </button>
                      )}
                    </article>
                  ))}
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
