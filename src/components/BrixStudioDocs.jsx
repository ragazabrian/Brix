/* Brix Platform · Universal AEC/Design/Production File Vault + Built-In Docs, Sheets & Slides Suite
 * Supports Architecture, Structural, MEP, Civil/GIS, Pre-Prod, Prod, Post-Prod Files + Live Editors
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import FileTypeLogo from "./FileTypeLogo.jsx";
import {
  Add01Icon,
  Cancel01Icon,
  Chart01Icon,
  File01Icon,
  SparklesIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";

const VAULT_KEY = "brix_studio_vault_v1";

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
  if (["xer", "mpp"].includes(ext)) return { branch: "Schedule & Controls (P6)", phase: "Prod", badge: "Schedule" };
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
  { id: "vf-3", name: "Master-OFCI-Schedule-Baseline-v14.xer", size: 4120000, branch: "Schedule & Controls (P6)", phase: "Prod", badge: "Schedule", updated: "Yesterday", preview: "Chronos Schedule XER · 1,240 activities · Critical Path OFCI-EL-0001 (-15d float)" },
  { id: "vf-4", name: "GateB-Site-Grading-LiDAR-Scan.e57", size: 128000000, branch: "Civil, Survey & LiDAR", phase: "Pre-Prod", badge: "GIS / Scan", updated: "Yesterday", preview: "E57 Point Cloud · 4.2mm tolerance · 60t mobile crane pad elevation verified" },
  { id: "vf-5", name: "BX-200-ColdAisle-Lighting-Render.glb", size: 14600000, branch: "Design & Pre-Prod", phase: "Pre-Prod", badge: "3D / Design", updated: "2d ago", preview: "glTF 2.0 PBR Assembly · 120 kW/rack liquid-cooled containment visualization" },
  { id: "vf-6", name: "Hall4-Commissioning-Drone-Flythrough.mp4", size: 84500000, branch: "Post-Prod & Reality Capture", phase: "Post-Prod", badge: "Media", updated: "2d ago", preview: "4K 60fps post-production progress capture · Adiabatic chiller deck & substation" }
];

const INITIAL_DOCS = [
  {
    id: "doc-1",
    title: "DFW 11.034 · Executive Energization & Commissioning Brief",
    updated: "Saved just now",
    content: `# DFW 11.034 · Executive Energization Brief\n\n## 1. Critical Path Summary\n- **OFCI-EL-0001 (3.0 MW MV Switchgear):** VoltaGrid Log v14 reported a +15d copper busbar sub-tier delay. Mitigation via Irving Hub staging is active.\n- **OFCI-LC-0003 (BX-200 Liquid Cooling CDU):** 92% ready for Brix Commissioning L3 Functional Performance Testing at 68°F cold aisle.\n\n## 2. Architecture & Engineering Sign-Offs\n- [x] Structural PE stamp for Seismic Zone D busway anchorage\n- [x] Civil grading & Gate B crane pad compaction verified\n- [ ] Final CryoCore Systems PKG-204 Recommendation to Award ($210k under budget)\n\n## 3. Next Decisions Required\n1. Approve CryoCore PKG-204 award to recover 8 weeks of lead time.\n2. Shift Gate B concrete pour to Gate A (09:00 CST) to clear 60t mobile crane window.`
  },
  {
    id: "doc-2",
    title: "RFI-108 · Acoustic Attenuation & Seismic Anchorage Spec",
    updated: "Yesterday",
    content: `# RFI-108 · Mechanical & Structural Coordination\n\n**Campus:** IAD 08.112 Ashburn Critical Core\n**Disciplines:** Mechanical, Structural, Acoustics\n\n## Technical Query\nConfirm IBC Seismic Design Category D anchorage bolt spacing for Aether 2,200T centrifugal chillers on Roof Deck Zone B.\n\n## Engineer of Record Response\nApproved per Rev C structural detail S-402 with 1.25-inch ASTM F1554 Grade 55 anchor rods.`
  }
];

const INITIAL_SHEET = {
  title: "DFW 11.034 · Live OFCI Cost & Engineering BoQ",
  headers: ["Package Code", "Discipline", "Equipment Description", "Qty", "Unit Cost ($k)", "Total ($k)", "Status"],
  rows: [
    ["OFCI-EL-0001", "Electrical", "3.0 MW Medium Voltage Switchgear", "4", "1205", "=D1*E1", "Critical"],
    ["OFCI-LC-0003", "Liquid Cooling", "1.5 MW BX-200 Direct-to-Chip CDU", "8", "410", "=D2*E2", "On Track"],
    ["OFCI-ME-0002", "Mechanical", "2,200T Adiabatic Centrifugal Chiller", "6", "685", "=D3*E3", "At Risk"],
    ["OFCI-EL-0004", "Electrical", "4000A Sandwich Copper Busway", "14", "118", "=D4*E4", "On Track"],
    ["OFCI-GN-0008", "Power Gen", "3.25 MW Tier-4F Standby Generator", "6", "940", "=D5*E5", "On Track"]
  ]
};

const INITIAL_SLIDES = [
  {
    id: "sl-1",
    kicker: "BRIX HYPERSCALE DELIVERY · Q4 2026",
    title: "1.27 GW Portfolio Readiness & OFCI Acceleration",
    subtitle: "Unified architecture, structural, MEP, supply chain, and commissioning control across 6 US campuses.",
    bullets: ["$5.35B committed OFCI capital · 94.2% on-schedule", "DFW 11.034 Phase 1 energization on track in 19 days", "CryoCore PKG-204 award saves $210k and 8 weeks of float"],
    theme: "obsidian"
  },
  {
    id: "sl-2",
    kicker: "ENGINEERING & BIM COORDINATION",
    title: "Zero-Clash MEP Busway & BX-200 Liquid Cooling",
    subtitle: "OpenBIM IFC4 + Brix Commissioning L1-L5 telemetry linked directly to vendor factory logs.",
    bullets: ["120 kW/rack cold aisle containment pressurized at 68°F", "Seismic Zone D structural bracing PE-stamped", "All 6 campuses live in interactive 3D WebGL Digital Twin"],
    theme: "cobalt"
  },
  {
    id: "sl-3",
    kicker: "EXECUTIVE DECISIONS REQUIRED",
    title: "Three Actions to Lock Q4 Energization",
    subtitle: "Immediate approvals for commercial, logistics, and OEM recovery.",
    bullets: ["Sign PKG-204 Recommendation to Award (CryoCore 94/100)", "Reroute Gate B concrete pour to Gate A at 09:00 CST", "Approve VoltaGrid Log v14 Irving Hub busbar expediting"],
    theme: "light"
  }
];

function evalSheetCell(raw, row, allRows) {
  const val = String(raw ?? "").trim();
  if (!val.startsWith("=")) return val;
  const expr = val.slice(1).toUpperCase().replace(/\s+/g, "");
  // Support =D1*E1 style row multiplication
  const mulMatch = expr.match(/^([A-Z])(\d+)\*([A-Z])(\d+)$/);
  if (mulMatch) {
    const c1 = mulMatch[1].charCodeAt(0) - 65;
    const r1 = parseInt(mulMatch[2], 10) - 1;
    const c2 = mulMatch[3].charCodeAt(0) - 65;
    const r2 = parseInt(mulMatch[4], 10) - 1;
    const n1 = parseFloat(allRows[r1]?.[c1]) || 0;
    const n2 = parseFloat(allRows[r2]?.[c2]) || 0;
    return (n1 * n2).toLocaleString();
  }
  // Support =SUM(F1:F5)
  const sumMatch = expr.match(/^SUM\(([A-Z])(\d+):([A-Z])(\d+)\)$/);
  if (sumMatch) {
    const col = sumMatch[1].charCodeAt(0) - 65;
    const startR = parseInt(sumMatch[2], 10) - 1;
    const endR = parseInt(sumMatch[4], 10) - 1;
    let total = 0;
    for (let r = startR; r <= endR; r += 1) {
      const cellStr = evalSheetCell(allRows[r]?.[col], allRows[r], allRows);
      total += parseFloat(String(cellStr).replace(/,/g, "")) || 0;
    }
    return total.toLocaleString();
  }
  return val;
}

export default function BrixStudioDocs({ onNotify, onAskAi }) {
  const saved = useMemo(() => {
    try {
      const raw = localStorage.getItem(VAULT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, []);

  const [mode, setMode] = useState("vault"); // "vault" | "docs" | "sheets" | "slides"
  const [vaultFiles, setVaultFiles] = useState(() => saved.vaultFiles || INITIAL_VAULT_FILES);
  const [branchFilter, setBranchFilter] = useState("All");
  const [phaseFilter, setPhaseFilter] = useState("All");
  const [dragOver, setDragOver] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const fileInputRef = useRef(null);

  // Docs state
  const [docs, setDocs] = useState(() => saved.docs || INITIAL_DOCS);
  const [activeDocId, setActiveDocId] = useState(() => (saved.docs?.[0]?.id) || INITIAL_DOCS[0].id);

  // Sheets state
  const [sheet, setSheet] = useState(() => saved.sheet || INITIAL_SHEET);

  // Slides state
  const [slides, setSlides] = useState(() => saved.slides || INITIAL_SLIDES);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [presentMode, setPresentMode] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(VAULT_KEY, JSON.stringify({ vaultFiles, docs, sheet, slides }));
    } catch { }
  }, [vaultFiles, docs, sheet, slides]);

  const activeDoc = docs.find((d) => d.id === activeDocId) || docs[0];
  const activeSlide = slides[activeSlideIdx] || slides[0];

  // Real File Import Handler (supports ALL construction, architecture, engineering, design, pre/post-prod files)
  function handleIncomingFiles(fileList) {
    const arr = Array.from(fileList || []);
    if (!arr.length) return;
    arr.forEach((file) => {
      const meta = classifyFile(file.name);
      const ext = (file.name.split(".").pop() || "").toLowerCase();
      const isText = ["txt", "md", "csv", "json", "xml", "svg", "geojson", "kml"].includes(ext);
      const isImg = ["png", "jpg", "jpeg", "webp"].includes(ext);

      const addRecord = (previewText, imgUrl) => {
        const rec = {
          id: `vf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: file.name,
          size: file.size,
          branch: meta.branch,
          phase: meta.phase,
          badge: meta.badge,
          updated: "Just imported",
          preview: previewText || `${meta.branch} · ${meta.phase} asset (${formatBytes(file.size)}) ready for coordination`,
          imgUrl: imgUrl || null
        };
        setVaultFiles((prev) => [rec, ...prev]);
        setPreviewFile(rec);
      };

      if (isText && file.size < 512000) {
        const reader = new FileReader();
        reader.onload = () => addRecord(String(reader.result || "").slice(0, 1200), null);
        reader.onerror = () => addRecord(null, null);
        reader.readAsText(file);
      } else if (isImg && file.size < 4000000) {
        const reader = new FileReader();
        reader.onload = () => addRecord(`Image asset (${formatBytes(file.size)})`, String(reader.result || ""));
        reader.onerror = () => addRecord(null, null);
        reader.readAsDataURL(file);
      } else {
        addRecord(null, null);
      }
    });
    onNotify?.(`Imported ${arr.length} file${arr.length > 1 ? "s" : ""} into Brix Vault`);
  }

  function importCsvToSheet(fileRec) {
    const lines = String(fileRec.preview || "").split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) {
      onNotify?.("Converted file metadata into new Sheet row");
      setSheet((prev) => ({
        ...prev,
        rows: [...prev.rows, [fileRec.badge, fileRec.branch, fileRec.name, "1", "0", "=D" + (prev.rows.length + 1) + "*E" + (prev.rows.length + 1), "Imported"]]
      }));
      setMode("sheets");
      return;
    }
    const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
    const rows = lines.slice(1, 25).map((ln) => ln.split(",").map((c) => c.trim().replace(/^"|"$/g, "")));
    setSheet({ title: fileRec.name, headers, rows });
    setMode("sheets");
    onNotify?.(`Opened ${fileRec.name} in Brix Sheets`);
  }

  // Export Helpers
  function downloadText(filename, content, mime = "text/plain;charset=utf-8") {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportDocMarkdown() {
    if (!activeDoc) return;
    downloadText(`${activeDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`, activeDoc.content, "text/markdown;charset=utf-8");
    onNotify?.(`Exported ${activeDoc.title}.md`);
  }

  function exportSheetCsv() {
    const csv = [
      sheet.headers.join(","),
      ...sheet.rows.map((r) => r.map((c) => `"${String(evalSheetCell(c, r, sheet.rows)).replace(/"/g, '""')}"`).join(","))
    ].join("\n");
    downloadText(`${sheet.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`, csv, "text/csv;charset=utf-8");
    onNotify?.(`Exported ${sheet.title}.csv`);
  }

  function exportSlidesHtml() {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Brix Deck</title><style>body{font-family:Inter,sans-serif;background:#090a0d;color:#fff;margin:0;padding:32px}section{max-width:960px;margin:0 auto 28px;padding:48px;border-radius:20px;background:#12141b;border:1px solid rgba(255,255,255,0.12)}h1{font-size:36px;margin:8px 0}ul{line-height:1.8;font-size:18px}</style></head><body>${slides
      .map((s) => `<section><div style="opacity:.6;font-size:12px;letter-spacing:.08em">${s.kicker}</div><h1>${s.title}</h1><p style="opacity:.75;font-size:18px">${s.subtitle}</p><ul>${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul></section>`)
      .join("")}</body></html>`;
    downloadText("brix-executive-deck.html", html, "text/html;charset=utf-8");
    onNotify?.("Exported Brix Slides deck (.html)");
  }

  const branches = ["All", "Architecture & BIM", "Structural & MEP", "Civil, Survey & LiDAR", "Schedule & Controls (P6)", "Design & Pre-Prod", "Post-Prod & Reality Capture", "Commercial & BoQ", "Submittals & Specs"];
  const phases = ["All", "Pre-Prod", "Design", "Prod", "Post-Prod"];

  const filteredVault = vaultFiles.filter((f) => {
    if (branchFilter !== "All" && f.branch !== branchFilter) return false;
    if (phaseFilter !== "All" && f.phase !== phaseFilter) return false;
    return true;
  });

  const sheetGrandTotal = sheet.rows.reduce((sum, r) => {
    const val = parseFloat(String(evalSheetCell(r[5], r, sheet.rows)).replace(/,/g, "")) || 0;
    return sum + val;
  }, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Top Studio Mode Switcher */}
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 className="brix-card__title">Brix Studio · Universal AEC Import Vault, Docs, Sheets &amp; Slides</h2>
            <p className="brix-card__sub">
              Import Brix BIM, IFC, AutoCAD, ETABS, Navisworks, P6, LiDAR, Brix Design, 3D &amp; media files across Pre-Prod, Design, Prod, and Post-Prod, or author live Docs, Sheets, and Slides.
            </p>
          </div>
          <div className="brix-seg">
            {[
              { id: "vault", label: `Import Vault (${vaultFiles.length})` },
              { id: "docs", label: `Docs (${docs.length})` },
              { id: "sheets", label: "Sheets" },
              { id: "slides", label: `Slides (${slides.length})` }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={`brix-seg__btn ${mode === t.id ? "is-active" : ""}`}
                onClick={() => setMode(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* ===================== 1. UNIVERSAL AEC / DESIGN / PROD IMPORT VAULT ===================== */}
        {mode === "vault" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              className={`brix-dropzone ${dragOver ? "is-dragover" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleIncomingFiles(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={ACCEPTED_EXTENSIONS}
                style={{ display: "none" }}
                onChange={(e) => {
                  handleIncomingFiles(e.target.files);
                  e.target.value = "";
                }}
              />
              <HugeiconsIcon icon={File01Icon} size={26} strokeWidth={1.7} />
              <strong>Drop any Construction, Architecture, Engineering, Design, Pre-Prod, Prod, or Post-Prod file</strong>
              <p>
                Supports .RVT · .IFC · .DWG · .DXF · .SKP · .3DM · .NWD · .ETABS · .E57 · .LAS · .SHP · .XER · .MPP · .GLB · .FBX · .USDZ · .FIG · .PSD · .PDF · .XLSX · .CSV · .DOCX · .PPTX · .MP4 · .EXR
              </p>
              <span className="brix-btn brix-btn--primary brix-btn--sm">Browse Files from Computer</span>
            </div>

            {/* Phase & Engineering Branch Filters */}
            <div className="brix-db-toolbar-row">
              <div className="brix-db-toolbar-group">
                <div className="brix-seg">
                  {phases.map((ph) => (
                    <button
                      key={ph}
                      type="button"
                      className={`brix-seg__btn ${phaseFilter === ph ? "is-active" : ""}`}
                      onClick={() => setPhaseFilter(ph)}
                    >
                      {ph}
                    </button>
                  ))}
                </div>
              </div>
              <div className="brix-db-toolbar-group">
                <select
                  className="brix-project-select"
                  value={branchFilter}
                  onChange={(e) => setBranchFilter(e.target.value)}
                  aria-label="Filter by architecture or engineering branch"
                  style={{ minHeight: 34, paddingLeft: 12, paddingRight: 30, fontSize: 13 }}
                >
                  {branches.map((b) => (
                    <option key={b} value={b}>{b === "All" ? "All Branches (Arch & Eng)" : b}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="brix-grid-2" style={{ alignItems: "start" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {filteredVault.map((f) => (
                  <div
                    key={f.id}
                    className={`brix-inner-row ${previewFile?.id === f.id ? "is-selected-row" : ""}`}
                    style={{ cursor: "pointer", padding: "11px 13px", gap: 12 }}
                    onClick={() => setPreviewFile(f)}
                  >
                    <FileTypeLogo filename={f.name} size={38} />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <strong style={{ fontSize: 13.5, wordBreak: "break-all" }}>{f.name}</strong>
                        <span className="brix-prov brix-prov--observed">{f.badge}</span>
                        <span className="brix-prov">{f.phase}</span>
                      </div>
                      <div style={{ fontSize: 12.5, color: "var(--brix-muted)", marginTop: 3 }}>
                        {f.branch} · {formatBytes(f.size)} · {f.updated}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setVaultFiles((prev) => prev.filter((x) => x.id !== f.id));
                        if (previewFile?.id === f.id) setPreviewFile(null);
                      }}
                      aria-label={`Remove ${f.name}`}
                    >
                      <HugeiconsIcon icon={Cancel01Icon} size={13} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 12, padding: 16 }}>
                {previewFile ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <strong style={{ fontSize: 15 }}>{previewFile.name}</strong>
                      <span className="brix-prov brix-prov--confirmed">{previewFile.phase}</span>
                    </div>
                    <div style={{ fontSize: 13, color: "var(--brix-muted)" }}>
                      {previewFile.branch} · {formatBytes(previewFile.size)}
                    </div>
                    {previewFile.imgUrl && (
                      <img src={previewFile.imgUrl} alt={previewFile.name} style={{ width: "100%", maxHeight: 220, objectFit: "cover", borderRadius: 10 }} />
                    )}
                    <pre style={{ margin: 0, padding: 12, borderRadius: 10, background: "var(--brix-bg)", border: "1px solid var(--brix-border)", fontSize: 12.5, whiteSpace: "pre-wrap", color: "var(--brix-ink)", maxHeight: 200, overflowY: "auto" }}>
                      {previewFile.preview}
                    </pre>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => importCsvToSheet(previewFile)}>
                        Open in Brix Sheets
                      </button>
                      <button
                        type="button"
                        className="brix-btn brix-btn--ghost brix-btn--sm"
                        onClick={() => {
                          const nd = { id: `doc-${Date.now()}`, title: `Review · ${previewFile.name}`, updated: "Just created", content: `# ${previewFile.name}\n\n**Branch:** ${previewFile.branch}\n**Phase:** ${previewFile.phase}\n\n## Extracted Notes\n${previewFile.preview}` };
                          setDocs((prev) => [nd, ...prev]);
                          setActiveDocId(nd.id);
                          setMode("docs");
                          onNotify?.("Created Brix Doc from imported file");
                        }}
                      >
                        Create Brix Doc
                      </button>
                      <button
                        type="button"
                        className="brix-btn brix-btn--primary brix-btn--sm"
                        onClick={() => onAskAi?.(`Inspect imported ${previewFile.branch} file ${previewFile.name} (${previewFile.phase}) for clashes, schedule impact, and submittals.`)}
                      >
                        <HugeiconsIcon icon={SparklesIcon} size={13} /> Analyze with AI
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="brix-empty-state">
                    <HugeiconsIcon icon={File01Icon} size={24} />
                    <strong>Select any imported file to inspect</strong>
                    <p>Preview CAD/BIM metadata, open CSVs directly in Brix Sheets, or run AI clash &amp; submittal analysis.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===================== 2. BRIX DOCS (GOOGLE DOCS-STYLE EDITOR) ===================== */}
        {mode === "docs" && (
          <div className="brix-studio-docs-grid">
            <aside style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <button
                type="button"
                className="brix-btn brix-btn--primary brix-btn--sm"
                onClick={() => {
                  const nd = { id: `doc-${Date.now()}`, title: "Untitled Engineering Document", updated: "Just now", content: "# Untitled Document\n\n## Scope & Objectives\n- Write specifications, RFIs, design briefs, or field reports here.\n" };
                  setDocs((prev) => [nd, ...prev]);
                  setActiveDocId(nd.id);
                  onNotify?.("Created new Brix Doc");
                }}
              >
                <HugeiconsIcon icon={Add01Icon} size={14} /> New Document
              </button>
              {docs.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`brix-ring-row ${activeDoc?.id === d.id ? "is-active" : ""}`}
                  style={{ flexDirection: "column", alignItems: "flex-start", gap: 2 }}
                  onClick={() => setActiveDocId(d.id)}
                >
                  <strong style={{ fontSize: 13 }}>{d.title}</strong>
                  <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{d.updated}</span>
                </button>
              ))}
            </aside>

            {activeDoc && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", justifyContent: "space-between" }}>
                  <input
                    type="text"
                    value={activeDoc.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDocs((prev) => prev.map((d) => (d.id === activeDoc.id ? { ...d, title: val, updated: "Saved" } : d)));
                    }}
                    style={{ flex: "1 1 280px", fontSize: 20, fontWeight: 500, letterSpacing: "-0.02em", border: "1px solid var(--brix-border)", borderRadius: 10, padding: "8px 12px", background: "var(--brix-surface-2)", color: "var(--brix-ink)" }}
                  />
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {[
                      { label: "H2", snippet: "\n## Section Heading\n" },
                      { label: "Bullet", snippet: "\n- Action item" },
                      { label: "Checklist", snippet: "\n- [ ] Engineering sign-off" }
                    ].map((fmt) => (
                      <button
                        key={fmt.label}
                        type="button"
                        className="brix-btn brix-btn--ghost brix-btn--sm"
                        onClick={() => {
                          setDocs((prev) => prev.map((d) => (d.id === activeDoc.id ? { ...d, content: d.content + fmt.snippet, updated: "Saved" } : d)));
                        }}
                      >
                        + {fmt.label}
                      </button>
                    ))}
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={exportDocMarkdown}>
                      Export .MD ↓
                    </button>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => window.print()}>
                      Print / PDF
                    </button>
                  </div>
                </div>
                <textarea
                  value={activeDoc.content}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDocs((prev) => prev.map((d) => (d.id === activeDoc.id ? { ...d, content: val, updated: "Saved" } : d)));
                  }}
                  rows={16}
                  style={{ width: "100%", padding: 18, borderRadius: 14, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 14, lineHeight: 1.65, resize: "vertical" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "var(--brix-muted)" }}>
                  <span className="tabular">{activeDoc.content.trim().split(/\s+/).filter(Boolean).length} words · Auto-saved locally</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "#22c55e" }}>
                    <HugeiconsIcon icon={Tick02Icon} size={13} /> Synced to Brix Vault
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===================== 3. BRIX SHEETS (GOOGLE SHEETS-STYLE FORMULA GRID) ===================== */}
        {mode === "sheets" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <input
                type="text"
                value={sheet.title}
                onChange={(e) => setSheet((prev) => ({ ...prev, title: e.target.value }))}
                style={{ flex: "1 1 260px", fontSize: 17, fontWeight: 500, border: "1px solid var(--brix-border)", borderRadius: 10, padding: "7px 12px", background: "var(--brix-surface-2)", color: "var(--brix-ink)" }}
              />
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => {
                    const nextIdx = sheet.rows.length + 1;
                    setSheet((prev) => ({
                      ...prev,
                      rows: [...prev.rows, prev.headers.map((_, ci) => (ci === 0 ? `ITEM-${nextIdx}` : ci === 3 ? "1" : ci === 4 ? "100" : ci === 5 ? `=D${nextIdx}*E${nextIdx}` : ""))]
                    }));
                  }}
                >
                  + Add Row
                </button>
                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => {
                    setSheet((prev) => ({
                      ...prev,
                      headers: [...prev.headers, `Column ${prev.headers.length + 1}`],
                      rows: prev.rows.map((r) => [...r, ""])
                    }));
                  }}
                >
                  + Add Column
                </button>
                <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={exportSheetCsv}>
                  Export CSV ↓
                </button>
              </div>
            </div>

            <div className="brix-table-wrap brix-sheet-wrap">
              <table className="brix-table brix-sheet-table is-clipped">
                <thead>
                  <tr>
                    <th style={{ width: 42 }}>#</th>
                    {sheet.headers.map((h, hi) => (
                      <th key={hi} style={{ width: hi === 2 ? 240 : 140 }}>
                        <input
                          type="text"
                          value={h}
                          onChange={(e) => {
                            const v = e.target.value;
                            setSheet((prev) => ({ ...prev, headers: prev.headers.map((x, idx) => (idx === hi ? v : x)) }));
                          }}
                          style={{ width: "100%", border: 0, background: "transparent", color: "inherit", font: "inherit", fontWeight: 600, outline: "none" }}
                        />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sheet.rows.map((row, ri) => (
                    <tr key={ri}>
                      <td className="tabular" style={{ color: "var(--brix-quiet)", textAlign: "center" }}>{ri + 1}</td>
                      {row.map((cell, ci) => {
                        const isFormula = String(cell).startsWith("=");
                        const displayVal = evalSheetCell(cell, row, sheet.rows);
                        return (
                          <td key={ci}>
                            <input
                              type="text"
                              value={isFormula ? displayVal : cell}
                              title={isFormula ? `Formula: ${cell}` : "Click to edit cell"}
                              onChange={(e) => {
                                const v = e.target.value;
                                setSheet((prev) => ({
                                  ...prev,
                                  rows: prev.rows.map((r, rIdx) => (rIdx === ri ? r.map((c, cIdx) => (cIdx === ci ? v : c)) : r))
                                }));
                              }}
                              style={{ width: "100%", border: 0, background: "transparent", color: isFormula ? "var(--brix-accent)" : "var(--brix-ink)", font: "inherit", fontWeight: isFormula ? 600 : 400, outline: "none" }}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="brix-inner-row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
              <span style={{ fontSize: 13, color: "var(--brix-muted)" }}>
                Supports live formulas (e.g. <code>=D1*E1</code>, <code>=SUM(F1:F5)</code>) · Auto-saved locally
              </span>
              <strong className="tabular" style={{ fontSize: 14 }}>
                Total Value: ${sheetGrandTotal.toLocaleString()}k
              </strong>
            </div>
          </div>
        )}

        {/* ===================== 4. BRIX SLIDES (GOOGLE SLIDES-STYLE DECK BUILDER) ===================== */}
        {mode === "slides" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="brix-btn brix-btn--primary brix-btn--sm"
                  onClick={() => {
                    const ns = { id: `sl-${Date.now()}`, kicker: "NEW SLIDE", title: "Project Milestone Update", subtitle: "Edit headline, bullets, and theme live.", bullets: ["Key engineering deliverable", "Schedule & budget delta", "Next executive decision"], theme: "obsidian" };
                    setSlides((prev) => [...prev, ns]);
                    setActiveSlideIdx(slides.length);
                  }}
                >
                  + Add Slide
                </button>
                <div className="brix-seg">
                  {["obsidian", "cobalt", "light"].map((th) => (
                    <button
                      key={th}
                      type="button"
                      className={`brix-seg__btn ${activeSlide?.theme === th ? "is-active" : ""}`}
                      onClick={() => setSlides((prev) => prev.map((s, idx) => (idx === activeSlideIdx ? { ...s, theme: th } : s)))}
                    >
                      {th[0].toUpperCase() + th.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setPresentMode((v) => !v)}>
                  {presentMode ? "Exit Present" : "Present Deck"}
                </button>
                <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={exportSlidesHtml}>
                  Export Deck (.HTML) ↓
                </button>
              </div>
            </div>

            <div className="brix-slides-grid">
              {/* Filmstrip */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`brix-slide-thumb ${idx === activeSlideIdx ? "is-active" : ""}`}
                    onClick={() => setActiveSlideIdx(idx)}
                  >
                    <span className="tabular" style={{ fontSize: 11, opacity: 0.6 }}>Slide {idx + 1}</span>
                    <strong style={{ fontSize: 12.5 }}>{s.title}</strong>
                  </button>
                ))}
              </div>

              {/* Live 16:9 Slide Canvas */}
              {activeSlide && (
                <div className={`brix-slide-canvas brix-slide-canvas--${activeSlide.theme}`}>
                  <input
                    type="text"
                    value={activeSlide.kicker}
                    onChange={(e) => setSlides((prev) => prev.map((s, i) => (i === activeSlideIdx ? { ...s, kicker: e.target.value } : s)))}
                    className="brix-slide-input brix-slide-input--kicker"
                  />
                  <input
                    type="text"
                    value={activeSlide.title}
                    onChange={(e) => setSlides((prev) => prev.map((s, i) => (i === activeSlideIdx ? { ...s, title: e.target.value } : s)))}
                    className="brix-slide-input brix-slide-input--title"
                  />
                  <input
                    type="text"
                    value={activeSlide.subtitle}
                    onChange={(e) => setSlides((prev) => prev.map((s, i) => (i === activeSlideIdx ? { ...s, subtitle: e.target.value } : s)))}
                    className="brix-slide-input brix-slide-input--sub"
                  />
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                    {activeSlide.bullets.map((b, bi) => (
                      <div key={bi} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <HugeiconsIcon icon={Chart01Icon} size={15} />
                        <input
                          type="text"
                          value={b}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSlides((prev) =>
                              prev.map((s, i) =>
                                i === activeSlideIdx ? { ...s, bullets: s.bullets.map((x, j) => (j === bi ? val : x)) } : s
                              )
                            );
                          }}
                          className="brix-slide-input brix-slide-input--bullet"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Fullscreen Keynote / Slides Presentation Overlay */}
      {presentMode && activeSlide && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 130,
            background: "rgba(6, 7, 10, 0.94)",
            backdropFilter: "blur(18px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 28,
            gap: 18
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Slide Presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPresentMode(false);
          }}
        >
          <div className={`brix-slide-canvas brix-slide-canvas--${activeSlide.theme}`} style={{ width: "min(1040px, 94vw)", maxHeight: "76vh" }}>
            <div className="brix-slide-input--kicker">{activeSlide.kicker}</div>
            <div className="brix-slide-input--title">{activeSlide.title}</div>
            <div className="brix-slide-input--sub">{activeSlide.subtitle}</div>
            <ul style={{ margin: "16px 0 0", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10, fontSize: 18 }}>
              {activeSlide.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setActiveSlideIdx((i) => Math.max(0, i - 1))} disabled={activeSlideIdx === 0}>
              ← Previous
            </button>
            <span className="brix-prov tabular">{activeSlideIdx + 1} / {slides.length}</span>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1))} disabled={activeSlideIdx === slides.length - 1}>
              Next →
            </button>
            <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setPresentMode(false)}>
              Exit Presentation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
