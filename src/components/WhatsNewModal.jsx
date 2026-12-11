/* Brix Platform · What's New & Product Release Notes Drawer
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, ArrowRight01Icon, Cancel01Icon, SparklesIcon } from "@hugeicons/core-free-icons";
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

export default function WhatsNewModal({ open, onClose, onNavigate, onNotify }) {
  const [podFilter, setPodFilter] = useState("All");
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState({ pod: "Platform & AI", version: "v2.7", title: "", outcome: "" });
  const [releases, setReleases] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RELEASES_STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch { }
    return DEFAULT_RELEASES;
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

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
      bucket: "New",
      title,
      outcome,
      targetPage: "home"
    };
    const next = [entry, ...releases];
    setReleases(next);
    try {
      localStorage.setItem(RELEASES_STORAGE_KEY, JSON.stringify(next));
    } catch { }
    setDraft({ pod: draft.pod, version: "v2.7", title: "", outcome: "" });
    setComposerOpen(false);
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
            aria-label="What's New · Product Release Notes"
            initial={{ opacity: 0, x: -18, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -14, scale: 0.98 }}
            transition={BRIX_SPRING.snappy}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="brix-whatsnew-head">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="brix-whatsnew-badge">
                  <HugeiconsIcon icon={SparklesIcon} size={16} color="#fff" />
                </span>
                <div>
                  <h2 className="brix-whatsnew-title">What&apos;s New</h2>
                  <p className="brix-whatsnew-sub">Product releases &amp; pod updates across Brix OS</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => setComposerOpen((v) => !v)}
                >
                  <HugeiconsIcon icon={Add01Icon} size={13} /> {composerOpen ? "Cancel" : "Publish"}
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

            {composerOpen && (
              <form className="brix-whatsnew-composer" onSubmit={handlePublish}>
                <div style={{ display: "flex", gap: 8 }}>
                  <select
                    value={draft.pod}
                    onChange={(e) => setDraft((p) => ({ ...p, pod: e.target.value }))}
                    aria-label="Pod"
                  >
                    {PODS.filter((p) => p !== "All").map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={draft.version}
                    onChange={(e) => setDraft((p) => ({ ...p, version: e.target.value }))}
                    placeholder="v2.7"
                    style={{ width: 72 }}
                    aria-label="Version"
                  />
                </div>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Release headline..."
                  required
                />
                <textarea
                  rows={2}
                  value={draft.outcome}
                  onChange={(e) => setDraft((p) => ({ ...p, outcome: e.target.value }))}
                  placeholder="What shipped and why it matters..."
                  required
                />
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">
                    Publish Release
                  </button>
                </div>
              </form>
            )}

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
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
