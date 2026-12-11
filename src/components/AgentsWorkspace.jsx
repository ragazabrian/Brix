/* Brix Platform · AI-Native Agents Workspace (Adaptive Bento Cards, Agent Knowledge & Tasks)
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { Suspense, lazy, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BRIX_SPRING, STAGGER_CARD, STAGGER_CONTAINER } from "../utils/brixMotion.js";
import IosWeatherIcon from "./IosWeatherIcon.jsx";
import WeatherSkyBackdrop from "./WeatherSkyBackdrop.jsx";
import CircleFlag from "./CircleFlag.jsx";
import { useRealTimeClock } from "../hooks/useRealTimeClock.js";
import { WEATHER_CAMPUSES, useLiveCampusWeather } from "../services/liveWeatherService.js";
import { getProductImage } from "../utils/productImages.js";

const BuildingTwin3D = lazy(() => import("./BuildingTwin3D.jsx"));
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

export default function AgentsWorkspace({
  onAskAi,
  onNavigate,
  onNotify,
  onExportRta,
  pdItems = [],
  theme = "dark",
  active3dCampusId = "dfw-11",
  onCampusChange
}) {
  const clock = useRealTimeClock(1000);
  const { weatherMap } = useLiveCampusWeather(300000);
  const [activeTabId, setActiveTabId] = useState("for-you");
  const [activeConvoyIdx, setActiveConvoyIdx] = useState(0);
  const [prompt, setPrompt] = useState("");
  const railRef = useRef(null);
  const activeWeatherCampus = WEATHER_CAMPUSES.find((c) => c.id === active3dCampusId) || WEATHER_CAMPUSES[0];
  const liveW = weatherMap[activeWeatherCampus.id] || activeWeatherCampus.fallback;
  const craneClear = liveW.windMph < 20;
  const pourClear = liveW.tempF >= 40 && liveW.precip < 45;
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

  function onCardKey(fn) {
    return (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fn();
      }
    };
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
            <HugeiconsIcon icon={ArrowLeft01Icon} size={22} strokeWidth={2} />
          </button>
          <button type="button" className="brix-hscroll-btn" onClick={() => scrollRail(1)} aria-label="Scroll right">
            <HugeiconsIcon icon={ArrowRight01Icon} size={22} strokeWidth={2} />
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
        {/* 0. FIRST COLUMN · 2-COLUMN-WIDE LIVE REAL-TIME WEATHER SHOWCASE WIDGET */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
          transition={BRIX_SPRING.snappy}
          className={`brix-agent-card brix-hcard brix-widget--weather brix-widget--weather-2col brix-ios27-weather--${liveW.sky || "sun"}`}
          onClick={() => onNavigate?.("weather-cal")}
          onKeyDown={onCardKey(() => onNavigate?.("weather-cal"))}
          role="button"
          tabIndex={0}
        >
          <WeatherSkyBackdrop sky={liveW.sky || "sun"} />
          <div className="brix-weather2col__wrap" style={{ position: "relative", zIndex: 2 }}>
            <div className="brix-weather2col__head">
              <div className="brix-weather2col__loc">
                <CircleFlag country={activeWeatherCampus.country || "US"} size={18} />
                <span className="brix-weather2col__city">{activeWeatherCampus.city}</span>
                <span className="brix-weather2col__meta">
                  {activeWeatherCampus.code} · {liveW.live ? `Live ${liveW.updatedAt || clock.timeShort}` : clock.timeShort}
                </span>
              </div>
              <div className="brix-weather2col__campuses" role="group" aria-label="Switch campus weather">
                {WEATHER_CAMPUSES.slice(0, 8).map((c) => {
                  const isActiveCampus = c.id === activeWeatherCampus.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={`brix-weather2col__chip ${isActiveCampus ? "is-active" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onCampusChange?.(c.id);
                      }}
                    >
                      <CircleFlag country={c.country || "US"} size={12} />
                      <span>{c.shortCode || c.code.split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="brix-weather2col__grid">
              <div className="brix-weather2col__left">
                <div className="brix-weather2col__hero">
                  <div className="tabular brix-weather2col__temp">{liveW.tempF}°</div>
                  <div className="brix-weather2col__cond">
                    <IosWeatherIcon kind={liveW.icon || "sun"} size={40} />
                    <span className="brix-weather2col__cond-label">{liveW.cond}</span>
                    <span className="tabular brix-weather2col__hl">H:{liveW.highF}° &nbsp; L:{liveW.lowF}°</span>
                  </div>
                </div>
                <div className="brix-weather2col__status">
                  <span className={`brix-weather2col__dot ${craneClear && pourClear ? "is-clear" : "is-hold"}`} />
                  <span>{craneClear && pourClear ? "Crane & Concrete Clear" : !craneClear ? "High Wind Lift Hold" : "Precip Pour Hold"}</span>
                </div>
              </div>

              <div className="brix-weather2col__right">
                <div className="brix-widget-weather__metrics">
                  <div className="brix-widget-weather__metric">
                    <span>WIND / CRANE</span>
                    <strong className="tabular">{liveW.windMph} mph</strong>
                    <small>{craneClear ? "OSHA Lift Clear" : "High Wind Hold"}</small>
                  </div>
                  <div className="brix-widget-weather__metric">
                    <span>HUMIDITY</span>
                    <strong className="tabular">{liveW.humidity}%</strong>
                    <small>Dew {liveW.dewF ?? 42}°</small>
                  </div>
                  <div className="brix-widget-weather__metric">
                    <span>PRECIP / POUR</span>
                    <strong className="tabular">{liveW.precip}%</strong>
                    <small>{pourClear ? "Pour Clear" : "Pour Hold"}</small>
                  </div>
                </div>

                <div className="brix-widget-weather__strip">
                  {(liveW.hourly || []).slice(0, 6).map((h) => (
                    <div key={h.label} className="brix-widget-weather__col">
                      <span style={{ fontSize: 11.5, opacity: 0.88 }}>{h.label}</span>
                      <IosWeatherIcon kind={h.icon} size={22} />
                      <span className="tabular" style={{ fontSize: 14, fontWeight: 500 }}>{h.temp}°</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.article>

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

        {/* WIDGET B: Real-Time Live Calendar & Clock Widget */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
          transition={BRIX_SPRING.snappy}
          className="brix-agent-card brix-hcard brix-widget--calendar"
          onClick={() => onNavigate?.("weather-cal")}
          onKeyDown={onCardKey(() => onNavigate?.("weather-cal"))}
          role="button"
          tabIndex={0}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: "0.06em", color: "#ff3b30", fontWeight: 500 }}>
                {clock.weekdayLong.toUpperCase()} · {clock.monthShort}
              </div>
              <div className="tabular" style={{ fontSize: 36, fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
                {clock.day}
              </div>
            </div>
            <span className="brix-prov brix-prov--observed tabular">{clock.timeWithSeconds}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div className="brix-widget-cal-row" style={{ borderLeftColor: "#ff3b30" }}>
              <span>Gate B 60t Crane Lift</span>
              <span className="tabular" style={{ opacity: 0.7 }}>09:30</span>
            </div>
            <div className="brix-widget-cal-row" style={{ borderLeftColor: "#296ef1" }}>
              <span>CryoCore PKG-204 RTA</span>
              <span className="tabular" style={{ opacity: 0.7 }}>14:00</span>
            </div>
          </div>
        </motion.article>

        {/* WIDGET B2: Live Last-Mile Delivery & Gate Tracking Card (Desktop & Mobile Overview Card) */}
        {(() => {
          const convoys = [
            { badge: "DFW Gate A", title: "Barnhart · 4000A Busway", route: "Irving Hub → DFW Gate A · OTP 482-910", img: getProductImage("MV Switchgear 4000A Busway"), pct: 74, mins: 14, color: "#00c875" },
            { badge: "Hall 4 Lift", title: "60t Crane Exclusion Window", route: "Wind 11 mph · OSHA Lift Clear · Gate B", img: getProductImage("Adiabatic Chiller"), pct: 48, mins: 25, color: "#296ef1" },
            { badge: "IAD Convoy", title: "CryoCore BX-200 CDU Freight", route: "Dulles → IAD Dock 2 · OTP 915-204", img: getProductImage("BX-200 Liquid Cooling CDU"), pct: 36, mins: 34, color: "#fdab3d" }
          ];
          const cv = convoys[activeConvoyIdx] || convoys[0];
          return (
            <motion.article
              variants={STAGGER_CARD}
              whileHover={{ y: -4 }}
              transition={BRIX_SPRING.snappy}
              className="brix-agent-card brix-hcard"
              onClick={() => onNavigate?.("last-mile")}
              onKeyDown={onCardKey(() => onNavigate?.("last-mile"))}
              role="button"
              tabIndex={0}
            >
              <div className="brix-agent-side-card__head">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span className="brix-island-dot" style={{ background: cv.color }} />
                  <span>Last-Mile Delivery</span>
                </span>
                <span className="brix-prov brix-prov--observed tabular">
                  ETA {Math.max(1, cv.mins - (clock.now.getMinutes() % 5))}m {String(59 - clock.now.getSeconds()).padStart(2, "0")}s
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <img
                  src={cv.img}
                  alt={cv.title}
                  loading="lazy"
                  style={{ width: 44, height: 44, borderRadius: 12, objectFit: "cover", flexShrink: 0 }}
                />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {cv.title}
                  </div>
                  <div style={{ fontSize: 11.5, color: "var(--brix-muted)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {cv.route}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ height: 6, borderRadius: 999, background: `${cv.color}28`, overflow: "hidden" }}>
                  <div style={{ width: `${cv.pct}%`, height: "100%", borderRadius: 999, background: cv.color, transition: "width 0.25s ease" }} />
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                  <div style={{ display: "flex", gap: 4 }}>
                    {convoys.map((c, idx) => (
                      <button
                        key={c.badge}
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setActiveConvoyIdx(idx); }}
                        style={{
                          border: 0,
                          borderRadius: 999,
                          padding: "3px 8px",
                          fontSize: 10.5,
                          fontFamily: "inherit",
                          cursor: "pointer",
                          background: idx === activeConvoyIdx ? "#296ef1" : "var(--brix-surface-2)",
                          color: idx === activeConvoyIdx ? "#ffffff" : "var(--brix-muted)"
                        }}
                      >
                        {c.badge}
                      </button>
                    ))}
                  </div>
                  <span style={{ fontSize: 11.5, color: "#296ef1", fontWeight: 500, whiteSpace: "nowrap" }}>Gates →</span>
                </div>
              </div>
            </motion.article>
          );
        })()}

        {/* WIDGET C: macOS / iOS Campus Readiness Activity Rings Widget */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
          transition={BRIX_SPRING.snappy}
          className="brix-agent-card brix-hcard"
          onClick={() => onNavigate?.("sites")}
          onKeyDown={onCardKey(() => onNavigate?.("sites"))}
          role="button"
          tabIndex={0}
        >
          <div className="brix-agent-side-card__head">
            <span>Campus Readiness</span>
            <span className="brix-prov">3D Twin →</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="78" height="78" viewBox="0 0 80 80" aria-hidden="true" style={{ flexShrink: 0 }}>
              <circle cx="40" cy="40" r="33" fill="none" stroke="rgba(41,110,241,0.16)" strokeWidth="7" />
              <circle cx="40" cy="40" r="33" fill="none" stroke="#296ef1" strokeWidth="7" strokeDasharray="195 208" strokeLinecap="round" transform="rotate(-90 40 40)" />
              <circle cx="40" cy="40" r="24" fill="none" stroke="rgba(34,197,94,0.16)" strokeWidth="7" />
              <circle cx="40" cy="40" r="24" fill="none" stroke="#22c55e" strokeWidth="7" strokeDasharray="118 151" strokeLinecap="round" transform="rotate(-90 40 40)" />
              <circle cx="40" cy="40" r="15" fill="none" stroke="rgba(249,115,22,0.16)" strokeWidth="7" />
              <circle cx="40" cy="40" r="15" fill="none" stroke="#f97316" strokeWidth="7" strokeDasharray="88 94" strokeLinecap="round" transform="rotate(-90 40 40)" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: 12.5 }}>
              <div><span style={{ color: "#296ef1" }}>●</span> DFW Readiness <span className="tabular">94%</span></div>
              <div><span style={{ color: "#22c55e" }}>●</span> Cx L1-L5 <span className="tabular">78%</span></div>
              <div><span style={{ color: "#f97316" }}>●</span> PUE Efficiency <span className="tabular">1.14</span></div>
            </div>
          </div>
        </motion.article>

        {/* WIDGET D: macOS / iOS Power & Capital Forecast Widget */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
          transition={BRIX_SPRING.snappy}
          className="brix-agent-card brix-hcard"
          onClick={() => onNavigate?.("cash-forecast")}
          onKeyDown={onCardKey(() => onNavigate?.("cash-forecast"))}
          role="button"
          tabIndex={0}
        >
          <div className="brix-agent-side-card__head">
            <span>Power &amp; Capital</span>
            <span className="brix-prov">Forecast →</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div>
              <div className="tabular" style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-0.03em" }}>1.27 GW</div>
              <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>$5.35B OFCI · 6 Campuses</div>
            </div>
            <div className="brix-widget-bars" aria-hidden="true">
              <span style={{ height: 22 }} />
              <span style={{ height: 34 }} />
              <span style={{ height: 28 }} />
              <span style={{ height: 42, background: "#296ef1" }} />
            </div>
          </div>
        </motion.article>

        {/* 5. LIVE 3D DIGITAL TWIN (2-ROW SPAN IN HORIZONTAL OVERVIEW DECK) */}
        <motion.article variants={STAGGER_CARD} className="brix-agent-card brix-hcard brix-hcard--span2" style={{ padding: 0, overflow: "hidden" }}>
          <Suspense
            fallback={
              <div className="brix-skel-twin" aria-busy="true" aria-label="Loading 3D Building Twin">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div className="brix-skel" style={{ width: 180, height: 18, borderRadius: 8 }} />
                  <div className="brix-skel" style={{ width: 96, height: 28, borderRadius: 999 }} />
                </div>
                <div className="brix-skel" style={{ flex: 1, minHeight: 200, borderRadius: 20 }} />
                <div style={{ display: "flex", gap: 8 }}>
                  <div className="brix-skel" style={{ width: 84, height: 28, borderRadius: 999 }} />
                  <div className="brix-skel" style={{ width: 96, height: 28, borderRadius: 999 }} />
                  <div className="brix-skel" style={{ width: 76, height: 28, borderRadius: 999 }} />
                </div>
              </div>
            }
          >
            <BuildingTwin3D
              theme={theme}
              campusId={active3dCampusId}
              onCampusChange={onCampusChange}
              defaultHudVisible={false}
              onInspectZone={(code) => {
                onNotify?.(`Inspecting ${code} in Master P&D Log`);
                onNavigate?.("supply-chain");
              }}
              onAskAi={onAskAi}
              onOpenSites={() => onNavigate?.("sites")}
              compact
            />
          </Suspense>
        </motion.article>

        {/* 6. LIVE DATA INFOGRAPHICS CARD (CAPITAL & OEM LEAD TIMES) */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          className="brix-agent-card brix-hcard"
          onClick={() => onNavigate?.("analytics")}
          onKeyDown={onCardKey(() => onNavigate?.("analytics"))}
          role="button"
          tabIndex={0}
        >
          <div className="brix-agent-side-card__head">
            <span>Data Infographics · OEM Lead P50–P90</span>
            <span className="brix-prov">Analytics →</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { name: "Helios Switchgear", range: "26–31w", pct: 48, color: "#22c55e" },
              { name: "CryoCore Systems", range: "34–40w", pct: 64, color: "#296ef1" },
              { name: "Aether Thermal", range: "38–46w", pct: 74, color: "#f59e0b" },
              { name: "VoltaGrid Power", range: "42–54w", pct: 88, color: "#ef4444" }
            ].map((bar) => (
              <div key={bar.name} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                  <span>{bar.name}</span>
                  <span className="tabular" style={{ color: "var(--brix-muted)" }}>{bar.range}</span>
                </div>
                <div style={{ height: 6, borderRadius: 999, background: "var(--brix-surface-2)", overflow: "hidden" }}>
                  <div style={{ width: `${bar.pct}%`, height: "100%", borderRadius: 999, background: bar.color }} />
                </div>
              </div>
            ))}
          </div>
        </motion.article>

        {/* 7. LIVE PORTFOLIO DATA HEALTH CARD */}
        <motion.article
          variants={STAGGER_CARD}
          whileHover={{ y: -4 }}
          className="brix-agent-card brix-hcard"
          onClick={() => onNavigate?.("supply-chain")}
          onKeyDown={onCardKey(() => onNavigate?.("supply-chain"))}
          role="button"
          tabIndex={0}
        >
          <div className="brix-agent-side-card__head">
            <span>Live P&amp;D Portfolio Data</span>
            <span className="brix-prov">Full Sheet →</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
            {[
              { label: "On Track", val: pdItems.filter((i) => i.status === "on-track").length, color: "#22c55e" },
              { label: "At Risk", val: pdItems.filter((i) => i.status === "at-risk").length, color: "#f59e0b" },
              { label: "Critical", val: pdItems.filter((i) => i.status === "critical").length, color: "#ef4444" },
              { label: "Pending", val: pdItems.filter((i) => i.status === "pending").length, color: "#296ef1" }
            ].map((s) => (
              <div key={s.label} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 2, padding: "8px 10px" }}>
                <span style={{ fontSize: 11, color: "var(--brix-muted)" }}>{s.label}</span>
                <span className="tabular" style={{ fontSize: 20, color: s.color }}>{s.val}</span>
              </div>
            ))}
          </div>
        </motion.article>

        {/* 8. Recommendations Horizontal Card */}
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
                <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                  <img
                    src={getProductImage(item)}
                    alt={item.name}
                    loading="lazy"
                    style={{ width: 38, height: 38, borderRadius: 10, objectFit: "cover", flexShrink: 0 }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div className="brix-hcard-row__title">{item.code} · {item.name}</div>
                    <div className="brix-hcard-row__meta">{item.vendor} · {item.project}</div>
                  </div>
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
                onClick={() => onAskAi?.(`Summarize the latest status, exceptions, and action items from ${k.name} (${k.count}).`)}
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

      {/* Fixed-Bottom VoiceBeam Chat Composer (Centered 680px Card + Anchored Ambient Bottom Bloom) */}
      <form className="brix-overview-composer" onSubmit={handleSubmitPrompt}>
        <div className="brix-overview-chatbar">
          <motion.img
            src="./ai/bot-idle.svg"
            alt="Brix AI"
            className="brix-agents-composer__bot"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <input
            type="text"
            placeholder={tab.placeholder}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            aria-label={tab.placeholder}
          />
          <button type="button" className="brix-overview-chataction" onClick={() => onNavigate?.("knowledge")} aria-label="Attach knowledge">
            <HugeiconsIcon icon={File01Icon} size={16} strokeWidth={1.8} />
          </button>
          <button type="button" className="brix-overview-chataction" onClick={() => onAskAi?.("Give me a spoken executive briefing for DFW 11.034.")} aria-label="Voice prompt">
            <HugeiconsIcon icon={Mic01Icon} size={16} strokeWidth={1.8} />
          </button>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            className="brix-overview-chataction is-primary"
            aria-label="Send to agent"
          >
            <HugeiconsIcon icon={ArrowUp01Icon} size={16} strokeWidth={2.2} />
          </motion.button>
        </div>
        <div className="brix-overview-composer__bloom" aria-hidden="true" />
      </form>
    </section>
  );
}
