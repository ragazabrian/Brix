/* Brix Platform · AI-Native Agents Workspace (Adaptive Bento Cards, Agent Knowledge & Tasks)
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BRIX_SPRING, STAGGER_CARD, STAGGER_CONTAINER } from "../utils/brixMotion.js";
import {
  Add01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  Chart01Icon,
  File01Icon,
  Mic01Icon,
  SparklesIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";

const AGENT_TABS = [
  {
    id: "supply-chain",
    label: "Supply Chain Agent",
    placeholder: "Ask Supply Chain Agent anything...",
    hero: {
      kicker: "Critical Path Action",
      title: "Resolve VoltaGrid v14 +15d MV Switchgear slip on DFW 11.034",
      actor: "Brian + VoltaGrid OEM Sync",
      meta: "OFCI-EL-0001 · Hall 2 Energization",
      prompt: "Analyze VoltaGrid Log v14 +15d busbar delay on OFCI-EL-0001 and propose mitigation."
    },
    meeting: {
      kicker: "Bid Leveling Sync",
      title: "CryoCore Systems PKG-204 Recommendation to Award",
      actor: "Brian + Commercial Team",
      meta: "94/100 score · $210k under budget",
      prompt: "Summarize PKG-204 bid leveling between CryoCore, VoltaGrid, and Helios."
    },
    actionCard: {
      kicker: "Commercial Review",
      title: "Redline switchgear warranty & copper escalation clauses",
      cta: "Inspect Contract Clauses",
      targetPage: "contract-risk"
    },
    docCard: {
      kicker: "Site Logistics · 10:00 CST",
      title: "Resolve Gate B crane lift & concrete pour overlap",
      docTitle: "DFW 11.034 Gate B Schedule",
      docMeta: "Updated 4m ago · FieldCore Sync",
      targetPage: "last-mile"
    },
    knowledge: [
      { name: "FieldCore Submittals", color: "#3b82f6", count: "1,420 docs" },
      { name: "Chronos Schedule", color: "#22c55e", count: "6 campuses" },
      { name: "ModelSync BIM / BIM", color: "#f97316", count: "Rev 14 live" }
    ],
    tasks: [
      { id: "t1", label: "Approve VoltaGrid v14 schedule mitigation", done: false },
      { id: "t2", label: "Verify Hall 4 busway crate clearance", done: true },
      { id: "t3", label: "Sync DFW 11.034 float with P6", done: false }
    ]
  },
  {
    id: "for-you",
    label: "For you",
    placeholder: "Ask Brix AI anything across your 6 campuses...",
    hero: {
      kicker: "Suggested task",
      title: "Approve $210k CryoCore PKG-204 Recommendation to Award",
      actor: "Brian + Executive Sponsor",
      meta: "8 weeks faster than VoltaGrid",
      prompt: "Draft executive sign-off email for CryoCore PKG-204 award."
    },
    meeting: {
      kicker: "Recent meeting",
      title: "Weekly Hyperscale Delivery Review · DFW & IAD",
      actor: "Brian + M. Reyes + L. Chen",
      meta: "6 participants · Action items extracted",
      prompt: "List all open action items from the weekly delivery review."
    },
    actionCard: {
      kicker: "Suggested task",
      title: "Audit ±15% bid outliers across Q4 mechanical RFPs",
      cta: "Open Outlier Guard",
      targetPage: "rfi-outliers"
    },
    docCard: {
      kicker: "Recently updated",
      title: "Q4 Hyperscale Board Deck & Capital Bridge",
      docTitle: "Brix Board Presentation v2",
      docMeta: "Updated 12m ago",
      targetPage: "presentations"
    },
    knowledge: [
      { name: "ERP Capital Ledger", color: "#3b82f6", count: "$5.35B live" },
      { name: "OEM Factory Logs", color: "#22c55e", count: "18 vendors" },
      { name: "Commissioning L1-L5", color: "#f97316", count: "DFW / IAD" }
    ],
    tasks: [
      { id: "fy1", label: "Sign off PKG-204 Recommendation to Award", done: false },
      { id: "fy2", label: "Review Gate B concrete pour window", done: false },
      { id: "fy3", label: "Share Ashburn commissioning progress", done: true }
    ]
  },
  {
    id: "procurement",
    label: "Procurement",
    placeholder: "Ask Procurement Agent to compare bids, redlines, or RFPs...",
    hero: {
      kicker: "Suggested task",
      title: "Redline VoltaGrid Clause 11.2 warranty commencement risk",
      actor: "Brian + Legal & Commercial",
      meta: "Critical commercial exception",
      prompt: "Generate redline language for VoltaGrid Clause 11.2 warranty commencement."
    },
    meeting: {
      kicker: "Recent meeting",
      title: "Aether Chiller Acoustic & Tariff Escalation Sync",
      actor: "Brian + D. Patel",
      meta: "3 participants · Cap at 3% LME",
      prompt: "Summarize Aether Thermal tariff escalation cap options."
    },
    actionCard: {
      kicker: "Suggested task",
      title: "Build new liquid cooling CDU RFP package for Hall 5",
      cta: "Open RFP Builder",
      targetPage: "rfp-builder"
    },
    docCard: {
      kicker: "Recently updated",
      title: "6-Stage Capital Budget vs. Quotes Cost Bridge",
      docTitle: "DFW 11.034 Cost Ledger",
      docMeta: "Synced with ERP",
      targetPage: "budgets"
    },
    knowledge: [
      { name: "Bid Leveling Matrix", color: "#3b82f6", count: "4 OEMs" },
      { name: "Contract Clause Bank", color: "#22c55e", count: "42 templates" },
      { name: "OEM Reliability Index", color: "#f97316", count: "Live OTD" }
    ],
    tasks: [
      { id: "p1", label: "Export PKG-204 RTA report", done: false },
      { id: "p2", label: "Send seismic Zone 4 RFI to Kuroda", done: false },
      { id: "p3", label: "Lock copper escalation cap", done: true }
    ]
  },
  {
    id: "digital-twin",
    label: "3D Twin & BIM",
    placeholder: "Ask 3D Twin Agent about racks, thermal load, or busway...",
    hero: {
      kicker: "Suggested task",
      title: "Inspect Hall 3-4 GPU Aisle 120 kW/Rack cold aisle readiness",
      actor: "Brian + MEP Engineering",
      meta: "OFCI-LC-0003 · 92% ready",
      prompt: "Inspect 3D assembly Interior GPU Rack Aisles (OFCI-LC-0003) readiness and thermal load."
    },
    meeting: {
      kicker: "Recent meeting",
      title: "Roof Adiabatic Chiller Deck Explode Review",
      actor: "Brian + Mechanical Lead",
      meta: "5 participants · Clash-free",
      prompt: "Check roof chiller deck readiness and open mechanical RFIs."
    },
    actionCard: {
      kicker: "Suggested task",
      title: "Launch interactive 3D walk-inside for Hall 3 GPU aisle",
      cta: "Open 3D Sites Twin",
      targetPage: "sites"
    },
    docCard: {
      kicker: "Recently updated",
      title: "345kV Substation & Overhead Busway Clearance Spec",
      docTitle: "OCP Thermal & Busway Spec",
      docMeta: "Verified against BIM",
      targetPage: "knowledge"
    },
    knowledge: [
      { name: "Three.js PBR Twin", color: "#3b82f6", count: "DFW 11.034" },
      { name: "Thermal Telemetry", color: "#22c55e", count: "68°F aisle" },
      { name: "GIS Campus Maps", color: "#f97316", count: "6 sites" }
    ],
    tasks: [
      { id: "d1", label: "Verify 4000A copper busway clearances", done: false },
      { id: "d2", label: "Inspect CUP generator yard pad", done: true },
      { id: "d3", label: "Check Gate B crane swing radius", done: false }
    ]
  }
];

export default function AgentsWorkspace({ onAskAi, onNavigate, onNotify, onExportRta, pdItems = [] }) {
  const [activeTabId, setActiveTabId] = useState("supply-chain");
  const [prompt, setPrompt] = useState("");
  const railRef = useRef(null);
  const [taskState, setTaskState] = useState(() => {
    const map = {};
    AGENT_TABS.forEach((tab) => {
      map[tab.id] = tab.tasks;
    });
    return map;
  });
  const [newTaskText, setNewTaskText] = useState("");
  const [addingTask, setAddingTask] = useState(false);

  const tab = AGENT_TABS.find((t) => t.id === activeTabId) || AGENT_TABS[0];
  const tasks = taskState[tab.id] || [];
  const watchlist = pdItems.filter((p) => p.status === "critical" || p.status === "at-risk").slice(0, 4);

  function scrollRail(dir) {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 360, behavior: "smooth" });
  }

  function toggleTask(taskId) {
    setTaskState((prev) => ({
      ...prev,
      [tab.id]: (prev[tab.id] || []).map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
    }));
  }

  function handleAddTask(e) {
    e.preventDefault();
    const label = newTaskText.trim();
    if (!label) return;
    setTaskState((prev) => ({
      ...prev,
      [tab.id]: [{ id: `t-${Date.now()}`, label, done: false }, ...(prev[tab.id] || [])]
    }));
    setNewTaskText("");
    setAddingTask(false);
    onNotify?.(`Added task to ${tab.label}`);
  }

  function handleSubmitPrompt(e) {
    e.preventDefault();
    const text = prompt.trim();
    if (!text) return;
    setPrompt("");
    onAskAi?.(text);
  }

  return (
    <section className="brix-agents-hub brix-agents-hub--studio">
      {/* Top Minimal Persona Tabs + Horizontal Scroll Arrows */}
      <div className="brix-agents-tabs-bar">
        <div className="brix-agents-tabs" role="tablist" aria-label="Brix Agents">
          {AGENT_TABS.map((t) => {
            const isTabActive = activeTabId === t.id;
            return (
              <motion.button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isTabActive}
                className={`brix-agents-tab ${isTabActive ? "is-active" : ""}`}
                style={{ position: "relative" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTabId(t.id)}
              >
                {isTabActive && (
                  <motion.span
                    layoutId="brix-agent-tab-pill"
                    className="brix-agents-tab__pill"
                    transition={BRIX_SPRING.pill}
                    aria-hidden="true"
                  />
                )}
                <span style={{ position: "relative", zIndex: 1 }}>{t.label}</span>
              </motion.button>
            );
          })}
          <motion.button
            type="button"
            className="brix-agents-tab"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate?.("runs")}
          >
            Browse agents
          </motion.button>
        </div>

        <div className="brix-hscroll-arrows" aria-label="Scroll cards horizontally">
          <button type="button" className="brix-hscroll-btn" onClick={() => scrollRail(-1)} aria-label="Scroll left">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.9} />
          </button>
          <button type="button" className="brix-hscroll-btn" onClick={() => scrollRail(1)} aria-label="Scroll right">
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.9} />
          </button>
        </div>
      </div>

      {/* Zero-Vertical-Scroll Horizontal Studio Card Rail */}
      <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeTabId}
        ref={railRef}
        className="brix-agents-hscroll"
        variants={STAGGER_CONTAINER}
        initial="hidden"
        animate="show"
        exit={{ opacity: 0, transition: { duration: 0.14 } }}
      >
        {/* 1. Electric-Lime Critical Path Hero Card */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
          transition={BRIX_SPRING.snappy}
          className="brix-agent-card brix-agent-card--lime brix-hcard"
          onClick={() => onAskAi?.(tab.hero.prompt)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onAskAi?.(tab.hero.prompt);
            }
          }}
        >
          <div className="brix-agent-card__kicker">
            <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={2.2} />
            <span>{tab.hero.kicker}</span>
          </div>
          <h3 className="brix-agent-card__title">{tab.hero.title}</h3>
          <div className="brix-agent-card__foot">
            <img src="./profile-brian.jpg" alt="" className="brix-agent-card__av" />
            <div>
              <strong>{tab.hero.actor}</strong>
              <span>{tab.hero.meta}</span>
            </div>
          </div>
        </motion.article>

        {/* 2. Bid Leveling / Meeting Sync Card */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
          transition={BRIX_SPRING.snappy}
          className="brix-agent-card brix-hcard"
          onClick={() => onAskAi?.(tab.meeting.prompt)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onAskAi?.(tab.meeting.prompt);
            }
          }}
        >
          <div className="brix-agent-card__kicker">
            <span className="brix-agent-dot brix-agent-dot--green" />
            <span>{tab.meeting.kicker}</span>
          </div>
          <h3 className="brix-agent-card__title">{tab.meeting.title}</h3>
          <div className="brix-agent-card__foot">
            <img src="./profile-brian.jpg" alt="" className="brix-agent-card__av" />
            <div>
              <strong>{tab.meeting.actor}</strong>
              <span>{tab.meeting.meta}</span>
            </div>
          </div>
        </motion.article>

        {/* 3. Commercial Review Action Card */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          transition={BRIX_SPRING.snappy}
          className="brix-agent-card brix-hcard"
        >
          <div className="brix-agent-card__kicker">
            <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={2} />
            <span>{tab.actionCard.kicker}</span>
          </div>
          <h3 className="brix-agent-card__title">{tab.actionCard.title}</h3>
          <div>
            <motion.button
              type="button"
              className="brix-agent-pill"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigate?.(tab.actionCard.targetPage)}
            >
              <HugeiconsIcon icon={File01Icon} size={13} strokeWidth={1.9} />
              <span>{tab.actionCard.cta}</span>
            </motion.button>
          </div>
        </motion.article>

        {/* 4. Site Logistics / Doc Card */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
          transition={BRIX_SPRING.snappy}
          className="brix-agent-card brix-hcard"
          onClick={() => onNavigate?.(tab.docCard.targetPage)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onNavigate?.(tab.docCard.targetPage);
            }
          }}
        >
          <div className="brix-agent-card__kicker">
            <span className="brix-agent-dot brix-agent-dot--blue" />
            <span>{tab.docCard.kicker}</span>
          </div>
          <h3 className="brix-agent-card__title">{tab.docCard.title}</h3>
          <div className="brix-agent-doc-chip">
            <span className="brix-agent-doc-chip__icon">
              <HugeiconsIcon icon={Chart01Icon} size={14} strokeWidth={1.9} />
            </span>
            <div>
              <strong>{tab.docCard.docTitle}</strong>
              <span>{tab.docCard.docMeta}</span>
            </div>
          </div>
        </motion.article>

        {/* 5. Recommendations Horizontal Card */}
        <motion.article variants={STAGGER_CARD} className="brix-agent-card brix-hcard brix-hcard--wide">
          <div className="brix-agent-side-card__head">
            <span>Recommendations</span>
            <button type="button" className="brix-agent-link" onClick={() => onNavigate?.("vendor-logs")}>
              View all
            </button>
          </div>
          <div className="brix-hcard-list">
            {[
              { id: "r1", title: "Resolve VoltaGrid v14 Slip (OFCI-EL-0001)", meta: "+15d on DFW 11.034", status: "critical", action: () => onNavigate?.("vendor-logs") },
              { id: "r2", title: "Reroute Gate B Concrete Conflict", meta: "10:00 CST lift overlap", status: "at-risk", action: () => onNavigate?.("last-mile") },
              { id: "r3", title: "Export PKG-204 CryoCore Award RTA", meta: "$210k under budget", status: "on-track", action: () => (onExportRta ? onExportRta() : onNavigate?.("procure")) }
            ].map((rec) => (
              <button key={rec.id} type="button" className="brix-hcard-row" onClick={rec.action}>
                <div style={{ minWidth: 0 }}>
                  <div className="brix-hcard-row__title">{rec.title}</div>
                  <div className="brix-hcard-row__meta">{rec.meta}</div>
                </div>
                <span className={`brix-status brix-status--${rec.status}`}>{rec.status}</span>
              </button>
            ))}
          </div>
        </motion.article>

        {/* 6. Priority Watchlist Horizontal Card */}
        <motion.article variants={STAGGER_CARD} className="brix-agent-card brix-hcard brix-hcard--wide">
          <div className="brix-agent-side-card__head">
            <span>Priority Watchlist</span>
            <button type="button" className="brix-agent-link" onClick={() => onNavigate?.("supply-chain")}>
              Master Log →
            </button>
          </div>
          <div className="brix-hcard-list">
            {watchlist.map((item) => (
              <button key={item.id} type="button" className="brix-hcard-row" onClick={() => onNavigate?.("supply-chain")}>
                <div style={{ minWidth: 0 }}>
                  <div className="brix-hcard-row__title">{item.code} · {item.name}</div>
                  <div className="brix-hcard-row__meta">{item.vendor} · {item.project}</div>
                </div>
                <span className={`brix-status brix-status--${item.status}`}>{item.floatDays}d</span>
              </button>
            ))}
          </div>
        </motion.article>

        {/* 7. Agent Knowledge Card */}
        <motion.article variants={STAGGER_CARD} className="brix-agent-card brix-hcard">
          <div className="brix-agent-side-card__head">
            <span>Agent knowledge</span>
            <button type="button" className="brix-agent-link" onClick={() => onNavigate?.("integrations")}>
              Manage
            </button>
          </div>
          <div className="brix-agent-knowledge-list">
            {tab.knowledge.map((k) => (
              <button
                key={k.name}
                type="button"
                className="brix-agent-knowledge-row"
                onClick={() => onNotify?.(`Queried live connector: ${k.name} (${k.count})`)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <span className="brix-agent-dot" style={{ background: k.color }} />
                  <span>{k.name}</span>
                </span>
                <span className="brix-agent-knowledge-count">{k.count}</span>
              </button>
            ))}
            <button type="button" className="brix-agent-more" onClick={() => onNavigate?.("engineering-lab")}>
              14 Engineering Textbooks Indexed →
            </button>
          </div>
        </motion.article>

        {/* 8. Interactive Tasks Card */}
        <motion.article variants={STAGGER_CARD} className="brix-agent-card brix-hcard">
          <div className="brix-agent-side-card__head">
            <span>Tasks</span>
            <button type="button" className="brix-agent-link" onClick={() => setAddingTask((v) => !v)}>
              <HugeiconsIcon icon={Add01Icon} size={12} strokeWidth={2.2} /> Add
            </button>
          </div>
          {addingTask && (
            <form onSubmit={handleAddTask} style={{ display: "flex", gap: 6, marginBottom: 8 }}>
              <input
                type="text"
                placeholder="New agent task..."
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                style={{ flex: 1, minHeight: 30, padding: "0 10px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 12 }}
              />
              <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm" style={{ minHeight: 30, padding: "0 10px" }}>
                Save
              </button>
            </form>
          )}
          <div className="brix-agent-task-list">
            {tasks.map((tk) => (
              <motion.button
                key={tk.id}
                type="button"
                layout
                whileTap={{ scale: 0.98 }}
                className={`brix-agent-task-row ${tk.done ? "is-done" : ""}`}
                onClick={() => toggleTask(tk.id)}
              >
                <span className={`brix-agent-check ${tk.done ? "is-done" : ""}`}>
                  {tk.done && <HugeiconsIcon icon={Tick02Icon} size={10} strokeWidth={2.6} />}
                </span>
                <span>{tk.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.article>
      </motion.div>
      </AnimatePresence>

      {/* Fixed-Bottom Supply Chain Agent Chat Composer with Brix Bot Gradient Glow */}
      <form className="brix-agents-composer brix-agents-composer--bot-gradient" onSubmit={handleSubmitPrompt}>
        <div className="brix-agents-composer__row">
          <motion.img
            src="./ai/bot-idle.svg"
            alt="Brix AI"
            className="brix-agents-composer__bot"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <input
            type="text"
            className="brix-agents-composer__input"
            placeholder={tab.placeholder}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            aria-label={tab.placeholder}
          />
          <div className="brix-agents-composer__tools">
            <button type="button" className="brix-agents-tool-btn" onClick={() => onNavigate?.("knowledge")} aria-label="Attach knowledge">
              <HugeiconsIcon icon={File01Icon} size={15} strokeWidth={1.8} />
            </button>
            <button type="button" className="brix-agents-tool-btn" onClick={() => onAskAi?.("Give me a spoken executive briefing for DFW 11.034.")} aria-label="Voice prompt">
              <HugeiconsIcon icon={Mic01Icon} size={15} strokeWidth={1.8} />
            </button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              className="brix-agents-send brix-agents-send--bot-gradient"
              aria-label="Send to agent"
            >
              <HugeiconsIcon icon={ArrowUp01Icon} size={16} strokeWidth={2.3} />
            </motion.button>
          </div>
        </div>
      </form>
    </section>
  );
}
