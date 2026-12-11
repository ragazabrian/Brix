/* Brix Platform · AI-Native Construction Supply Chain & Procurement OS
 * Brix Graph Studio UI · Brix Design System Design System · Hugeicons · Enterprise Package Catalog
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BRIX_SPRING,
  CHAT_BUBBLE_MOTION,
  MODAL_BACKDROP_MOTION,
  MODAL_PANEL_MOTION,
  PAGE_TRANSITION
} from "./utils/brixMotion.js";
import {
  Add01Icon,
  Alert02Icon,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  Briefcase01Icon,
  Cancel01Icon,
  Chart01Icon,
  Clock01Icon,
  CloudIcon,
  Copy01Icon,
  Database01Icon,
  DeliveryTruck01Icon,
  File01Icon,
  Home01Icon,
  Layers01Icon,
  Location01Icon,
  Mic01Icon,
  Moon02Icon,
  PauseIcon,
  PlayIcon,
  Plug01Icon,
  Search01Icon,
  SendIcon,
  Share01Icon,
  SidebarLeft01Icon,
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
import BrixLogin from "./components/BrixLogin.jsx";
import RealQrCode from "./components/RealQrCode.jsx";
import AgentsWorkspace from "./components/AgentsWorkspace.jsx";
import ConnectorLogo from "./components/ConnectorLogo.jsx";
import BrixLiveIsland from "./components/BrixLiveIsland.jsx";
import CircleFlag, { inferCountryCode } from "./components/CircleFlag.jsx";
import { useRealTimeClock } from "./hooks/useRealTimeClock.js";

// Route-Level Code-Split Lazy Modules (Each page loads in its own independent JS chunk)
const BuildingTwin3D = lazy(() => import("./components/BuildingTwin3D.jsx"));
const CampusMap = lazy(() => import("./components/CampusMap.jsx"));
const ObsidianGraph = lazy(() => import("./components/ObsidianGraph.jsx"));
const ExecutiveAnalytics = lazy(() => import("./components/ExecutiveAnalytics.jsx"));
const EditableDatabase = lazy(() => import("./components/EditableDatabase.jsx"));
const AppleSettingsModal = lazy(() => import("./components/AppleSettingsModal.jsx"));
const WhatsNewModal = lazy(() => import("./components/WhatsNewModal.jsx"));
const InteractiveInfographics = lazy(() => import("./components/InteractiveInfographics.jsx"));
const BrixStudioDocs = lazy(() => import("./components/BrixStudioDocs.jsx"));
const BrixCommunicationsHub = lazy(() => import("./components/BrixCommunicationsHub.jsx"));
const DashboardBuilder = lazy(() => import("./components/DashboardBuilder.jsx"));
const IndustryCommandSuite = lazy(() => import("./components/IndustryCommandSuite.jsx"));
const WeatherCalendarHub = lazy(() => import("./components/WeatherCalendarHub.jsx"));
const SqlDatabaseStudio = lazy(() => import("./components/SqlDatabaseStudio.jsx"));
const IssueTracker = lazy(() => import("./components/IssueTracker.jsx"));
const BrixCashFlowHub = lazy(() => import("./components/BrixCashFlowHub.jsx"));
const EngineeringStudio = lazy(() => import("./components/EngineeringStudio.jsx"));
const ProjectManagementHub = lazy(() => import("./components/ProjectManagementHub.jsx"));
const AiEvalsView = lazy(() => import("./components/NotionModules.jsx").then((m) => ({ default: m.AiEvalsView })));
const BudgetsView = lazy(() => import("./components/NotionModules.jsx").then((m) => ({ default: m.BudgetsView })));
const CommissioningView = lazy(() => import("./components/NotionModules.jsx").then((m) => ({ default: m.CommissioningView })));
const DecisionContextView = lazy(() => import("./components/NotionModules.jsx").then((m) => ({ default: m.DecisionContextView })));
const PresentationsView = lazy(() => import("./components/NotionModules.jsx").then((m) => ({ default: m.PresentationsView })));
const QaUatView = lazy(() => import("./components/NotionModules.jsx").then((m) => ({ default: m.QaUatView })));
const RfiAndOutlierView = lazy(() => import("./components/NotionModules.jsx").then((m) => ({ default: m.RfiAndOutlierView })));
const RfpBuilderView = lazy(() => import("./components/NotionModules.jsx").then((m) => ({ default: m.RfpBuilderView })));
const SupplierDirectoryView = lazy(() => import("./components/NotionModules.jsx").then((m) => ({ default: m.SupplierDirectoryView })));

function PageChunkFallback() {
  return (
    <motion.div
      className="brix-section-stack brix-skel-page"
      aria-busy="true"
      aria-label="Loading module"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="brix-route-bar" aria-hidden="true" />
      <div className="brix-skel-head">
        <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
          <div className="brix-skel" style={{ width: "36%", maxWidth: 260, height: 32, borderRadius: 12 }} />
          <div className="brix-skel" style={{ width: "58%", maxWidth: 420, height: 14, borderRadius: 8 }} />
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div className="brix-skel" style={{ width: 96, height: 36, borderRadius: 999 }} />
          <div className="brix-skel" style={{ width: 112, height: 36, borderRadius: 999 }} />
        </div>
      </div>

      <div className="brix-grid-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="brix-card brix-skel-card">
            <div className="brix-skel" style={{ width: "44%", height: 12, borderRadius: 6 }} />
            <div className="brix-skel" style={{ width: "62%", height: 30, borderRadius: 10 }} />
            <div className="brix-skel" style={{ width: "80%", height: 12, borderRadius: 6 }} />
          </div>
        ))}
      </div>

      <div className="brix-grid-2">
        <div className="brix-card brix-skel-card" style={{ minHeight: 230 }}>
          <div className="brix-skel" style={{ width: "40%", height: 16, borderRadius: 8 }} />
          <div className="brix-skel" style={{ width: "100%", height: 42, borderRadius: 14 }} />
          <div className="brix-skel" style={{ width: "100%", height: 42, borderRadius: 14 }} />
          <div className="brix-skel" style={{ width: "86%", height: 42, borderRadius: 14 }} />
        </div>
        <div className="brix-card brix-skel-card" style={{ minHeight: 230 }}>
          <div className="brix-skel" style={{ width: "48%", height: 16, borderRadius: 8 }} />
          <div className="brix-skel" style={{ width: "100%", flex: 1, minHeight: 150, borderRadius: 18 }} />
        </div>
      </div>
    </motion.div>
  );
}
import {
  VOICE_PROFILES,
  fetchLiveCampusWeather,
  queryBrixKnowledgeAi,
  speakStudioVoice,
  stopStudioVoice
} from "./services/brixApi.js";
import {
  getSecurityPosture,
  sanitizeText,
  validatePackagePatch
} from "./services/security.js";

const NAV_GROUPS = [
  {
    id: "grp-home",
    label: "Workspace",
    icon: Home01Icon,
    items: [
      { id: "home", label: "Overview" },
      { id: "sites", label: "Campuses & 3D" },
      { id: "industry-suite", label: "Operations Suite" },
      { id: "dash-builder", label: "Dashboard Builder" },
      { id: "studio-docs", label: "Docs & File Vault" },
      { id: "comms-hub", label: "Team Chat & Apps" },
      { id: "weather-cal", label: "Weather & Calendar" },
      { id: "sql-db", label: "SQL Database" },
      { id: "issues", label: "Tickets & Sprints" },
      { id: "pm-hub", label: "Project Management" },
      { id: "safety-capture", label: "Safety & 360° Capture" }
    ]
  },
  {
    id: "grp-supply",
    label: "Supply Chain",
    icon: Layers01Icon,
    items: [
      { id: "supply-chain", label: "Procurement Log" },
      { id: "cash-forecast", label: "Cash Forecast" },
      { id: "vendor-logs", label: "Vendor Updates" },
      { id: "last-mile", label: "Site Deliveries" },
      { id: "material-passes", label: "Gate Passes" },
      { id: "commissioning", label: "Commissioning" }
    ]
  },
  {
    id: "grp-procure",
    label: "Procurement",
    icon: Briefcase01Icon,
    items: [
      { id: "procure", label: "Bid Comparison" },
      { id: "budgets", label: "Project Budgets" },
      { id: "rfi-outliers", label: "RFIs & Cost Outliers" },
      { id: "decisions", label: "Approval Log" },
      { id: "rfp-builder", label: "RFP Builder" },
      { id: "directory", label: "Supplier Directory" },
      { id: "contract-risk", label: "Contract Review" },
      { id: "knowledge", label: "Standards & Specs" }
    ]
  },
  {
    id: "grp-meetings",
    label: "Field & Meetings",
    icon: Video01Icon,
    items: [
      { id: "meetings", label: "Meeting Notes" },
      { id: "field-chat", label: "Field Crew Chat" }
    ]
  },
  {
    id: "grp-analytics",
    label: "Analytics",
    icon: Chart01Icon,
    items: [
      { id: "analytics", label: "Portfolio Analytics" },
      { id: "engineering-lab", label: "Engineering Calc" },
      { id: "presentations", label: "Executive Decks" },
      { id: "carbon-lca", label: "Embodied Carbon" }
    ]
  },
  {
    id: "grp-ai",
    label: "Brix AI",
    icon: SparklesIcon,
    isMascot: true,
    items: [
      { id: "runs", label: "AI Workflows" },
      { id: "evals", label: "AI Accuracy" },
      { id: "qa-uat", label: "System Health" },
      { id: "integrations", label: "Integrations" }
    ]
  }
];

const NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

const PAGE_SIZE = 25;
const STORAGE_KEY = "brix_workspace_v1";
const AUTH_STORAGE_KEY = "brix_auth_session_v1";
const HIG_STORAGE_KEY = "brix_hig_prefs_v1";

const CAMPUS_IMAGES = {
  "dfw-11": "./campuses/dallas-campus.jpg",
  "iad-08": "./campuses/ashburn-campus.jpg",
  "cmh-05": "./campuses/columbus-campus.jpg",
  "phx-03": "./campuses/mesa-campus.jpg"
};

const INITIAL_SITES = [
  { id: "dfw-11", country: "US", name: "Dallas Hyperscale Campus", loc: "Irving, TX · Phase 2 of 3", stage: "Electrical rough-in", pct: 71, deliv: "6 deliveries today", gates: "Gates A, B, C open", pm: "Brian Ragaza", status: "on-track", image: "./campuses/dallas-campus.jpg" },
  { id: "mnl-01", country: "PH", name: "Manila / Laguna Hyperscale", loc: "Santa Rosa, Laguna, PH · Hall 1", stage: "MEP & Switchgear fit-out", pct: 68, deliv: "5 deliveries today", gates: "Gates North, East open", pm: "Brian Ragaza", status: "on-track", image: "./campuses/ashburn-campus.jpg" },
  { id: "sin-03", country: "SG", name: "Singapore Jurong AI Core", loc: "Jurong West, SG · Block 3", stage: "Liquid cooling L3 Cx", pct: 84, deliv: "4 deliveries today", gates: "Gate 2 open", pm: "Maya Chen", status: "on-track", image: "./campuses/mesa-campus.jpg" },
  { id: "iad-08", country: "US", name: "Ashburn Critical Core", loc: "Ashburn, VA · Phase 2", stage: "Commissioning", pct: 94, deliv: "3 deliveries today", gates: "Gate A open", pm: "Maya Chen", status: "at-risk", image: "./campuses/ashburn-campus.jpg" },
  { id: "tyo-04", country: "JP", name: "Tokyo Inzai Cloud Campus", loc: "Inzai, Chiba, JP · Bldg 2", stage: "Seismic base & steel", pct: 59, deliv: "3 deliveries today", gates: "Gate B open", pm: "Kenji Sato", status: "on-track", image: "./campuses/columbus-campus.jpg" },
  { id: "dxb-02", country: "AE", name: "Dubai South Hyperscale", loc: "Dubai South, UAE · Zone C", stage: "Chiller plant & envelope", pct: 62, deliv: "7 deliveries today", gates: "Gates 1, 3 open", pm: "Tariq Al-Mansoor", status: "on-track", image: "./campuses/mesa-campus.jpg" },
  { id: "cmh-05", country: "US", name: "Columbus AI Cluster", loc: "New Albany, OH · Hall C", stage: "Structure & envelope", pct: 38, deliv: "4 deliveries today", gates: "Gates 1, 2 open", pm: "Jordan Reyes", status: "critical", image: "./campuses/columbus-campus.jpg" },
  { id: "phx-03", country: "US", name: "Mesa Edge Facility", loc: "Mesa, AZ · Hall B", stage: "Mechanical fit-out", pct: 86, deliv: "2 deliveries today", gates: "Gate North open", pm: "Ana Silva", status: "on-track", image: "./campuses/mesa-campus.jpg" }
];

const INITIAL_MATERIAL_PASSES = [
  { id: "MP-2041", direction: "Inbound", item: "4000A Copper Busway (14 Crates)", level: "Hall 4 · Level 2", returnable: "Non-Returnable", otp: "482-910", status: "on-track", stage: "Issued" },
  { id: "MP-2042", direction: "Outbound", item: "200T Hydraulic Jack-and-Slide Rigging", level: "Yard Laydown · Gate A", returnable: "Returnable", otp: "739-104", status: "at-risk", stage: "Pending Gate Check" },
  { id: "MP-2043", direction: "Inbound", item: "OCP Liquid Cooling Manifold Spares", level: "Hall C · Level 1", returnable: "Non-Returnable", otp: "615-382", status: "pending", stage: "In Transit" }
];

const INITIAL_FIELD_MESSAGES = [
  { id: "fm-1", channel: "#dfw-electrical", author: "M. Reyes", time: "08:42", text: "@Brian VoltaGrid Greenwood confirmed busbar test passed. Ready to move OFCI-EL-0004 crates to Level 2.", seen: "Seen by 4", moveReq: "Move Request #MR-88: Shift 14 Busway crates Gate A -> Hall 4 L2", approved: false },
  { id: "fm-2", channel: "#gate-logistics", author: "Site Security", time: "09:05", text: "Carrier Barnhart Heavy Haul checked in at Gate A via QR Pass MP-2041 (OTP 482-910 verified).", seen: "Seen by 6", moveReq: null, approved: false },
  { id: "fm-3", channel: "#submittal-approvals", author: "D. Patel", time: "09:18", text: "@L.Chen Aether Rev C acoustic response uploaded. Awaiting final sign-off before Tuesday.", seen: "Seen by 3", moveReq: null, approved: false }
];

const INITIAL_CONTRACT_CLAUSES = [
  { id: "cr-1", pkg: "PKG-204 · VoltaGrid Power", clause: "Clause 11.2 · Warranty Commencement", risk: "critical", issue: "Starts 18 months from factory shipment instead of site energization.", redline: "Amend to 24 months from Substantial Completion / Commissioning.", resolved: false },
  { id: "cr-2", pkg: "PKG-204 · Kuroda Power", clause: "Exceptions Row 3 · Seismic Zone 4", risk: "at-risk", issue: "Vendor excludes IBC Seismic Design Category D anchorage calculations.", redline: "Require PE-stamped seismic calcs included in base lump sum.", resolved: false },
  { id: "cr-3", pkg: "OFCI-ME-0002 · Aether Thermal", clause: "Clause 7.4 · Copper & Tariff Escalation", risk: "at-risk", issue: "Uncapped material escalation pass-through after 90 days.", redline: "Cap escalation at 3% indexed to LME Copper with 30-day notice.", resolved: false }
];

const INITIAL_SAFETY_ZONES = [
  { id: "sz-1", zone: "Hall 4 · 60t Mobile Crane Pad", ppe: "98.8%", bimDelta: "+2.4% ahead", alert: "Proximity warning: unauthorized personnel near crane swing radius", status: "at-risk", ack: false },
  { id: "sz-2", zone: "Gate B · Structural Steel & Concrete", ppe: "99.4%", bimDelta: "On schedule", alert: null, status: "on-track", ack: true },
  { id: "sz-3", zone: "Roof Level · Chiller & Cooling Pad", ppe: "97.9%", bimDelta: "-1.1% behind", alert: "Harness tie-off check flagged on West parapet edge", status: "critical", ack: false }
];

function loadWorkspace() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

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
  const clock = useRealTimeClock(1000);
  const [page, setPageState] = useState(() => {
    try {
      const v = new URLSearchParams(window.location.search).get("view");
      return v || "home";
    } catch {
      return "home";
    }
  });
  const [navHistory, setNavHistory] = useState({ stack: ["home"], idx: 0 });
  const [crumbMenu, setCrumbMenu] = useState(null); // "group" | "campus" | null
  const [contentScrolled, setContentScrolled] = useState(false);
  const mainContentRef = useRef(null);

  const setPage = (nextPage) => {
    setPageState(nextPage);
    setCrumbMenu(null);
    setNavHistory((prev) => {
      if (prev.stack[prev.idx] === nextPage) return prev;
      const sliced = prev.stack.slice(0, prev.idx + 1);
      const nextStack = [...sliced, nextPage].slice(-24);
      return { stack: nextStack, idx: nextStack.length - 1 };
    });
  };

  const canGoBack = navHistory.idx > 0;
  const canGoForward = navHistory.idx < navHistory.stack.length - 1;

  const goBack = () => {
    if (!canGoBack) return;
    const nextIdx = navHistory.idx - 1;
    setNavHistory((prev) => ({ ...prev, idx: nextIdx }));
    setPageState(navHistory.stack[nextIdx]);
    setCrumbMenu(null);
  };

  const goForward = () => {
    if (!canGoForward) return;
    const nextIdx = navHistory.idx + 1;
    setNavHistory((prev) => ({ ...prev, idx: nextIdx }));
    setPageState(navHistory.stack[nextIdx]);
    setCrumbMenu(null);
  };

  useEffect(() => {
    setContentScrolled(false);
    setCrumbMenu(null);
    mainContentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    const onWinScroll = () => setContentScrolled(window.scrollY > 6);
    window.addEventListener("scroll", onWinScroll, { passive: true });
    return () => window.removeEventListener("scroll", onWinScroll);
  }, [page]);
  const [subnavOpen, setSubnavOpen] = useState(true);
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
  const [authSession, setAuthSession] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [higPrefs, setHigPrefs] = useState(() => {
    try {
      const raw = localStorage.getItem(HIG_STORAGE_KEY);
      if (raw) return { textScale: "default", highContrast: false, reduceMotion: false, liquidGlass: true, ...JSON.parse(raw) };
    } catch { }
    return { textScale: "default", highContrast: false, reduceMotion: false, liquidGlass: true };
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-hig-text", higPrefs.textScale || "default");
    root.setAttribute("data-hig-contrast", higPrefs.highContrast ? "high" : "standard");
    root.setAttribute("data-hig-motion", higPrefs.reduceMotion ? "reduced" : "spring");
    root.setAttribute("data-hig-glass", higPrefs.liquidGlass ? "on" : "off");
    try {
      localStorage.setItem(HIG_STORAGE_KEY, JSON.stringify(higPrefs));
    } catch { }
  }, [higPrefs]);

  function handleSignIn(session) {
    setAuthSession(session);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    } catch { }
    notify(`Signed in as ${session.name}`);
  }

  function handleSignOut() {
    setProfileOpen(false);
    setAuthSession(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch { }
  }

  // Hydrate persisted workspace changes
  const savedWs = useMemo(() => loadWorkspace(), []);

  // Live domain state (defensively hydrated against partial/stale localStorage)
  const [pdItems, setPdItems] = useState(() => {
    const archived = new Set(Array.isArray(savedWs.archivedIds) ? savedWs.archivedIds : []);
    const overrides = savedWs.pdOverrides && typeof savedWs.pdOverrides === "object" ? savedWs.pdOverrides : {};
    const base = INITIAL_PD_ITEMS.filter((it) => !archived.has(it.id)).map((it) =>
      overrides[it.id] ? { ...it, ...overrides[it.id] } : it
    );
    const custom = Array.isArray(savedWs.customPdItems) ? savedWs.customPdItems : [];
    return [...custom, ...base];
  });
  const [customPdItems, setCustomPdItems] = useState(() => (Array.isArray(savedWs.customPdItems) ? savedWs.customPdItems : []));
  const [archivedIds, setArchivedIds] = useState(() => (Array.isArray(savedWs.archivedIds) ? savedWs.archivedIds : []));
  const [pdOverrides, setPdOverrides] = useState(() => (savedWs.pdOverrides && typeof savedWs.pdOverrides === "object" ? savedWs.pdOverrides : {}));
  const [customColumns, setCustomColumns] = useState(() => (Array.isArray(savedWs.customColumns) ? savedWs.customColumns : []));
  const [savedTemplates, setSavedTemplates] = useState(() => (Array.isArray(savedWs.savedTemplates) ? savedWs.savedTemplates : []));

  const [sitesList, setSitesList] = useState(() => {
    if (Array.isArray(savedWs.sitesList) && savedWs.sitesList.length >= INITIAL_SITES.length) {
      return savedWs.sitesList;
    }
    return INITIAL_SITES;
  });
  const [active3dCampusId, setActive3dCampusId] = useState("dfw-11");
  const [whatsNewOpen, setWhatsNewOpen] = useState(false);
  const [whatsNewSeen, setWhatsNewSeen] = useState(() => {
    try { return localStorage.getItem("brix_whatsnew_seen_v26") === "1"; } catch { return false; }
  });
  const [addSiteOpen, setAddSiteOpen] = useState(false);
  const [newSite, setNewSite] = useState({ name: "", loc: "", stage: "Site prep & earthwork", pm: "Brian Ragaza" });

  const [vendorChanges, setVendorChanges] = useState(() => (Array.isArray(savedWs.vendorChanges) && savedWs.vendorChanges.length ? savedWs.vendorChanges : VENDOR_LOG_CHANGES));
  const [deliveries, setDeliveries] = useState(() => (Array.isArray(savedWs.deliveries) && savedWs.deliveries.length ? savedWs.deliveries : LAST_MILE_DELIVERIES));
  const [runs, setRuns] = useState(() => (Array.isArray(savedWs.runs) && savedWs.runs.length ? savedWs.runs : INITIAL_RUNS));
  const [connectors, setConnectors] = useState(() => (Array.isArray(savedWs.connectors) && savedWs.connectors.length ? savedWs.connectors : INITIAL_CONNECTORS));
  const [meetings, setMeetings] = useState(() => (Array.isArray(savedWs.meetings) && savedWs.meetings.length ? savedWs.meetings : MEETINGS));

  // Supply Chain filters & pagination
  const [disciplineFilter, setDisciplineFilter] = useState("All Disciplines");
  const [statusFilter, setStatusFilter] = useState("all");
  const [pdPage, setPdPage] = useState(1);

  // Home briefing controls
  const [briefPlaying, setBriefPlaying] = useState(false);
  const [changeFilter, setChangeFilter] = useState("platform");
  const [recFilter, setRecFilter] = useState("active"); // active | all
  const [homeTab, setHomeTab] = useState("packages"); // packages | vendors
  const [homeTableSearch, setHomeTableSearch] = useState("");
  const [dismissedRecs, setDismissedRecs] = useState([]);
  const [onboardHidden, setOnboardHidden] = useState(false);
  const [lookaheadMode, setLookaheadMode] = useState("onsite");
  const [quickPrompt, setQuickPrompt] = useState("");

  // Live Simulation & Brix Design 810:19568 Interactive States
  const [simItemId, setSimItemId] = useState("pd-0001");
  const [simShiftDays, setSimShiftDays] = useState(0);
  const [selectedCell, setSelectedCell] = useState(null);
  const [inspectedWidget, setInspectedWidget] = useState(null);
  const [activePipeIdx, setActivePipeIdx] = useState(2);
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [createTab, setCreateTab] = useState("package");
  const [newPkg, setNewPkg] = useState({ name: "", spec: "", vendor: "VoltaGrid Power", project: "DFW 11.034", category: "Electrical · Medium Voltage" });
  const [selectedVendorChangeId, setSelectedVendorChangeId] = useState("vc-1");
  const [onboardStep, setOnboardStep] = useState(1);
  const [workspacePlan, setWorkspacePlan] = useState("Growth · $199/mo");
  const [voiceProfileId, setVoiceProfileId] = useState("rachel");
  const [liveWeather, setLiveWeather] = useState(null);
  const [elevenKeyDraft, setElevenKeyDraft] = useState(() => {
    try { return localStorage.getItem("brix_elevenlabs_key") || ""; } catch { return ""; }
  });

  // Material In/Out QR Gate Passes & Field Chat state
  const [materialPasses, setMaterialPasses] = useState(() => savedWs.materialPasses || INITIAL_MATERIAL_PASSES);
  const [fieldChannel, setFieldChannel] = useState("#dfw-electrical");
  const [fieldDraft, setFieldDraft] = useState("");
  const [fieldMessages, setFieldMessages] = useState(() => savedWs.fieldMessages || INITIAL_FIELD_MESSAGES);

  // Top-50 ConTech Modules: Contract Risk, Safety/Reality Capture, Embodied Carbon LCA
  const [contractClauses, setContractClauses] = useState(() => savedWs.contractClauses || INITIAL_CONTRACT_CLAUSES);
  const [safetyZones, setSafetyZones] = useState(() => savedWs.safetyZones || INITIAL_SAFETY_ZONES);

  // Brix AI Drawer (Brix Chat UI + 3-State Mascot + Voice + Checklist)
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiBotState, setAiBotState] = useState("idle");
  const [liveVoiceMode, setLiveVoiceMode] = useState(false);
  const [micListening, setMicListening] = useState(false);
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(false);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [voiceLevel, setVoiceLevel] = useState(0.45);
  const [streamingIdx, setStreamingIdx] = useState(-1);
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const [aiTodos, setAiTodos] = useState([
    { id: "t-1", label: "Approve VoltaGrid Log v14 diff", badge: "Due 09:00", done: false },
    { id: "t-2", label: "Reroute Gate B pour conflict", badge: "Today", done: false },
    { id: "t-3", label: "Verify CryoCore PKG-204 RTA", badge: "Done", done: true }
  ]);
  const [aiMessages, setAiMessages] = useState([
    {
      role: "ai",
      tag: "observed",
      text: "UPS Switchgear (OFCI-EL-0001) slipped 15 days in VoltaGrid Log v14 and is pacing DFW 11.034. Ask about float impact, vendor bids, or gate conflicts."
    }
  ]);

  const exitLiveVoiceMode = () => {
    stopStudioVoice();
    setAiSpeaking(false);
    try { recognitionRef.current?.stop(); } catch { }
    recognitionRef.current = null;
    setMicListening(false);
    setInterimTranscript("");
    setVoiceReplyEnabled(false);
    setLiveVoiceMode(false);
  };

  const enterLiveVoiceMode = () => {
    setLiveVoiceMode(true);
    setVoiceReplyEnabled(true);
    if (!micListening && !aiSpeaking) {
      toggleVoiceMic();
    }
  };

  const toggleVoiceMic = () => {
    // Stop active speech or active recognition cleanly
    if (aiSpeaking) {
      stopStudioVoice();
      setAiSpeaking(false);
    }
    if (micListening) {
      try { recognitionRef.current?.stop(); } catch { }
      recognitionRef.current = null;
      setMicListening(false);
      setInterimTranscript("");
      return;
    }

    setLiveVoiceMode(true);
    setVoiceReplyEnabled(true);
    setInterimTranscript("");
    setMicListening(true);

    const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (SR) {
      try {
        const rec = new SR();
        recognitionRef.current = rec;
        rec.lang = "en-US";
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        let finalHeard = "";

        rec.onresult = (ev) => {
          let interim = "";
          for (let i = ev.resultIndex; i < ev.results.length; i += 1) {
            const chunk = ev.results[i][0]?.transcript || "";
            if (ev.results[i].isFinal) finalHeard += chunk;
            else interim += chunk;
          }
          setInterimTranscript((finalHeard || interim).trim());
        };
        rec.onerror = (err) => {
          setMicListening(false);
          recognitionRef.current = null;
          setInterimTranscript("");
          if (err?.error === "not-allowed") {
            notify("Microphone access blocked. Allow mic permission in your browser.");
          } else {
            notify("Voice capture ended. Tap mic to try again.");
          }
        };
        rec.onend = () => {
          setMicListening(false);
          recognitionRef.current = null;
          const spoken = finalHeard.trim();
          setInterimTranscript("");
          if (spoken) {
            handleSendAi(spoken, true);
          }
        };
        rec.start();
        return;
      } catch { }
    }

    // Clean interactive fallback if browser lacks Web SpeechRecognition
    setInterimTranscript("Listening for voice command...");
    setTimeout(() => {
      setMicListening(false);
      setInterimTranscript("");
      handleSendAi("Why did OFCI-EL-0001 slip?", true);
    }, 1600);
  };

  const activeProject = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];

  useEffect(() => {
    if (!micListening) {
      setVoiceLevel(0.2);
      return undefined;
    }
    const id = setInterval(() => {
      setVoiceLevel(+(0.3 + Math.random() * 0.68).toFixed(2));
    }, 120);
    return () => clearInterval(id);
  }, [micListening]);

  useEffect(() => {
    let active = true;
    fetchLiveCampusWeather(projectId).then((res) => {
      if (active) setLiveWeather(res);
    });
    return () => { active = false; };
  }, [projectId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [aiMessages, aiBotState, micListening]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          customPdItems,
          archivedIds,
          pdOverrides,
          customColumns,
          savedTemplates,
          sitesList,
          vendorChanges,
          deliveries,
          runs,
          connectors,
          meetings,
          materialPasses,
          fieldMessages,
          contractClauses,
          safetyZones
        })
      );
    } catch { }
  }, [
    customPdItems,
    archivedIds,
    pdOverrides,
    customColumns,
    savedTemplates,
    sitesList,
    vendorChanges,
    deliveries,
    runs,
    connectors,
    meetings,
    materialPasses,
    fieldMessages,
    contractClauses,
    safetyZones
  ]);

  const resetDemoData = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem("brix_notion_modules_v1");
    } catch { }
    setCustomPdItems([]);
    setArchivedIds([]);
    setPdOverrides({});
    setCustomColumns([]);
    setSavedTemplates([]);
    setPdItems(INITIAL_PD_ITEMS);
    setSitesList(INITIAL_SITES);
    setVendorChanges(VENDOR_LOG_CHANGES);
    setDeliveries(LAST_MILE_DELIVERIES);
    setRuns(INITIAL_RUNS);
    setConnectors(INITIAL_CONNECTORS);
    setMeetings(MEETINGS);
    setMaterialPasses(INITIAL_MATERIAL_PASSES);
    setFieldMessages(INITIAL_FIELD_MESSAGES);
    setContractClauses(INITIAL_CONTRACT_CLAUSES);
    setSafetyZones(INITIAL_SAFETY_ZONES);
    setProfileOpen(false);
    notify("Workspace restored to clean default dataset");
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
        return;
      }
      if (e.key === "Escape") {
        setAiOpen(false);
        setCmdOpen(false);
        setSelectedDelivery(null);
        setProfileOpen(false);
        setCreateOpen(false);
        setDeleteTarget(null);
        setAddSiteOpen(false);
        setActivityOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const [activityOpen, setActivityOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [activityFeed, setActivityFeed] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("brix_activity_feed_v1") || "null");
      if (Array.isArray(saved) && saved.length) {
        return saved.map((a) => ({ ...a, page: a.page === "bid-leveling" ? "procure" : a.page }));
      }
    } catch { }
    return [
      { id: "act-1", text: "VoltaGrid Log v14 ingested (+15d busbar slip flagged)", time: "Just now", page: "vendor-logs", unread: true },
      { id: "act-2", text: "CryoCore PKG-204 leveled at 94/100 ($210k under budget)", time: "6m ago", page: "procure", unread: true },
      { id: "act-3", text: "DFW 11.034 Gate B concrete pour & crane conflict detected", time: "14m ago", page: "last-mile", unread: false }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem("brix_activity_feed_v1", JSON.stringify(activityFeed.slice(0, 40)));
    } catch { }
  }, [activityFeed]);

  const unreadActivityCount = activityFeed.filter((a) => a.unread).length;

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
    if (msg) {
      const timeLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setActivityFeed((prev) => [
        { id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`, text: msg, time: timeLabel, page, unread: true },
        ...prev
      ].slice(0, 40));
    }
  };

  const globalSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { modules: [], packages: [], campuses: [] };
    return {
      modules: NAV_ITEMS.filter((n) => n.label.toLowerCase().includes(q)).slice(0, 4),
      campuses: PROJECTS.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        (p.location || "").toLowerCase().includes(q)
      ).slice(0, 3),
      packages: pdItems.filter((it) =>
        it.code.toLowerCase().includes(q) ||
        it.name.toLowerCase().includes(q) ||
        it.vendor.toLowerCase().includes(q) ||
        it.spec.toLowerCase().includes(q)
      ).slice(0, 5)
    };
  }, [searchQuery, pdItems]);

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
    const patch = {
      floatDays: simulatedFloat,
      status: simulatedStatus,
      provenance: "user-confirmed",
      sourceNote: `Simulation committed (${simShiftDays > 0 ? `+${simShiftDays}` : simShiftDays}d shift) by B. Ragaza`
    };
    setPdItems((prev) => prev.map((it) => (it.id === simItem.id ? { ...it, ...patch } : it)));
    setPdOverrides((prev) => ({ ...prev, [simItem.id]: { ...(prev[simItem.id] || {}), ...patch } }));
    setSimShiftDays(0);
    notify(`Committed schedule update for ${simItem.code} to P&D Log`);
  };

  const handleVendorDecision = (changeId, decision) => {
    const target = vendorChanges.find((c) => c.id === changeId);
    setVendorChanges((prev) =>
      prev.map((c) => (c.id === changeId ? { ...c, status: decision } : c))
    );
    if (decision === "approved" && target) {
      const patch = {
        deliveryDate: target.newVal,
        provenance: "user-confirmed",
        sourceNote: `Approved ${target.vendor} ${target.logVersion} write-back`
      };
      setPdItems((prev) => prev.map((it) => (it.id === target.pdId ? { ...it, ...patch } : it)));
      setPdOverrides((prev) => ({ ...prev, [target.pdId]: { ...(prev[target.pdId] || {}), ...patch } }));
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
        d.id === id ? { ...d, status: "on-track", conflict: null, gate: "Gate A (Cleared)", slot: "09:00 – 10:30 CST (Re-slotted)" } : d
      )
    );
    notify("Gate conflict resolved and carrier notified via Brix SMS");
  };

  const rejectGateDelivery = (id, code) => {
    setDeliveries((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: "critical", conflict: "Gate slot rejected by Site Lead; reschedule required" } : d
      )
    );
    notify(`Rejected ${code} gate slot and flagged for reschedule`);
  };

  const sendGatePass = (d) => {
    const passText = [
      `BRIX GATE PASS · ${d.code}`,
      `Item: ${d.item}`,
      `Gate: ${d.gate}`,
      `Window: ${d.slot}`,
      `Carrier: ${d.carrier}`,
      `Unload Equipment: ${d.equipment}`
    ].join("\n");
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(passText).catch(() => {});
    }
    notify(`Gate pass copied to clipboard for ${d.carrier}`);
  };

  // Helper to download real files from browser
  const downloadFile = (filename, content, mime = "text/plain;charset=utf-8") => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // Real Studio Neural Voice Executive Summary (Brix Neural Voice-style Personas + Live Clock)
  const [briefSeconds, setBriefSeconds] = useState(0);
  const [voiceEngineLabel, setVoiceEngineLabel] = useState("Neural Studio");
  const toggleBriefAudio = async () => {
    if (briefPlaying) {
      stopStudioVoice();
      setBriefPlaying(false);
      return;
    }
    setBriefSeconds(0);
    setBriefPlaying(true);
    const script = `Good morning Brian. ${criticalCount} critical packages need action across ${pdItems.length} tracked records. UPS Switchgear slipped 15 days in VoltaGrid Log v14. Helios 4000 amp busway finished 5 days early at the Irving hub.`;
    const res = await speakStudioVoice(script, voiceProfileId, () => setBriefPlaying(false));
    if (res?.engine) setVoiceEngineLabel(res.engine);
  };

  useEffect(() => {
    if (!briefPlaying) return undefined;
    const id = setInterval(() => {
      setBriefSeconds((s) => {
        if (s >= 28) {
          setBriefPlaying(false);
          return 28;
        }
        return s + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [briefPlaying]);

  // Live Editable CRM / Sheet CRUD & Template Handlers (Schema-Validated & XSS-Sanitized)
  const handleUpdatePdItem = (id, patch) => {
    const validated = validatePackagePatch(patch);
    if (!validated.ok) {
      notify(`Validation blocked: ${validated.error}`);
      return;
    }
    const cleanPatch = validated.data;
    setPdItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...cleanPatch } : it)));
    setCustomPdItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...cleanPatch } : it)));
    setPdOverrides((prev) => ({ ...prev, [id]: { ...(prev[id] || {}), ...cleanPatch } }));
  };

  const handleAddPdItem = (draft) => {
    const uid = `pd-custom-${Date.now().toString(36)}-${Math.floor(Math.random() * 999)}`;
    const nextNum = String(pdItems.length + 1).padStart(4, "0");
    const valNum = Number(draft.valueNum) || 500000;
    const created = {
      id: uid,
      code: draft.code || `OFCI-NW-${nextNum}`,
      csi: draft.csi || "Div 26 00 00",
      name: draft.name || "Untitled OFCI Package",
      spec: draft.spec || "Custom Specification",
      project: draft.project || "DFW 11.034",
      vendor: draft.vendor || "VoltaGrid Power",
      category: draft.category || "Electrical · Medium Voltage",
      status: draft.status || "pending",
      needBy: draft.needBy || "2027-04-01",
      deliveryDate: draft.deliveryDate || draft.needBy || "2027-04-01",
      floatDays: Number(draft.floatDays) || 0,
      leadTimeWeeks: Number(draft.leadTimeWeeks) || 24,
      owner: draft.owner || "B. Ragaza",
      valueNum: valNum,
      value: "$" + valNum.toLocaleString("en-US"),
      provenance: "user-confirmed",
      sourceNote: "Created inline by B. Ragaza",
      stage: draft.stage || "PO Issued · Active",
      ...draft
    };
    setPdItems((prev) => [created, ...prev]);
    setCustomPdItems((prev) => [created, ...prev]);
    setPdPage(1);
    notify(`Added ${created.code} to workspace`);
    return created;
  };

  const handleDuplicatePdItems = (ids) => {
    const idSet = new Set(ids);
    const copies = pdItems
      .filter((it) => idSet.has(it.id))
      .map((it, idx) => ({
        ...it,
        id: `pd-dup-${Date.now().toString(36)}-${idx}`,
        code: `${it.code}-COPY`,
        name: `${it.name} (Copy)`,
        provenance: "user-confirmed",
        sourceNote: "Duplicated by B. Ragaza"
      }));
    if (copies.length === 0) return;
    setPdItems((prev) => [...copies, ...prev]);
    setCustomPdItems((prev) => [...copies, ...prev]);
    notify(`Duplicated ${copies.length} record(s)`);
  };

  const handleBulkStatus = (ids, status) => {
    const idSet = new Set(ids);
    const patch = { status, provenance: "user-confirmed", sourceNote: `Bulk status -> ${status}` };
    setPdItems((prev) => prev.map((it) => (idSet.has(it.id) ? { ...it, ...patch } : it)));
    setCustomPdItems((prev) => prev.map((it) => (idSet.has(it.id) ? { ...it, ...patch } : it)));
    setPdOverrides((prev) => {
      const next = { ...prev };
      ids.forEach((id) => { next[id] = { ...(next[id] || {}), ...patch }; });
      return next;
    });
    notify(`Updated status on ${ids.length} record(s)`);
  };

  const handleBulkDelete = (ids) => {
    const idSet = new Set(ids);
    setPdItems((prev) => prev.filter((it) => !idSet.has(it.id)));
    setCustomPdItems((prev) => prev.filter((it) => !idSet.has(it.id)));
    setArchivedIds((prev) => [...new Set([...prev, ...ids])]);
    notify(`Archived ${ids.length} selected record(s)`);
  };

  const handleAddColumn = (col) => {
    setCustomColumns((prev) => (prev.some((c) => c.key === col.key) ? prev : [...prev, col]));
    notify(`Added column "${col.label}"`);
  };

  const handleApplyTemplate = (tpl) => {
    if (tpl.columns?.length) {
      setCustomColumns((prev) => {
        const existing = new Set(prev.map((c) => c.key));
        return [...prev, ...tpl.columns.filter((c) => !existing.has(c.key))];
      });
    }
    const createdRows = (tpl.rows || []).map((r, idx) => {
      const valNum = Number(r.valueNum) || 750000;
      return {
        id: `pd-tpl-${Date.now().toString(36)}-${idx}`,
        code: `OFCI-TPL-${String(pdItems.length + idx + 1).padStart(4, "0")}`,
        csi: "Div 26 00 00",
        leadTimeWeeks: 28,
        deliveryDate: r.needBy || "2027-03-01",
        valueNum: valNum,
        value: "$" + valNum.toLocaleString("en-US"),
        provenance: "user-confirmed",
        sourceNote: `Template: ${tpl.name}`,
        stage: "Template Active",
        ...r
      };
    });
    if (createdRows.length) {
      setPdItems((prev) => [...createdRows, ...prev]);
      setCustomPdItems((prev) => [...createdRows, ...prev]);
    }
    setPdPage(1);
    notify(`Applied template "${tpl.name}" (${createdRows.length} rows added)`);
  };

  const handleSaveCurrentTemplate = (name, view) => {
    const tpl = {
      id: `tpl-user-${Date.now().toString(36)}`,
      name,
      category: "Custom Saved",
      view,
      desc: `Custom workspace template saved with ${customColumns.length} custom column(s) and top 3 active rows.`,
      columns: customColumns,
      rows: filteredPdItems.slice(0, 3).map(({ id, code, ...rest }) => rest)
    };
    setSavedTemplates((prev) => [...prev, tpl]);
    notify(`Saved reusable template "${name}"`);
  };

  // Real CSV Export of filtered (or selected) OFCI packages including custom columns
  const exportFilteredCsv = (selectedOnlyIds = null) => {
    const source = selectedOnlyIds ? filteredPdItems.filter((i) => selectedOnlyIds.includes(i.id)) : filteredPdItems;
    const extraKeys = customColumns.map((c) => c.key);
    const header = ["Code", "CSI", "Name", "Spec", "Project", "Vendor", "Owner", "Status", "NeedBy", "FloatDays", "Value", ...customColumns.map((c) => c.label)];
    const rows = source.map((i) =>
      [i.code, i.csi, i.name, i.spec, i.project, i.vendor, i.owner, i.status, i.needBy, i.floatDays, i.value, ...extraKeys.map((k) => i[k] ?? "")]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    downloadFile("brix-ofci-packages.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    notify(`Exported ${source.length.toLocaleString()} records to brix-ofci-packages.csv`);
  };

  // Real Recommendation to Award (RTA) Report Download
  const exportRtaReport = () => {
    const lines = [
      `# Recommendation to Award: ${BID_MATRIX.packageTitle}`,
      `Generated by Brix OS · ${new Date().toISOString().slice(0, 10)}`,
      ``,
      `## Recommended Vendor: CryoCore Systems (Score: 94 / 100)`,
      `- Total Lump Sum: $4,610,000 ($210,000 under VoltaGrid)`,
      `- Guaranteed Factory Lead Time: 34 weeks (8 weeks faster than VoltaGrid)`,
      `- Full UL 1778 & Seismic Compliance with 2 FAT Witness slots included`,
      ``,
      `## Bid Leveling Matrix`,
      ...BID_MATRIX.vendors.map(
        (v) =>
          `- **${v.name}** (${v.score}): ` +
          v.cells.map((c, idx) => `${BID_MATRIX.questions[idx]}=${c.val} [${c.tag}]`).join(" | ")
      )
    ];
    downloadFile("brix-rta-PKG-204.md", lines.join("\n"), "text/markdown;charset=utf-8");
    notify("Downloaded Recommendation to Award (brix-rta-PKG-204.md)");
  };

  const [expandedThinking, setExpandedThinking] = useState({});
  const [liveThinkingSteps, setLiveThinkingSteps] = useState([]);

  const handleSendAi = async (textOverride, forceSpeak = false) => {
    const q = sanitizeText(textOverride ?? aiInput, 420);
    if (!q) return;
    stopStudioVoice();
    setAiSpeaking(false);
    const contextLabel = NAV_ITEMS.find((n) => n.id === page)?.label || "Home";
    setAiMessages((prev) => [...prev, { role: "user", text: q }]);
    setAiInput("");
    setAiOpen(true);
    setAiBotState("thinking");

    const liveCritical = pdItems.filter((i) => i.status === "critical").length;
    const liveAtRisk = pdItems.filter((i) => i.status === "at-risk").length;
    const liveOnTrack = pdItems.filter((i) => i.status === "on-track").length;
    const liveConflicts = deliveries.filter((d) => d.conflict).length;
    const openRedlines = contractClauses.filter((c) => !c.resolved).length;
    const openSafety = safetyZones.filter((z) => z.alert && !z.ack).length;
    const topCritical = pdItems.find((i) => i.code === "OFCI-EL-0001") || pdItems[0];

    const traceSteps = [
      `Parsed intent on ${contextLabel}: "${q.slice(0, 64)}${q.length > 64 ? "..." : ""}"`,
      `Scanned ${pdItems.length} OFCI packages (${liveCritical} critical · ${liveAtRisk} at-risk · ${liveOnTrack} on-track)`,
      `Checked ${liveConflicts} gate conflict(s), ${openRedlines} redline(s), and 14-Book Engineering Corpus`,
      `Grounded executive response with source verification`
    ];
    setLiveThinkingSteps([traceSteps[0]]);
    const t0 = performance.now();
    const stepTimer1 = setTimeout(() => setLiveThinkingSteps(traceSteps.slice(0, 2)), 160);
    const stepTimer2 = setTimeout(() => setLiveThinkingSteps(traceSteps.slice(0, 3)), 340);

    const [aiReply] = await Promise.all([
      queryBrixKnowledgeAi(q, {
        pageLabel: contextLabel,
        totalPackages: pdItems.length,
        onTrack: liveOnTrack,
        atRisk: liveAtRisk,
        critical: liveCritical,
        gateConflicts: liveConflicts,
        openRedlines,
        openSafety,
        topCritical
      }),
      new Promise((r) => setTimeout(r, 520))
    ]);

    clearTimeout(stepTimer1);
    clearTimeout(stepTimer2);
    const durationSec = Math.max(0.4, (performance.now() - t0) / 1000).toFixed(1);
    setLiveThinkingSteps([]);

    if (forceSpeak || liveVoiceMode) {
      setAiSpeaking(true);
      speakStudioVoice(aiReply.text, voiceProfileId, () => setAiSpeaking(false));
    }

    const words = aiReply.text.split(" ");
    let curIdx = 0;
    let msgIndex = -1;
    setAiMessages((prev) => {
      msgIndex = prev.length;
      return [
        ...prev,
        {
          role: "ai",
          tag: aiReply.tag || "source-derived",
          thinking: { durationSec, steps: traceSteps },
          text: ""
        }
      ];
    });
    setStreamingIdx(msgIndex);
    const streamId = setInterval(() => {
      curIdx += 2;
      const partial = words.slice(0, curIdx).join(" ");
      setAiMessages((prev) =>
        prev.map((m, i) => (i === prev.length - 1 ? { ...m, text: partial } : m))
      );
      if (curIdx >= words.length) {
        clearInterval(streamId);
        setStreamingIdx(-1);
        setAiBotState("done");
        setTimeout(() => setAiBotState("idle"), 2200);
      }
    }, 34);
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

  const activeGroup = NAV_GROUPS.find((g) => g.items.some((i) => i.id === page)) || NAV_GROUPS[0];
  const currentPageTitle = NAV_ITEMS.find((n) => n.id === page)?.label || "Executive Overview";
  const pendingDiffs = vendorChanges.filter((c) => c.status === "pending").length;
  const criticalCount = pdItems.filter((i) => i.status === "critical").length;

  const liveBadges = {
    sites: String(sitesList.length),
    "safety-capture": safetyZones.filter((z) => z.alert && !z.ack).length > 0 ? `${safetyZones.filter((z) => z.alert && !z.ack).length} Alert` : "Clear",
    "vendor-logs": String(pendingDiffs),
    "last-mile": String(deliveries.length),
    "material-passes": String(materialPasses.length),
    "contract-risk": String(contractClauses.filter((c) => !c.resolved).length),
    "field-chat": String(fieldMessages.length),
    runs: String(runs.filter((r) => r.status === "waiting").length || runs.length),
    integrations: String(connectors.filter((c) => c.status === "connected").length)
  };

  if (!authSession) {
    return (
      <MotionConfig reducedMotion={higPrefs.reduceMotion ? "always" : "user"}>
        <BrixLogin
          theme={theme}
          onToggleTheme={toggleTheme}
          onSignIn={handleSignIn}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion={higPrefs.reduceMotion ? "always" : "user"}>
    <div className={`brix-shell ${subnavOpen ? "" : "is-subnav-collapsed"} ${aiOpen ? "is-ai-docked" : ""}`}>
      {/* Strictly Icon-Only Left Rail (Hugeicons, No Text Labels) */}
      <aside className="brix-rail" aria-label="Brix primary navigation">
        <motion.a
          href="#home"
          className="brix-brand"
          aria-label="Brix Home"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={BRIX_SPRING.snappy}
          onClick={(e) => {
            e.preventDefault();
            setAiOpen(false);
            setPage("home");
            setSubnavOpen(true);
          }}
        >
          <img src="./brix-logo.svg" alt="Brix" className="brix-brand__img" />
        </motion.a>

        <nav className="brix-rail__nav">
          {NAV_GROUPS.map((grp) => {
            const isActive = grp.isMascot ? (aiOpen || activeGroup.id === grp.id) : (!aiOpen && activeGroup.id === grp.id);
            return (
              <motion.button
                key={grp.id}
                type="button"
                className={`brix-rail__btn ${isActive ? "is-active" : ""}`}
                aria-label={grp.label}
                title={grp.label}
                aria-current={isActive ? "page" : undefined}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={BRIX_SPRING.snappy}
                onClick={() => {
                  if (grp.isMascot) {
                    setAiOpen((v) => !v);
                  } else {
                    setSubnavOpen(true);
                    if (activeGroup.id !== grp.id) setPage(grp.items[0].id);
                  }
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="brix-rail-active"
                    className="brix-rail__active-pill"
                    transition={BRIX_SPRING.pill}
                    aria-hidden="true"
                  />
                )}
                <span className="brix-rail__icon-wrap">
                  {grp.isMascot ? (
                    <motion.img
                      src="./ai/bot-idle.svg"
                      alt="Brix AI"
                      className="brix-rail__mascot-img"
                      style={{ width: 36, height: 36, objectFit: "contain" }}
                      animate={{ y: [0, -2.5, 0], scale: [1, 1.05, 1] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                  ) : (
                    <HugeiconsIcon icon={grp.icon} size={20} strokeWidth={1.75} />
                  )}
                </span>
              </motion.button>
            );
          })}
        </nav>

        <div className="brix-rail__foot">
          <motion.button
            type="button"
            className={`brix-rail__btn ${whatsNewOpen ? "is-active" : ""}`}
            onClick={() => {
              setWhatsNewOpen((o) => !o);
              if (!whatsNewSeen) {
                setWhatsNewSeen(true);
                try { localStorage.setItem("brix_whatsnew_seen_v26", "1"); } catch { }
              }
            }}
            aria-label="What's New · Product Release Notes"
            title="What's New"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={BRIX_SPRING.snappy}
          >
            <HugeiconsIcon icon={SparklesIcon} size={19} strokeWidth={1.75} />
            {!whatsNewSeen && <span className="brix-rail__dot" aria-hidden="true" />}
          </motion.button>
          <motion.button
            type="button"
            className="brix-rail__btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={BRIX_SPRING.snappy}
          >
            <HugeiconsIcon icon={theme === "dark" ? Sun01Icon : Moon02Icon} size={19} strokeWidth={1.75} />
          </motion.button>
          <motion.button
            type="button"
            className="brix-rail__btn brix-rail__avatar-btn"
            aria-label="Brian Jess Ragaza · Team & Settings"
            title="Brian Jess Ragaza"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={BRIX_SPRING.snappy}
            onClick={() => setProfileOpen(true)}
          >
            <img src="./profile-brian.jpg" alt="Brian Jess Ragaza" className="brix-rail__avatar" />
          </motion.button>
        </div>
      </aside>

      {/* Collapsible Brix-Style Sub-Navigation Panel (Left) */}
      <AnimatePresence initial={false}>
      {subnavOpen && (
        <motion.aside
          key="brix-subnav"
          className="brix-subnav"
          aria-label={`${activeGroup.label} sub-navigation`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={BRIX_SPRING.drawer}
        >
          <div className="brix-subnav__head">
            <h2 className="brix-subnav__title">{activeGroup.label}</h2>
            <button
              type="button"
              className="brix-subnav__collapse"
              aria-label="Collapse sub-navigation"
              title="Collapse sidebar"
              onClick={() => setSubnavOpen(false)}
            >
              <HugeiconsIcon icon={SidebarLeft01Icon} size={17} strokeWidth={1.8} />
            </button>
          </div>
          <div className="brix-subnav__list">
            {activeGroup.items.map((item) => {
              const isItemActive = page === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  className={`brix-subnav__item ${isItemActive ? "is-active" : ""}`}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={BRIX_SPRING.snappy}
                  onClick={() => setPage(item.id)}
                >
                  {isItemActive && (
                    <motion.span
                      layoutId="brix-subnav-active"
                      className="brix-subnav__active-pill"
                      transition={BRIX_SPRING.pill}
                      aria-hidden="true"
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>{item.label}</span>
                </motion.button>
              );
            })}
            {activeGroup.id === "grp-ai" && (
              <motion.button
                type="button"
                className="brix-subnav__item"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => setAiOpen(true)}
              >
                <span>Open Brix AI Chat</span>
              </motion.button>
            )}
          </div>

          {/* Compact Onboarding Hub Progress Card pinned at bottom of Subnav */}
          {!onboardHidden && (
            <div className="brix-subnav-onboard">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <strong style={{ fontSize: 12 }}>Onboarding hub</strong>
                <button
                  type="button"
                  aria-label="Dismiss onboarding hub"
                  onClick={() => setOnboardHidden(true)}
                  style={{ background: "none", border: "none", color: "var(--brix-muted)", cursor: "pointer", padding: 0, lineHeight: 1 }}
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={13} strokeWidth={2} />
                </button>
              </div>
              <div className="brix-bar-track" style={{ height: 5, marginBottom: 6 }}>
                <div className="brix-bar-fill" style={{ width: `${Math.round((onboardStep / 3) * 100)}%`, background: "#296ef1" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: "var(--brix-muted)" }}>
                <span className="tabular">{Math.round((onboardStep / 3) * 100)}% Completed</span>
                <button
                  type="button"
                  style={{ background: "none", border: "none", color: "var(--brix-accent)", fontSize: 11, fontWeight: 600, cursor: "pointer", padding: 0 }}
                  onClick={() => setProfileOpen(true)}
                >
                  Open →
                </button>
              </div>
            </div>
          )}
        </motion.aside>
      )}
      </AnimatePresence>

      {/* Main Brix Graph Floating Canvas */}
      <div className="brix-main">
        <header className={`brix-topbar ${contentScrolled ? "is-scrolled" : ""}`}>
          <div className="brix-topbar__left">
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
                <option value="all">All Active Campuses</option>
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
            <div style={{ position: "relative" }}>
              <label className="brix-search">
                <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={1.8} />
                <input
                  type="search"
                  placeholder="Search packages, vendors, or modules..."
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPdPage(1);
                  }}
                />
                <button
                  type="button"
                  className="brix-kbd-pill"
                  aria-label="Open Command Palette"
                  onClick={() => setCmdOpen(true)}
                >
                  ⌘K
                </button>
              </label>

              <AnimatePresence>
              {searchFocused && searchQuery.trim().length > 0 && (
                <motion.div
                  key="brix-global-search-pop"
                  className="brix-floating-pop"
                  style={{ width: 380, right: 0 }}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={BRIX_SPRING.snappy}
                >
                  {globalSearchResults.modules.length === 0 &&
                    globalSearchResults.campuses.length === 0 &&
                    globalSearchResults.packages.length === 0 ? (
                    <div style={{ padding: "12px 10px", fontSize: 12.5, color: "var(--brix-muted)" }}>
                      No matches for &ldquo;{searchQuery}&rdquo;. Press ⌘K for all commands.
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 360, overflowY: "auto" }}>
                      {globalSearchResults.modules.length > 0 && (
                        <div>
                          <div className="brix-floating-pop__head">Modules</div>
                          {globalSearchResults.modules.map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              className="brix-floating-pop__row"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                setPage(m.id);
                                setSearchFocused(false);
                              }}
                            >
                              <span>{m.label}</span>
                              <span className="brix-prov">View</span>
                            </button>
                          ))}
                        </div>
                      )}
                      {globalSearchResults.campuses.length > 0 && (
                        <div>
                          <div className="brix-floating-pop__head">Campuses</div>
                          {globalSearchResults.campuses.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              className="brix-floating-pop__row"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                setProjectId(c.id);
                                setPage("sites");
                                setSearchFocused(false);
                                notify(`Filtered workspace to ${c.code}`);
                              }}
                            >
                              <span><strong>{c.code}</strong> · {c.name}</span>
                              <span className="brix-prov brix-prov--observed">{c.mw || "Campus"}</span>
                            </button>
                          ))}
                        </div>
                      )}
                      {globalSearchResults.packages.length > 0 && (
                        <div>
                          <div className="brix-floating-pop__head">OFCI Packages</div>
                          {globalSearchResults.packages.map((it) => (
                            <button
                              key={it.id}
                              type="button"
                              className="brix-floating-pop__row"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                setPage("supply-chain");
                                setPdPage(1);
                                setSearchFocused(false);
                              }}
                            >
                              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                <strong>{it.code}</strong> · {it.name}
                              </span>
                              <span className={`brix-status brix-status--${it.status}`}>{it.status}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
              </AnimatePresence>
            </div>

            {/* Live Activity & Notification Center */}
            <div style={{ position: "relative" }}>
              <motion.button
                type="button"
                className="brix-btn brix-btn--ghost"
                aria-label="Live Activity Feed"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setActivityOpen((v) => !v);
                  if (!activityOpen) {
                    setActivityFeed((prev) => prev.map((a) => ({ ...a, unread: false })));
                  }
                }}
              >
                <HugeiconsIcon icon={Alert02Icon} size={15} strokeWidth={1.9} />
                <span>Activity</span>
                {unreadActivityCount > 0 && (
                  <span className="brix-notif-dot tabular">{unreadActivityCount}</span>
                )}
              </motion.button>

              <AnimatePresence>
              {activityOpen && (
                <>
                <div
                  style={{ position: "fixed", inset: 0, zIndex: 75 }}
                  aria-hidden="true"
                  onClick={() => setActivityOpen(false)}
                />
                <motion.div
                  key="brix-activity-pop"
                  className="brix-floating-pop"
                  style={{ width: 350, right: 0, zIndex: 90 }}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={BRIX_SPRING.snappy}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 8, borderBottom: "1px solid var(--brix-border)", marginBottom: 6 }}>
                    <strong style={{ fontSize: 13 }}>Live Audit &amp; Activity</strong>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        type="button"
                        className="brix-btn brix-btn--ghost brix-btn--sm"
                        style={{ minHeight: 26, padding: "0 8px", fontSize: 11 }}
                        onClick={() => {
                          setActivityFeed([]);
                          setActivityOpen(false);
                        }}
                      >
                        Clear
                      </button>
                      <button
                        type="button"
                        className="brix-btn brix-btn--ghost brix-btn--sm"
                        style={{ minHeight: 26, padding: "0 8px", fontSize: 11 }}
                        onClick={() => setActivityOpen(false)}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 300, overflowY: "auto" }}>
                    {activityFeed.length === 0 ? (
                      <div style={{ padding: "14px 8px", fontSize: 12, color: "var(--brix-muted)", textAlign: "center" }}>
                        No recent events recorded.
                      </div>
                    ) : (
                      activityFeed.map((act) => (
                        <button
                          key={act.id}
                          type="button"
                          className="brix-floating-pop__row"
                          onClick={() => {
                            const target = act.page === "bid-leveling" ? "procure" : act.page;
                            if (target && NAV_ITEMS.some((n) => n.id === target)) setPage(target);
                            setActivityOpen(false);
                          }}
                        >
                          <span style={{ textAlign: "left", lineHeight: 1.35 }}>{act.text}</span>
                          <span style={{ fontSize: 10.5, color: "var(--brix-quiet)", flexShrink: 0 }}>{act.time}</span>
                        </button>
                      ))
                    )}
                  </div>
                </motion.div>
                </>
              )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="brix-btn brix-btn--ghost"
              onClick={() => setCreateOpen(true)}
            >
              <HugeiconsIcon icon={Add01Icon} size={15} strokeWidth={2} />
              <span>Create</span>
            </button>
          </div>
        </header>

        <main
          ref={mainContentRef}
          className={`brix-content ${page === "home" ? "is-home-overview" : ""}`}
          onScroll={(e) => setContentScrolled(e.currentTarget.scrollTop > 6)}
        >
          <Suspense fallback={<PageChunkFallback />}>
          <AnimatePresence mode="wait" initial={false}>
          <motion.div key={page} className={`brix-view-stage ${page === "home" ? "is-home-overview-stage" : ""}`} {...PAGE_TRANSITION}>
          {page !== "home" && (
            <nav className="brix-breadcrumb brix-breadcrumb--bar" aria-label="Breadcrumb">
              <div className="brix-breadcrumb__trail">
                <div className="brix-breadcrumb__navbtns">
                  <button
                    type="button"
                    className="brix-breadcrumb__navbtn"
                    onClick={goBack}
                    disabled={!canGoBack}
                    aria-label="Go back"
                    title="Back"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="brix-breadcrumb__navbtn"
                    onClick={goForward}
                    disabled={!canGoForward}
                    aria-label="Go forward"
                    title="Forward"
                  >
                    →
                  </button>
                </div>

                <button type="button" className="brix-breadcrumb__btn" onClick={() => setPage("home")}>
                  Brix OS
                </button>
                <span className="brix-breadcrumb__sep" aria-hidden="true">›</span>

                <div className="brix-breadcrumb__dropdown-wrap">
                  <button
                    type="button"
                    className="brix-breadcrumb__btn"
                    onClick={() => setCrumbMenu((m) => (m === "group" ? null : "group"))}
                    aria-expanded={crumbMenu === "group"}
                  >
                    {activeGroup.label} ▾
                  </button>
                  {crumbMenu === "group" && (
                    <div className="brix-breadcrumb__menu" role="menu">
                      {activeGroup.items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          className={`brix-breadcrumb__menu-item ${item.id === page ? "is-active" : ""}`}
                          onClick={() => setPage(item.id)}
                        >
                          <span>{item.label}</span>
                          {item.id === page && <span className="brix-breadcrumb__dot" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <span className="brix-breadcrumb__sep" aria-hidden="true">›</span>
                <span className="brix-breadcrumb__cur">{NAV_ITEMS.find((n) => n.id === page)?.label || page}</span>
              </div>

              <div className="brix-breadcrumb__dropdown-wrap">
                <button
                  type="button"
                  className="brix-breadcrumb__scope"
                  style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                  onClick={() => setCrumbMenu((m) => (m === "campus" ? null : "campus"))}
                  aria-expanded={crumbMenu === "campus"}
                >
                  <CircleFlag
                    country={projectId === "all" ? "GLOBAL" : (PROJECTS.find((p) => p.id === projectId)?.country || "US")}
                    size={15}
                  />
                  <span>{projectId === "all" ? "All Campuses" : (PROJECTS.find((p) => p.id === projectId)?.code || projectId)} ▾</span>
                </button>
                {crumbMenu === "campus" && (
                  <div className="brix-breadcrumb__menu brix-breadcrumb__menu--right" role="menu" style={{ maxHeight: 340, overflowY: "auto" }}>
                    <button
                      type="button"
                      role="menuitem"
                      className={`brix-breadcrumb__menu-item ${projectId === "all" ? "is-active" : ""}`}
                      onClick={() => { setProjectId("all"); setPdPage(1); setCrumbMenu(null); }}
                    >
                      <CircleFlag country="GLOBAL" size={15} />
                      <span>All Active Campuses ({PROJECTS.length})</span>
                    </button>
                    {PROJECTS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        role="menuitem"
                        className={`brix-breadcrumb__menu-item ${projectId === p.id ? "is-active" : ""}`}
                        onClick={() => {
                          setProjectId(p.id);
                          setActive3dCampusId(p.id);
                          setPdPage(1);
                          setCrumbMenu(null);
                        }}
                      >
                        <CircleFlag country={p.country || "US"} size={15} />
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.code} · {p.location}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          )}
          {/* ======================== 1. HOME (ZERO-VERTICAL-SCROLL HORIZONTAL STUDIO DECK) ======================== */}
          {page === "home" && (
            <div className="brix-overview-studio">
              <div className="brix-overview-studio__head">
                <div>
                  <h1 className="brix-greeting__title">
                    <span className="brix-greeting__line1">{clock.greeting}, Brian.</span>
                    <span className="brix-greeting__line2">Here is what needs your decision.</span>
                  </h1>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <span className="brix-prov tabular" title="Live system clock">
                    {clock.weekdayShort}, {clock.monthShort} {clock.day} · {clock.timeWithSeconds}
                  </span>
                  <span className="brix-prov brix-prov--observed">{criticalCount} Critical · {pendingDiffs} Vendor Diffs</span>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setCmdOpen(true)}>
                    Quick Jump (⌘K)
                  </button>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setCreateOpen(true)}>
                    + New Package
                  </button>
                </div>
              </div>

              <AgentsWorkspace
                onAskAi={handleSendAi}
                onNavigate={setPage}
                onNotify={notify}
                onExportRta={exportRtaReport}
                pdItems={pdItems}
                theme={theme}
                active3dCampusId={active3dCampusId}
                onCampusChange={setActive3dCampusId}
              />
            </div>
          )}

          {/* ======================== 2. SUPPLY CHAIN (OFCI PACKAGES + LIVE SIMULATION) ======================== */}
          {page === "supply-chain" && (
            <>
              <section className="brix-sim-panel" aria-label="Live Schedule Simulation">
                <div className="brix-card__head">
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <HugeiconsIcon icon={SlidersHorizontalIcon} size={22} color="var(--brix-accent)" strokeWidth={1.8} />
                    <div>
                      <h2 className="brix-card__title">What-If Schedule Simulator</h2>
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
                  <div className="tabular" style={{ fontWeight: 500, fontSize: 13.5 }}>
                    Shift: {simShiftDays > 0 ? `+${simShiftDays}d` : `${simShiftDays}d`} · Projected Float:{" "}
                    {simulatedFloat > 0 ? `+${simulatedFloat}d` : `${simulatedFloat}d`}
                  </div>
                </div>
              </section>

              <EditableDatabase
                items={filteredPdItems}
                visibleItems={visiblePdItems}
                filteredCount={filteredPdItems.length}
                safePage={safePage}
                totalPages={totalPages}
                pageSize={PAGE_SIZE}
                disciplineFilter={disciplineFilter}
                setDisciplineFilter={setDisciplineFilter}
                disciplineCategories={DISCIPLINE_CATEGORIES}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                setPdPage={setPdPage}
                simItemId={simItemId}
                onSelectSim={(id) => {
                  setSimItemId(id);
                  setSimShiftDays(0);
                }}
                onUpdateItem={handleUpdatePdItem}
                onAddItem={handleAddPdItem}
                onDuplicateItems={handleDuplicatePdItems}
                onBulkStatus={handleBulkStatus}
                onDeleteRequest={(item) => setDeleteTarget(item)}
                onBulkDelete={handleBulkDelete}
                onExportCsv={exportFilteredCsv}
                onResetFilters={() => {
                  setSearchQuery("");
                  setDisciplineFilter("All Disciplines");
                  setStatusFilter("all");
                  setProjectId("all");
                  setPdPage(1);
                }}
                customColumns={customColumns}
                onAddColumn={handleAddColumn}
                savedTemplates={savedTemplates}
                onApplyTemplate={handleApplyTemplate}
                onSaveCurrentTemplate={handleSaveCurrentTemplate}
                onNotify={notify}
              />
            </>
          )}

          {/* ======================== 3. VENDOR LOGS (SPLIT-SCREEN CHANGE REVIEW + CHRONOLOGY) ======================== */}
          {page === "vendor-logs" && (
            <div className="brix-grid-2" style={{ alignItems: "start" }}>
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Vendor Schedule Changes</h2>
                    <p className="brix-card__sub">
                      Changed rows only with highlighted cell diffs and P6 float impact. Select a row to inspect full PO-to-site chronology.
                    </p>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {vendorChanges.map((ch) => (
                    <div
                      key={ch.id}
                      className="brix-inner-row"
                      style={{
                        flexWrap: "wrap",
                        alignItems: "flex-start",
                        cursor: "pointer",
                        borderColor: selectedVendorChangeId === ch.id ? "var(--brix-accent)" : undefined
                      }}
                      onClick={() => setSelectedVendorChangeId(ch.id)}
                    >
                      <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 6 }}>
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
                      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }} onClick={(e) => e.stopPropagation()}>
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

              {/* Split-Screen Item Chronology Panel */}
              {(() => {
                const activeCh = vendorChanges.find((c) => c.id === selectedVendorChangeId) || vendorChanges[0];
                return (
                  <section className="brix-card">
                    <div className="brix-card__head">
                      <div>
                        <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--brix-accent)" }}>SUPPLIER ITEM CHRONOLOGY</div>
                        <h3 className="brix-card__title">{activeCh.itemCode} · {activeCh.vendor}</h3>
                      </div>
                      <span className="brix-prov">{activeCh.logVersion}</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {[
                        { stage: "PO Issued", date: "2026-04-12", status: "on-track", note: "Master PO #4471-08 executed" },
                        { stage: "Submittal Approved", date: "2026-06-28", status: "on-track", note: "Rev B approved with zero exceptions" },
                        { stage: "Factory Witness Test (FAT)", date: "2026-12-04", status: "on-track", note: "Passed load bank & seismic check" },
                        { stage: activeCh.field, date: activeCh.newVal, status: activeCh.status === "approved" ? "on-track" : "at-risk", note: `Updated from ${activeCh.oldVal} · ${activeCh.reason}` },
                        { stage: "Site Delivery & Energization", date: "2027-01-19", status: "pending", note: "Gate A crane slot linked in Last-Mile" }
                      ].map((step) => (
                        <div key={step.stage} className="brix-inner-row" style={{ alignItems: "flex-start" }}>
                          <div>
                            <strong style={{ fontSize: 13 }}>{step.stage}</strong>
                            <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{step.note}</div>
                          </div>
                          <div style={{ textAlign: "right", flexShrink: 0 }}>
                            <div className="tabular" style={{ fontSize: 11.5, color: "var(--brix-muted)", marginBottom: 4 }}>{step.date}</div>
                            <StatusBadge status={step.status} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })()}
            </div>
          )}

          {/* ======================== 3b. SITES PORTFOLIO & 3D DIGITAL TWIN ======================== */}
          {page === "sites" && (
            <>
              <section className="brix-card brix-card--3d-bleed">
                <BuildingTwin3D
                  theme={theme}
                  campusId={active3dCampusId}
                  onCampusChange={setActive3dCampusId}
                  onInspectZone={(code) => {
                    setSearchQuery(code);
                    setPdPage(1);
                    setPage("supply-chain");
                  }}
                  onAskAi={handleSendAi}
                />
              </section>

              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Portfolio · {sitesList.length} Active Campuses</h2>
                    <p className="brix-card__sub">{sitesList.length} active sites · $4.48B committed · Live OFCI energization readiness</p>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {projectId !== "all" && (
                      <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setProjectId("all")}>
                        Show All Campuses
                      </button>
                    )}
                    <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setAddSiteOpen(true)}>
                      + Add site
                    </button>
                  </div>
                </div>

                <div className="brix-grid-2" style={{ alignItems: "start" }}>
                  {/* Real Interactive Leaflet Map (Executive Dark/Light + Satellite + Street View) */}
                  <CampusMap
                    theme={theme}
                    onSelectCampus={(campusId) => {
                      setProjectId(campusId);
                      setPdPage(1);
                      setPage("supply-chain");
                    }}
                  />

                  {/* Portfolio Completion Bars */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {[
                      { name: "Northgate · Ashburn Phase 2", spend: "$1.12B", pct: 62, color: "#f59e0b" },
                      { name: "DFW 11.034 · Dallas Hall 4", spend: "$940M", pct: 94, color: "#22c55e" },
                      { name: "Columbus AI Cluster · Hall C", spend: "$1.38B", pct: 38, color: "#ec4899" },
                      { name: "Mesa Edge Facility · Hall B", spend: "$620M", pct: 78, color: "#22c55e" }
                    ].map((s) => (
                      <div key={s.name}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                          <strong>{s.name}</strong>
                          <span className="tabular" style={{ color: "var(--brix-muted)" }}>{s.spend} · <strong>{s.pct}%</strong></span>
                        </div>
                        <div className="brix-bar-track" style={{ height: 8 }}>
                          <div className="brix-bar-fill" style={{ width: `${s.pct}%`, background: s.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <div className="brix-sites-grid">
                {(projectId === "all"
                  ? sitesList
                  : sitesList.filter((s) => s.id === projectId).length
                    ? sitesList.filter((s) => s.id === projectId)
                    : sitesList
                ).map((site) => {
                  const thumbSrc = site.image || CAMPUS_IMAGES[site.id] || "./campuses/dallas-campus.jpg";
                  return (
                  <article key={site.id} className="brix-site-card">
                    <div className="brix-site-card__thumb">
                      <img src={thumbSrc} alt={site.name} className="brix-site-card__img" loading="lazy" />
                      <div className="brix-site-card__scrim" />
                      <div className="brix-site-card__badge">
                        <StatusBadge status={site.status} />
                      </div>
                    </div>
                    <div>
                      <strong style={{ fontSize: 15 }}>{site.name}</strong>
                      <div style={{ fontSize: 12, color: "var(--brix-muted)", display: "inline-flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                        <CircleFlag country={site.country || inferCountryCode(site.loc || site.name)} size={15} />
                        <span>{site.loc}</span>
                      </div>
                    </div>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                        <span style={{ color: "var(--brix-muted)" }}>{site.stage}</span>
                        <strong className="tabular">{site.pct}%</strong>
                      </div>
                      <div className="brix-bar-track">
                        <div className="brix-bar-fill" style={{ width: `${site.pct}%`, background: "#6366f1" }} />
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)", display: "flex", flexDirection: "column", gap: 3 }}>
                      <span>{site.deliv}</span>
                      <span>{site.gates}</span>
                      <span>PM · {site.pm}</span>
                    </div>
                    <div style={{ display: "flex", gap: 6, marginTop: "auto" }}>
                      <button
                        type="button"
                        className={`brix-btn brix-btn--sm ${active3dCampusId === site.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
                        style={{ flex: 1 }}
                        onClick={() => {
                          setActive3dCampusId(site.id);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                          notify(`Loaded 3D Campus Twin for ${site.name}`);
                        }}
                      >
                        View 3D Twin
                      </button>
                      <button
                        type="button"
                        className="brix-btn brix-btn--ghost brix-btn--sm"
                        style={{ flex: 1 }}
                        onClick={() => {
                          setProjectId(site.id);
                          setPdPage(1);
                          setPage("supply-chain");
                        }}
                      >
                        Open Packages
                      </button>
                    </div>
                  </article>
                  );
                })}
              </div>
            </>
          )}

          {/* ======================== 4. LAST-MILE DELIVERY & GATE SCHEDULING ======================== */}
          {page === "last-mile" && (
            <div className="brix-section-stack">
              <div className="brix-grid-4">
                {[
                  { title: "Scheduled Deliveries", val: String(deliveries.length), sub: "Active gate windows today", status: "on-track" },
                  { title: "Gate Conflicts", val: String(deliveries.filter((d) => d.conflict).length), sub: "Dock & crane overlap alerts", status: deliveries.some((d) => d.conflict) ? "critical" : "on-track" },
                  { title: "Cleared Convoys", val: String(deliveries.filter((d) => !d.conflict).length), sub: "Ready for yard check-in", status: "on-track" },
                  { title: "Carrier Dispatch", val: "SMS / Live", sub: "Automated gate rerouting", status: "on-track" }
                ].map((m) => (
                  <article key={m.title} className="brix-card">
                    <div className="brix-card__head">
                      <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--brix-muted)" }}>{m.title}</span>
                      <StatusBadge status={m.status} />
                    </div>
                    <div className="brix-kpi-val tabular" style={{ fontSize: 28 }}>{m.val}</div>
                    <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{m.sub}</div>
                  </article>
                ))}
              </div>
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Site Deliveries &amp; Gate Schedule</h2>
                    <p className="brix-card__sub">
                      Automated dock/crane conflict detection, interactive site plan rerouting, and carrier coordination.
                    </p>
                  </div>
                  <span className="brix-prov brix-prov--observed">Site Line Active · SMS / Voice</span>
                </div>
                <div className="brix-table-wrap">
                  <table className="brix-table">
                    <thead>
                      <tr>
                        <th>Window</th>
                        <th>Gate</th>
                        <th>Package &amp; Equipment</th>
                        <th>Carrier &amp; Rigging</th>
                        <th>Status</th>
                        <th style={{ textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {deliveries.map((d) => (
                        <tr key={d.id}>
                          <td className="tabular" style={{ whiteSpace: "nowrap", fontWeight: 500 }}>{d.slot}</td>
                          <td style={{ whiteSpace: "nowrap", fontWeight: 500 }}>{d.gate}</td>
                          <td>
                            <div style={{ fontWeight: 500 }}>{d.code} · {d.item}</div>
                            {d.conflict && (
                              <div style={{ fontSize: 12, color: "var(--brix-risk)", marginTop: 2 }}>
                                Conflict: {d.conflict}
                              </div>
                            )}
                          </td>
                          <td style={{ color: "var(--brix-muted)" }}>{d.carrier} · {d.equipment}</td>
                          <td><StatusBadge status={d.status} /></td>
                          <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                            <div style={{ display: "inline-flex", gap: 6 }}>
                              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setSelectedDelivery(d)}>
                                Site Plan
                              </button>
                              {d.conflict ? (
                                <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => resolveGateConflict(d.id)}>
                                  Move to Gate A
                                </button>
                              ) : (
                                <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => sendGatePass(d)}>
                                  Send Pass
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ======================== 4b. MATERIAL IN/OUT PASSES & QR GATE CHECK ======================== */}
          {page === "material-passes" && (
            <div className="brix-section-stack">
              <div className="brix-grid-4">
                {[
                  { title: "Total Gate Passes", val: String(materialPasses.length), sub: "Tracked with QR & OTP", status: "on-track" },
                  { title: "Inbound Deliveries", val: String(materialPasses.filter((m) => m.direction === "Inbound").length), sub: "OFCI & MEP materials", status: "on-track" },
                  { title: "Outbound / Returnable", val: String(materialPasses.filter((m) => m.direction === "Outbound").length), sub: "Rigging & yard equipment", status: "at-risk" },
                  { title: "Verified at Gate", val: String(materialPasses.filter((m) => m.stage === "Closed").length), sub: "Signed off by security", status: "on-track" }
                ].map((m) => (
                  <article key={m.title} className="brix-card">
                    <div className="brix-card__head">
                      <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--brix-muted)" }}>{m.title}</span>
                      <StatusBadge status={m.status} />
                    </div>
                    <div className="brix-kpi-val tabular" style={{ fontSize: 28 }}>{m.val}</div>
                    <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{m.sub}</div>
                  </article>
                ))}
              </div>
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Gate Passes &amp; QR Check-In</h2>
                    <p className="brix-card__sub">
                      Track inbound and outbound equipment by floor level and returnable status with instant QR + 6-digit OTP gate check-in.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => {
                      const id = `MP-${2044 + materialPasses.length}`;
                      const otp = `${Math.floor(100 + Math.random() * 899)}-${Math.floor(100 + Math.random() * 899)}`;
                      setMaterialPasses((prev) => [
                        { id, direction: "Inbound", item: "3.0 MW UPS Switchgear Cabinet #2", level: "Hall 4 · Electrical Room", returnable: "Non-Returnable", otp, status: "on-track", stage: "Issued" },
                        ...prev
                      ]);
                      notify(`Issued QR Gate Pass ${id} (OTP ${otp})`);
                    }}
                  >
                    + Issue Material Pass
                  </button>
                </div>
                <div className="brix-table-wrap">
                  <table className="brix-table">
                    <thead>
                      <tr>
                        <th>Pass ID</th>
                        <th>Equipment &amp; Floor Level</th>
                        <th>Type</th>
                        <th>Gate OTP</th>
                        <th>QR Code</th>
                        <th>Status</th>
                        <th style={{ textAlign: "right" }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {materialPasses.map((mp) => (
                        <tr key={mp.id}>
                          <td className="tabular" style={{ whiteSpace: "nowrap", fontWeight: 500 }}>
                            <div>{mp.id}</div>
                            <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{mp.direction}</span>
                          </td>
                          <td>
                            <div style={{ fontWeight: 500 }}>{mp.item}</div>
                            <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{mp.level}</div>
                          </td>
                          <td style={{ color: "var(--brix-muted)", whiteSpace: "nowrap" }}>{mp.returnable}</td>
                          <td className="tabular" style={{ whiteSpace: "nowrap" }}>
                            <strong style={{ fontSize: 14, letterSpacing: "0.04em" }}>{mp.otp}</strong>
                            <div style={{ fontSize: 11, color: "var(--brix-accent)" }}>{mp.stage}</div>
                          </td>
                          <td>
                            <RealQrCode
                              value={`https://ragazabrian.github.io/Brix/?gatePass=${encodeURIComponent(mp.id)}&otp=${encodeURIComponent(mp.otp)}&dir=${encodeURIComponent(mp.direction)}`}
                              size={52}
                              label={`Brix Gate Pass ${mp.id}`}
                              onInspect={(url) => {
                                if (!url) return;
                                const a = document.createElement("a");
                                a.href = url;
                                a.download = `brix-gate-pass-${mp.id}.png`;
                                a.click();
                                notify(`Downloaded scannable QR PNG for ${mp.id}`);
                              }}
                            />
                          </td>
                          <td><StatusBadge status={mp.status} /></td>
                          <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                            {mp.stage !== "Closed" ? (
                              <button
                                type="button"
                                className="brix-btn brix-btn--primary brix-btn--sm"
                                onClick={() => {
                                  setMaterialPasses((prev) => prev.map((x) => (x.id === mp.id ? { ...x, status: "on-track", stage: "Closed" } : x)));
                                  notify(`Verified & closed gate pass ${mp.id}`);
                                }}
                              >
                                Verify at Gate
                              </button>
                            ) : (
                              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Verified</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ======================== 4c. SITE FIELD CHAT & MOVE APPROVALS ======================== */}
          {page === "field-chat" && (
            <section className="brix-card">
              <div className="brix-card__head">
                <div>
                  <h2 className="brix-card__title">Field Crew Chat &amp; Approvals</h2>
                  <p className="brix-card__sub">Direct project channels with @mentions, read receipts, and one-tap field move approvals synced with the P&amp;D Log.</p>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {["#dfw-electrical", "#gate-logistics", "#submittal-approvals"].map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      className={`brix-btn brix-btn--sm ${fieldChannel === ch ? "brix-btn--primary" : "brix-btn--ghost"}`}
                      onClick={() => setFieldChannel(ch)}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {fieldMessages
                  .filter((m) => m.channel === fieldChannel)
                  .map((m) => (
                    <div key={m.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                        <strong>{m.author}</strong>
                        <span className="tabular" style={{ color: "var(--brix-muted)" }}>{m.time} · {m.seen}</span>
                      </div>
                      <div style={{ fontSize: 13.5 }}>{m.text}</div>
                      {m.moveReq && (
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", padding: "10px 12px", borderRadius: 10, background: "var(--brix-panel)", border: "1px solid var(--brix-border)" }}>
                          <span style={{ fontSize: 12.5, fontWeight: 600 }}>{m.moveReq}</span>
                          {m.approved ? (
                            <StatusBadge status="on-track" />
                          ) : (
                            <button
                              type="button"
                              className="brix-btn brix-btn--primary brix-btn--sm"
                              onClick={() => {
                                setFieldMessages((prev) => prev.map((x) => (x.id === m.id ? { ...x, approved: true } : x)));
                                notify("Move request approved and synced to Gate A");
                              }}
                            >
                              Approve Move Request
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
              </div>

              <form
                style={{ display: "flex", gap: 8 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!fieldDraft.trim()) return;
                  setFieldMessages((prev) => [
                    ...prev,
                    { id: `fm-${Date.now()}`, channel: fieldChannel, author: "Brian Jess Ragaza", time: "Just now", text: fieldDraft.trim(), seen: "Sent", moveReq: null, approved: false }
                  ]);
                  setFieldDraft("");
                }}
              >
                <input
                  type="text"
                  placeholder={`Message ${fieldChannel} (use @mention to notify crew)...`}
                  value={fieldDraft}
                  onChange={(e) => setFieldDraft(e.target.value)}
                  style={{ flex: 1, minHeight: 40, padding: "0 14px", borderRadius: 999, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13.5 }}
                />
                <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Send</button>
              </form>
            </section>
          )}

          {/* ======================== 3c. JOBSITE SAFETY & REALITY CAPTURE ======================== */}
          {page === "safety-capture" && (
            <div className="brix-section-stack">
              <div className="brix-grid-4">
                {[
                  { title: "PPE Compliance", val: "98.7%", sub: "Portfolio computer vision", status: "on-track" },
                  { title: "Monitored Zones", val: String(safetyZones.length), sub: "Active 360° & LiDAR feeds", status: "on-track" },
                  { title: "Open Safety Alerts", val: String(safetyZones.filter((z) => z.alert && !z.ack).length), sub: "Pending supervisor dispatch", status: safetyZones.some((z) => z.alert && !z.ack) ? "critical" : "on-track" },
                  { title: "Last 360° Sync", val: "9m ago", sub: "BIM vs field variance check", status: "on-track" }
                ].map((m) => (
                  <article key={m.title} className="brix-card">
                    <div className="brix-card__head">
                      <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--brix-muted)" }}>{m.title}</span>
                      <StatusBadge status={m.status} />
                    </div>
                    <div className="brix-kpi-val tabular" style={{ fontSize: 28 }}>{m.val}</div>
                    <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{m.sub}</div>
                  </article>
                ))}
              </div>
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Jobsite Safety &amp; 360° Progress</h2>
                    <p className="brix-card__sub">
                      Live PPE compliance telemetry, crane exclusion monitoring, and BIM-vs-Field progress verification.
                    </p>
                  </div>
                  <span className="brix-prov brix-prov--confirmed">98.7% Portfolio PPE Compliance</span>
                </div>
                <div className="brix-table-wrap">
                  <table className="brix-table">
                    <thead>
                      <tr>
                        <th>Jobsite Zone</th>
                        <th>PPE Score</th>
                        <th>BIM vs Field</th>
                        <th>Inspection / Alert</th>
                        <th>Status</th>
                        <th style={{ textAlign: "right" }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {safetyZones.map((z) => (
                        <tr key={z.id}>
                          <td style={{ fontWeight: 500 }}>{z.zone}</td>
                          <td className="tabular" style={{ fontWeight: 500 }}>{z.ppe}</td>
                          <td className="tabular">{z.bimDelta}</td>
                          <td>
                            {z.alert && !z.ack ? (
                              <span style={{ color: "var(--brix-risk)", fontWeight: 500 }}>{z.alert}</span>
                            ) : (
                              <span style={{ color: "var(--brix-muted)" }}>All visual checks cleared · 360° LiDAR synced 9m ago</span>
                            )}
                          </td>
                          <td><StatusBadge status={z.ack ? "on-track" : z.status} /></td>
                          <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                            {z.alert && !z.ack ? (
                              <button
                                type="button"
                                className="brix-btn brix-btn--primary brix-btn--sm"
                                onClick={() => {
                                  setSafetyZones((prev) => prev.map((x) => (x.id === z.id ? { ...x, ack: true } : x)));
                                  notify(`Safety alert acknowledged for ${z.zone}`);
                                }}
                              >
                                Acknowledge &amp; Dispatch
                              </button>
                            ) : (
                              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Cleared</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ======================== 5b. AI CONTRACT & SCOPE RISK ANALYZER ======================== */}
          {page === "contract-risk" && (
            <div className="brix-section-stack">
              <div className="brix-grid-4">
                {[
                  { title: "Clauses Reviewed", val: String(contractClauses.length), sub: "Automated legal & scope scan", status: "on-track" },
                  { title: "Open Redlines", val: String(contractClauses.filter((c) => !c.resolved).length), sub: "Awaiting commercial sign-off", status: contractClauses.some((c) => !c.resolved) ? "at-risk" : "on-track" },
                  { title: "Resolved Clauses", val: String(contractClauses.filter((c) => c.resolved).length), sub: "Protected in final PO", status: "on-track" },
                  { title: "Protected Exposure", val: "$1.84M", sub: "Warranty & escalation caps", status: "on-track" }
                ].map((m) => (
                  <article key={m.title} className="brix-card">
                    <div className="brix-card__head">
                      <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--brix-muted)" }}>{m.title}</span>
                      <StatusBadge status={m.status} />
                    </div>
                    <div className="brix-kpi-val tabular" style={{ fontSize: 28 }}>{m.val}</div>
                    <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{m.sub}</div>
                  </article>
                ))}
              </div>
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Contract Risk &amp; Scope Review</h2>
                    <p className="brix-card__sub">
                      Automated legal and commercial clause extraction flagging warranty traps, escalation clauses, and spec exceptions.
                    </p>
                  </div>
                  <span className="brix-prov brix-prov--observed">
                    {contractClauses.filter((c) => !c.resolved).length} open redlines
                  </span>
                </div>
                <div className="brix-table-wrap">
                  <table className="brix-table">
                    <thead>
                      <tr>
                        <th>Package</th>
                        <th>Clause</th>
                        <th>Identified Risk</th>
                        <th>Recommended Redline</th>
                        <th>Status</th>
                        <th style={{ textAlign: "right" }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contractClauses.map((c) => (
                        <tr key={c.id}>
                          <td style={{ fontWeight: 500, whiteSpace: "nowrap" }}>{c.pkg}</td>
                          <td className="tabular" style={{ whiteSpace: "nowrap" }}><span className="brix-prov">{c.clause}</span></td>
                          <td>{c.issue}</td>
                          <td style={{ color: "var(--brix-accent)" }}>{c.redline}</td>
                          <td><StatusBadge status={c.resolved ? "on-track" : c.risk} /></td>
                          <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                            {c.resolved ? (
                              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Applied</span>
                            ) : (
                              <button
                                type="button"
                                className="brix-btn brix-btn--primary brix-btn--sm"
                                onClick={() => {
                                  setContractClauses((prev) => prev.map((x) => (x.id === c.id ? { ...x, resolved: true } : x)));
                                  notify(`Applied redline for ${c.clause}`);
                                }}
                              >
                                Accept Redline
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ======================== 8b. EMBODIED CARBON & EPD LEDGER ======================== */}
          {page === "carbon-lca" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div className="brix-grid-4">
                {[
                  { title: "Portfolio Embodied Carbon", val: "42,180 tCO2e", sub: "-14.2% vs baseline", status: "on-track" },
                  { title: "Verified EPDs Linked", val: "78.4%", sub: "Cradle-to-gate verified", status: "on-track" },
                  { title: "Low-Carbon Concrete Mix", val: "68%", sub: "Graphene & SCM blended", status: "on-track" },
                  { title: "Circular Waste Diverted", val: "84.6%", sub: "Steel, copper & packaging", status: "on-track" }
                ].map((m) => (
                  <article key={m.title} className="brix-card">
                    <div className="brix-card__head">
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--brix-muted)" }}>{m.title}</span>
                      <StatusBadge status={m.status} />
                    </div>
                    <div className="brix-kpi-val tabular" style={{ fontSize: 28 }}>{m.val}</div>
                    <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{m.sub}</div>
                  </article>
                ))}
              </div>
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Embodied Carbon &amp; Material EPDs</h2>
                    <p className="brix-card__sub">Automated Life Cycle Assessment tracking across high-impact structural and electrical OFCI packages.</p>
                  </div>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => {
                      const csv = [
                        "Material_Package,Supplier,Embodied_Carbon,Vs_Baseline,Status",
                        "Graphene-Enhanced Structural Concrete (Hall 4),Universal Mix Supply,8420 tCO2e,-24%,on-track",
                        "Medium-Voltage Copper Busway & Switchgear,VoltaGrid Power,6190 tCO2e,-8%,on-track",
                        "Tier-4F Diesel Standby Generators (4x),IronPeak Critical Power,11340 tCO2e,+3%,at-risk",
                        "Recycled EAF Structural Steel Framing,ForgeSpan Data Infra,9810 tCO2e,-19%,on-track"
                      ].join("\n");
                      downloadFile("brix-scope3-epd-ledger.csv", csv, "text/csv;charset=utf-8");
                      notify("Exported Scope 3 EPD Ledger CSV");
                    }}
                  >
                    Export EPD CSV
                  </button>
                </div>
                <div className="brix-table-wrap">
                  <table className="brix-table">
                    <thead>
                      <tr>
                        <th>Material / Package</th>
                        <th>Supplier</th>
                        <th>Embodied Carbon</th>
                        <th>vs Baseline</th>
                        <th>EPD Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { item: "Graphene-Enhanced Structural Concrete (Hall 4)", vendor: "Universal Mix Supply", co2: "8,420 tCO2e", delta: "-24% lower", status: "on-track" },
                        { item: "Medium-Voltage Copper Busway & Switchgear", vendor: "VoltaGrid Power", co2: "6,190 tCO2e", delta: "-8% lower", status: "on-track" },
                        { item: "Tier-4F Diesel Standby Generators (4x)", vendor: "IronPeak Critical Power", co2: "11,340 tCO2e", delta: "+3% over", status: "at-risk" },
                        { item: "Recycled EAF Structural Steel Framing", vendor: "ForgeSpan Data Infra", co2: "9,810 tCO2e", delta: "-19% lower", status: "on-track" }
                      ].map((row) => (
                        <tr key={row.item}>
                          <td><strong>{row.item}</strong></td>
                          <td>{row.vendor}</td>
                          <td className="tabular" style={{ fontWeight: 600 }}>{row.co2}</td>
                          <td className="tabular">{row.delta}</td>
                          <td><StatusBadge status={row.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ======================== 5. PROCURE ======================== */}
          {page === "procure" && (
            <div className="brix-section-stack">
              <div className="brix-grid-4">
                {[
                  { title: "3.0 MW MV Switchgear", sub: "VoltaGrid Power · OFCI-EL-0001", img: "./products/mv-switchgear.jpg" },
                  { title: "1.5 MW BX-200 Liquid CDU", sub: "CryoCore Systems · OFCI-LC-0003", img: "./products/liquid-cdu.jpg" },
                  { title: "2,200T Adiabatic Chiller", sub: "Aether Thermal · OFCI-ME-0002", img: "./products/adiabatic-chiller.jpg" },
                  { title: "3.25 MW Tier-4F Generator", sub: "IronPeak Gen · OFCI-GN-0008", img: "./products/standby-generator.jpg" }
                ].map((prod) => (
                  <article key={prod.title} className="brix-card" style={{ padding: 0, overflow: "hidden", gap: 0 }}>
                    <img src={prod.img} alt={prod.title} loading="lazy" style={{ width: "100%", height: 142, objectFit: "cover", display: "block" }} />
                    <div style={{ padding: "12px 14px" }}>
                      <div style={{ fontSize: 13.5, fontWeight: 500 }}>{prod.title}</div>
                      <div style={{ fontSize: 11.5, color: "var(--brix-muted)", marginTop: 2 }}>{prod.sub}</div>
                    </div>
                  </article>
                ))}
              </div>
              <section className="brix-card">
              <div className="brix-card__head">
                <div>
                  <h2 className="brix-card__title">Supplier Bid Comparison</h2>
                  <p className="brix-card__sub">{BID_MATRIX.packageTitle} · Click any cell to inspect source passage provenance.</p>
                </div>
                <button
                  type="button"
                  className="brix-btn brix-btn--primary brix-btn--sm"
                  onClick={exportRtaReport}
                >
                  Export Recommendation to Award ↓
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
            </div>
          )}

          {/* ======================== 6. LEAD TIME INDEX & OBSIDIAN KNOWLEDGE GRAPH ======================== */}
          {page === "knowledge" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Supply Chain Dependency Map</h2>
                    <p className="brix-card__sub">Live force-directed graph connecting Campuses, OFCI Packages, OEM Vendors, OCP Revisions, and Site Gates.</p>
                  </div>
                  <span className="brix-prov brix-prov--observed">20 Nodes · 31 Live Links</span>
                </div>
                <ObsidianGraph
                  theme={theme}
                  onJumpToNode={(node) => {
                    if (node.type === "gate") {
                      setPage("last-mile");
                    } else if (node.type === "campus") {
                      setPage("sites");
                    } else {
                      const token = node.label.split(" ")[0];
                      setSearchQuery(token);
                      setPdPage(1);
                      setPage("supply-chain");
                    }
                  }}
                  onAskAi={handleSendAi}
                />
              </section>

              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Equipment Lead Times</h2>
                    <p className="brix-card__sub">Market OEM lead-time benchmarks across hyperscale electrical, generation, and liquid cooling hardware.</p>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span className="brix-prov brix-prov--observed">Updated Dec 2026</span>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={() => {
                        const rows = [
                          "Equipment,Median_Weeks,QoQ_Trend,P90_Tail_Risk,Market_Risk",
                          ...LEAD_TIME_INDEX.map((r) => `"${r.equipment}",${r.currentWks},"${r.delta}","${r.p90}",${r.risk}`)
                        ];
                        downloadFile("brix-lead-time-index-q4-2026.csv", rows.join("\n"), "text/csv;charset=utf-8");
                        notify("Exported Q4 2026 Lead Time Index CSV");
                      }}
                    >
                      Export CSV
                    </button>
                  </div>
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
                          <td className="tabular" style={{ fontWeight: 500 }}>{row.currentWks} weeks</td>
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
                    <h2 className="brix-card__title">Design Standards &amp; Spec Revisions</h2>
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
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", gap: 8 }}>
                        <span style={{ fontSize: 12, fontWeight: 500, color: "var(--brix-accent)" }}>
                          {s.vendors} certified suppliers indexed
                        </span>
                        <button
                          type="button"
                          className="brix-btn brix-btn--ghost brix-btn--sm"
                          onClick={() => handleSendAi(`Analyze compliance impact of ${s.spec} (${s.rev}) across our active OFCI packages.`)}
                        >
                          Ask AI
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ======================== 7. MEETINGS ======================== */}
          {page === "meetings" && (
            <section className="brix-card">
              <div className="brix-card__head">
                <div>
                  <h2 className="brix-card__title">Meeting Notes &amp; Action Items</h2>
                  <p className="brix-card__sub">Record OAC reviews, extract timestamped action items, and file them directly into the Master P&amp;D Log.</p>
                </div>
                <button
                  type="button"
                  className="brix-btn brix-btn--primary brix-btn--sm"
                  onClick={() => {
                    const num = meetings.length + 1;
                    const newMtg = {
                      id: `mtg-${Date.now()}`,
                      date: "Dec 11, 2026",
                      duration: "32 min",
                      title: `DFW 11.034 Energization & OFCI Readiness Sync #${num}`,
                      summary: "Reviewed VoltaGrid Irving Hub staging bay, Gate A concrete reroute, and CryoCore PKG-204 RTA sign-off.",
                      actionItems: [
                        { id: `act-${Date.now()}`, idx: `ACT-0${num}`, text: "Confirm Barnhart air-ride convoy arrival window at Gate A", owner: "M. Reyes", ts: "08:12", filed: false }
                      ],
                      transcript: [
                        { ts: "08:12", speaker: "Brian Ragaza", line: "Lock Gate A window and sync the arrival pass directly to the P&D Log." }
                      ]
                    };
                    setMeetings((prev) => [newMtg, ...prev]);
                    notify(`Logged new meeting: ${newMtg.title}`);
                  }}
                >
                  + Log New Meeting
                </button>
              </div>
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
              <InteractiveInfographics
                onInspectCampus={(cid) => {
                  const mapped = cid.includes("-") ? cid : cid === "dfw" ? "dfw-11" : cid === "iad" ? "iad-08" : cid === "cmh" ? "cmh-05" : cid === "phx" ? "phx-03" : cid === "pdx" ? "pdx-02" : "slc-04";
                  setActive3dCampusId(mapped);
                  setPage("sites");
                }}
                onAskAi={handleSendAi}
                onNavigate={setPage}
              />
              <ExecutiveAnalytics
                onExportReport={(tf, s) => {
                  const rows = [
                    ["Interval", "Actual_OTD_Pct", "Baseline_Plan_Pct", "Variance_Pts"].join(","),
                    ...s.labels.map((lbl, i) => [lbl, s.actual[i], s.baseline[i], (s.actual[i] - s.baseline[i]).toFixed(1)].join(","))
                  ];
                  downloadFile(`brix-analytics-${tf.toLowerCase()}.csv`, rows.join("\n"), "text/csv;charset=utf-8");
                  notify(`Exported ${tf} telemetry report (brix-analytics-${tf.toLowerCase()}.csv)`);
                }}
                onAskAi={handleSendAi}
              />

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
              <section className="brix-card">
                <div className="brix-card__head">
                  <div>
                    <h2 className="brix-card__title">Automated AI Workflows</h2>
                    <p className="brix-card__sub">Trigger auditable supply-chain, schedule, and commissioning runs with human-in-the-loop approval gates.</p>
                  </div>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => {
                      const templates = [
                        { name: "OFCI Critical Path Float Audit (6 Campuses)", effect: "PATCH /api/v1/pd-log?campus=DFW-11", outcome: "Flagged 2 packages requiring float mitigation" },
                        { name: "Gate A/B Crane Lift Conflict Scan", effect: "POST /api/v1/gates/reroute", outcome: "Validated zero overlap across 10:00 CST window" },
                        { name: "Hall 3-4 Liquid Cooling Thermal Load Check", effect: "RUN /kernel/fluid-cooling-120kw", outcome: "Confirmed 68°F cold aisle Delta-T within spec" }
                      ];
                      const tpl = templates[runs.length % templates.length];
                      const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
                      setRuns((prev) => [
                        {
                          id: `run-${Date.now()}`,
                          name: tpl.name,
                          owner: "Brian Jess Ragaza",
                          started: now,
                          expected: "~12s",
                          status: "waiting",
                          steps: [
                            { type: "READ", label: "Loaded live Master P&D Log & Campus telemetry", time: now },
                            { type: "GATE", label: "Awaiting executive approval to commit changes", time: now }
                          ],
                          effects: [{ action: tpl.effect, ts: now, outcome: tpl.outcome }]
                        },
                        ...prev
                      ]);
                      notify(`Triggered AI Run: ${tpl.name}`);
                    }}
                  >
                    + Trigger New AI Run
                  </button>
                </div>
              </section>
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

          {page === "budgets" && <BudgetsView onDownload={downloadFile} onNotify={notify} />}
          {page === "rfi-outliers" && <RfiAndOutlierView onNotify={notify} />}
          {page === "decisions" && <DecisionContextView onNotify={notify} />}
          {page === "rfp-builder" && <RfpBuilderView onDownload={downloadFile} onNotify={notify} />}
          {page === "directory" && <SupplierDirectoryView onNotify={notify} />}
          {page === "presentations" && <PresentationsView onDownload={downloadFile} onNotify={notify} />}
          {page === "commissioning" && <CommissioningView onNotify={notify} />}
          {page === "evals" && <AiEvalsView onNotify={notify} />}
          {page === "industry-suite" && (
            <IndustryCommandSuite onNotify={notify} onAskAi={handleSendAi} />
          )}

          {page === "dash-builder" && (
            <DashboardBuilder onNotify={notify} />
          )}

          {page === "studio-docs" && (
            <BrixStudioDocs onNotify={notify} onAskAi={handleSendAi} />
          )}

          {page === "comms-hub" && (
            <BrixCommunicationsHub onNotify={notify} />
          )}

          {page === "weather-cal" && (
            <WeatherCalendarHub onNotify={notify} />
          )}

          {page === "sql-db" && (
            <SqlDatabaseStudio onNotify={notify} />
          )}

          {page === "issues" && (
            <IssueTracker onNotify={notify} onAskAi={handleSendAi} />
          )}

          {page === "cash-forecast" && (
            <BrixCashFlowHub onNotify={notify} onAskAi={handleSendAi} onNavigate={setPage} />
          )}

          {page === "engineering-lab" && (
            <EngineeringStudio onNotify={notify} onAskAi={handleSendAi} />
          )}
          {page === "pm-hub" && (
            <ProjectManagementHub onNotify={notify} onAskAi={handleSendAi} />
          )}

          {page === "qa-uat" && <QaUatView onNotify={notify} higPrefs={higPrefs} setHigPrefs={setHigPrefs} onNavigate={setPage} />}

          {/* ======================== 10. CONNECTORS ======================== */}
          {page === "integrations" && (
            <div className="brix-grid-3">
              {connectors.map((conn) => (
                <article key={conn.id} className="brix-card">
                  <div className="brix-card__head">
                    <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                      <ConnectorLogo id={conn.id} size={40} />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{conn.category}</div>
                        <h2 className="brix-card__title">{conn.name}</h2>
                      </div>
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
          </motion.div>
          </AnimatePresence>
          </Suspense>
        </main>
      </div>

      {/* Docked Right-Side Brix AI Chat Panel */}
      <AnimatePresence>
      {aiOpen && (
        <motion.aside
          key="brix-ai-drawer"
          className={`brix-subnav brix-subnav--chat bg-composer ${aiBotState === "thinking" || micListening ? "is-bloom-active" : ""}`}
          aria-label="Brix AI Chat"
          initial={{ opacity: 0, x: 44, scale: 0.985 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 44, scale: 0.985 }}
          transition={BRIX_SPRING.drawer}
        >
          <div className="brix-subnav__head" style={{ paddingBottom: 10, borderBottom: "1px solid var(--brix-border)", position: "relative", zIndex: 2 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <img
                src={
                  aiBotState === "thinking"
                    ? "./ai/bot-thinking.svg"
                    : aiBotState === "done"
                      ? "./ai/bot-done.svg"
                      : "./ai/bot-idle.svg"
                }
                alt="Brix AI Mascot"
                className={`bg-bot bg-bot--${aiBotState}`}
                style={{ width: 34, height: 34, objectFit: "contain", flexShrink: 0 }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <h2 className="brix-subnav__title">Brix AI Assistant</h2>
                  <span className="bg-badge bg-badge--blue" style={{ textTransform: "capitalize", fontSize: 10.5, padding: "2px 7px" }}>
                    {micListening ? "Listening" : aiBotState}
                  </span>
                </div>
                <div style={{ fontSize: 11, color: "var(--brix-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  Context · {currentPageTitle}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button
                type="button"
                className={`brix-live-pill ${liveVoiceMode ? "is-live" : ""}`}
                onClick={() => (liveVoiceMode ? exitLiveVoiceMode() : enterLiveVoiceMode())}
                aria-pressed={liveVoiceMode}
                title={liveVoiceMode ? "Switch back to text chat" : "Start Brix Live talking mode"}
              >
                <span className="brix-live-pill__waves" aria-hidden="true">
                  <span /><span /><span />
                </span>
                <span>{liveVoiceMode ? "Chat" : "Live"}</span>
              </button>
              <button
                type="button"
                className="brix-subnav__collapse"
                aria-label="Close Brix AI panel"
                title="Close Brix AI"
                onClick={() => {
                  exitLiveVoiceMode();
                  setAiOpen(false);
                }}
              >
                <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.9} />
              </button>
            </div>
          </div>

          {liveVoiceMode ? (
            <div className="brix-gemini-live" style={{ "--vg-level": micListening ? voiceLevel : aiSpeaking ? 0.78 : 0.25 }}>
              <div className="brix-gemini-live__stage">
                <div className={`brix-gemini-live__orb ${aiSpeaking ? "is-speaking" : micListening ? "is-listening" : ""}`}>
                  <div className="brix-gemini-live__ring brix-gemini-live__ring--1" />
                  <div className="brix-gemini-live__ring brix-gemini-live__ring--2" />
                  <div className="brix-gemini-live__core">
                    <div className={`bg-voice-wave ${micListening || aiSpeaking ? "is-active" : ""}`} style={{ background: "transparent", padding: 0 }}>
                      <span /><span /><span /><span /><span />
                    </div>
                  </div>
                </div>

                <div className="brix-gemini-live__status">
                  {micListening
                    ? "Listening..."
                    : aiBotState === "thinking"
                      ? "Thinking..."
                      : aiSpeaking
                        ? "Brix Live is speaking"
                        : "Tap the mic to speak"}
                </div>

                <p className="brix-gemini-live__caption">
                  {interimTranscript
                    ? `"${interimTranscript}"`
                    : (aiMessages[aiMessages.length - 1]?.text || "Ask anything about your campuses, deliveries, or schedules.")}
                </p>

                {!micListening && !aiSpeaking && aiBotState !== "thinking" && (
                  <div className="brix-gemini-live__prompts">
                    {[
                      "Why did OFCI-EL-0001 slip?",
                      "Check Gate B conflict",
                      "Status of Manila & DFW"
                    ].map((p) => (
                      <button
                        key={p}
                        type="button"
                        className="bg-chip"
                        style={{ fontSize: 11.5, padding: "5px 11px" }}
                        onClick={() => handleSendAi(p, true)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="brix-gemini-live__dock">
                <button
                  type="button"
                  className={`brix-gemini-live__btn ${micListening ? "is-active" : ""}`}
                  onClick={toggleVoiceMic}
                  aria-label={micListening ? "Mute microphone" : "Speak to Brix Live"}
                  title={micListening ? "Mute mic" : "Speak"}
                >
                  <HugeiconsIcon icon={Mic01Icon} size={20} strokeWidth={1.9} />
                </button>
                <button
                  type="button"
                  className="brix-gemini-live__btn"
                  onClick={() => {
                    if (aiSpeaking) {
                      stopStudioVoice();
                      setAiSpeaking(false);
                    } else if (aiMessages[aiMessages.length - 1]?.text) {
                      setAiSpeaking(true);
                      speakStudioVoice(aiMessages[aiMessages.length - 1].text, voiceProfileId, () => setAiSpeaking(false));
                    }
                  }}
                  aria-label={aiSpeaking ? "Pause speaking" : "Replay last response"}
                  title={aiSpeaking ? "Pause" : "Replay"}
                >
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{aiSpeaking ? "❚❚" : "▶"}</span>
                </button>
                <button
                  type="button"
                  className="brix-gemini-live__btn is-end"
                  onClick={exitLiveVoiceMode}
                  aria-label="End Brix Live session"
                  title="End Live"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={2} />
                </button>
              </div>
              <div className="brix-gemini-live__aura" aria-hidden="true" />
            </div>
          ) : (
            <>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 2 }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {[
                { id: "runs", label: "Workflows" },
                { id: "evals", label: "Accuracy" },
                { id: "qa-uat", label: "Health" },
                { id: "integrations", label: "Integrations" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`bg-chip ${page === tab.id ? "is-active" : ""}`}
                  style={{ fontSize: 11.5, padding: "4px 10px" }}
                  onClick={() => setPage(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ position: "relative", zIndex: 2 }}>
            <div className="bg-step-indicator" style={{ marginBottom: 4 }}>
              <div className="bg-step-indicator__seg is-done" />
              <div className={`bg-step-indicator__seg ${aiBotState !== "idle" || aiMessages.length > 1 ? "is-done" : ""}`} />
              <div className={`bg-step-indicator__seg ${aiBotState === "done" ? "is-done" : ""}`} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, color: "var(--brix-muted)", fontWeight: 500 }}>
              <span>Indexed</span><span>Grounded</span><span>Verified</span>
            </div>
          </div>

          <div className="bg-chat-thread brix-subnav-chat__body" aria-live="polite" style={{ position: "relative", zIndex: 2 }}>
            <AnimatePresence initial={false}>
            {aiMessages.map((m, i) => (
              <motion.div
                key={`msg-${i}-${m.role}`}
                layout="position"
                className={`bg-chat-msg ${m.role === "user" ? "bg-chat-msg--user" : "bg-chat-msg--bot"}`}
                {...CHAT_BUBBLE_MOTION}
              >
                {m.role === "ai" && m.tag && (
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5, gap: 8 }}>
                    <span className={`brix-prov brix-prov--${m.tag}`}>{m.tag}</span>
                    <button
                      type="button"
                      aria-label="Copy response"
                      style={{ background: "none", border: "none", color: "var(--brix-muted)", fontSize: 11, cursor: "pointer", padding: 0, display: "inline-flex", alignItems: "center", gap: 4 }}
                      onClick={() => {
                        navigator.clipboard?.writeText(m.text);
                        notify("Copied Brix AI response");
                      }}
                    >
                      <HugeiconsIcon icon={Copy01Icon} size={12} /> Copy
                    </button>
                  </div>
                )}
                {m.role === "ai" && m.thinking && (
                  <div className="brix-thinking-log">
                    <button
                      type="button"
                      className="brix-thinking-log__toggle"
                      onClick={() => setExpandedThinking((prev) => ({ ...prev, [i]: !prev[i] }))}
                      aria-expanded={Boolean(expandedThinking[i])}
                    >
                      <span className="brix-thinking-log__dot" aria-hidden="true" />
                      <span>Thought for {m.thinking.durationSec}s</span>
                      <span style={{ opacity: 0.7 }}>{expandedThinking[i] ? "▴" : "▾"}</span>
                    </button>
                    <AnimatePresence initial={false}>
                    {expandedThinking[i] && (
                      <motion.ol
                        key={`think-${i}`}
                        className="brix-thinking-log__steps"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={BRIX_SPRING.gentle}
                      >
                        {m.thinking.steps.map((st, sIdx) => (
                          <li key={sIdx}>{st}</li>
                        ))}
                      </motion.ol>
                    )}
                    </AnimatePresence>
                  </div>
                )}
                <div>
                  {m.text}
                  {m.role === "ai" && i === aiMessages.length - 1 && streamingIdx !== -1 && (
                    <span className="brix-stream-cursor" aria-hidden="true" />
                  )}
                </div>
              </motion.div>
            ))}
            </AnimatePresence>

            <AnimatePresence>
            {aiBotState === "thinking" && streamingIdx === -1 && (
              <motion.div
                key="brix-ai-thinking"
                className="brix-thinking-live"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={BRIX_SPRING.snappy}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <img src="./ai/bot-thinking.svg" alt="" className="bg-bot bg-bot--thinking" style={{ width: 22, height: 22 }} />
                    <span style={{ fontSize: 12.5, fontWeight: 500 }}>Thinking...</span>
                  </div>
                  <div className="bg-voice-wave is-active" aria-hidden="true">
                    <span /><span /><span /><span /><span />
                  </div>
                </div>
                {liveThinkingSteps.length > 0 && (
                  <ol className="brix-thinking-log__steps" style={{ marginTop: 8 }}>
                    {liveThinkingSteps.map((st, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={BRIX_SPRING.snappy}
                      >
                        {st}
                      </motion.li>
                    ))}
                  </ol>
                )}
              </motion.div>
            )}
            </AnimatePresence>

            <div className="bg-checklist" style={{ padding: 12, marginTop: 4 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <strong style={{ fontSize: 12.5 }}>Brix AI To-dos</strong>
                <span className="tabular" style={{ fontSize: 11, color: "var(--brix-muted)", fontWeight: 600 }}>
                  {aiTodos.filter((t) => t.done).length} of {aiTodos.length} done
                </span>
              </div>
              {aiTodos.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`bg-checklist__row ${t.done ? "is-checked" : ""}`}
                  style={{ width: "100%", textAlign: "left", padding: "6px 8px", border: "none", background: "transparent", cursor: "pointer" }}
                  onClick={() => setAiTodos((prev) => prev.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="bg-checklist__check">
                      {t.done && <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.5} />}
                    </span>
                    <span className="bg-checklist__text" style={{ fontSize: 12, fontWeight: 500 }}>{t.label}</span>
                  </div>
                  <span className="bg-badge bg-badge--neutral" style={{ fontSize: 10 }}>{t.done ? "Done" : t.badge}</span>
                </button>
              ))}
            </div>
            <div ref={chatEndRef} />
          </div>

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", position: "relative", zIndex: 2 }}>
            {[
              "Why did OFCI-EL-0001 slip?",
              "Compare CryoCore vs VoltaGrid",
              "Check Gate B conflict"
            ].map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="bg-chip"
                style={{ fontSize: 11.5, padding: "5px 10px" }}
                onClick={() => handleSendAi(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            className="bg-chat-bar"
            style={{ position: "relative", zIndex: 2, margin: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              handleSendAi();
            }}
          >
            <input
              type="text"
              placeholder="Ask Brix AI about any package or gate..."
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              autoComplete="off"
            />
            <button
              type="button"
              className="bg-chat-action"
              aria-label="Start Live Voice Mode"
              title="Brix Live Talking Mode"
              onClick={enterLiveVoiceMode}
            >
              <HugeiconsIcon icon={Mic01Icon} size={16} strokeWidth={2} />
            </button>
            <button
              type="submit"
              className="bg-chat-action is-primary"
              aria-label="Send message"
            >
              <HugeiconsIcon icon={ArrowUp01Icon} size={16} strokeWidth={2.2} />
            </button>
          </form>

          <div className="bg-composer__bloom" aria-hidden="true" />
            </>
          )}
        </motion.aside>
      )}
      </AnimatePresence>

      {/* Delivery Detail & Interactive Site Plan Drawer (Brix Design 810:19568) */}
      {selectedDelivery && (
        <div
          className="brix-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Delivery Site Plan Detail"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedDelivery(null);
          }}
        >
          <div className="brix-drawer">
            <div className="brix-drawer__head">
              <div>
                <strong style={{ fontSize: 16 }}>{selectedDelivery.code} delivery</strong>
                <div style={{ fontSize: 12, color: selectedDelivery.conflict ? "var(--brix-critical)" : "var(--brix-track)", marginTop: 2 }}>
                  {selectedDelivery.conflict ? `Conflict at ${selectedDelivery.gate}` : `Cleared · ${selectedDelivery.gate}`}
                </div>
              </div>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setSelectedDelivery(null)} aria-label="Close">
                <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={2} />
              </button>
            </div>
            <div className="brix-drawer__body">
              {selectedDelivery.conflict && (
                <div className="brix-conflict-box">
                  <div style={{ fontSize: 13 }}>{selectedDelivery.conflict}</div>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    style={{ alignSelf: "flex-start" }}
                    onClick={() => {
                      resolveGateConflict(selectedDelivery.id);
                      setSelectedDelivery(null);
                    }}
                  >
                    Move to Gate A, 09:00
                  </button>
                </div>
              )}

              <div className="brix-site-plan">
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: "var(--brix-muted)", marginBottom: 8 }}>
                  <span>Site plan · Live Gate Overlay</span>
                  <span>Crane lift window 09:30 to 11:30</span>
                </div>
                <svg viewBox="0 0 380 150" width="100%" height="145" aria-label="Interactive jobsite gate and crane plan">
                  <rect x="14" y="16" width="84" height="68" rx="6" fill="rgba(34,197,94,0.1)" stroke="#22c55e" strokeDasharray="4 3" />
                  <text x="26" y="34" fill="#9ca3af" fontSize="11">Laydown</text>
                  <rect x="114" y="16" width="160" height="68" rx="6" fill="rgba(99,102,241,0.12)" stroke="#818cf8" />
                  <text x="128" y="34" fill="#e5e7ec" fontSize="11" fontWeight="600">Data Hall 2</text>
                  <rect x="290" y="16" width="76" height="68" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.22)" />
                  <text x="314" y="34" fill="#9ca3af" fontSize="11">CUP</text>
                  <circle cx="204" cy="64" r="38" fill="rgba(236,72,153,0.12)" stroke="#ec4899" strokeDasharray="4 3" />
                  <text x="210" y="68" fill="#f9a8d4" fontSize="10">60t Crane Exclusion</text>
                  <path d="M204,132 L56,132 L56,92" fill="none" stroke="#22c55e" strokeWidth="2.5" />
                  <polygon points="56,84 51,95 61,95" fill="#22c55e" />
                  <text x="68" y="114" fill="#4ade80" fontSize="10.5" fontWeight="600">Gate A open, 09:00</text>
                  <circle cx="204" cy="132" r="9" fill="#ec4899" />
                  <text x="201" y="136" fill="#fff" fontSize="10" fontWeight="700">1</text>
                </svg>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["Window", selectedDelivery.slot],
                  ["Gate", selectedDelivery.gate],
                  ["Equipment", selectedDelivery.equipment],
                  ["Carrier", selectedDelivery.carrier],
                  ["Linked item", `${selectedDelivery.code} · ${selectedDelivery.item}`]
                ].map(([k, v]) => (
                  <div key={k} className="brix-inner-row" style={{ padding: "10px 12px" }}>
                    <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{k}</span>
                    <strong style={{ fontSize: 12.5, textAlign: "right" }}>{v}</strong>
                  </div>
                ))}
              </div>
            </div>
            <div className="brix-drawer__foot" style={{ justifyContent: "space-between" }}>
              <button
                type="button"
                className="brix-btn brix-btn--danger brix-btn--sm"
                onClick={() => {
                  rejectGateDelivery(selectedDelivery.id, selectedDelivery.code);
                  setSelectedDelivery(null);
                }}
              >
                Reject
              </button>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => {
                    resolveGateConflict(selectedDelivery.id);
                    setSelectedDelivery(null);
                  }}
                >
                  Reschedule
                </button>
                <button
                  type="button"
                  className="brix-btn brix-btn--primary brix-btn--sm"
                  onClick={() => {
                    resolveGateConflict(selectedDelivery.id);
                    setSelectedDelivery(null);
                  }}
                >
                  Approve delivery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Island hidden for now (component preserved in src/components/BrixLiveIsland.jsx) */}
      {false && <BrixLiveIsland onNavigate={setPage} onNotify={notify} />}

      {/* What's New · Product Release Notes Drawer (Launched from Left Nav Rail above Theme Toggle) */}
      <Suspense fallback={null}>
        <WhatsNewModal
          open={whatsNewOpen}
          onClose={() => setWhatsNewOpen(false)}
          onNavigate={setPage}
          onNotify={notify}
        />
      </Suspense>

      {/* Brix Studio Brix Desktop + Studio Two-Pane System Settings Window */}
      {profileOpen && (
        <Suspense fallback={null}>
        <AppleSettingsModal
          onClose={() => setProfileOpen(false)}
          theme={theme}
          toggleTheme={toggleTheme}
          higPrefs={higPrefs}
          setHigPrefs={setHigPrefs}
          workspacePlan={workspacePlan}
          setWorkspacePlan={setWorkspacePlan}
          resetDemoData={resetDemoData}
          authSession={authSession}
          onSignOut={handleSignOut}
          elevenKeyDraft={elevenKeyDraft}
          setElevenKeyDraft={setElevenKeyDraft}
          securityPosture={getSecurityPosture()}
          onNotify={notify}
        />
        </Suspense>
      )}

      {/* Create Package / Upload Vendor Log Modal */}
      {createOpen && (
        <div
          className="brix-drawer-backdrop"
          style={{ justifyContent: "center", alignItems: "center", padding: 16 }}
          role="dialog"
          aria-modal="true"
          aria-label="Create in Brix"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCreateOpen(false);
          }}
        >
          <div className="brix-card" style={{ maxWidth: 480, width: "100%" }}>
            <div className="brix-card__head">
              <h3 className="brix-card__title">Create in Brix</h3>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setCreateOpen(false)} aria-label="Close">
                <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={2} />
              </button>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button type="button" className={`brix-btn brix-btn--sm ${createTab === "package" ? "brix-btn--primary" : "brix-btn--ghost"}`} onClick={() => setCreateTab("package")}>
                New OFCI Package
              </button>
              <button type="button" className={`brix-btn brix-btn--sm ${createTab === "vendor-log" ? "brix-btn--primary" : "brix-btn--ghost"}`} onClick={() => setCreateTab("vendor-log")}>
                Import Vendor Log
              </button>
            </div>
            {createTab === "package" ? (
              <form
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newPkg.name.trim()) return;
                  const nextNum = String(pdItems.length + 1).padStart(4, "0");
                  const created = {
                    id: `pd-${nextNum}`,
                    code: `OFCI-NW-${nextNum}`,
                    csi: "Div 26 00 00",
                    name: newPkg.name.trim(),
                    spec: newPkg.spec.trim() || "Custom OFCI Specification · UL Listed",
                    project: newPkg.project,
                    vendor: newPkg.vendor,
                    category: newPkg.category,
                    status: "pending",
                    needBy: "2027-04-15",
                    deliveryDate: "2027-04-10",
                    floatDays: 5,
                    leadTimeWeeks: 24,
                    owner: "B. Ragaza",
                    valueNum: 1250000,
                    value: "$1,250,000",
                    provenance: "user-confirmed",
                    sourceNote: "Created manually by B. Ragaza",
                    stage: "PO Issued · Awaiting Submittal"
                  };
                  setPdItems((prev) => [created, ...prev]);
                  setCustomPdItems((prev) => [created, ...prev]);
                  setNewPkg({ ...newPkg, name: "", spec: "" });
                  setCreateOpen(false);
                  setPage("supply-chain");
                  setPdPage(1);
                  notify(`Created ${created.code} in P&D Master Log`);
                }}
              >
                <div>
                  <label className="brix-field-label" htmlFor="brixNewPkgName">Equipment name</label>
                  <input
                    id="brixNewPkgName"
                    type="text"
                    required
                    placeholder="e.g. 2.5 MW Rotary UPS"
                    value={newPkg.name}
                    onChange={(e) => setNewPkg({ ...newPkg, name: e.target.value })}
                    style={{ width: "100%", minHeight: 40, padding: "0 14px", borderRadius: 12, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
                  />
                </div>
                <div>
                  <label className="brix-field-label" htmlFor="brixNewPkgSpec">Engineering specification</label>
                  <input
                    id="brixNewPkgSpec"
                    type="text"
                    placeholder="e.g. 13.8kV · 65kAIC · UL 1778"
                    value={newPkg.spec}
                    onChange={(e) => setNewPkg({ ...newPkg, spec: e.target.value })}
                    style={{ width: "100%", minHeight: 40, padding: "0 14px", borderRadius: 12, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }}>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setCreateOpen(false)}>Cancel</button>
                  <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Add package to P&amp;D Log</button>
                </div>
              </form>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
                  <strong>Structured Vendor Log Ingestion</strong>
                  <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                    Brix AI auto-maps OEM columns (ROJ, Fab Lead Time, Ship Date, PO#) and generates a cell-level Version N vs N-1 diff before touching your P&amp;D Master Log.
                  </span>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => {
                      const nextId = `vc-${Date.now()}`;
                      const newDiff = {
                        id: nextId,
                        pdId: "pd-0002",
                        itemCode: "OFCI-ME-0002",
                        itemName: "2,200-Ton Centrifugal Chiller #2",
                        vendor: "Aether Thermal",
                        logVersion: `Log v${12 + vendorChanges.length}`,
                        field: "Factory Ship Date",
                        oldVal: "2026-12-18",
                        newVal: "2026-12-26",
                        floatImpact: "-8d on Hall 4 Cooling Loop",
                        reason: "Compressor impeller balancing re-test",
                        status: "pending"
                      };
                      setVendorChanges((prev) => [newDiff, ...prev]);
                      setSelectedVendorChangeId(nextId);
                      setCreateOpen(false);
                      setPage("vendor-logs");
                      notify("Ingested Aether Factory Log diff into review queue");
                    }}
                  >
                    Simulate Live Vendor Log Diff
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => {
                      setCreateOpen(false);
                      setPage("vendor-logs");
                      notify("Opened Vendor Log Change Review");
                    }}
                  >
                    Open Diff Queue
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Destructive Archive Confirmation Modal (Brix Design 810:19568 · 13) */}
      {deleteTarget && (
        <div
          className="brix-drawer-backdrop"
          style={{ justifyContent: "center", alignItems: "center", padding: 16 }}
          role="alertdialog"
          aria-modal="true"
          aria-label={`Archive ${deleteTarget.code}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeleteTarget(null);
          }}
        >
          <div className="brix-card" style={{ maxWidth: 420, width: "100%" }}>
            <h3 className="brix-card__title">Archive {deleteTarget.code}?</h3>
            <p className="brix-card__sub">
              This removes <strong>{deleteTarget.name}</strong> ({deleteTarget.spec}) from the active P&amp;D Master Log
              and records a soft-delete entry in the audit trail.
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 6 }}>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" autoFocus onClick={() => setDeleteTarget(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="brix-btn brix-btn--danger brix-btn--sm"
                onClick={() => {
                  setPdItems((prev) => prev.filter((it) => it.id !== deleteTarget.id));
                  setArchivedIds((prev) => [...prev, deleteTarget.id]);
                  setCustomPdItems((prev) => prev.filter((it) => it.id !== deleteTarget.id));
                  notify(`Archived ${deleteTarget.code} (logged to audit trail)`);
                  setDeleteTarget(null);
                }}
              >
                Archive {deleteTarget.code}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Site Modal */}
      {addSiteOpen && (
        <div
          className="brix-drawer-backdrop"
          style={{ justifyContent: "center", alignItems: "center", padding: 16 }}
          role="dialog"
          aria-modal="true"
          aria-label="Add Campus Site"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddSiteOpen(false);
          }}
        >
          <div className="brix-card" style={{ maxWidth: 460, width: "100%" }}>
            <div className="brix-card__head">
              <h3 className="brix-card__title">Add Campus Site</h3>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setAddSiteOpen(false)} aria-label="Close">
                <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={2} />
              </button>
            </div>
            <form
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
              onSubmit={(e) => {
                e.preventDefault();
                if (!newSite.name.trim()) return;
                const slug = `site-${Date.now()}`;
                setSitesList((prev) => [
                  {
                    id: slug,
                    name: newSite.name.trim(),
                    loc: newSite.loc.trim() || "Austin, TX · Phase 1",
                    stage: newSite.stage.trim() || "Site prep & earthwork",
                    pct: 12,
                    deliv: "1 delivery scheduled",
                    gates: "Gate A open",
                    pm: newSite.pm.trim() || "Brian Ragaza",
                    status: "on-track"
                  },
                  ...prev
                ]);
                setNewSite({ name: "", loc: "", stage: "Site prep & earthwork", pm: "Brian Ragaza" });
                setAddSiteOpen(false);
                notify(`Added ${newSite.name.trim()} to active portfolio`);
              }}
            >
              <div>
                <label className="brix-field-label" htmlFor="brixSiteName">Campus name</label>
                <input
                  id="brixSiteName"
                  type="text"
                  required
                  placeholder="e.g. Austin Hyperscale Hall 1"
                  value={newSite.name}
                  onChange={(e) => setNewSite({ ...newSite, name: e.target.value })}
                  style={{ width: "100%", minHeight: 40, padding: "0 14px", borderRadius: 12, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
                />
              </div>
              <div>
                <label className="brix-field-label" htmlFor="brixSiteLoc">Location &amp; phase</label>
                <input
                  id="brixSiteLoc"
                  type="text"
                  placeholder="e.g. Round Rock, TX · Phase 1"
                  value={newSite.loc}
                  onChange={(e) => setNewSite({ ...newSite, loc: e.target.value })}
                  style={{ width: "100%", minHeight: 40, padding: "0 14px", borderRadius: 12, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
                />
              </div>
              <div>
                <label className="brix-field-label" htmlFor="brixSitePm">Project Manager</label>
                <input
                  id="brixSitePm"
                  type="text"
                  value={newSite.pm}
                  onChange={(e) => setNewSite({ ...newSite, pm: e.target.value })}
                  style={{ width: "100%", minHeight: 40, padding: "0 14px", borderRadius: 12, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }}>
                <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setAddSiteOpen(false)}>Cancel</button>
                <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Add campus</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Global Command Palette (⌘K / Ctrl+K · Hick's Law & Doherty Threshold Instant Jump) */}
      <AnimatePresence>
      {cmdOpen && (
        <motion.div
          key="brix-cmd-backdrop"
          className="brix-drawer-backdrop"
          style={{ justifyContent: "center", alignItems: "flex-start", paddingTop: "12vh", paddingLeft: 16, paddingRight: 16 }}
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
          {...MODAL_BACKDROP_MOTION}
          onClick={(e) => {
            if (e.target === e.currentTarget) setCmdOpen(false);
          }}
        >
          <motion.div className="brix-card" style={{ maxWidth: 540, width: "100%", padding: 14, gap: 10 }} {...MODAL_PANEL_MOTION}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--brix-border)", paddingBottom: 10 }}>
              <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={2} />
              <input
                type="text"
                autoFocus
                placeholder="Jump to any module, package, or action..."
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                style={{ flex: 1, border: "none", background: "transparent", color: "var(--brix-ink)", font: "inherit", fontSize: 14, outline: "none" }}
              />
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setCmdOpen(false)}>Esc</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 320, overflowY: "auto" }}>
              {NAV_ITEMS.filter((n) => n.label.toLowerCase().includes(cmdQuery.trim().toLowerCase())).slice(0, 14).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className="brix-subnav__item"
                  onClick={() => {
                    setAiOpen(false);
                    setPage(n.id);
                    setCmdOpen(false);
                    setCmdQuery("");
                  }}
                >
                  <span>Go to {n.label}</span>
                  <span className="brix-prov">View</span>
                </button>
              ))}
              <button
                type="button"
                className="brix-subnav__item"
                onClick={() => {
                  setAiOpen(true);
                  setCmdOpen(false);
                  setCmdQuery("");
                }}
              >
                <span>Open Brix AI Assistant</span>
                <span className="brix-prov brix-prov--observed">AI</span>
              </button>
              <button
                type="button"
                className="brix-subnav__item"
                onClick={() => {
                  exportFilteredCsv();
                  setCmdOpen(false);
                }}
              >
                <span>Export Master P&amp;D Log to CSV</span>
                <span className="brix-prov">Action</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      <AnimatePresence>
      {toast && (
        <motion.div
          key="brix-toast"
          className="brix-toast"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={BRIX_SPRING.snappy}
        >
          {toast}
        </motion.div>
      )}
      </AnimatePresence>

      {/* Brix Studio iOS / Android Floating Liquid Glass Bottom Tab Bar (Mobile & Tablet) */}
      <nav className="brix-mobile-tabbar" aria-label="Mobile primary navigation">
        <button
          type="button"
          className={`brix-mobile-tab ${page === "home" ? "is-active" : ""}`}
          onClick={() => { setAiOpen(false); setPage("home"); }}
        >
          <HugeiconsIcon icon={Home01Icon} size={20} strokeWidth={1.8} />
          <span>Overview</span>
        </button>
        <button
          type="button"
          className={`brix-mobile-tab ${page === "sites" ? "is-active" : ""}`}
          onClick={() => { setAiOpen(false); setPage("sites"); }}
        >
          <HugeiconsIcon icon={Location01Icon} size={20} strokeWidth={1.8} />
          <span>Sites 3D</span>
        </button>
        <motion.button
          type="button"
          className={`brix-mobile-tab brix-mobile-tab--mascot ${aiOpen ? "is-active" : ""}`}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setAiOpen((v) => !v)}
          aria-label="Brix AI Assistant"
        >
          <motion.img
            src="./ai/bot-idle.svg"
            alt="Brix AI"
            className="brix-mobile-mascot__img"
            style={{ width: 48, height: 48, objectFit: "contain" }}
            animate={{ y: [0, -3, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.button>
        <button
          type="button"
          className={`brix-mobile-tab ${page === "supply-chain" ? "is-active" : ""}`}
          onClick={() => { setAiOpen(false); setPage("supply-chain"); }}
        >
          <HugeiconsIcon icon={Layers01Icon} size={20} strokeWidth={1.8} />
          <span>Supply</span>
        </button>
        <button
          type="button"
          className={`brix-mobile-tab ${profileOpen ? "is-active" : ""}`}
          onClick={() => setProfileOpen(true)}
        >
          <HugeiconsIcon icon={SlidersHorizontalIcon} size={20} strokeWidth={1.8} />
          <span>More</span>
        </button>
      </nav>
    </div>
    </MotionConfig>
  );
}
