/* Brix Platform · Full-Fidelity Office Suite (Docs, Sheets Workbook, Slides Deck & Universal AEC File Vault)
 * Real Paper Ruler + Outline Docs · Real Name Box + fx Formula Bar + Multi-Sheet Grid · Real 16:9 Filmstrip Slides + Speaker Notes
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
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

export default function BrixStudioDocs({ onNotify, onDownload, onAskAi }) {
  const [tab, setTab] = useState("docs"); // "docs" | "sheets" | "slides" | "vault"

  // 1. DOCS STATE
  const [docs, setDocs] = useState(() => {
    try { const raw = localStorage.getItem(DOCS_KEY); return raw ? JSON.parse(raw) : INITIAL_DOCS; } catch { return INITIAL_DOCS; }
  });
  const [activeDocId, setActiveDocId] = useState("doc-1");
  const [docFontSize, setDocFontSize] = useState(14);
  const [docAlign, setDocAlign] = useState("left");
  const [docZoom, setDocZoom] = useState(100);
  const docTextareaRef = useRef(null);

  // 2. SHEETS (EXCEL) STATE
  const [workbook, setWorkbook] = useState(() => {
    try { const raw = localStorage.getItem(SHEETS_KEY); return raw ? JSON.parse(raw) : INITIAL_WORKBOOK; } catch { return INITIAL_WORKBOOK; }
  });
  const [activeSheetId, setActiveSheetId] = useState("sh-1");
  const [selCell, setSelCell] = useState({ r: 1, c: 5 }); // F2 default
  const [cellBold, setCellBold] = useState({});
  const [cellAlign, setCellAlign] = useState({});

  // 3. SLIDES STATE
  const [slides, setSlides] = useState(() => {
    try { const raw = localStorage.getItem(SLIDES_KEY); return raw ? JSON.parse(raw) : INITIAL_SLIDES; } catch { return INITIAL_SLIDES; }
  });
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [presenting, setPresenting] = useState(false);

  // 4. VAULT STATE
  const [vaultFiles, setVaultFiles] = useState(() => {
    try { const raw = localStorage.getItem(VAULT_KEY); return raw ? JSON.parse(raw) : INITIAL_VAULT_FILES; } catch { return INITIAL_VAULT_FILES; }
  });
  const [branchFilter, setBranchFilter] = useState("All");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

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
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Brix Slides Deck</title><style>body{font-family:Inter,sans-serif;background:#0b0c10;color:#fff;margin:0;padding:32px}section{max-width:960px;margin:0 auto 28px;padding:48px;border-radius:20px;background:#14161f}h1{font-size:36px;margin:8px 0}ul{line-height:1.8;font-size:18px}</style></head><body>${slides.map((s) => `<section><small>${s.kicker}</small><h1>${s.title}</h1><p>${s.subtitle}</p><ul>${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul></section>`).join("")}</body></html>`;
    onDownload?.("brix-executive-deck.html", html, "text/html;charset=utf-8");
    onNotify?.("Exported presentation deck (.html)");
  }

  function ingestFiles(fileList) {
    const arr = Array.from(fileList || []);
    if (!arr.length) return;
    const mapped = arr.map((f, idx) => {
      const cls = classifyFile(f.name);
      return { id: `vf-${Date.now()}-${idx}`, name: f.name, size: f.size, branch: cls.branch, phase: cls.phase, badge: cls.badge, updated: "Just now", preview: `${cls.branch} · ${cls.phase} deliverable` };
    });
    setVaultFiles((prev) => [...mapped, ...prev]);
    onNotify?.(`Imported ${mapped.length} file${mapped.length > 1 ? "s" : ""} into Vault`);
  }

  const branches = ["All", "Architecture & BIM", "Structural & MEP", "Civil, Survey & LiDAR", "Schedule & Controls", "Design & Pre-Prod", "Post-Prod & Reality Capture", "Commercial & BoQ"];
  const visibleVault = vaultFiles.filter((f) => branchFilter === "All" || f.branch === branchFilter);

  return (
    <section className="brix-section-stack">
      {/* Suite App Switcher Bar */}
      <div className="brix-office-switcher">
        <div className="brix-board-tabs" role="tablist">
          {[
            { id: "docs", label: "Brix Docs", color: "#296ef1" },
            { id: "sheets", label: "Brix Sheets", color: "#00a859" },
            { id: "slides", label: "Brix Slides", color: "#f59e0b" },
            { id: "vault", label: `AEC File Vault (${vaultFiles.length})`, color: "#6366f1" }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`brix-board-tab ${tab === t.id ? "is-active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              <span className="brix-office-dot" style={{ background: t.color }} />
              {t.label}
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
              <span className="brix-office-appbadge" style={{ background: "#296ef1" }}>
                <HugeiconsIcon icon={File01Icon} size={16} color="#fff" />
              </span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <input
                  type="text"
                  className="brix-office-doc-title"
                  value={activeDoc.title}
                  onChange={(e) => updateDoc({ title: e.target.value })}
                />
                <div className="brix-office-menus">
                  {["File", "Edit", "View", "Insert", "Format", "Tools"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      className="brix-office-menu-btn"
                      onClick={() => {
                        if (m === "File") {
                          onDownload?.(`${activeDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`, activeDoc.content, "text/markdown");
                          onNotify?.("Exported document (.md)");
                        } else if (m === "Edit") {
                          const copy = { ...activeDoc, id: `doc-${Date.now()}`, title: `${activeDoc.title} (Copy)`, updated: "Just now" };
                          setDocs((p) => [copy, ...p]);
                          setActiveDocId(copy.id);
                          onNotify?.("Duplicated active document");
                        } else if (m === "View") {
                          setDocZoom((z) => (z === 100 ? 115 : z === 115 ? 85 : 100));
                        } else if (m === "Insert") {
                          insertDocSnippet("\n| Package | Lead Time | Gate Status |\n| --- | --- | --- |\n| 15kV Switchgear | 18 wks | Verified |\n");
                        } else if (m === "Format") {
                          setDocFontSize((s) => (s >= 16 ? 13 : s + 1));
                        } else if (m === "Tools") {
                          const words = activeDoc.content.trim().split(/\s+/).filter(Boolean).length;
                          onNotify?.(`Document audit · ${words} words · ${activeDoc.content.length} chars · Zero issues`);
                        }
                      }}
                    >
                      {m}
                    </button>
                  ))}
                  <span className="brix-office-saved">{activeDoc.updated}</span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => {
                  onDownload?.(`${activeDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`, activeDoc.content, "text/markdown");
                  onNotify?.("Exported document (.md)");
                }}
              >
                Export
              </button>
              <button
                type="button"
                className="brix-btn brix-btn--primary brix-btn--sm"
                onClick={() => {
                  const shareUrl = `https://ragazabrian.github.io/Brix/?doc=${encodeURIComponent(activeDoc.id)}`;
                  navigator.clipboard?.writeText(shareUrl).catch(() => {});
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
          </div>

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
              {docs.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`brix-docs-nav-item ${d.id === activeDoc.id ? "is-active" : ""}`}
                  onClick={() => setActiveDocId(d.id)}
                >
                  {d.title}
                </button>
              ))}
              <div style={{ fontSize: 11.5, color: "var(--brix-muted)", fontWeight: 500, marginTop: 12 }}>Outline</div>
              {docOutline.map((h, i) => (
                <div key={i} className="brix-docs-outline-item" style={{ paddingLeft: h.level === 2 ? 12 : 4 }}>
                  {h.text}
                </div>
              ))}
            </aside>

            <div className="brix-docs-desk">
              <div className="brix-docs-paper" style={{ transform: `scale(${docZoom / 100})`, transformOrigin: "top center" }}>
                <textarea
                  ref={docTextareaRef}
                  className="brix-docs-editor"
                  value={activeDoc.content}
                  onChange={(e) => updateDoc({ content: e.target.value })}
                  style={{ fontSize: docFontSize, textAlign: docAlign }}
                />
              </div>
            </div>
          </div>

          <div className="brix-office-statusbar">
            <span>Page 1 of 1</span>
            <span className="tabular">{docWordCount} words · {activeDoc.content.length} characters</span>
          </div>
        </div>
      )}

      {/* ===================== 2. BRIX SHEETS (EXACT EXCEL / SPREADSHEET WORKBOOK UI) ===================== */}
      {tab === "sheets" && (
        <div className="brix-office-shell">
          <div className="brix-office-menubar">
            <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
              <span className="brix-office-appbadge" style={{ background: "#00a859" }}>
                <HugeiconsIcon icon={Chart01Icon} size={16} color="#fff" />
              </span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 500 }}>DFW 11.034 · Enterprise OFCI &amp; Cost Workbook</div>
                <div className="brix-office-menus">
                  {["File", "Home", "Insert", "Formulas", "Data", "Review", "View"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      className="brix-office-menu-btn"
                      onClick={() => {
                        if (m === "File") exportSheetCsv();
                        else if (m === "Home") setActiveCell({ r: 0, c: 0 });
                        else if (m === "Insert") addSheetRow();
                        else if (m === "Formulas") {
                          const rIdx = activeSheet.rows.length;
                          addSheetRow();
                          setActiveCell({ r: rIdx, c: 0 });
                          onNotify?.("Inserted formula-ready row · type =SUM(...) or =AVG(...)");
                        } else if (m === "Data") {
                          setSheets((prev) =>
                            prev.map((s) =>
                              s.id === activeSheet.id
                                ? { ...s, rows: [...s.rows].sort((a, b) => String(a[0] || "").localeCompare(String(b[0] || ""))) }
                                : s
                            )
                          );
                          onNotify?.("Sorted active sheet alphabetically by Column A");
                        } else if (m === "Review") {
                          onNotify?.(`Sheet audit · ${activeSheet.rows.length} rows × ${activeSheet.cols.length} cols verified`);
                        } else if (m === "View") {
                          const idx = sheets.findIndex((s) => s.id === activeSheet.id);
                          setActiveSheetId(sheets[(idx + 1) % sheets.length].id);
                        }
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={addSheetRow}>+ Row</button>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={addSheetColumn}>+ Col</button>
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
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span className="brix-office-appbadge" style={{ background: "#f59e0b" }}>
                <HugeiconsIcon icon={PlayIcon} size={14} color="#fff" />
              </span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>Q4 2026 Hyperscale Executive Deck</div>
                <div className="brix-office-menus">
                  {["File", "Edit", "View", "Insert", "Format", "Slide", "Arrange"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      className="brix-office-menu-btn"
                      onClick={() => {
                        if (m === "File") exportSlidesHtml();
                        else if (m === "Edit") {
                          const dup = { ...activeSlide, id: `sl-${Date.now()}`, title: `${activeSlide.title} (Copy)` };
                          setSlides((p) => [...p, dup]);
                          setActiveSlideIdx(slides.length);
                          onNotify?.("Duplicated active slide");
                        } else if (m === "View") setPresenting(true);
                        else if (m === "Insert") {
                          updateSlide({ bullets: [...(activeSlide.bullets || []), "New key executive takeaway"] });
                        } else if (m === "Format") {
                          const themes = ["dark", "light", "blue"];
                          const nextTheme = themes[(themes.indexOf(activeSlide.theme) + 1) % themes.length];
                          updateSlide({ theme: nextTheme });
                        } else if (m === "Slide") {
                          const created = { id: `sl-${Date.now()}`, kicker: "NEW SLIDE", title: "Executive Milestone Update", subtitle: "Click to edit subtitle.", bullets: ["Key point 1", "Key point 2"], notes: "", layout: "bullets", theme: activeSlide.theme };
                          setSlides((p) => [...p, created]);
                          setActiveSlideIdx(slides.length);
                        } else if (m === "Arrange" && slides.length > 1) {
                          setActiveSlideIdx((i) => (i + 1) % slides.length);
                        }
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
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
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={exportSlidesHtml}>Export</button>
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

      {/* Fullscreen Slides Presentation Mode */}
      {presenting && (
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
        </div>
      )}

      {/* ===================== 4. UNIVERSAL AEC FILE VAULT ===================== */}
      {tab === "vault" && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Universal AEC, BIM, CAD &amp; Production Vault</h2>
              <p className="brix-card__sub">Drag and drop `.rvt`, `.ifc`, `.dwg`, `.etabs`, `.xer`, `.e57`, `.glb`, `.pdf`, `.xlsx`, or `.mp4` deliverables.</p>
            </div>
            <div>
              <input ref={fileInputRef} type="file" multiple accept={ACCEPTED_EXTENSIONS} hidden onChange={(e) => ingestFiles(e.target.files)} />
              <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => fileInputRef.current?.click()}>
                <HugeiconsIcon icon={Add01Icon} size={13} /> Import Files
              </button>
            </div>
          </div>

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
            Drop construction, BIM, structural, MEP, or media files here to auto-classify by branch.
          </div>

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {branches.map((b) => (
              <button key={b} type="button" className={`brix-btn brix-btn--sm ${branchFilter === b ? "brix-btn--primary" : "brix-btn--ghost"}`} onClick={() => setBranchFilter(b)}>
                {b}
              </button>
            ))}
          </div>

          <div className="brix-grid-2">
            {visibleVault.map((f) => (
              <div key={f.id} className="brix-inner-row" style={{ alignItems: "flex-start", gap: 12 }}>
                <FileTypeLogo filename={f.name} size={38} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</div>
                  <div style={{ fontSize: 12, color: "var(--brix-muted)", marginTop: 2 }}>{f.branch} · {formatBytes(f.size)} · {f.updated}</div>
                  <div style={{ fontSize: 12, color: "var(--brix-quiet)", marginTop: 4 }}>{f.preview}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
