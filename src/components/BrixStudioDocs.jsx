/* Brix Platform · Full-Fidelity Office Suite (Docs, Sheets Workbook, Slides Deck & Universal AEC File Vault)
 * Real Paper Ruler + Outline Docs · Real Name Box + fx Formula Bar + Multi-Sheet Grid · Real 16:9 Filmstrip Slides + Speaker Notes
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import FileTypeLogo from "./FileTypeLogo.jsx";
import {
  Add01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  Chart01Icon,
  Copy01Icon,
  Delete02Icon,
  File01Icon,
  PlayIcon,
  Share01Icon,
  SparklesIcon
} from "@hugeicons/core-free-icons";

const VAULT_KEY = "brix_studio_vault_v1";
const DOCS_KEY = "brix_office_docs_v2";
const SHEETS_KEY = "brix_office_sheets_v2";
const SLIDES_KEY = "brix_office_slides_v2";

const ACCEPTED_EXTENSIONS = [
  ".rvt", ".ifc", ".dwg", ".dxf", ".skp", ".3dm", ".pln",
  ".nwd", ".nwc", ".etabs", ".sap", ".std", ".las", ".laz", ".e57", ".rcp",
  ".shp", ".geojson", ".kml", ".xer", ".mpp",
  ".glb", ".gltf", ".obj", ".fbx", ".usdz", ".blend",
  ".fig", ".psd", ".ai", ".svg", ".pdf",
  ".mp4", ".mov", ".exr", ".png", ".jpg", ".jpeg", ".webp", ".wav",
  ".xlsx", ".xls", ".csv", ".docx", ".doc", ".pptx", ".ppt", ".md", ".txt", ".json", ".xml"
].join(",");

function classifyFile(fileName) {
  const ext = (fileName.split(".").pop() || "").toLowerCase();
  if (["rvt", "ifc", "dwg", "dxf", "skp", "3dm", "pln"].includes(ext)) return { branch: "Architecture & BIM", phase: "Design", badge: "BIM / CAD" };
  if (["etabs", "sap", "std", "nwd", "nwc"].includes(ext)) return { branch: "Structural & MEP", phase: "Design", badge: "Eng Model" };
  if (["shp", "geojson", "kml", "las", "laz", "e57", "rcp"].includes(ext)) return { branch: "Civil, Survey & LiDAR", phase: "Pre-Prod", badge: "GIS / Scan" };
  if (["xer", "mpp"].includes(ext)) return { branch: "Schedule & Controls", phase: "Prod", badge: "Schedule" };
  if (["glb", "gltf", "obj", "fbx", "usdz", "blend", "fig", "psd", "ai", "svg"].includes(ext)) return { branch: "Design & Pre-Prod", phase: "Pre-Prod", badge: "3D / Design" };
  if (["mp4", "mov", "exr", "png", "jpg", "jpeg", "webp", "wav"].includes(ext)) return { branch: "Post-Prod & Reality Capture", phase: "Post-Prod", badge: "Media" };
  if (["xlsx", "xls", "csv"].includes(ext)) return { branch: "Commercial & BoQ", phase: "Prod", badge: "Sheet" };
  return { branch: "Submittals & Specs", phase: "Prod", badge: ext.toUpperCase() || "FILE" };
}

function formatBytes(bytes) {
  if (!bytes || Number.isNaN(bytes)) return "-";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const INITIAL_VAULT_FILES = [
  { id: "vf-1", name: "DFW-11034-Hall3-Architectural-Rev14.ifc", size: 48200000, branch: "Architecture & BIM", phase: "Design", badge: "BIM / CAD", updated: "Today 09:12", preview: "IFC4 OpenBIM · 148 MW Dual-Hall Envelope · Level 1 & Level 2 Structural Grid" },
  { id: "vf-2", name: "DFW-Structural-Seismic-ZoneD.etabs", size: 19400000, branch: "Structural & MEP", phase: "Design", badge: "Eng Model", updated: "Today 08:45", preview: "IBC Seismic Design Category D braced steel frame analysis · Busway hanger loads" },
  { id: "vf-3", name: "Master-OFCI-Schedule-Baseline-v14.xer", size: 4120000, branch: "Schedule & Controls", phase: "Prod", badge: "Schedule", updated: "Yesterday", preview: "Chronos Schedule XER · 1,240 activities · Critical Path OFCI-EL-0001 (-15d float)" },
  { id: "vf-4", name: "GateB-Site-Grading-LiDAR-Scan.e57", size: 128000000, branch: "Civil, Survey & LiDAR", phase: "Pre-Prod", badge: "GIS / Scan", updated: "Yesterday", preview: "E57 Point Cloud · 4.2mm tolerance · 60t mobile crane pad elevation verified" },
  { id: "vf-5", name: "BX-200-ColdAisle-Lighting-Render.glb", size: 14600000, branch: "Design & Pre-Prod", phase: "Pre-Prod", badge: "3D / Design", updated: "2d ago", preview: "glTF 2.0 PBR Assembly · 120 kW/rack liquid-cooled containment visualization" },
  { id: "vf-6", name: "Hall4-Commissioning-Drone-Flythrough.mp4", size: 84500000, branch: "Post-Prod & Reality Capture", phase: "Post-Prod", badge: "Media", updated: "2d ago", preview: "4K 60fps post-production progress capture · Adiabatic chiller deck & substation" }
];

const INITIAL_DOCS = [
  {
    id: "doc-1",
    title: "DFW 11.034 · Executive Energization & Commissioning Brief",
    updated: "Saved just now",
    content: `# DFW 11.034 · Executive Energization Brief\n\n## 1. Critical Path Summary\n- OFCI-EL-0001 (3.0 MW MV Switchgear): VoltaGrid Log v14 reported a +15d copper busbar sub-tier delay. Mitigation via Irving Hub staging is active.\n- OFCI-LC-0003 (BX-200 Liquid Cooling CDU): 92% ready for Brix Commissioning L3 Functional Performance Testing at 68°F cold aisle.\n\n## 2. Architecture & Engineering Sign-Offs\n- [x] Structural PE stamp for Seismic Zone D busway anchorage\n- [x] Civil grading & Gate B crane pad compaction verified\n- [ ] Final CryoCore Systems PKG-204 Recommendation to Award ($210k under budget)\n\n## 3. Next Decisions Required\n1. Approve CryoCore PKG-204 award to recover 8 weeks of lead time.\n2. Shift Gate B concrete pour to Gate A (09:00 CST) to clear 60t mobile crane window.`
  },
  {
    id: "doc-2",
    title: "RFI-108 · Acoustic Attenuation & Seismic Anchorage Spec",
    updated: "Yesterday",
    content: `# RFI-108 · Mechanical & Structural Coordination\n\nCampus: IAD 08.112 Ashburn Critical Core\nDisciplines: Mechanical, Structural, Acoustics\n\n## Technical Query\nConfirm IBC Seismic Design Category D anchorage bolt spacing for Aether 2,200T centrifugal chillers on Roof Deck Zone B.\n\n## Engineer of Record Response\nApproved per Rev C structural detail S-402 with 1.25-inch ASTM F1554 Grade 55 anchor rods.`
  }
];

const INITIAL_WORKBOOK = [
  {
    id: "sh-1",
    name: "OFCI BoQ",
    cols: ["A", "B", "C", "D", "E", "F", "G"],
    rows: [
      ["Package Code", "Discipline", "Equipment Description", "Qty", "Unit ($k)", "Total ($k)", "Status"],
      ["OFCI-EL-0001", "Electrical", "3.0 MW MV Switchgear", "4", "1205", "=D2*E2", "Critical"],
      ["OFCI-LC-0003", "Liquid Cooling", "1.5 MW BX-200 CDU", "8", "410", "=D3*E3", "On Track"],
      ["OFCI-ME-0002", "Mechanical", "2,200T Adiabatic Chiller", "6", "685", "=D4*E4", "At Risk"],
      ["OFCI-EL-0004", "Electrical", "4000A Copper Busway", "14", "118", "=D5*E5", "On Track"],
      ["OFCI-GN-0008", "Power Gen", "3.25 MW Standby Gen", "6", "940", "=D6*E6", "On Track"],
      ["TOTAL", "", "Committed OFCI CapEx", "=SUM(D2:D6)", "=AVG(E2:E6)", "=SUM(F2:F6)", "Live"]
    ]
  },
  {
    id: "sh-2",
    name: "Cash Schedule",
    cols: ["A", "B", "C", "D", "E", "F", "G"],
    rows: [
      ["Milestone", "Campus", "Vendor", "Weight %", "PO ($k)", "Draw ($k)", "Quarter"],
      ["PO Deposit", "DFW 11.034", "VoltaGrid Power", "0.20", "4820", "=D2*E2", "Q4 2026"],
      ["Factory Test", "DFW 11.034", "CryoCore Systems", "0.35", "3280", "=D3*E3", "Q1 2027"],
      ["Site Delivery", "IAD 08.112", "Aether Thermal", "0.30", "4110", "=D4*E4", "Q1 2027"],
      ["L5 Energize", "CMH 05.019", "IronPeak Gen", "0.15", "5640", "=D5*E5", "Q2 2027"],
      ["PORTFOLIO", "", "Scheduled Draws", "=SUM(D2:D5)", "=SUM(E2:E5)", "=SUM(F2:F5)", "Active"]
    ]
  },
  {
    id: "sh-3",
    name: "Power Loads",
    cols: ["A", "B", "C", "D", "E", "F", "G"],
    rows: [
      ["Hall", "Racks", "kW / Rack", "IT Load (kW)", "PUE", "Total (kW)", "Cooling"],
      ["DFW Hall 1", "180", "80", "=B2*C2", "1.14", "=D2*E2", "Liquid"],
      ["DFW Hall 2", "220", "120", "=B3*C3", "1.12", "=D3*E3", "Direct Chip"],
      ["IAD Hall 1", "260", "100", "=B4*C4", "1.16", "=D4*E4", "Hybrid"],
      ["TOTAL", "=SUM(B2:B4)", "=AVG(C2:C4)", "=SUM(D2:D4)", "=AVG(E2:E4)", "=SUM(F2:F4)", "1.27 GW"]
    ]
  }
];

const INITIAL_SLIDES = [
  {
    id: "sl-1",
    kicker: "BRIX HYPERSCALE DELIVERY · Q4 2026",
    title: "1.27 GW Portfolio Readiness & OFCI Acceleration",
    subtitle: "Unified architecture, structural, MEP, supply chain, and commissioning control across 6 US campuses.",
    bullets: ["$5.35B committed OFCI capital · 94.2% on-schedule", "DFW 11.034 Phase 1 energization on track in 19 days", "CryoCore PKG-204 award saves $210k and 8 weeks of float"],
    notes: "Open with DFW 11.034 Hall 2 switchgear recovery plan and highlight 94.2% portfolio readiness.",
    layout: "bullets",
    theme: "obsidian"
  },
  {
    id: "sl-2",
    kicker: "ENGINEERING & BIM COORDINATION",
    title: "Zero-Clash MEP Busway & BX-200 Liquid Cooling",
    subtitle: "OpenBIM IFC4 + Brix Commissioning L1-L5 telemetry linked directly to vendor factory logs.",
    bullets: ["120 kW/rack cold aisle containment pressurized at 68°F", "Seismic Zone D structural bracing PE-stamped", "All 6 campuses live in interactive 3D WebGL Digital Twin"],
    notes: "Walk stakeholders through the 120 kW/rack CDU thermal test results and seismic Zone D clearance.",
    layout: "two-col",
    theme: "cobalt"
  },
  {
    id: "sl-3",
    kicker: "EXECUTIVE DECISIONS REQUIRED",
    title: "Three Actions to Lock Q4 Energization",
    subtitle: "Immediate approvals for commercial, logistics, and OEM recovery.",
    bullets: ["Sign PKG-204 Recommendation to Award (CryoCore 94/100)", "Reroute Gate B concrete pour to Gate A at 09:00 CST", "Approve VoltaGrid Log v14 Irving Hub busbar expediting"],
    notes: "Request executive sign-off on PKG-204 before Friday 17:00 EST.",
    layout: "bullets",
    theme: "light"
  }
];

function evalFormula(raw, rows, depth = 0) {
  const s = String(raw ?? "").trim();
  if (!s.startsWith("=") || depth > 5) return s;
  const expr = s.slice(1).toUpperCase().replace(/\s+/g, "");
  const getNum = (colCh, rowStr) => {
    const c = colCh.charCodeAt(0) - 65;
    const r = parseInt(rowStr, 10) - 1;
    const v = evalFormula(rows[r]?.[c], rows, depth + 1);
    return parseFloat(String(v).replace(/,/g, "")) || 0;
  };
  const bin = expr.match(/^([A-Z])(\d+)([*+\-/])([A-Z])(\d+)$/);
  if (bin) {
    const a = getNum(bin[1], bin[2]);
    const b = getNum(bin[4], bin[5]);
    const out = bin[3] === "*" ? a * b : bin[3] === "+" ? a + b : bin[3] === "-" ? a - b : b ? a / b : 0;
    return Number.isInteger(out) ? out.toLocaleString() : out.toFixed(2);
  }
  const agg = expr.match(/^(SUM|AVG|MAX|MIN)\(([A-Z])(\d+):([A-Z])(\d+)\)$/);
  if (agg) {
    const fn = agg[1];
    const c1 = agg[2].charCodeAt(0) - 65;
    const r1 = parseInt(agg[3], 10) - 1;
    const c2 = agg[4].charCodeAt(0) - 65;
    const r2 = parseInt(agg[5], 10) - 1;
    const vals = [];
    for (let r = r1; r <= r2; r += 1) {
      for (let c = c1; c <= c2; c += 1) {
        const v = evalFormula(rows[r]?.[c], rows, depth + 1);
        const n = parseFloat(String(v).replace(/,/g, ""));
        if (!Number.isNaN(n)) vals.push(n);
      }
    }
    if (!vals.length) return "0";
    let res = 0;
    if (fn === "SUM") res = vals.reduce((a, b) => a + b, 0);
    else if (fn === "AVG") res = vals.reduce((a, b) => a + b, 0) / vals.length;
    else if (fn === "MAX") res = Math.max(...vals);
    else res = Math.min(...vals);
    return Number.isInteger(res) ? res.toLocaleString() : res.toFixed(2);
  }
  return s;
}

function StudioAppLogo({ app = "docs", size = 24 }) {
  if (app === "docs") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
        <rect x="1" y="1" width="30" height="30" rx="8" fill="#296ef1" />
        <path d="M10 8h8l4 4v12a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z" fill="#ffffff" fillOpacity="0.96" />
        <path d="M18 8v4h4" fill="#93c5fd" />
        <rect x="11" y="15" width="10" height="1.8" rx="0.9" fill="#296ef1" />
        <rect x="11" y="18.6" width="10" height="1.8" rx="0.9" fill="#296ef1" />
        <rect x="11" y="22.2" width="6.5" height="1.8" rx="0.9" fill="#60a5fa" />
      </svg>
    );
  }
  if (app === "sheets") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
        <rect x="1" y="1" width="30" height="30" rx="8" fill="#00a859" />
        <rect x="7" y="8" width="18" height="16" rx="2.5" fill="#ffffff" fillOpacity="0.96" />
        <rect x="7" y="8" width="18" height="4.5" rx="2" fill="#86efac" />
        <line x1="7" y1="16" x2="25" y2="16" stroke="#00a859" strokeWidth="1.5" />
        <line x1="7" y1="20" x2="25" y2="20" stroke="#00a859" strokeWidth="1.5" />
        <line x1="14" y1="12.5" x2="14" y2="24" stroke="#00a859" strokeWidth="1.5" />
      </svg>
    );
  }
  if (app === "slides") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
        <rect x="1" y="1" width="30" height="30" rx="8" fill="#f59e0b" />
        <rect x="6.5" y="9" width="19" height="14" rx="2.5" fill="#ffffff" fillOpacity="0.96" />
        <polygon points="14,12.5 20,16 14,19.5" fill="#f59e0b" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#4f46e5" />
      <path d="M16 6.8 24 10v6.2c0 4.6-3.3 7.9-8 9.2-4.7-1.3-8-4.6-8-9.2V10l8-3.2Z" fill="#ffffff" fillOpacity="0.96" />
      <circle cx="16" cy="15.8" r="3.4" fill="none" stroke="#4f46e5" strokeWidth="1.8" />
      <circle cx="16" cy="15.8" r="1.2" fill="#296ef1" />
    </svg>
  );
}

function OfficeMenuBar({ menus, openMenu, setOpenMenu, extra }) {
  return (
    <div className="brix-office-menus" role="menubar">
      {menus.map((menu) => {
        const isOpen = openMenu === menu.label;
        return (
          <div key={menu.label} className="brix-office-menu-wrap">
            <button
              type="button"
              role="menuitem"
              aria-haspopup="menu"
              aria-expanded={isOpen}
              className={`brix-office-menu-btn ${isOpen ? "is-open" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenu(isOpen ? null : menu.label);
              }}
              onMouseEnter={() => {
                if (openMenu && openMenu !== menu.label) setOpenMenu(menu.label);
              }}
            >
              {menu.label}
            </button>
            {isOpen && (
              <div className="brix-office-dropdown" role="menu" onClick={(e) => e.stopPropagation()}>
                {menu.items.map((item, idx) =>
                  item.divider ? (
                    <div key={`div-${idx}`} className="brix-office-dropdown__div" />
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      disabled={item.disabled}
                      className={`brix-office-dropdown__item ${item.danger ? "is-danger" : ""}`}
                      onClick={() => {
                        setOpenMenu(null);
                        item.onClick?.();
                      }}
                    >
                      <span>{item.label}</span>
                      {item.shortcut && <kbd className="brix-office-dropdown__kbd">{item.shortcut}</kbd>}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        );
      })}
      {extra}
    </div>
  );
}

export default function BrixStudioDocs({ onNotify, onDownload, onAskAi }) {
  const [tab, setTab] = useState("docs"); // "docs" | "sheets" | "slides" | "vault"

  // 1. DOCS STATE
  const [docs, setDocs] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(DOCS_KEY) || "null");
      if (Array.isArray(raw) && raw.length) return raw;
    } catch { }
    return INITIAL_DOCS;
  });
  const [activeDocId, setActiveDocId] = useState("doc-1");
  const [docFontSize, setDocFontSize] = useState(14);
  const [docAlign, setDocAlign] = useState("left");
  const [docZoom, setDocZoom] = useState(100);
  const [docPreviewMode, setDocPreviewMode] = useState(false);
  const [sheetTitle, setSheetTitle] = useState("DFW 11.034 · Enterprise OFCI & Cost Workbook");
  const [deckTitle, setDeckTitle] = useState("Q4 2026 Hyperscale Executive Deck");
  const docTextareaRef = useRef(null);

  // 2. SHEETS (EXCEL) STATE
  const [workbook, setWorkbook] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(SHEETS_KEY) || "null");
      if (Array.isArray(raw) && raw.length && Array.isArray(raw[0]?.rows)) return raw;
    } catch { }
    return INITIAL_WORKBOOK;
  });
  const [activeSheetId, setActiveSheetId] = useState("sh-1");
  const [selCell, setSelCell] = useState({ r: 1, c: 5 }); // F2 default
  const [cellBold, setCellBold] = useState({});
  const [cellAlign, setCellAlign] = useState({});

  // 3. SLIDES STATE
  const [slides, setSlides] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(SLIDES_KEY) || "null");
      if (Array.isArray(raw) && raw.length) return raw;
    } catch { }
    return INITIAL_SLIDES;
  });
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [presenting, setPresenting] = useState(false);

  // 4. VAULT STATE
  const [vaultFiles, setVaultFiles] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(VAULT_KEY) || "null");
      if (Array.isArray(raw)) return raw;
    } catch { }
    return INITIAL_VAULT_FILES;
  });
  const [branchFilter, setBranchFilter] = useState("All");
  const [vaultQuery, setVaultQuery] = useState("");
  const [selectedVaultId, setSelectedVaultId] = useState(null);
  const [docQuery, setDocQuery] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const [findOpen, setFindOpen] = useState(false);
  const [findText, setFindText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const docImportRef = useRef(null);
  const sheetImportRef = useRef(null);
  const slidesImportRef = useRef(null);

  useEffect(() => {
    if (!openMenu) return;
    const close = () => setOpenMenu(null);
    const onKey = (e) => { if (e.key === "Escape") setOpenMenu(null); };
    window.addEventListener("click", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  useEffect(() => { try { localStorage.setItem(DOCS_KEY, JSON.stringify(docs)); } catch { } }, [docs]);
  useEffect(() => { try { localStorage.setItem(SHEETS_KEY, JSON.stringify(workbook)); } catch { } }, [workbook]);
  useEffect(() => { try { localStorage.setItem(SLIDES_KEY, JSON.stringify(slides)); } catch { } }, [slides]);
  useEffect(() => { try { localStorage.setItem(VAULT_KEY, JSON.stringify(vaultFiles)); } catch { } }, [vaultFiles]);

  useEffect(() => {
    if (!presenting) return;
    const onKey = (e) => {
      if (e.key === "Escape") setPresenting(false);
      if (e.key === "ArrowRight" || e.key === " ") setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1));
      if (e.key === "ArrowLeft") setActiveSlideIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [presenting, slides.length]);

  const activeDoc = docs.find((d) => d.id === activeDocId) || docs[0];
  const docOutline = useMemo(
    () => (activeDoc?.content || "").split("\n").filter((l) => l.startsWith("#")).map((l) => ({ level: l.startsWith("##") ? 2 : 1, text: l.replace(/^#+\s*/, "") })),
    [activeDoc]
  );
  const docWordCount = useMemo(() => (activeDoc?.content || "").trim().split(/\s+/).filter(Boolean).length, [activeDoc]);

  const activeSheet = workbook.find((s) => s.id === activeSheetId) || workbook[0];
  const activeCellRef = `${activeSheet.cols[selCell.c] || "A"}${selCell.r + 1}`;
  const activeCellRaw = activeSheet.rows[selCell.r]?.[selCell.c] ?? "";

  const sheetSummary = useMemo(() => {
    const nums = [];
    activeSheet.rows.slice(1).forEach((row) => {
      const val = parseFloat(String(evalFormula(row[5], activeSheet.rows)).replace(/,/g, ""));
      if (!Number.isNaN(val)) nums.push(val);
    });
    const sum = nums.reduce((a, b) => a + b, 0);
    return { count: nums.length, sum: sum.toLocaleString(), avg: nums.length ? Math.round(sum / nums.length).toLocaleString() : "0" };
  }, [activeSheet]);

  const activeSlide = slides[activeSlideIdx] || slides[0];

  function updateDoc(patch) {
    setDocs((prev) => prev.map((d) => (d.id === activeDoc.id ? { ...d, ...patch, updated: "Saved just now" } : d)));
  }

  function insertDocSnippet(snippet) {
    const next = `${activeDoc.content}\n${snippet}`;
    updateDoc({ content: next });
    docTextareaRef.current?.focus();
  }

  function updateSheetCell(r, c, value) {
    setWorkbook((prev) =>
      prev.map((sh) => {
        if (sh.id !== activeSheet.id) return sh;
        const rows = sh.rows.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? value : cell)) : row));
        return { ...sh, rows };
      })
    );
  }

  function addSheetRow() {
    setWorkbook((prev) =>
      prev.map((sh) => (sh.id === activeSheet.id ? { ...sh, rows: [...sh.rows, sh.cols.map(() => "")] } : sh))
    );
  }

  function addSheetColumn() {
    setWorkbook((prev) =>
      prev.map((sh) => {
        if (sh.id !== activeSheet.id) return sh;
        const nextCol = String.fromCharCode(65 + sh.cols.length);
        return { ...sh, cols: [...sh.cols, nextCol], rows: sh.rows.map((r, ri) => [...r, ri === 0 ? `Col ${nextCol}` : ""]) };
      })
    );
  }

  function addWorkbookSheet() {
    const n = workbook.length + 1;
    const created = {
      id: `sh-${Date.now()}`,
      name: `Sheet ${n}`,
      cols: ["A", "B", "C", "D", "E", "F"],
      rows: [
        ["Item", "Category", "Owner", "Qty", "Rate", "Total"],
        ["", "", "", "1", "0", "=D2*E2"],
        ["", "", "", "1", "0", "=D3*E3"],
        ["", "", "", "1", "0", "=D4*E4"]
      ]
    };
    setWorkbook((prev) => [...prev, created]);
    setActiveSheetId(created.id);
    setSelCell({ r: 1, c: 0 });
  }

  function exportSheetCsv() {
    const csv = activeSheet.rows.map((r) => r.map((c) => `"${String(evalFormula(c, activeSheet.rows)).replace(/"/g, '""')}"`).join(",")).join("\n");
    onDownload?.(`${activeSheet.name.toLowerCase().replace(/\s+/g, "-")}.csv`, csv, "text/csv;charset=utf-8");
    onNotify?.(`Exported ${activeSheet.name}.csv`);
  }

  function updateSlide(patch) {
    setSlides((prev) => prev.map((sl, i) => (i === activeSlideIdx ? { ...sl, ...patch } : sl)));
  }

  function exportSlidesHtml() {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${deckTitle}</title><style>body{font-family:Inter,sans-serif;background:#0b0c10;color:#fff;margin:0;padding:32px}section{max-width:960px;margin:0 auto 28px;padding:48px;border-radius:20px;background:#14161f}h1{font-size:36px;margin:8px 0}ul{line-height:1.8;font-size:18px}</style></head><body>${slides.map((s) => `<section><small>${s.kicker}</small><h1>${s.title}</h1><p>${s.subtitle}</p><ul>${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul></section>`).join("")}</body></html>`;
    onDownload?.("brix-executive-deck.html", html, "text/html;charset=utf-8");
    onNotify?.("Exported presentation deck (.html)");
  }

  function exportSlidesJson() {
    onDownload?.("brix-executive-deck.json", JSON.stringify({ title: deckTitle, slides }, null, 2), "application/json;charset=utf-8");
    onNotify?.("Exported presentation deck (.json)");
  }

  function handleImportDoc(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const title = file.name.replace(/\.[^.]+$/, "");
      const created = { id: `doc-${Date.now()}`, title, updated: "Imported just now", content: text };
      setDocs((prev) => [created, ...prev]);
      setActiveDocId(created.id);
      onNotify?.(`Imported "${file.name}" into Brix Docs`);
    };
    reader.readAsText(file);
  }

  function parseCsvRows(rawText) {
    const lines = rawText.replace(/\r\n/g, "\n").split("\n").filter((l) => l.trim().length > 0);
    return lines.map((line) => {
      const cells = [];
      let cur = "";
      let inQuotes = false;
      for (let i = 0; i < line.length; i += 1) {
        const ch = line[i];
        if (ch === '"' && line[i + 1] === '"') { cur += '"'; i += 1; }
        else if (ch === '"') inQuotes = !inQuotes;
        else if ((ch === "," || ch === "\t") && !inQuotes) { cells.push(cur.trim()); cur = ""; }
        else cur += ch;
      }
      cells.push(cur.trim());
      return cells;
    });
  }

  function handleImportSheet(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      let rows = [];
      if (file.name.toLowerCase().endsWith(".json")) {
        try {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed) && parsed.length && typeof parsed[0] === "object") {
            const keys = Object.keys(parsed[0]);
            rows = [keys, ...parsed.map((obj) => keys.map((k) => String(obj[k] ?? "")))];
          }
        } catch { }
      }
      if (!rows.length) rows = parseCsvRows(text);
      if (!rows.length) return;
      const maxCols = Math.max(4, ...rows.map((r) => r.length));
      const cols = Array.from({ length: maxCols }, (_, i) => String.fromCharCode(65 + (i % 26)));
      const normalized = rows.map((r) => Array.from({ length: maxCols }, (_, i) => r[i] ?? ""));
      const created = { id: `sh-${Date.now()}`, name: file.name.replace(/\.[^.]+$/, "").slice(0, 22), cols, rows: normalized };
      setWorkbook((prev) => [...prev, created]);
      setActiveSheetId(created.id);
      setSelCell({ r: 0, c: 0 });
      onNotify?.(`Imported "${file.name}" (${normalized.length} rows) into Brix Sheets`);
    };
    reader.readAsText(file);
  }

  function handleImportSlides(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      let imported = [];
      if (file.name.toLowerCase().endsWith(".json")) {
        try {
          const parsed = JSON.parse(text);
          const arr = Array.isArray(parsed) ? parsed : parsed?.slides;
          if (Array.isArray(arr) && arr.length) {
            imported = arr.map((s, idx) => ({
              id: `sl-imp-${Date.now()}-${idx}`,
              kicker: s.kicker || `SLIDE ${idx + 1}`,
              title: s.title || "Imported Slide",
              subtitle: s.subtitle || "",
              bullets: Array.isArray(s.bullets) ? s.bullets : [],
              notes: s.notes || "",
              layout: "bullets",
              theme: ["obsidian", "cobalt", "light"].includes(s.theme) ? s.theme : "obsidian"
            }));
          }
        } catch { }
      }
      if (!imported.length) {
        const sections = text.split(/^#{1,2}\s+/m).filter((s) => s.trim());
        imported = sections.map((sec, idx) => {
          const lines = sec.split("\n").map((l) => l.trim()).filter(Boolean);
          return {
            id: `sl-imp-${Date.now()}-${idx}`,
            kicker: `IMPORTED · ${idx + 1}`,
            title: lines[0] || `Slide ${idx + 1}`,
            subtitle: lines[1]?.startsWith("-") ? "" : (lines[1] || ""),
            bullets: lines.filter((l) => l.startsWith("-")).map((l) => l.replace(/^-\s*/, "")),
            notes: "",
            layout: "bullets",
            theme: idx % 2 === 0 ? "obsidian" : "cobalt"
          };
        });
      }
      if (!imported.length) return;
      setSlides(imported);
      setActiveSlideIdx(0);
      setDeckTitle(file.name.replace(/\.[^.]+$/, ""));
      onNotify?.(`Imported ${imported.length} slides from "${file.name}"`);
    };
    reader.readAsText(file);
  }

  function ingestFiles(fileList) {
    const arr = Array.from(fileList || []);
    if (!arr.length) return;
    const mapped = arr.map((f, idx) => {
      const cls = classifyFile(f.name);
      return { id: `vf-${Date.now()}-${idx}`, name: f.name, size: f.size, branch: cls.branch, phase: cls.phase, badge: cls.badge, rev: 1, updated: "Just now", preview: `${cls.branch} · ${cls.phase} deliverable` };
    });
    setVaultFiles((prev) => [...mapped, ...prev]);
    if (mapped[0]) setSelectedVaultId(mapped[0].id);
    onNotify?.(`Imported ${mapped.length} file${mapped.length > 1 ? "s" : ""} into Vault`);
  }

  function updateVaultFile(id, patch) {
    setVaultFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch, updated: "Just now" } : f)));
  }

  function deleteVaultFile(id) {
    const target = vaultFiles.find((f) => f.id === id);
    setVaultFiles((prev) => prev.filter((f) => f.id !== id));
    if (selectedVaultId === id) setSelectedVaultId(null);
    if (target) onNotify?.(`Removed ${target.name} from Vault`);
  }

  function exportVaultManifestCsv() {
    const header = "Filename,Branch,Phase,Revision,Size,Updated";
    const rows = visibleVault.map((f) =>
      [f.name, f.branch, f.phase || "Delivery", `Rev ${f.rev || 1}`, formatBytes(f.size), f.updated]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    onDownload?.("brix-vault-transmittal-manifest.csv", [header, ...rows].join("\n"), "text/csv;charset=utf-8");
    onNotify?.(`Exported Vault manifest (${visibleVault.length} deliverables)`);
  }

  const branches = ["All", "Architecture & BIM", "Structural & MEP", "Civil, Survey & LiDAR", "Schedule & Controls", "Design & Pre-Prod", "Post-Prod & Reality Capture", "Commercial & BoQ"];
  const visibleVault = vaultFiles.filter((f) => {
    const matchBranch = branchFilter === "All" || f.branch === branchFilter;
    const q = vaultQuery.trim().toLowerCase();
    const matchQuery = !q || f.name.toLowerCase().includes(q) || f.branch.toLowerCase().includes(q) || (f.preview || "").toLowerCase().includes(q);
    return matchBranch && matchQuery;
  });
  const selectedVaultFile = vaultFiles.find((f) => f.id === selectedVaultId) || null;
  const visibleDocs = docs.filter((d) => !docQuery.trim() || d.title.toLowerCase().includes(docQuery.trim().toLowerCase()));

  return (
    <section className="brix-section-stack">
      {/* Suite App Switcher Bar with Branded Brix App Logos */}
      <div className="brix-office-switcher">
        <div className="brix-board-tabs" role="tablist">
          {[
            { id: "docs", label: "Brix Docs" },
            { id: "sheets", label: "Brix Sheets" },
            { id: "slides", label: "Brix Slides" },
            { id: "vault", label: `Brix Vault (${vaultFiles.length})` }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`brix-board-tab ${tab === t.id ? "is-active" : ""}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 7 }}
              onClick={() => setTab(t.id)}
            >
              <StudioAppLogo app={t.id} size={18} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="brix-btn brix-btn--ghost brix-btn--sm"
          onClick={() => onAskAi?.(`Help review and polish my active ${tab} document in Brix Studio.`)}
        >
          <HugeiconsIcon icon={SparklesIcon} size={13} /> Ask AI
        </button>
      </div>

      {/* ===================== 1. BRIX DOCS (EXACT WORD / DOCS UI) ===================== */}
      {tab === "docs" && (
        <div className="brix-office-shell">
          {/* App Top Bar: Doc Icon + Editable Title + Menu Bar + Share */}
          <div className="brix-office-menubar">
            <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
              <StudioAppLogo app="docs" size={34} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <input
                  type="text"
                  className="brix-office-doc-title"
                  value={activeDoc.title}
                  onChange={(e) => updateDoc({ title: e.target.value })}
                />
                <OfficeMenuBar
                  openMenu={openMenu}
                  setOpenMenu={setOpenMenu}
                  extra={<span className="brix-office-saved">{activeDoc.updated}</span>}
                  menus={[
                    {
                      label: "File",
                      items: [
                        {
                          label: "New Document",
                          shortcut: "⌘N",
                          onClick: () => {
                            const created = { id: `doc-${Date.now()}`, title: `Untitled Document ${docs.length + 1}`, updated: "Just now", content: "# Untitled Document\n\nStart writing..." };
                            setDocs((p) => [created, ...p]);
                            setActiveDocId(created.id);
                          }
                        },
                        { label: "Import (.md, .txt, .html)", onClick: () => docImportRef.current?.click() },
                        {
                          label: "Make a Copy",
                          onClick: () => {
                            const copy = { ...activeDoc, id: `doc-${Date.now()}`, title: `${activeDoc.title} (Copy)`, updated: "Just now" };
                            setDocs((p) => [copy, ...p]);
                            setActiveDocId(copy.id);
                            onNotify?.("Duplicated active document");
                          }
                        },
                        { divider: true },
                        {
                          label: "Export Markdown (.md)",
                          onClick: () => {
                            onDownload?.(`${activeDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`, activeDoc.content, "text/markdown");
                            onNotify?.("Exported document (.md)");
                          }
                        },
                        {
                          label: "Export Word (.doc)",
                          onClick: () => {
                            const docHtml = `<!doctype html><html><head><meta charset="utf-8"><title>${activeDoc.title}</title></head><body style="font-family:Inter,Arial,sans-serif;line-height:1.6;padding:32px;white-space:pre-wrap;">${activeDoc.content.replace(/</g, "&lt;")}</body></html>`;
                            onDownload?.(`${activeDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.doc`, docHtml, "application/msword");
                            onNotify?.("Exported Word-compatible document (.doc)");
                          }
                        },
                        { label: "Print / Save as PDF", shortcut: "⌘P", onClick: () => window.print?.() },
                        { divider: true },
                        {
                          label: "Delete Document",
                          danger: true,
                          disabled: docs.length <= 1,
                          onClick: () => {
                            const remaining = docs.filter((x) => x.id !== activeDoc.id);
                            if (!remaining.length) return;
                            setDocs(remaining);
                            setActiveDocId(remaining[0].id);
                            onNotify?.(`Deleted "${activeDoc.title}"`);
                          }
                        }
                      ]
                    },
                    {
                      label: "Edit",
                      items: [
                        {
                          label: "Copy Full Document",
                          shortcut: "⌘C",
                          onClick: () => {
                            navigator.clipboard?.writeText(activeDoc.content).catch(() => {});
                            onNotify?.("Copied document text to clipboard");
                          }
                        },
                        {
                          label: "Select All Text",
                          shortcut: "⌘A",
                          onClick: () => {
                            setDocPreviewMode(false);
                            docTextareaRef.current?.focus();
                            docTextareaRef.current?.select();
                          }
                        },
                        { label: "Find & Replace...", shortcut: "⌘H", onClick: () => setFindOpen(true) },
                        { divider: true },
                        {
                          label: "Clear Document Body",
                          danger: true,
                          onClick: () => {
                            updateDoc({ content: `# ${activeDoc.title}\n\n` });
                            onNotify?.("Cleared document body");
                          }
                        }
                      ]
                    },
                    {
                      label: "View",
                      items: [
                        { label: docPreviewMode ? "Switch to Edit Mode" : "Switch to Preview Mode", onClick: () => setDocPreviewMode((v) => !v) },
                        { divider: true },
                        { label: "Zoom 85%", onClick: () => setDocZoom(85) },
                        { label: "Zoom 100% (Default)", onClick: () => setDocZoom(100) },
                        { label: "Zoom 115%", onClick: () => setDocZoom(115) }
                      ]
                    },
                    {
                      label: "Insert",
                      items: [
                        { label: "Section Heading (H2)", onClick: () => insertDocSnippet("## New Section Heading") },
                        { label: "Bullet List Item", onClick: () => insertDocSnippet("- Action item") },
                        { label: "Interactive Checklist", onClick: () => insertDocSnippet("- [ ] Sign-off task") },
                        { label: "Milestone Table", onClick: () => insertDocSnippet("| Package | Lead Time | Gate Status |\n| --- | --- | --- |\n| 15kV Switchgear | 18 wks | Verified |") },
                        { label: "Horizontal Divider", onClick: () => insertDocSnippet("---") },
                        { label: "Approval Signature Block", onClick: () => insertDocSnippet(`**Approved By:** Brian Jess Ragaza · **Date:** ${new Date().toISOString().slice(0, 10)}`) }
                      ]
                    },
                    {
                      label: "Format",
                      items: [
                        { label: "Bold", shortcut: "⌘B", onClick: () => insertDocSnippet("**Bold text**") },
                        { label: "Italic", shortcut: "⌘I", onClick: () => insertDocSnippet("_Italic text_") },
                        { divider: true },
                        { label: "Increase Font Size", onClick: () => setDocFontSize((s) => Math.min(24, s + 1)) },
                        { label: "Decrease Font Size", onClick: () => setDocFontSize((s) => Math.max(11, s - 1)) },
                        { divider: true },
                        { label: "Align Left", onClick: () => setDocAlign("left") },
                        { label: "Align Center", onClick: () => setDocAlign("center") }
                      ]
                    },
                    {
                      label: "Tools",
                      items: [
                        {
                          label: "Word & Character Count",
                          onClick: () => onNotify?.(`${docWordCount} words · ${activeDoc.content.length} chars · ~${Math.max(1, Math.ceil(docWordCount / 220))} min read`)
                        },
                        { label: "Find & Replace...", onClick: () => setFindOpen(true) },
                        { divider: true },
                        { label: "Ask Brix AI to Polish Doc", onClick: () => onAskAi?.(`Review and tighten executive memo "${activeDoc.title}"`) }
                      ]
                    }
                  ]}
                />
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input ref={docImportRef} type="file" accept=".md,.txt,.html,.json" hidden onChange={(e) => { handleImportDoc(e.target.files?.[0]); e.target.value = ""; }} />
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => docImportRef.current?.click()}>
                Import
              </button>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => {
                  window.print?.();
                  onNotify?.("Opened print / PDF export dialog");
                }}
              >
                Print / PDF
              </button>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => {
                  onDownload?.(`${activeDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`, activeDoc.content, "text/markdown");
                  onNotify?.("Exported document (.md)");
                }}
              >
                Export .MD
              </button>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => {
                  const docHtml = `<!doctype html><html><head><meta charset="utf-8"><title>${activeDoc.title}</title></head><body style="font-family:Inter,Arial,sans-serif;line-height:1.6;padding:32px;white-space:pre-wrap;">${activeDoc.content.replace(/</g, "&lt;")}</body></html>`;
                  onDownload?.(`${activeDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.doc`, docHtml, "application/msword");
                  onNotify?.("Exported Word-compatible document (.doc)");
                }}
              >
                Export .DOC
              </button>
              <button
                type="button"
                className="brix-btn brix-btn--primary brix-btn--sm"
                onClick={() => {
                  const shareUrl = `https://ragazabrian.github.io/Brix/?doc=${encodeURIComponent(activeDoc.id)}`;
                  navigator.clipboard?.writeText(shareUrl).catch(() => { });
                  onNotify?.(`Copied share link for ${activeDoc.title}`);
                }}
              >
                <HugeiconsIcon icon={Share01Icon} size={13} /> Share
              </button>
            </div>
          </div>

          {/* Formatting Ribbon Toolbar */}
          <div className="brix-office-ribbon">
            <select className="brix-office-rib-select" value={docZoom} onChange={(e) => setDocZoom(Number(e.target.value))} aria-label="Zoom">
              <option value={85}>85%</option>
              <option value={100}>100%</option>
              <option value={115}>115%</option>
            </select>
            <button type="button" className="brix-office-rib-btn" onClick={() => insertDocSnippet("## New Section Heading")}>H2</button>
            <button type="button" className="brix-office-rib-btn" onClick={() => setDocFontSize((s) => Math.max(11, s - 1))}>A−</button>
            <span className="tabular" style={{ fontSize: 12, minWidth: 22, textAlign: "center" }}>{docFontSize}</span>
            <button type="button" className="brix-office-rib-btn" onClick={() => setDocFontSize((s) => Math.min(24, s + 1))}>A+</button>
            <button type="button" className="brix-office-rib-btn" onClick={() => insertDocSnippet("**Bold text**")} title="Bold">B</button>
            <button type="button" className="brix-office-rib-btn" onClick={() => insertDocSnippet("_Italic text_")} style={{ fontStyle: "italic" }} title="Italic">I</button>
            <button type="button" className="brix-office-rib-btn" onClick={() => setDocAlign("left")} style={{ color: docAlign === "left" ? "#296ef1" : undefined }}>≡</button>
            <button type="button" className="brix-office-rib-btn" onClick={() => setDocAlign("center")} style={{ color: docAlign === "center" ? "#296ef1" : undefined }}>☰</button>
            <button type="button" className="brix-office-rib-btn" onClick={() => insertDocSnippet("- Action item")}>• List</button>
            <button type="button" className="brix-office-rib-btn" onClick={() => insertDocSnippet("- [ ] Sign-off task")}>☑ Check</button>
            <button type="button" className="brix-office-rib-btn" onClick={() => insertDocSnippet("| Item | Owner | Status |\n| --- | --- | --- |\n| Switchgear | M. Reyes | Active |")}>⊞ Table</button>
            <button
              type="button"
              className={`brix-office-rib-btn ${docPreviewMode ? "is-active" : ""}`}
              style={{ marginLeft: "auto" }}
              onClick={() => setDocPreviewMode((v) => !v)}
            >
              {docPreviewMode ? "Edit Mode" : "Preview"}
            </button>
          </div>

          {/* Inline Find & Replace Bar (Opened via Edit -> Find & Replace) */}
          {findOpen && (
            <div className="brix-office-ribbon" style={{ borderRadius: 14, justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", flex: 1 }}>
                <input
                  type="text"
                  value={findText}
                  onChange={(e) => setFindText(e.target.value)}
                  placeholder="Find..."
                  style={{ height: 28, padding: "0 10px", borderRadius: 8, border: 0, background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                />
                <input
                  type="text"
                  value={replaceText}
                  onChange={(e) => setReplaceText(e.target.value)}
                  placeholder="Replace with..."
                  style={{ height: 28, padding: "0 10px", borderRadius: 8, border: 0, background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                />
                <button
                  type="button"
                  className="brix-btn brix-btn--primary brix-btn--sm"
                  onClick={() => {
                    if (!findText) return;
                    const count = activeDoc.content.split(findText).length - 1;
                    if (!count) { onNotify?.(`No matches for "${findText}"`); return; }
                    updateDoc({ content: activeDoc.content.split(findText).join(replaceText) });
                    onNotify?.(`Replaced ${count} occurrence${count > 1 ? "s" : ""} of "${findText}"`);
                  }}
                >
                  Replace All
                </button>
              </div>
              <button type="button" className="brix-office-rib-btn" onClick={() => setFindOpen(false)} aria-label="Close Find & Replace">
                <HugeiconsIcon icon={Cancel01Icon} size={12} />
              </button>
            </div>
          )}

          {/* Horizontal Inch Ruler */}
          <div className="brix-docs-ruler" aria-hidden="true">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>

          {/* 2-Pane Docs Workspace: Left Outline + Centered Paper Page */}
          <div className="brix-docs-body">
            <aside className="brix-docs-outline">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 11.5, color: "var(--brix-muted)", fontWeight: 500 }}>Documents</span>
                <button
                  type="button"
                  className="brix-office-rib-btn"
                  onClick={() => {
                    const created = { id: `doc-${Date.now()}`, title: `Untitled Document ${docs.length + 1}`, updated: "Just now", content: "# Untitled Document\n\nStart writing..." };
                    setDocs((p) => [created, ...p]);
                    setActiveDocId(created.id);
                  }}
                  title="New Document"
                >
                  <HugeiconsIcon icon={Add01Icon} size={13} />
                </button>
              </div>
              <input
                type="search"
                value={docQuery}
                onChange={(e) => setDocQuery(e.target.value)}
                placeholder="Filter docs..."
                aria-label="Filter documents"
                style={{ width: "100%", height: 30, padding: "0 10px", borderRadius: 10, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12, marginTop: 6, marginBottom: 4 }}
              />
              {visibleDocs.map((d) => (
                <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <button
                    type="button"
                    className={`brix-docs-nav-item ${d.id === activeDoc.id ? "is-active" : ""}`}
                    style={{ flex: 1 }}
                    onClick={() => setActiveDocId(d.id)}
                  >
                    {d.title}
                  </button>
                  {docs.length > 1 && (
                    <button
                      type="button"
                      className="brix-office-rib-btn"
                      style={{ width: 24, height: 24, padding: 0 }}
                      title={`Delete ${d.title}`}
                      aria-label={`Delete ${d.title}`}
                      onClick={() => {
                        const remaining = docs.filter((x) => x.id !== d.id);
                        setDocs(remaining);
                        if (activeDocId === d.id && remaining[0]) setActiveDocId(remaining[0].id);
                        onNotify?.(`Deleted "${d.title}"`);
                      }}
                    >
                      <HugeiconsIcon icon={Cancel01Icon} size={11} />
                    </button>
                  )}
                </div>
              ))}
              <div style={{ fontSize: 11.5, color: "var(--brix-muted)", fontWeight: 500, marginTop: 12 }}>Outline</div>
              {docOutline.map((h, i) => (
                <button
                  key={i}
                  type="button"
                  className="brix-docs-outline-item"
                  style={{ paddingLeft: h.level === 2 ? 12 : 4, border: 0, background: "transparent", textAlign: "left", width: "100%", cursor: "pointer", font: "inherit", color: "inherit" }}
                  onClick={() => {
                    setDocPreviewMode(false);
                    const el = docTextareaRef.current;
                    if (!el) return;
                    const idx = activeDoc.content.indexOf(h.text);
                    if (idx >= 0) {
                      el.focus();
                      el.setSelectionRange(idx, idx + h.text.length);
                    }
                  }}
                >
                  {h.text}
                </button>
              ))}
            </aside>

            <div className="brix-docs-desk">
              <div className="brix-docs-paper" style={{ transform: `scale(${docZoom / 100})`, transformOrigin: "top center" }}>
                {docPreviewMode ? (
                  <div style={{ fontSize: docFontSize, textAlign: docAlign, lineHeight: 1.7, display: "flex", flexDirection: "column", gap: 8 }}>
                    {(activeDoc.content || "").split("\n").map((line, li) => {
                      if (line.startsWith("# ")) return <h1 key={li} style={{ margin: "6px 0 4px", fontSize: docFontSize + 10, fontWeight: 500 }}>{line.slice(2)}</h1>;
                      if (line.startsWith("## ")) return <h2 key={li} style={{ margin: "10px 0 2px", fontSize: docFontSize + 5, fontWeight: 500 }}>{line.slice(3)}</h2>;
                      if (line.startsWith("- [ ] ") || line.startsWith("- [x] ")) {
                        const checked = line.startsWith("- [x] ");
                        return (
                          <label key={li} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {
                                const lines = activeDoc.content.split("\n");
                                lines[li] = checked ? line.replace("- [x] ", "- [ ] ") : line.replace("- [ ] ", "- [x] ");
                                updateDoc({ content: lines.join("\n") });
                              }}
                            />
                            <span style={{ textDecoration: checked ? "line-through" : "none", opacity: checked ? 0.65 : 1 }}>{line.slice(6)}</span>
                          </label>
                        );
                      }
                      if (line.startsWith("- ")) return <div key={li} style={{ paddingLeft: 12 }}>• {line.slice(2)}</div>;
                      if (!line.trim()) return <div key={li} style={{ height: 6 }} />;
                      return <p key={li} style={{ margin: 0 }}>{line}</p>;
                    })}
                  </div>
                ) : (
                  <textarea
                    ref={docTextareaRef}
                    className="brix-docs-editor"
                    value={activeDoc.content}
                    onChange={(e) => updateDoc({ content: e.target.value })}
                    style={{ fontSize: docFontSize, textAlign: docAlign }}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="brix-office-statusbar">
            <span>Page 1 of 1 · ~{Math.max(1, Math.ceil(docWordCount / 220))} min read</span>
            <span className="tabular">{docWordCount} words · {activeDoc.content.length} characters</span>
          </div>
        </div>
      )}

      {/* ===================== 2. BRIX SHEETS (EXACT EXCEL / SPREADSHEET WORKBOOK UI) ===================== */}
      {tab === "sheets" && (
        <div className="brix-office-shell">
          <div className="brix-office-menubar">
            <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
              <StudioAppLogo app="sheets" size={34} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <input
                  type="text"
                  className="brix-office-doc-title"
                  value={sheetTitle}
                  onChange={(e) => setSheetTitle(e.target.value)}
                  aria-label="Workbook title"
                />
                <OfficeMenuBar
                  openMenu={openMenu}
                  setOpenMenu={setOpenMenu}
                  menus={[
                    {
                      label: "File",
                      items: [
                        { label: "New Sheet Tab", onClick: addWorkbookSheet },
                        { label: "Import CSV / JSON...", onClick: () => sheetImportRef.current?.click() },
                        { divider: true },
                        { label: "Export CSV", onClick: exportSheetCsv },
                        {
                          label: "Export JSON",
                          onClick: () => {
                            onDownload?.(`${activeSheet.name.toLowerCase().replace(/\s+/g, "-")}.json`, JSON.stringify(activeSheet, null, 2), "application/json;charset=utf-8");
                            onNotify?.(`Exported ${activeSheet.name}.json`);
                          }
                        }
                      ]
                    },
                    {
                      label: "Home",
                      items: [
                        { label: "Toggle Bold Cell", shortcut: "⌘B", onClick: () => setCellBold((p) => ({ ...p, [activeCellRef]: !p[activeCellRef] })) },
                        { label: "Align Left", onClick: () => setCellAlign((p) => ({ ...p, [activeCellRef]: "left" })) },
                        { label: "Align Center", onClick: () => setCellAlign((p) => ({ ...p, [activeCellRef]: "center" })) },
                        { label: "Align Right", onClick: () => setCellAlign((p) => ({ ...p, [activeCellRef]: "right" })) },
                        { divider: true },
                        { label: "Clear Selected Cell", onClick: () => updateSheetCell(selCell.r, selCell.c, "") }
                      ]
                    },
                    {
                      label: "Insert",
                      items: [
                        { label: "Insert Row Below", onClick: addSheetRow },
                        { label: "Insert Column Right", onClick: addSheetColumn },
                        { label: "New Sheet Tab", onClick: addWorkbookSheet }
                      ]
                    },
                    {
                      label: "Formulas",
                      items: [
                        { label: "Insert =SUM(...)", onClick: () => updateSheetCell(selCell.r, selCell.c, `=SUM(${activeSheet.cols[selCell.c]}2:${activeSheet.cols[selCell.c]}${Math.max(2, selCell.r)})`) },
                        { label: "Insert =AVG(...)", onClick: () => updateSheetCell(selCell.r, selCell.c, `=AVG(${activeSheet.cols[selCell.c]}2:${activeSheet.cols[selCell.c]}${Math.max(2, selCell.r)})`) },
                        { label: "Insert =MAX(...)", onClick: () => updateSheetCell(selCell.r, selCell.c, `=MAX(${activeSheet.cols[selCell.c]}2:${activeSheet.cols[selCell.c]}${Math.max(2, selCell.r)})`) },
                        { label: "Insert =MIN(...)", onClick: () => updateSheetCell(selCell.r, selCell.c, `=MIN(${activeSheet.cols[selCell.c]}2:${activeSheet.cols[selCell.c]}${Math.max(2, selCell.r)})`) }
                      ]
                    },
                    {
                      label: "Data",
                      items: [
                        {
                          label: "Sort Rows A → Z",
                          onClick: () => {
                            setWorkbook((prev) => prev.map((s) => (s.id === activeSheet.id ? { ...s, rows: [s.rows[0], ...s.rows.slice(1).sort((a, b) => String(a[0] || "").localeCompare(String(b[0] || "")))] } : s)));
                            onNotify?.("Sorted rows A → Z");
                          }
                        },
                        {
                          label: "Sort Rows Z → A",
                          onClick: () => {
                            setWorkbook((prev) => prev.map((s) => (s.id === activeSheet.id ? { ...s, rows: [s.rows[0], ...s.rows.slice(1).sort((a, b) => String(b[0] || "").localeCompare(String(a[0] || "")))] } : s)));
                            onNotify?.("Sorted rows Z → A");
                          }
                        },
                        { divider: true },
                        {
                          label: "Delete Selected Row",
                          danger: true,
                          disabled: activeSheet.rows.length <= 2 || selCell.r === 0,
                          onClick: () => {
                            setWorkbook((prev) => prev.map((sh) => (sh.id === activeSheet.id ? { ...sh, rows: sh.rows.filter((_, idx) => idx !== selCell.r) } : sh)));
                            setSelCell((c) => ({ r: Math.max(0, c.r - 1), c: c.c }));
                          }
                        }
                      ]
                    },
                    {
                      label: "Review",
                      items: [
                        { label: "Audit Sheet Summary", onClick: () => onNotify?.(`${activeSheet.rows.length} rows × ${activeSheet.cols.length} cols · Sum ${sheetSummary.sum}`) },
                        { label: "Ask Brix AI to Audit Workbook", onClick: () => onAskAi?.(`Audit spreadsheet "${sheetTitle}" (${activeSheet.name}) for cost variances`) }
                      ]
                    },
                    {
                      label: "View",
                      items: [
                        { label: "Jump to Cell A1", onClick: () => setSelCell({ r: 0, c: 0 }) },
                        {
                          label: "Next Sheet Tab",
                          onClick: () => {
                            const idx = workbook.findIndex((s) => s.id === activeSheet.id);
                            setActiveSheetId(workbook[(idx + 1) % workbook.length].id);
                          }
                        }
                      ]
                    }
                  ]}
                />
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input ref={sheetImportRef} type="file" accept=".csv,.tsv,.txt,.json" hidden onChange={(e) => { handleImportSheet(e.target.files?.[0]); e.target.value = ""; }} />
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => sheetImportRef.current?.click()}>Import CSV</button>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={addSheetRow}>+ Row</button>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={addSheetColumn}>+ Col</button>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => {
                  onDownload?.(`${activeSheet.name.toLowerCase().replace(/\s+/g, "-")}.json`, JSON.stringify(activeSheet, null, 2), "application/json;charset=utf-8");
                  onNotify?.(`Exported ${activeSheet.name}.json`);
                }}
              >
                Export JSON
              </button>
              <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={exportSheetCsv}>Export CSV</button>
            </div>
          </div>

          {/* Excel Ribbon Formatting Bar */}
          <div className="brix-office-ribbon">
            <button
              type="button"
              className={`brix-office-rib-btn ${cellBold[activeCellRef] ? "is-active" : ""}`}
              onClick={() => setCellBold((p) => ({ ...p, [activeCellRef]: !p[activeCellRef] }))}
            >
              B
            </button>
            <button
              type="button"
              className="brix-office-rib-btn"
              onClick={() => setCellAlign((p) => ({ ...p, [activeCellRef]: "left" }))}
            >
              Left
            </button>
            <button
              type="button"
              className="brix-office-rib-btn"
              onClick={() => setCellAlign((p) => ({ ...p, [activeCellRef]: "center" }))}
            >
              Center
            </button>
            <button
              type="button"
              className="brix-office-rib-btn"
              onClick={() => setCellAlign((p) => ({ ...p, [activeCellRef]: "right" }))}
            >
              Right
            </button>
            <button
              type="button"
              className="brix-office-rib-btn"
              onClick={() => updateSheetCell(selCell.r, selCell.c, `=SUM(${activeSheet.cols[selCell.c]}2:${activeSheet.cols[selCell.c]}${Math.max(2, selCell.r)})`)}
            >
              Σ AutoSum
            </button>
            <button
              type="button"
              className="brix-office-rib-btn"
              onClick={() => updateSheetCell(selCell.r, selCell.c, `=AVG(${activeSheet.cols[selCell.c]}2:${activeSheet.cols[selCell.c]}${Math.max(2, selCell.r)})`)}
            >
              AVG
            </button>
            <button
              type="button"
              className="brix-office-rib-btn"
              onClick={() => updateSheetCell(selCell.r, selCell.c, `=MAX(${activeSheet.cols[selCell.c]}2:${activeSheet.cols[selCell.c]}${Math.max(2, selCell.r)})`)}
            >
              MAX
            </button>
            <button
              type="button"
              className="brix-office-rib-btn"
              onClick={() => updateSheetCell(selCell.r, selCell.c, "")}
            >
              Clear Cell
            </button>
            {activeSheet.rows.length > 2 && selCell.r > 0 && (
              <button
                type="button"
                className="brix-office-rib-btn"
                onClick={() => {
                  setWorkbook((prev) =>
                    prev.map((sh) => (sh.id === activeSheet.id ? { ...sh, rows: sh.rows.filter((_, idx) => idx !== selCell.r) } : sh))
                  );
                  setSelCell((c) => ({ r: Math.max(0, c.r - 1), c: c.c }));
                  onNotify?.(`Deleted row ${selCell.r + 1}`);
                }}
              >
                Delete Row
              </button>
            )}
          </div>

          {/* Exact Excel Name Box + fx Formula Bar */}
          <div className="brix-excel-formulabar">
            <div className="brix-excel-namebox tabular">{activeCellRef}</div>
            <div className="brix-excel-fx">fx</div>
            <input
              type="text"
              className="brix-excel-fx-input"
              value={activeCellRaw}
              onChange={(e) => updateSheetCell(selCell.r, selCell.c, e.target.value)}
              placeholder="Enter value or formula (e.g. =D2*E2, =SUM(F2:F6), =AVG(E2:E6))"
            />
          </div>

          {/* True Excel Grid (Sticky A-G Columns + Sticky 1-N Row Numbers) */}
          <div className="brix-excel-grid-wrap">
            <table className="brix-excel-table">
              <thead>
                <tr>
                  <th className="brix-excel-corner" />
                  {activeSheet.cols.map((col, ci) => (
                    <th key={col} className={selCell.c === ci ? "is-active-hdr" : ""}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeSheet.rows.map((row, ri) => (
                  <tr key={ri}>
                    <th className={`brix-excel-rowhdr tabular ${selCell.r === ri ? "is-active-hdr" : ""}`}>{ri + 1}</th>
                    {activeSheet.cols.map((col, ci) => {
                      const ref = `${col}${ri + 1}`;
                      const isSel = selCell.r === ri && selCell.c === ci;
                      const rawVal = row[ci] ?? "";
                      const displayVal = isSel ? rawVal : evalFormula(rawVal, activeSheet.rows);
                      const isHeaderRow = ri === 0;
                      const isTotalRow = ri === activeSheet.rows.length - 1;
                      return (
                        <td
                          key={ref}
                          className={`brix-excel-cell ${isSel ? "is-selected" : ""} ${isHeaderRow ? "is-hdr-row" : ""} ${isTotalRow ? "is-total-row" : ""}`}
                          onClick={() => setSelCell({ r: ri, c: ci })}
                        >
                          <input
                            type="text"
                            value={displayVal}
                            onFocus={() => setSelCell({ r: ri, c: ci })}
                            onChange={(e) => updateSheetCell(ri, ci, e.target.value)}
                            style={{
                              fontWeight: cellBold[ref] || isHeaderRow || isTotalRow ? 500 : 400,
                              textAlign: cellAlign[ref] || (/^[\d,.$=-]/.test(String(displayVal)) ? "right" : "left")
                            }}
                          />
                          {isSel && <span className="brix-excel-fillhandle" aria-hidden="true" />}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Multi-Sheet Tabs + Excel Status Bar */}
          <div className="brix-excel-foot">
            <div className="brix-excel-tabs">
              <button type="button" className="brix-excel-addsheet" onClick={addWorkbookSheet} title="Add Sheet">
                <HugeiconsIcon icon={Add01Icon} size={13} />
              </button>
              {workbook.map((sh) => (
                <button
                  key={sh.id}
                  type="button"
                  className={`brix-excel-tab ${sh.id === activeSheet.id ? "is-active" : ""}`}
                  onClick={() => { setActiveSheetId(sh.id); setSelCell({ r: 1, c: 0 }); }}
                >
                  {sh.name}
                </button>
              ))}
            </div>
            <div className="brix-excel-stats tabular">
              <span>Ready</span>
              <span>Average: {sheetSummary.avg}</span>
              <span>Count: {sheetSummary.count}</span>
              <span>Sum: {sheetSummary.sum}</span>
            </div>
          </div>
        </div>
      )}

      {/* ===================== 3. BRIX SLIDES (EXACT PRESENTATION DECK UI) ===================== */}
      {tab === "slides" && (
        <div className="brix-office-shell">
          <div className="brix-office-menubar">
            <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
              <StudioAppLogo app="slides" size={34} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <input
                  type="text"
                  className="brix-office-doc-title"
                  value={deckTitle}
                  onChange={(e) => setDeckTitle(e.target.value)}
                  aria-label="Presentation deck title"
                />
                <OfficeMenuBar
                  openMenu={openMenu}
                  setOpenMenu={setOpenMenu}
                  menus={[
                    {
                      label: "File",
                      items: [
                        {
                          label: "New Slide",
                          onClick: () => {
                            const created = { id: `sl-${Date.now()}`, kicker: "NEW SLIDE", title: "Executive Milestone Update", subtitle: "Click to edit subtitle.", bullets: ["Key point 1", "Key point 2"], notes: "", layout: "bullets", theme: activeSlide.theme };
                            setSlides((p) => [...p, created]);
                            setActiveSlideIdx(slides.length);
                          }
                        },
                        { label: "Import Deck (.json, .md)...", onClick: () => slidesImportRef.current?.click() },
                        { divider: true },
                        { label: "Export HTML Deck", onClick: exportSlidesHtml },
                        { label: "Export JSON Deck", onClick: exportSlidesJson }
                      ]
                    },
                    {
                      label: "Edit",
                      items: [
                        {
                          label: "Duplicate Active Slide",
                          onClick: () => {
                            const dup = { ...activeSlide, id: `sl-${Date.now()}`, title: `${activeSlide.title} (Copy)` };
                            setSlides((p) => [...p.slice(0, activeSlideIdx + 1), dup, ...p.slice(activeSlideIdx + 1)]);
                            setActiveSlideIdx(activeSlideIdx + 1);
                            onNotify?.("Duplicated active slide");
                          }
                        },
                        {
                          label: "Delete Active Slide",
                          danger: true,
                          disabled: slides.length <= 1,
                          onClick: () => {
                            setSlides((p) => p.filter((_, i) => i !== activeSlideIdx));
                            setActiveSlideIdx((i) => Math.max(0, i - 1));
                          }
                        }
                      ]
                    },
                    {
                      label: "View",
                      items: [
                        { label: "Start Presentation", shortcut: "⌘⏎", onClick: () => setPresenting(true) },
                        { divider: true },
                        { label: "Previous Slide", disabled: activeSlideIdx === 0, onClick: () => setActiveSlideIdx((i) => Math.max(0, i - 1)) },
                        { label: "Next Slide", disabled: activeSlideIdx >= slides.length - 1, onClick: () => setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1)) }
                      ]
                    },
                    {
                      label: "Insert",
                      items: [
                        { label: "Add Bullet Point", onClick: () => updateSlide({ bullets: [...(activeSlide.bullets || []), "New key executive takeaway"] }) },
                        {
                          label: "Add New Slide",
                          onClick: () => {
                            const created = { id: `sl-${Date.now()}`, kicker: "NEW SLIDE", title: "Executive Milestone Update", subtitle: "Click to edit subtitle.", bullets: ["Key point 1", "Key point 2"], notes: "", layout: "bullets", theme: activeSlide.theme };
                            setSlides((p) => [...p, created]);
                            setActiveSlideIdx(slides.length);
                          }
                        }
                      ]
                    },
                    {
                      label: "Format",
                      items: [
                        { label: "Obsidian Dark Theme", onClick: () => updateSlide({ theme: "obsidian" }) },
                        { label: "Cobalt Blue Theme", onClick: () => updateSlide({ theme: "cobalt" }) },
                        { label: "Light Editorial Theme", onClick: () => updateSlide({ theme: "light" }) }
                      ]
                    },
                    {
                      label: "Arrange",
                      items: [
                        {
                          label: "Move Slide Up",
                          disabled: activeSlideIdx === 0,
                          onClick: () => {
                            setSlides((p) => { const n = [...p]; [n[activeSlideIdx - 1], n[activeSlideIdx]] = [n[activeSlideIdx], n[activeSlideIdx - 1]]; return n; });
                            setActiveSlideIdx((i) => i - 1);
                          }
                        },
                        {
                          label: "Move Slide Down",
                          disabled: activeSlideIdx >= slides.length - 1,
                          onClick: () => {
                            setSlides((p) => { const n = [...p]; [n[activeSlideIdx + 1], n[activeSlideIdx]] = [n[activeSlideIdx], n[activeSlideIdx + 1]]; return n; });
                            setActiveSlideIdx((i) => i + 1);
                          }
                        },
                        { divider: true },
                        { label: "Jump to First Slide", onClick: () => setActiveSlideIdx(0) },
                        { label: "Jump to Last Slide", onClick: () => setActiveSlideIdx(slides.length - 1) }
                      ]
                    }
                  ]}
                />
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input ref={slidesImportRef} type="file" accept=".json,.md,.txt" hidden onChange={(e) => { handleImportSlides(e.target.files?.[0]); e.target.value = ""; }} />
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => slidesImportRef.current?.click()}>
                Import
              </button>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => {
                  const created = { id: `sl-${Date.now()}`, kicker: "NEW SLIDE", title: "Executive Milestone Update", subtitle: "Click to edit subtitle.", bullets: ["Key point 1", "Key point 2"], notes: "", layout: "bullets", theme: activeSlide.theme };
                  setSlides((p) => [...p, created]);
                  setActiveSlideIdx(slides.length);
                }}
              >
                <HugeiconsIcon icon={Add01Icon} size={13} /> New Slide
              </button>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={exportSlidesHtml}>Export HTML</button>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={exportSlidesJson}>Export JSON</button>
              <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setPresenting(true)}>
                <HugeiconsIcon icon={PlayIcon} size={13} /> Present
              </button>
            </div>
          </div>

          {/* Slide Formatting Ribbon */}
          <div className="brix-office-ribbon">
            <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Theme:</span>
            {["obsidian", "cobalt", "light"].map((th) => (
              <button
                key={th}
                type="button"
                className={`brix-office-rib-btn ${activeSlide.theme === th ? "is-active" : ""}`}
                onClick={() => updateSlide({ theme: th })}
              >
                {th[0].toUpperCase() + th.slice(1)}
              </button>
            ))}
            <button
              type="button"
              className="brix-office-rib-btn"
              onClick={() => {
                const copy = { ...activeSlide, id: `sl-${Date.now()}`, title: `${activeSlide.title} (Copy)` };
                setSlides((p) => [...p.slice(0, activeSlideIdx + 1), copy, ...p.slice(activeSlideIdx + 1)]);
                setActiveSlideIdx(activeSlideIdx + 1);
              }}
            >
              <HugeiconsIcon icon={Copy01Icon} size={13} /> Duplicate
            </button>
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  className="brix-office-rib-btn"
                  disabled={activeSlideIdx === 0}
                  onClick={() => {
                    if (activeSlideIdx === 0) return;
                    setSlides((p) => {
                      const next = [...p];
                      [next[activeSlideIdx - 1], next[activeSlideIdx]] = [next[activeSlideIdx], next[activeSlideIdx - 1]];
                      return next;
                    });
                    setActiveSlideIdx((i) => i - 1);
                  }}
                >
                  ↑ Move Up
                </button>
                <button
                  type="button"
                  className="brix-office-rib-btn"
                  disabled={activeSlideIdx === slides.length - 1}
                  onClick={() => {
                    if (activeSlideIdx >= slides.length - 1) return;
                    setSlides((p) => {
                      const next = [...p];
                      [next[activeSlideIdx + 1], next[activeSlideIdx]] = [next[activeSlideIdx], next[activeSlideIdx + 1]];
                      return next;
                    });
                    setActiveSlideIdx((i) => i + 1);
                  }}
                >
                  ↓ Move Down
                </button>
                <button
                  type="button"
                  className="brix-office-rib-btn"
                  onClick={() => {
                    setSlides((p) => p.filter((_, i) => i !== activeSlideIdx));
                    setActiveSlideIdx((i) => Math.max(0, i - 1));
                  }}
                >
                  <HugeiconsIcon icon={Delete02Icon} size={13} /> Delete
                </button>
              </>
            )}
          </div>

          {/* Slides Workspace: Left Filmstrip + Center 16:9 Stage + Bottom Speaker Notes */}
          <div className="brix-slides-body">
            <aside className="brix-slides-strip">
              {slides.map((sl, idx) => (
                <button
                  key={sl.id}
                  type="button"
                  className={`brix-slide-thumb ${idx === activeSlideIdx ? "is-active" : ""}`}
                  onClick={() => setActiveSlideIdx(idx)}
                >
                  <span className="brix-slide-thumb__num tabular">{idx + 1}</span>
                  <div className={`brix-slide-thumb__mini brix-slide-theme--${sl.theme}`}>
                    <div className="brix-slide-thumb__t">{sl.title}</div>
                  </div>
                </button>
              ))}
            </aside>

            <div className="brix-slides-center">
              <div className={`brix-slide-canvas brix-slide-theme--${activeSlide.theme}`}>
                <input
                  type="text"
                  className="brix-slide-kicker"
                  value={activeSlide.kicker}
                  onChange={(e) => updateSlide({ kicker: e.target.value })}
                />
                <textarea
                  rows={2}
                  className="brix-slide-title"
                  value={activeSlide.title}
                  onChange={(e) => updateSlide({ title: e.target.value })}
                />
                <input
                  type="text"
                  className="brix-slide-sub"
                  value={activeSlide.subtitle}
                  onChange={(e) => updateSlide({ subtitle: e.target.value })}
                />
                <div className="brix-slide-bullets">
                  {activeSlide.bullets.map((b, bi) => (
                    <div key={bi} className="brix-slide-bullet-row">
                      <span>•</span>
                      <input
                        type="text"
                        value={b}
                        onChange={(e) => updateSlide({ bullets: activeSlide.bullets.map((x, xi) => (xi === bi ? e.target.value : x)) })}
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    className="brix-slide-addbullet"
                    onClick={() => updateSlide({ bullets: [...activeSlide.bullets, "New talking point"] })}
                  >
                    + Add bullet
                  </button>
                </div>
              </div>

              {/* Bottom Speaker Notes Pane */}
              <div className="brix-slide-notes">
                <span style={{ fontSize: 11, color: "var(--brix-muted)" }}>Speaker Notes</span>
                <textarea
                  rows={2}
                  placeholder="Click to add speaker notes..."
                  value={activeSlide.notes || ""}
                  onChange={(e) => updateSlide({ notes: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Slides Presentation Mode (portaled to document.body for full-viewport coverage) */}
      {presenting && typeof document !== "undefined" && createPortal(
        <div className="brix-present-overlay">
          <div className={`brix-slide-canvas brix-slide-canvas--present brix-slide-theme--${activeSlide.theme}`}>
            <div style={{ fontSize: 13, letterSpacing: "0.08em", opacity: 0.72 }}>{activeSlide.kicker}</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", margin: "8px 0 0", fontWeight: 600 }}>{activeSlide.title}</h1>
            <p style={{ fontSize: 18, opacity: 0.82 }}>{activeSlide.subtitle}</p>
            <ul style={{ fontSize: 19, lineHeight: 1.75, paddingLeft: 22 }}>
              {activeSlide.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
          <div className="brix-present-controls">
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setActiveSlideIdx((i) => Math.max(0, i - 1))} disabled={activeSlideIdx === 0}>
              <HugeiconsIcon icon={ArrowLeft01Icon} size={14} /> Prev
            </button>
            <span className="tabular" style={{ fontSize: 13, color: "#fff" }}>{activeSlideIdx + 1} / {slides.length}</span>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1))} disabled={activeSlideIdx === slides.length - 1}>
              Next <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </button>
            <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setPresenting(false)}>
              <HugeiconsIcon icon={Cancel01Icon} size={13} /> Exit
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* ===================== 4. BRIX VAULT (FULL-FEATURED AEC & PRODUCTION VAULT) ===================== */}
      {tab === "vault" && (
        <div className="brix-office-shell">
          <div className="brix-office-menubar">
            <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
              <StudioAppLogo app="vault" size={34} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 500 }}>Brix Vault · Universal AEC, BIM, CAD &amp; Production Repository</div>
                <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>
                  {vaultFiles.length} controlled deliverables · Auto-classified by discipline with instant transmittals
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input ref={fileInputRef} type="file" multiple accept={ACCEPTED_EXTENSIONS} hidden onChange={(e) => ingestFiles(e.target.files)} />
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={exportVaultManifestCsv}>
                Export Manifest CSV
              </button>
              <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => fileInputRef.current?.click()}>
                <HugeiconsIcon icon={Add01Icon} size={13} /> Import Files
              </button>
            </div>
          </div>

          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              className={`brix-dropzone ${dragOver ? "is-over" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); ingestFiles(e.dataTransfer.files); }}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              role="button"
              tabIndex={0}
            >
              Drop construction, BIM (`.rvt`, `.ifc`), CAD (`.dwg`), structural, MEP, schedule (`.xer`), or media files here to auto-classify into Brix Vault.
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {branches.map((b) => (
                  <button key={b} type="button" className={`brix-btn brix-btn--sm ${branchFilter === b ? "brix-btn--primary" : "brix-btn--ghost"}`} onClick={() => setBranchFilter(b)}>
                    {b}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={vaultQuery}
                onChange={(e) => setVaultQuery(e.target.value)}
                placeholder="Search Vault deliverables..."
                aria-label="Search Vault deliverables"
                style={{ minWidth: 220, height: 34, padding: "0 12px", borderRadius: 999, border: 0, background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
              />
            </div>

            {/* Interactive File Inspector Drawer (Rename · Reclassify · Bump Rev · Download · Share · AI Review · Delete) */}
            {selectedVaultFile && (
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 12, padding: 16, background: "var(--brix-surface-2)", borderRadius: 18 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
                    <FileTypeLogo filename={selectedVaultFile.name} size={42} />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <input
                        type="text"
                        value={selectedVaultFile.name}
                        aria-label="Rename Vault file"
                        onChange={(e) => updateVaultFile(selectedVaultFile.id, { name: e.target.value })}
                        style={{ width: "100%", border: 0, background: "var(--brix-surface)", color: "var(--brix-ink)", borderRadius: 10, padding: "6px 10px", font: "inherit", fontSize: 14, fontWeight: 500 }}
                      />
                      <div style={{ fontSize: 12, color: "var(--brix-muted)", marginTop: 4 }}>
                        Rev {selectedVaultFile.rev || 1} · {formatBytes(selectedVaultFile.size)} · Updated {selectedVaultFile.updated}
                      </div>
                    </div>
                  </div>
                  <button type="button" className="brix-office-rib-btn" onClick={() => setSelectedVaultId(null)} aria-label="Close file inspector">
                    <HugeiconsIcon icon={Cancel01Icon} size={14} />
                  </button>
                </div>

                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                  <select
                    value={selectedVaultFile.branch}
                    aria-label="Reassign discipline branch"
                    onChange={(e) => {
                      updateVaultFile(selectedVaultFile.id, { branch: e.target.value });
                      onNotify?.(`Moved ${selectedVaultFile.name} to ${e.target.value}`);
                    }}
                    style={{ height: 32, padding: "0 10px", borderRadius: 10, border: 0, background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                  >
                    {branches.filter((b) => b !== "All").map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => {
                      const nextRev = (selectedVaultFile.rev || 1) + 1;
                      updateVaultFile(selectedVaultFile.id, { rev: nextRev });
                      onNotify?.(`Bumped ${selectedVaultFile.name} to Rev ${nextRev}`);
                    }}
                  >
                    Bump to Rev {(selectedVaultFile.rev || 1) + 1}
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => {
                      const url = `https://ragazabrian.github.io/Brix/?vault=${encodeURIComponent(selectedVaultFile.id)}`;
                      navigator.clipboard?.writeText(url).catch(() => { });
                      onNotify?.(`Copied secure Vault link for ${selectedVaultFile.name}`);
                    }}
                  >
                    <HugeiconsIcon icon={Share01Icon} size={13} /> Copy Link
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => {
                      const manifest = `Brix Vault Controlled Deliverable\nFile: ${selectedVaultFile.name}\nDiscipline: ${selectedVaultFile.branch}\nRevision: Rev ${selectedVaultFile.rev || 1}\nSize: ${formatBytes(selectedVaultFile.size)}\nNotes: ${selectedVaultFile.preview || "Verified"}\n`;
                      onDownload?.(`${selectedVaultFile.name}.txt`, manifest, "text/plain;charset=utf-8");
                      onNotify?.(`Downloaded ${selectedVaultFile.name}`);
                    }}
                  >
                    Download
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => onAskAi?.(`Audit Vault deliverable ${selectedVaultFile.name} (${selectedVaultFile.branch}, Rev ${selectedVaultFile.rev || 1}) for clashes and submittal readiness.`)}
                  >
                    <HugeiconsIcon icon={SparklesIcon} size={13} /> AI Audit
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--danger brix-btn--sm"
                    onClick={() => deleteVaultFile(selectedVaultFile.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}

            <div className="brix-grid-2">
              {visibleVault.map((f) => {
                const isSelected = f.id === selectedVaultId;
                return (
                  <div
                    key={f.id}
                    className="brix-inner-row"
                    style={{
                      alignItems: "flex-start",
                      gap: 12,
                      cursor: "pointer",
                      outline: isSelected ? "2px solid #296ef1" : "none",
                      borderRadius: 16
                    }}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedVaultId(isSelected ? null : f.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedVaultId(isSelected ? null : f.id);
                      }
                    }}
                  >
                    <FileTypeLogo filename={f.name} size={38} />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</div>
                        <span className="brix-prov tabular" style={{ fontSize: 10.5 }}>Rev {f.rev || 1}</span>
                      </div>
                      <div style={{ fontSize: 12, color: "var(--brix-muted)", marginTop: 2 }}>{f.branch} · {formatBytes(f.size)} · {f.updated}</div>
                      <div style={{ fontSize: 12, color: "var(--brix-quiet)", marginTop: 4 }}>{f.preview}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
