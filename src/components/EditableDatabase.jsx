/* Brix Editable CRM & Supply Chain Database (Brix Docs + Brix Boards + Brix Tasks + Brix Sheets)
 * Inline Cell Editing · Keyboard Nav · Drag-and-Drop Kanban · Gantt Timeline · Custom Columns · Templates
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { getProductImage } from "../utils/productImages.js";
import {
  Add01Icon,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  Layers01Icon,
  Tick02Icon
} from "@hugeicons/core-free-icons";

const STATUS_OPTIONS = [
  { id: "critical", label: "Critical", color: "#ef4444", bg: "rgba(239, 68, 68, 0.14)" },
  { id: "at-risk", label: "At Risk", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)" },
  { id: "pending", label: "Pending", color: "#8b5cf6", bg: "rgba(139, 92, 246, 0.14)" },
  { id: "on-track", label: "On Track", color: "#22c55e", bg: "rgba(34, 197, 94, 0.14)" }
];

const BUILTIN_TEMPLATES = [
  {
    id: "tpl-ofci-elec",
    name: "Hyperscale Electrical OFCI Sprint",
    category: "Supply Chain",
    view: "table",
    desc: "Adds 4 medium-voltage switchgear, UPS, and busway packages with FAT Witness & Energization Priority columns.",
    columns: [
      { key: "fatStatus", label: "FAT Witness", type: "text" },
      { key: "priority", label: "Priority", type: "text" }
    ],
    rows: [
      { name: "13.8kV Main-Tie-Main Switchgear Lineup", spec: "4000A · 65kAIC · Arc-Resistant", vendor: "VoltaGrid Power", project: "DFW 11.034", category: "Electrical · Medium Voltage", status: "critical", needBy: "2027-01-18", floatDays: -9, valueNum: 2850000, owner: "B. Ragaza", fatStatus: "Scheduled Dec 18", priority: "P0 · Blocker" },
      { name: "3.0 MW Lithium-Ion UPS Module B", spec: "480V · UL 1778 · Seismic D", vendor: "CryoCore Systems", project: "DFW 11.034", category: "Electrical · Medium Voltage", status: "at-risk", needBy: "2027-02-02", floatDays: -3, valueNum: 1940000, owner: "M. Reyes", fatStatus: "Pending Witness", priority: "P1 · High" },
      { name: "4000A Sandwich Copper Busway Run", spec: "IP54 · Plug-In Tap Boxes", vendor: "Helios Switchgear", project: "IAD 08.112", category: "Electrical · Medium Voltage", status: "on-track", needBy: "2027-02-14", floatDays: 6, valueNum: 890000, owner: "L. Chen", fatStatus: "Passed", priority: "P2 · Normal" },
      { name: "345kV Step-Down Power Transformer", spec: "120 MVA · ONAN/ONAF", vendor: "Aurelia Grid", project: "CMH 05.019", category: "Electrical · Medium Voltage", status: "pending", needBy: "2027-03-10", floatDays: 12, valueNum: 4120000, owner: "B. Ragaza", fatStatus: "In Fabrication", priority: "P1 · High" }
    ]
  },
  {
    id: "tpl-crm-deals",
    name: "Vendor CRM & Bid Pipeline",
    category: "CRM / Procurement",
    view: "board",
    desc: "Monday/Brix Tasks-style OEM deal board with Deal Stage, Primary Contact, and Bid Delta columns.",
    columns: [
      { key: "dealStage", label: "CRM Stage", type: "text" },
      { key: "contact", label: "OEM Contact", type: "text" }
    ],
    rows: [
      { name: "PKG-310 · Liquid Cooling CDU Framework", spec: "1.5 MW ORv3 · 24 Units", vendor: "CryoCore Systems", project: "DFW 11.034", category: "Mechanical · Cooling", status: "on-track", needBy: "2027-02-20", floatDays: 8, valueNum: 6400000, owner: "B. Ragaza", dealStage: "BAFO Ready", contact: "S. Morales (VP)" },
      { name: "PKG-311 · Tier-4F Backup Generation", spec: "8x 3.25 MW · Acoustic Enc.", vendor: "IronPeak Generation", project: "IAD 08.112", category: "Generation · Standby", status: "at-risk", needBy: "2027-03-04", floatDays: -4, valueNum: 9200000, owner: "D. Patel", dealStage: "Redlining", contact: "R. Alvarez" },
      { name: "PKG-312 · Prefab Electrical Skids", spec: "6x E-House · Factory Tested", vendor: "Helios Switchgear", project: "CMH 05.019", category: "Electrical · Medium Voltage", status: "pending", needBy: "2027-03-22", floatDays: 5, valueNum: 5150000, owner: "M. Reyes", dealStage: "RFP Issued", contact: "K. Tanaka" }
    ]
  },
  {
    id: "tpl-gate-runbook",
    name: "Gate & Crane Logistics Runbook",
    category: "Field Ops",
    view: "timeline",
    desc: "Timeline view for heavy-haul crane lifts with Gate Assignment & Crane Tonnage columns.",
    columns: [
      { key: "gateSlot", label: "Gate Slot", type: "text" },
      { key: "craneRig", label: "Crane / Rigging", type: "text" }
    ],
    rows: [
      { name: "Heavy Haul · Chiller Deck Lift #1", spec: "2,200T Centrifugal · 48,000 lbs", vendor: "Aether Thermal", project: "DFW 11.034", category: "Mechanical · Cooling", status: "at-risk", needBy: "2026-12-22", floatDays: -2, valueNum: 1680000, owner: "Site Ops", gateSlot: "Gate A · 09:00", craneRig: "200T All-Terrain" },
      { name: "Heavy Haul · MV Switchgear Rigging", spec: "4 Crates · Air-Ride Flatbed", vendor: "VoltaGrid Power", project: "DFW 11.034", category: "Electrical · Medium Voltage", status: "critical", needBy: "2026-12-29", floatDays: -11, valueNum: 2100000, owner: "Site Ops", gateSlot: "Gate B · Reroute", craneRig: "60T Mobile Crane" },
      { name: "Busway Staging · Hall 4 Level 2", spec: "14 Crates · Forklift Unload", vendor: "Helios Switchgear", project: "PHX 03.008", category: "Electrical · Medium Voltage", status: "on-track", needBy: "2027-01-05", floatDays: 5, valueNum: 740000, owner: "M. Reyes", gateSlot: "Gate North · 07:30", craneRig: "15k Telehandler" }
    ]
  },
  {
    id: "tpl-cx-l1l5",
    name: "Commissioning (Cx L1–L5) Tracker",
    category: "Commissioning",
    view: "board",
    desc: "Brix Tasks-style commissioning readiness board tracking L1 Factory through L5 Integrated Systems Testing.",
    columns: [
      { key: "cxLevel", label: "Cx Level", type: "text" },
      { key: "witness", label: "CxA Sign-off", type: "text" }
    ],
    rows: [
      { name: "Hall 4 · Integrated Systems Test (IST)", spec: "100% Load Bank · 72h Burn-in", vendor: "CryoCore Systems", project: "DFW 11.034", category: "Electrical · Medium Voltage", status: "on-track", needBy: "2027-02-28", floatDays: 4, valueNum: 450000, owner: "L. Chen", cxLevel: "L5 · IST", witness: "Approved" },
      { name: "CUP · Black-Start Generator Failover", spec: "N+2 Sync Transfer < 10s", vendor: "IronPeak Generation", project: "IAD 08.112", category: "Generation · Standby", status: "pending", needBy: "2027-03-14", floatDays: 2, valueNum: 380000, owner: "D. Patel", cxLevel: "L4 · Functional", witness: "Scheduled" },
      { name: "Roof Cooling Loop · Hydrostatic Flush", spec: "150 PSI · Glycol Mix Verified", vendor: "Aether Thermal", project: "DFW 11.034", category: "Mechanical · Cooling", status: "at-risk", needBy: "2027-01-25", floatDays: -5, valueNum: 290000, owner: "B. Ragaza", cxLevel: "L3 · Pre-Func", witness: "Open Punch" }
    ]
  }
];

function formatMoney(num) {
  const n = Number(num) || 0;
  return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

function parseMoney(str) {
  const cleaned = String(str || "").replace(/[^0-9.-]/g, "");
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

export default function EditableDatabase({
  items = [],
  visibleItems = [],
  filteredCount = 0,
  safePage = 1,
  totalPages = 1,
  pageSize = 25,
  disciplineFilter = "All Disciplines",
  setDisciplineFilter,
  disciplineCategories = [],
  statusFilter = "all",
  setStatusFilter,
  setPdPage,
  simItemId,
  onSelectSim,
  onUpdateItem,
  onAddItem,
  onDuplicateItems,
  onBulkStatus,
  onDeleteRequest,
  onBulkDelete,
  onExportCsv,
  onResetFilters,
  customColumns = [],
  onAddColumn,
  savedTemplates = [],
  onApplyTemplate,
  onSaveCurrentTemplate,
  onNotify
}) {
  const [viewMode, setViewMode] = useState("table"); // table | board | timeline
  const [groupBy, setGroupBy] = useState("none"); // none | status | project
  const DEFAULT_COL_WIDTHS = {
    code: 132,
    name: 230,
    spec: 195,
    vendor: 165,
    owner: 120,
    needBy: 108,
    floatDays: 84,
    value: 104,
    status: 126,
    actions: 112
  };
  const [colWidths, setColWidths] = useState(() => {
    try {
      const saved = localStorage.getItem("brix_col_widths_v1");
      if (saved) return { ...DEFAULT_COL_WIDTHS, ...JSON.parse(saved) };
    } catch { }
    return DEFAULT_COL_WIDTHS;
  });
  const [wrapCells, setWrapCells] = useState(false);
  const [rowDensity, setRowDensity] = useState("default"); // compact | default | tall
  const [colsMenuOpen, setColsMenuOpen] = useState(false);

  const BASE_COLUMNS = [
    { key: "code", label: "Code" },
    { key: "name", label: "Equipment" },
    { key: "spec", label: "Specification" },
    { key: "vendor", label: "OEM Vendor" },
    { key: "owner", label: "Owner" },
    { key: "needBy", label: "Need-By" },
    { key: "floatDays", label: "Float" },
    { key: "value", label: "Value" },
    { key: "status", label: "Status" }
  ];

  const [colOrder, setColOrder] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("brix_col_order_v1") || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch { }
    return BASE_COLUMNS.map((c) => c.key);
  });

  const [hiddenCols, setHiddenCols] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("brix_hidden_cols_v1") || "[]");
      if (Array.isArray(saved)) return saved;
    } catch { }
    return [];
  });

  const [rowOrder, setRowOrder] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("brix_row_order_v1") || "[]");
      if (Array.isArray(saved)) return saved;
    } catch { }
    return [];
  });

  const [dragColKey, setDragColKey] = useState(null);
  const [overColKey, setOverColKey] = useState(null);
  const [dragRowId, setDragRowId] = useState(null);
  const [overRowId, setOverRowId] = useState(null);

  const orderedColumns = useMemo(() => {
    const allMap = new Map();
    BASE_COLUMNS.forEach((c) => allMap.set(c.key, { ...c, isCustom: false }));
    (Array.isArray(customColumns) ? customColumns : []).forEach((c) => allMap.set(c.key, { ...c, isCustom: true }));
    const result = [];
    (Array.isArray(colOrder) ? colOrder : []).forEach((k) => {
      if (allMap.has(k)) {
        result.push(allMap.get(k));
        allMap.delete(k);
      }
    });
    allMap.forEach((c) => result.push(c));
    return result;
  }, [colOrder, customColumns]);

  const visibleColumns = useMemo(
    () => orderedColumns.filter((c) => !hiddenCols.includes(c.key)),
    [orderedColumns, hiddenCols]
  );

  function moveColumnTo(fromKey, toKey) {
    if (!fromKey || !toKey || fromKey === toKey) return;
    const keys = orderedColumns.map((c) => c.key);
    const fromIdx = keys.indexOf(fromKey);
    const toIdx = keys.indexOf(toKey);
    if (fromIdx === -1 || toIdx === -1) return;
    const next = [...keys];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setColOrder(next);
    try { localStorage.setItem("brix_col_order_v1", JSON.stringify(next)); } catch { }
    onNotify?.(`Moved column "${orderedColumns[fromIdx]?.label}"`);
  }

  function toggleColumnVisibility(key) {
    setHiddenCols((prev) => {
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key];
      try { localStorage.setItem("brix_hidden_cols_v1", JSON.stringify(next)); } catch { }
      return next;
    });
  }

  function resetTableLayout() {
    const defKeys = BASE_COLUMNS.map((c) => c.key);
    setColOrder(defKeys);
    setHiddenCols([]);
    setColWidths(DEFAULT_COL_WIDTHS);
    setRowOrder([]);
    try {
      localStorage.removeItem("brix_col_order_v1");
      localStorage.removeItem("brix_hidden_cols_v1");
      localStorage.removeItem("brix_col_widths_v1");
      localStorage.removeItem("brix_row_order_v1");
    } catch { }
    onNotify?.("Reset column order, widths, and row order to defaults");
  }

  function moveRowTo(fromId, toId) {
    if (!fromId || !toId || fromId === toId) return;
    const currentIds = sortedVisible.map((r) => r.id);
    const fromIdx = currentIds.indexOf(fromId);
    const toIdx = currentIds.indexOf(toId);
    if (fromIdx === -1 || toIdx === -1) return;
    const next = [...currentIds];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setRowOrder(next);
    try { localStorage.setItem("brix_row_order_v1", JSON.stringify(next)); } catch { }
    onNotify?.("Reordered table row position");
  }

  function startColResize(e, key) {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startW = colWidths[key] || 140;
    const onMove = (ev) => {
      const nextW = Math.max(72, Math.min(520, startW + (ev.clientX - startX)));
      setColWidths((prev) => {
        const updated = { ...prev, [key]: nextW };
        try {
          localStorage.setItem("brix_col_widths_v1", JSON.stringify(updated));
        } catch { }
        return updated;
      });
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      document.body.style.cursor = "";
    };
    document.body.style.cursor = "col-resize";
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  function resetColWidth(key) {
    setColWidths((prev) => {
      const updated = { ...prev, [key]: DEFAULT_COL_WIDTHS[key] || 140 };
      try {
        localStorage.setItem("brix_col_widths_v1", JSON.stringify(updated));
      } catch { }
      return updated;
    });
  }

  const [sortBy, setSortBy] = useState("default"); // default | float | value | needBy
  const [automationsOpen, setAutomationsOpen] = useState(false);
  const [automations, setAutomations] = useState([
    { id: "auto-1", label: "When Float drops below 0d -> Auto-set Status to At Risk / Critical", enabled: true },
    { id: "auto-2", label: "When Status changes to Critical -> Emit instant escalation alert", enabled: true },
    { id: "auto-3", label: "When Status changes to On Track -> Stamp user-confirmed provenance", enabled: true }
  ]);
  const [editingCell, setEditingCell] = useState(null); // { id, field }
  const [editValue, setEditValue] = useState("");
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [peekItemId, setPeekItemId] = useState(null);
  const [peekComment, setPeekComment] = useState("");
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [newTplName, setNewTplName] = useState("");
  const [addColOpen, setAddColOpen] = useState(false);
  const [newColLabel, setNewColLabel] = useState("");
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverStatus, setDragOverStatus] = useState(null);

  const peekItem = useMemo(() => items.find((i) => i.id === peekItemId) || null, [items, peekItemId]);

  // Live Brix Sheets Summary Bar Calculations
  const summaryStats = useMemo(() => {
    const totalVal = items.reduce((s, it) => s + (Number(it.valueNum) || parseMoney(it.value)), 0);
    const avgFloat = items.length ? items.reduce((s, it) => s + (Number(it.floatDays) || 0), 0) / items.length : 0;
    const crit = items.filter((it) => it.status === "critical").length;
    return {
      totalVal,
      avgFloat: avgFloat.toFixed(1),
      critPct: items.length ? ((crit / items.length) * 100).toFixed(1) : "0.0"
    };
  }, [items]);

  const startEdit = (item, field) => {
    setEditingCell({ id: item.id, field });
    const raw = field === "value" ? (item.valueNum || parseMoney(item.value)) : (item[field] ?? "");
    setEditValue(String(raw));
  };

  const sortedVisible = useMemo(() => {
    const arr = [...visibleItems];
    if (sortBy === "float") arr.sort((a, b) => (a.floatDays || 0) - (b.floatDays || 0));
    else if (sortBy === "value") arr.sort((a, b) => (b.valueNum || 0) - (a.valueNum || 0));
    else if (sortBy === "needBy") arr.sort((a, b) => String(a.needBy).localeCompare(String(b.needBy)));
    else if (rowOrder.length > 0) {
      const rank = new Map(rowOrder.map((id, idx) => [id, idx]));
      arr.sort((a, b) => (rank.has(a.id) ? rank.get(a.id) : 99999) - (rank.has(b.id) ? rank.get(b.id) : 99999));
    }
    return arr;
  }, [visibleItems, sortBy, rowOrder]);

  const groupedSections = useMemo(() => {
    if (groupBy === "none") return [{ key: "all", label: null, color: "#296ef1", rows: sortedVisible }];
    if (groupBy === "status") {
      return STATUS_OPTIONS.map((st) => ({
        key: st.id,
        label: st.label,
        color: st.color,
        rows: sortedVisible.filter((r) => r.status === st.id)
      })).filter((g) => g.rows.length > 0);
    }
    const map = new Map();
    sortedVisible.forEach((r) => {
      const k = r.project || "Unassigned";
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(r);
    });
    return Array.from(map.entries()).map(([k, rows]) => ({ key: k, label: k, color: "#296ef1", rows }));
  }, [sortedVisible, groupBy]);

  const commitEdit = (item, field, nextValOverride) => {
    const val = nextValOverride !== undefined ? nextValOverride : editValue;
    const autoFloat = automations.find((a) => a.id === "auto-1")?.enabled;
    const autoCrit = automations.find((a) => a.id === "auto-2")?.enabled;
    let patch = {};
    if (field === "floatDays") {
      const num = parseInt(val, 10);
      const safeNum = Number.isFinite(num) ? num : 0;
      const nextStatus = autoFloat
        ? (safeNum <= -10 ? "critical" : safeNum < 0 ? "at-risk" : item.status === "critical" ? "on-track" : item.status)
        : item.status;
      patch = {
        floatDays: safeNum,
        status: nextStatus,
        provenance: "user-confirmed",
        sourceNote: "Inline sheet edit by B. Ragaza"
      };
      if (autoCrit && nextStatus === "critical") {
        onNotify?.(`Automation fired: ${item.code} escalated to Critical`);
      }
    } else if (field === "value") {
      const num = parseMoney(val);
      patch = { valueNum: num, value: formatMoney(num), provenance: "user-confirmed", sourceNote: "Inline sheet edit by B. Ragaza" };
    } else {
      patch = { [field]: val, provenance: "user-confirmed", sourceNote: "Inline sheet edit by B. Ragaza" };
    }
    onUpdateItem(item.id, patch);
    setEditingCell(null);
  };

  const handleCellKeyDown = (e, item, field, rowIdx) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commitEdit(item, field);
      const nextRow = visibleItems[rowIdx + 1];
      if (nextRow) {
        setTimeout(() => startEdit(nextRow, field), 10);
      }
    } else if (e.key === "Escape") {
      setEditingCell(null);
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAllVisible = () => {
    const allSelected = visibleItems.length > 0 && visibleItems.every((i) => selectedIds.has(i.id));
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(visibleItems.map((i) => i.id)));
    }
  };

  const handleQuickAddRow = (statusOverride = "pending") => {
    const created = onAddItem({
      name: "Untitled OFCI Package",
      spec: "Click to edit spec · UL Listed",
      vendor: "VoltaGrid Power",
      project: "DFW 11.034",
      category: disciplineFilter === "All Disciplines" ? "Electrical · Medium Voltage" : disciplineFilter,
      status: statusOverride,
      needBy: "2027-04-01",
      floatDays: 0,
      valueNum: 500000,
      owner: "B. Ragaza"
    });
    if (created && viewMode === "table") {
      setTimeout(() => startEdit(created, "name"), 30);
    }
  };

  const renderEditableCell = (item, field, rowIdx, opts = {}) => {
    const isEditing = editingCell?.id === item.id && editingCell?.field === field;
    if (isEditing) {
      return (
        <input
          type={opts.type || "text"}
          autoFocus
          className="brix-sheet-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={() => commitEdit(item, field)}
          onKeyDown={(e) => handleCellKeyDown(e, item, field, rowIdx)}
        />
      );
    }
    const display =
      field === "floatDays"
        ? item.floatDays > 0 ? `+${item.floatDays}d` : `${item.floatDays}d`
        : field === "value"
          ? item.value || formatMoney(item.valueNum)
          : (item[field] || "-");
    return (
      <button
        type="button"
        className={`brix-sheet-cell ${opts.tabular ? "tabular" : ""} ${opts.bold ? "is-bold" : ""}`}
        onClick={() => startEdit(item, field)}
        title="Click to edit inline"
      >
        {display}
      </button>
    );
  };

  const allTemplates = [...BUILTIN_TEMPLATES, ...savedTemplates];

  return (
    <section className="brix-card">
      {/* Brix Docs / Monday / Brix Tasks Multi-View Toolbar */}
      <div className="brix-card__head">
        <div>
          <h2 className="brix-card__title">Master P&amp;D Database · Editable CRM Workspace</h2>
          <p className="brix-card__sub">
            Click any cell to edit inline (Enter to advance), drag Kanban cards across statuses, add custom columns, or apply templates.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <div className="brix-seg" role="tablist" aria-label="Database view mode">
            {[
              { id: "table", label: "Sheet" },
              { id: "board", label: "Kanban" },
              { id: "timeline", label: "Timeline" }
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={viewMode === v.id}
                className={`brix-seg__btn ${viewMode === v.id ? "is-active" : ""}`}
                onClick={() => setViewMode(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => setTemplatesOpen(true)}
          >
            <HugeiconsIcon icon={Layers01Icon} size={14} strokeWidth={1.9} />
            <span>Templates ({allTemplates.length})</span>
          </button>

          <button
            type="button"
            className="brix-btn brix-btn--primary brix-btn--sm"
            onClick={() => handleQuickAddRow("pending")}
          >
            <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2.2} />
            <span>New Row</span>
          </button>
        </div>
      </div>

      {/* Filters + Export + Column Controls (Strict Single-Line Toolbar) */}
      <div className="brix-db-toolbar-row">
        <div className="brix-db-toolbar-group">
          <div className="brix-select-wrap" style={{ flexShrink: 0 }}>
            <select
              className="brix-project-select"
              aria-label="Filter by CSI discipline"
              value={disciplineFilter}
              onChange={(e) => {
                setDisciplineFilter(e.target.value);
                setPdPage(1);
              }}
              style={{ minHeight: 30, fontSize: 11.5, paddingLeft: 10, paddingRight: 28 }}
            >
              {disciplineCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <span className="brix-select-wrap__icon" aria-hidden="true">
              <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={2} />
            </span>
          </div>

          <div className="brix-seg" style={{ flexShrink: 0 }}>
            {["all", "critical", "at-risk", "on-track", "pending"].map((st) => (
              <button
                key={st}
                type="button"
                className={`brix-seg__btn ${statusFilter === st ? "is-active" : ""}`}
                style={{ fontSize: 11.5, padding: "0 9px", minHeight: 26 }}
                onClick={() => {
                  setStatusFilter(st);
                  setPdPage(1);
                }}
              >
                {st === "all" ? "All" : st === "at-risk" ? "At Risk" : st === "on-track" ? "On Track" : st[0].toUpperCase() + st.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="brix-db-toolbar-group">
          <select
            className="brix-project-select"
            aria-label="Group rows"
            value={groupBy}
            onChange={(e) => setGroupBy(e.target.value)}
            style={{ minHeight: 30, paddingLeft: 10, paddingRight: 28, fontSize: 11.5, flexShrink: 0 }}
          >
            <option value="none">Group: None</option>
            <option value="status">Group: Status</option>
            <option value="project">Group: Campus</option>
          </select>
          <select
            className="brix-project-select"
            aria-label="Sort rows"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ minHeight: 30, paddingLeft: 10, paddingRight: 28, fontSize: 11.5, flexShrink: 0 }}
          >
            <option value="default">Sort: Default</option>
            <option value="float">Sort: Worst Float</option>
            <option value="value">Sort: Highest Value</option>
            <option value="needBy">Sort: Need-By Date</option>
          </select>
          <button
            type="button"
            className={`brix-btn brix-btn--sm ${automationsOpen ? "brix-btn--primary" : "brix-btn--ghost"}`}
            style={{ minHeight: 30, padding: "0 10px", fontSize: 11.5, flexShrink: 0 }}
            onClick={() => setAutomationsOpen((v) => !v)}
          >
            Automations ({automations.filter((a) => a.enabled).length})
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            style={{ minHeight: 30, padding: "0 10px", fontSize: 11.5, flexShrink: 0 }}
            onClick={() => setRowDensity((d) => (d === "default" ? "compact" : d === "compact" ? "tall" : "default"))}
            title="Cycle row height density"
          >
            Density: {rowDensity === "compact" ? "Compact" : rowDensity === "tall" ? "Tall" : "Default"}
          </button>
          <button
            type="button"
            className={`brix-btn brix-btn--sm ${colsMenuOpen ? "brix-btn--primary" : "brix-btn--ghost"}`}
            style={{ minHeight: 30, padding: "0 10px", fontSize: 11.5, flexShrink: 0 }}
            onClick={() => setColsMenuOpen((v) => !v)}
          >
            Columns ({visibleColumns.length}/{orderedColumns.length})
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            style={{ minHeight: 30, padding: "0 10px", fontSize: 11.5, flexShrink: 0 }}
            onClick={() => setWrapCells((v) => !v)}
            title="Toggle Brix Sheets-style single-line clip vs wrapped text"
          >
            {wrapCells ? "Text: Wrap" : "Text: Clip"}
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            style={{ minHeight: 30, padding: "0 10px", fontSize: 11.5, flexShrink: 0 }}
            onClick={() => setAddColOpen((v) => !v)}
          >
            + Add Column
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            style={{ minHeight: 30, padding: "0 10px", fontSize: 11.5, flexShrink: 0 }}
            onClick={() => onExportCsv(selectedIds.size > 0 ? Array.from(selectedIds) : null)}
          >
            Export CSV ↓
          </button>
        </div>
      </div>

      {/* Live Column Visibility & Reorder Manager */}
      {colsMenuOpen && (
        <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8, borderColor: "var(--brix-accent)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <strong style={{ fontSize: 13 }}>Columns · Drag headers or click arrows to reorder &amp; toggle visibility</strong>
            <div style={{ display: "flex", gap: 6 }}>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={resetTableLayout}>Reset Layout</button>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setColsMenuOpen(false)}>Done</button>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {orderedColumns.map((col, idx) => (
              <div key={col.key} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 10px", borderRadius: 12, background: "var(--brix-surface)", border: "1px solid var(--brix-border)" }}>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, cursor: "pointer", color: "var(--brix-ink)" }}>
                  <input
                    type="checkbox"
                    checked={!hiddenCols.includes(col.key)}
                    onChange={() => toggleColumnVisibility(col.key)}
                  />
                  <span>{col.label}</span>
                </label>
                <button
                  type="button"
                  disabled={idx === 0}
                  aria-label={`Move ${col.label} left`}
                  onClick={() => idx > 0 && moveColumnTo(col.key, orderedColumns[idx - 1].key)}
                  style={{ border: 0, background: "transparent", color: "var(--brix-muted)", cursor: idx === 0 ? "not-allowed" : "pointer", padding: "0 2px" }}
                >
                  ←
                </button>
                <button
                  type="button"
                  disabled={idx === orderedColumns.length - 1}
                  aria-label={`Move ${col.label} right`}
                  onClick={() => idx < orderedColumns.length - 1 && moveColumnTo(col.key, orderedColumns[idx + 1].key)}
                  style={{ border: 0, background: "transparent", color: "var(--brix-muted)", cursor: idx === orderedColumns.length - 1 ? "not-allowed" : "pointer", padding: "0 2px" }}
                >
                  →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live Brix Boards Automations Panel */}
      {automationsOpen && (
        <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8, borderColor: "var(--brix-accent)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong style={{ fontSize: 13 }}>Workflow Automations (Live Rules)</strong>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setAutomationsOpen(false)}>Close</button>
          </div>
          {automations.map((auto) => (
            <label key={auto.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, fontSize: 12.5, cursor: "pointer" }}>
              <span>{auto.label}</span>
              <input
                type="checkbox"
                checked={auto.enabled}
                onChange={() => {
                  setAutomations((prev) => prev.map((a) => a.id === auto.id ? { ...a, enabled: !a.enabled } : a));
                  onNotify?.(`Toggled automation rule`);
                }}
              />
            </label>
          ))}
        </div>
      )}

      {/* Inline Add Custom Column Bar */}
      {addColOpen && (
        <form
          className="brix-inner-row"
          style={{ borderColor: "var(--brix-accent)", gap: 10, flexWrap: "wrap" }}
          onSubmit={(e) => {
            e.preventDefault();
            if (!newColLabel.trim()) return;
            const key = "col_" + newColLabel.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_") + "_" + Date.now().toString(36).slice(-3);
            onAddColumn({ key, label: newColLabel.trim(), type: "text" });
            setNewColLabel("");
            setAddColOpen(false);
          }}
        >
          <strong style={{ fontSize: 12.5 }}>New CRM Column:</strong>
          <input
            type="text"
            autoFocus
            placeholder="e.g. PO Number, Priority, Submittal Rev, Notes..."
            value={newColLabel}
            onChange={(e) => setNewColLabel(e.target.value)}
            style={{
              flex: "1 1 220px",
              minHeight: 34,
              padding: "0 12px",
              borderRadius: 10,
              border: "1px solid var(--brix-border-strong)",
              background: "var(--brix-panel)",
              color: "var(--brix-ink)",
              font: "inherit",
              fontSize: 13
            }}
          />
          <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Add Column</button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setAddColOpen(false)}>Cancel</button>
        </form>
      )}

      {/* Bulk Action Bar (Brix Boards / Brix Tasks Style) */}
      {selectedIds.size > 0 && (
        <div className="brix-bulk-bar">
          <strong className="tabular" style={{ fontSize: 13 }}>{selectedIds.size} selected</strong>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            {STATUS_OPTIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => {
                  onBulkStatus(Array.from(selectedIds), st.id);
                  setSelectedIds(new Set());
                }}
              >
                <span className="brix-legend-dot" style={{ background: st.color }} />
                Set {st.label}
              </button>
            ))}
            <button
              type="button"
              className="brix-btn brix-btn--ghost brix-btn--sm"
              onClick={() => {
                onDuplicateItems(Array.from(selectedIds));
                setSelectedIds(new Set());
              }}
            >
              Duplicate
            </button>
            <button
              type="button"
              className="brix-btn brix-btn--danger brix-btn--sm"
              onClick={() => {
                onBulkDelete(Array.from(selectedIds));
                setSelectedIds(new Set());
              }}
            >
              Archive Selected
            </button>
            <button
              type="button"
              className="brix-btn brix-btn--ghost brix-btn--sm"
              onClick={() => setSelectedIds(new Set())}
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* ===================== VIEW 1: EDITABLE SPREADSHEET TABLE ===================== */}
      {viewMode === "table" && (
        <>
          <div className="brix-table-wrap brix-sheet-wrap">
            <table className={`brix-table brix-sheet-table brix-sheet--${rowDensity} ${wrapCells ? "is-wrapped" : "is-clipped"}`}>
              <thead>
                <tr>
                  <th style={{ width: 58 }}>
                    <input
                      type="checkbox"
                      aria-label="Select all visible rows"
                      checked={visibleItems.length > 0 && visibleItems.every((i) => selectedIds.has(i.id))}
                      onChange={toggleSelectAllVisible}
                    />
                  </th>
                  {visibleColumns.map((col) => (
                    <th
                      key={col.key}
                      draggable
                      onDragStart={(e) => {
                        setDragColKey(col.key);
                        e.dataTransfer.effectAllowed = "move";
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (dragColKey && dragColKey !== col.key) setOverColKey(col.key);
                      }}
                      onDragLeave={() => {
                        if (overColKey === col.key) setOverColKey(null);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (dragColKey && dragColKey !== col.key) moveColumnTo(dragColKey, col.key);
                        setDragColKey(null);
                        setOverColKey(null);
                      }}
                      onDragEnd={() => {
                        setDragColKey(null);
                        setOverColKey(null);
                      }}
                      className={`brix-draggable-th ${overColKey === col.key ? "is-col-drop-target" : ""}`}
                      style={{ width: colWidths[col.key] || 140 }}
                      title="Drag column header to reorder · Drag right edge to resize"
                    >
                      <span className="brix-th-label">⋮⋮ {col.label}</span>
                      <span
                        className="brix-col-resizer"
                        title="Drag to resize column · Double-click to reset"
                        onPointerDown={(e) => startColResize(e, col.key)}
                        onDoubleClick={() => resetColWidth(col.key)}
                      />
                    </th>
                  ))}
                  <th style={{ width: colWidths.actions || 112 }}>
                    <span className="brix-th-label">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleItems.length === 0 ? (
                  <tr>
                    <td colSpan={2 + visibleColumns.length}>
                      <div className="brix-empty-state">
                        <strong>No packages match your active filters.</strong>
                        <span>Reset filters or apply a template to populate rows immediately.</span>
                        <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={onResetFilters}>
                          Reset filters
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  groupedSections.map((grp) => (
                    <React.Fragment key={grp.key}>
                      {grp.label && (
                        <tr>
                          <td colSpan={2 + visibleColumns.length} style={{ padding: "8px 10px", background: "var(--brix-surface-2)", borderLeft: `4px solid ${grp.color}` }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12.5 }}>
                              <strong style={{ color: grp.color }}>{grp.label}</strong>
                              <span className="tabular" style={{ color: "var(--brix-muted)" }}>
                                {grp.rows.length} items · {formatMoney(grp.rows.reduce((s, r) => s + (r.valueNum || 0), 0))}
                              </span>
                            </div>
                          </td>
                        </tr>
                      )}
                      {grp.rows.map((item, rowIdx) => {
                        const stObj = STATUS_OPTIONS.find((s) => s.id === item.status) || STATUS_OPTIONS[2];
                        return (
                          <tr
                            key={item.id}
                            draggable
                            onDragStart={(e) => {
                              if (dragColKey) return;
                              setDragRowId(item.id);
                              e.dataTransfer.effectAllowed = "move";
                            }}
                            onDragOver={(e) => {
                              if (!dragRowId || dragRowId === item.id) return;
                              e.preventDefault();
                              setOverRowId(item.id);
                            }}
                            onDrop={(e) => {
                              if (!dragRowId) return;
                              e.preventDefault();
                              moveRowTo(dragRowId, item.id);
                              setDragRowId(null);
                              setOverRowId(null);
                            }}
                            onDragEnd={() => {
                              setDragRowId(null);
                              setOverRowId(null);
                            }}
                            className={`${selectedIds.has(item.id) ? "is-selected-row" : ""} ${overRowId === item.id ? "is-row-drop-target" : ""}`}
                          >
                            <td style={grp.label ? { borderLeft: `3px solid ${grp.color}` } : undefined}>
                              <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                                <span className="brix-row-drag-handle" title="Drag row to reorder" aria-hidden="true">⋮⋮</span>
                                <input
                                  type="checkbox"
                                  aria-label={`Select ${item.code}`}
                                  checked={selectedIds.has(item.id)}
                                  onChange={() => toggleSelect(item.id)}
                                />
                              </div>
                            </td>
                            {visibleColumns.map((col) => {
                              if (col.key === "code") {
                                return (
                                  <td key={col.key}>
                                    <button
                                      type="button"
                                      className="brix-code-peek"
                                      onClick={() => setPeekItemId(item.id)}
                                      title="Open Brix Docs-style record drawer"
                                    >
                                      <strong>{item.code}</strong>
                                      <span style={{ fontSize: 10.5, color: "var(--brix-accent)" }}>Open ↗</span>
                                    </button>
                                  </td>
                                );
                              }
                              if (col.key === "name") {
                                return (
                                  <td key={col.key}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                      <img
                                        src={getProductImage(item)}
                                        alt={item.name}
                                        loading="lazy"
                                        style={{ width: 36, height: 36, borderRadius: 10, objectFit: "cover", flexShrink: 0 }}
                                      />
                                      <div style={{ flex: 1, minWidth: 0 }}>
                                        {renderEditableCell(item, "name", rowIdx, { bold: true })}
                                      </div>
                                    </div>
                                  </td>
                                );
                              }
                              if (col.key === "needBy") return <td key={col.key}>{renderEditableCell(item, "needBy", rowIdx, { type: "date", tabular: true })}</td>;
                              if (col.key === "floatDays") return <td key={col.key}>{renderEditableCell(item, "floatDays", rowIdx, { type: "number", tabular: true, bold: true })}</td>;
                              if (col.key === "value") return <td key={col.key}>{renderEditableCell(item, "value", rowIdx, { tabular: true })}</td>;
                              if (col.key === "status") {
                                return (
                                  <td key={col.key}>
                                    <select
                                      className="brix-monday-pill"
                                      aria-label={`Status for ${item.code}`}
                                      value={item.status}
                                      style={{ color: stObj.color, background: stObj.bg, borderColor: stObj.color }}
                                      onChange={(e) => {
                                        const nextSt = e.target.value;
                                        onUpdateItem(item.id, {
                                          status: nextSt,
                                          provenance: "user-confirmed",
                                          sourceNote: `Status set to ${nextSt} by B. Ragaza`
                                        });
                                        if (nextSt === "critical" && automations.find((a) => a.id === "auto-2")?.enabled) {
                                          onNotify?.(`Automation fired: ${item.code} escalated to Critical`);
                                        }
                                      }}
                                    >
                                      {STATUS_OPTIONS.map((opt) => (
                                        <option key={opt.id} value={opt.id}>{opt.label}</option>
                                      ))}
                                    </select>
                                  </td>
                                );
                              }
                              return <td key={col.key}>{renderEditableCell(item, col.key, rowIdx)}</td>;
                            })}
                            <td>
                              <div style={{ display: "flex", gap: 5 }}>
                                <button
                                  type="button"
                                  className={`brix-btn brix-btn--sm ${simItemId === item.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
                                  onClick={() => onSelectSim(item.id)}
                                >
                                  {simItemId === item.id ? "Sim" : "Test"}
                                </button>
                                <button
                                  type="button"
                                  className="brix-btn brix-btn--danger brix-btn--sm"
                                  aria-label={`Archive ${item.code}`}
                                  onClick={() => onDeleteRequest(item)}
                                >
                                  <HugeiconsIcon icon={Cancel01Icon} size={13} strokeWidth={2} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </React.Fragment>
                  ))
                )}
              </tbody>
              <tfoot>
                <tr className="brix-sheet-summary">
                  <td colSpan={2}>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={() => handleQuickAddRow("pending")}
                    >
                      + Add Row
                    </button>
                  </td>
                  <td colSpan={4} className="tabular" style={{ color: "var(--brix-muted)", fontSize: 12 }}>
                    COUNT: <strong>{filteredCount.toLocaleString()}</strong> · CRITICAL: <strong>{summaryStats.critPct}%</strong>
                  </td>
                  <td className="tabular" style={{ fontSize: 12 }}>AVG FLOAT</td>
                  <td className="tabular" style={{ fontWeight: 500, fontSize: 12.5 }}>{summaryStats.avgFloat}d</td>
                  <td className="tabular" style={{ fontWeight: 500, fontSize: 12.5, color: "var(--brix-accent)" }}>
                    {formatMoney(summaryStats.totalVal)}
                  </td>
                  <td colSpan={2 + customColumns.length} style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>
                    Live formula rollup · Auto-saved
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="brix-pagination">
            <span className="tabular">
              Showing {filteredCount === 0 ? 0 : (safePage - 1) * pageSize + 1}–
              {Math.min(safePage * pageSize, filteredCount)} of{" "}
              <strong>{filteredCount.toLocaleString()}</strong> records
            </span>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                disabled={safePage <= 1}
                onClick={() => setPdPage((p) => Math.max(1, p - 1))}
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={2} /> Prev
              </button>
              <span className="tabular">Page {safePage} / {totalPages}</span>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                disabled={safePage >= totalPages}
                onClick={() => setPdPage((p) => Math.min(totalPages, p + 1))}
              >
                Next <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
              </button>
            </div>
          </div>
        </>
      )}

      {/* ===================== VIEW 2: DRAG-AND-DROP KANBAN BOARD (ASANA / MONDAY / NOTION) ===================== */}
      {viewMode === "board" && (
        <div className="brix-kanban">
          {STATUS_OPTIONS.map((col) => {
            const colCards = visibleItems.filter((i) => i.status === col.id);
            return (
              <div
                key={col.id}
                className={`brix-kanban-col ${dragOverStatus === col.id ? "is-drop-target" : ""}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverStatus(col.id);
                }}
                onDragLeave={() => setDragOverStatus(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverStatus(null);
                  const id = e.dataTransfer.getData("text/plain") || draggedId;
                  if (id) {
                    onUpdateItem(id, {
                      status: col.id,
                      provenance: "user-confirmed",
                      sourceNote: `Moved to ${col.label} via Kanban Board`
                    });
                    onNotify?.(`Moved card to ${col.label}`);
                  }
                  setDraggedId(null);
                }}
              >
                <div className="brix-kanban-col__head">
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="brix-legend-dot" style={{ background: col.color }} />
                    <strong style={{ fontSize: 13 }}>{col.label}</strong>
                  </div>
                  <span className="brix-prov tabular">{colCards.length}</span>
                </div>

                <div className="brix-kanban-cards">
                  {colCards.map((card) => (
                    <article
                      key={card.id}
                      draggable
                      onDragStart={(e) => {
                        setDraggedId(card.id);
                        e.dataTransfer.setData("text/plain", card.id);
                      }}
                      className="brix-kanban-card"
                      onClick={() => setPeekItemId(card.id)}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                        <span className="brix-prov tabular">{card.code}</span>
                        <span className="tabular" style={{ fontSize: 11.5, fontWeight: 500, color: col.color }}>
                          {card.floatDays > 0 ? `+${card.floatDays}d` : `${card.floatDays}d`}
                        </span>
                      </div>
                      <strong style={{ fontSize: 13.5, lineHeight: 1.35 }}>{card.name}</strong>
                      <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{card.vendor} · {card.project}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11.5, color: "var(--brix-muted)", marginTop: 4 }}>
                        <span>{card.owner}</span>
                        <strong className="tabular" style={{ color: "var(--brix-ink)" }}>{card.value}</strong>
                      </div>
                    </article>
                  ))}
                </div>

                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  style={{ width: "100%", marginTop: 8 }}
                  onClick={() => handleQuickAddRow(col.id)}
                >
                  + Add {col.label} Card
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================== VIEW 3: INTERACTIVE TIMELINE / GANTT (ASANA / MONDAY) ===================== */}
      {viewMode === "timeline" && (
        <div className="brix-timeline-wrap">
          {visibleItems.slice(0, 14).map((item) => {
            const stObj = STATUS_OPTIONS.find((s) => s.id === item.status) || STATUS_OPTIONS[2];
            const clampedOffset = Math.max(4, Math.min(68, 36 + item.floatDays * 1.6));
            const barWidth = Math.max(16, Math.min(34, (item.leadTimeWeeks || 24) * 0.65));
            return (
              <div key={item.id} className="brix-timeline-row">
                <div className="brix-timeline-meta">
                  <button
                    type="button"
                    className="brix-code-peek"
                    onClick={() => setPeekItemId(item.id)}
                  >
                    <strong>{item.code}</strong> · {item.name}
                  </button>
                  <span style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{item.vendor} · Need-By {item.needBy}</span>
                </div>
                <div className="brix-timeline-track">
                  <div
                    className="brix-timeline-bar"
                    style={{ left: `${clampedOffset}%`, width: `${barWidth}%`, background: stObj.color }}
                    onClick={() => setPeekItemId(item.id)}
                  >
                    <span className="tabular">{item.floatDays > 0 ? `+${item.floatDays}d` : `${item.floatDays}d`}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => onUpdateItem(item.id, { floatDays: item.floatDays - 5, status: item.floatDays - 5 <= -10 ? "critical" : "at-risk" })}
                  >
                    -5d
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => onUpdateItem(item.id, { floatDays: item.floatDays + 5, status: item.floatDays + 5 >= 0 ? "on-track" : "at-risk" })}
                  >
                    +5d
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================== NOTION-STYLE SIDE PEEK RECORD EDITOR ===================== */}
      {peekItem && typeof document !== "undefined" && createPortal(
        <div
          className="brix-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${peekItem.code}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPeekItemId(null);
          }}
        >
          <div className="brix-drawer">
            <div className="brix-drawer__head">
              <div>
                <span className="brix-prov brix-prov--observed">{peekItem.code} · {peekItem.project}</span>
                <h3 style={{ margin: "6px 0 0", fontSize: 17 }}>{peekItem.name}</h3>
              </div>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setPeekItemId(null)} aria-label="Close">
                <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={2} />
              </button>
            </div>
            <div className="brix-drawer__body">
              <img
                src={getProductImage(peekItem)}
                alt={peekItem.name}
                style={{ width: "100%", height: 172, objectFit: "cover", borderRadius: 16, marginBottom: 14, display: "block" }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { key: "name", label: "Equipment Name", type: "text" },
                  { key: "spec", label: "Engineering Specification", type: "text" },
                  { key: "vendor", label: "OEM Vendor", type: "text" },
                  { key: "owner", label: "Owner", type: "text" },
                  { key: "needBy", label: "Need-By Date", type: "date" },
                  { key: "floatDays", label: "Float (Days)", type: "number" },
                  { key: "stage", label: "Current Stage", type: "text" },
                  ...customColumns.map((c) => ({ key: c.key, label: c.label, type: "text" }))
                ].map((f) => (
                  <div key={f.key}>
                    <label className="brix-field-label">{f.label}</label>
                    <input
                      type={f.type}
                      value={peekItem[f.key] ?? ""}
                      onChange={(e) => {
                        const val = f.type === "number" ? parseInt(e.target.value || "0", 10) : e.target.value;
                        onUpdateItem(peekItem.id, { [f.key]: val, provenance: "user-confirmed", sourceNote: "Edited in Side Peek by B. Ragaza" });
                      }}
                      style={{
                        width: "100%",
                        minHeight: 38,
                        padding: "0 12px",
                        borderRadius: 10,
                        border: "1px solid var(--brix-border-strong)",
                        background: "var(--brix-surface-2)",
                        color: "var(--brix-ink)",
                        font: "inherit",
                        fontSize: 13
                      }}
                    />
                  </div>
                ))}

                <div>
                  <label className="brix-field-label">Status</label>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {STATUS_OPTIONS.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        className={`brix-btn brix-btn--sm ${peekItem.status === st.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
                        onClick={() => onUpdateItem(peekItem.id, { status: st.id, provenance: "user-confirmed" })}
                      >
                        <span className="brix-legend-dot" style={{ background: st.color }} />
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Record Comments (Brix Docs / Brix Tasks Activity) */}
                <div style={{ marginTop: 8 }}>
                  <label className="brix-field-label">Activity &amp; Notes ({(peekItem.notes || []).length})</label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 8 }}>
                    {(peekItem.notes || []).map((n, idx) => (
                      <div key={idx} className="brix-inner-row" style={{ padding: "8px 10px", fontSize: 12.5 }}>
                        <span>{n.text}</span>
                        <span style={{ fontSize: 11, color: "var(--brix-muted)", flexShrink: 0 }}>{n.ts}</span>
                      </div>
                    ))}
                  </div>
                  <form
                    style={{ display: "flex", gap: 6 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!peekComment.trim()) return;
                      const nextNotes = [...(peekItem.notes || []), { text: peekComment.trim(), ts: "Just now" }];
                      onUpdateItem(peekItem.id, { notes: nextNotes });
                      setPeekComment("");
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Add a note or @mention..."
                      value={peekComment}
                      onChange={(e) => setPeekComment(e.target.value)}
                      style={{ flex: 1, minHeight: 36, padding: "0 12px", borderRadius: 999, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                    />
                    <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Post</button>
                  </form>
                </div>
              </div>
            </div>
            <div className="brix-drawer__foot" style={{ justifyContent: "space-between" }}>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => {
                  onDuplicateItems([peekItem.id]);
                  setPeekItemId(null);
                }}
              >
                Duplicate Row
              </button>
              <button
                type="button"
                className="brix-btn brix-btn--primary brix-btn--sm"
                onClick={() => setPeekItemId(null)}
              >
                <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} /> Done
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ===================== NOTION / MONDAY TEMPLATES GALLERY MODAL ===================== */}
      {templatesOpen && typeof document !== "undefined" && createPortal(
        <div
          className="brix-drawer-backdrop"
          style={{ justifyContent: "center", alignItems: "center", padding: 16 }}
          role="dialog"
          aria-modal="true"
          aria-label="Workspace Templates Gallery"
          onClick={(e) => {
            if (e.target === e.currentTarget) setTemplatesOpen(false);
          }}
        >
          <div className="brix-card" style={{ maxWidth: 720, width: "100%", maxHeight: "86vh", overflowY: "auto" }}>
            <div className="brix-card__head">
              <div>
                <h3 className="brix-card__title">Workspace Templates Gallery</h3>
                <p className="brix-card__sub">Apply a ready-made Brix Docs / Monday / Brix Tasks template or save your current columns as a reusable template.</p>
              </div>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setTemplatesOpen(false)} aria-label="Close">
                <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={2} />
              </button>
            </div>

            <div className="brix-grid-2">
              {allTemplates.map((tpl) => (
                <article key={tpl.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <span className="brix-prov brix-prov--observed">{tpl.category}</span>
                    <span className="brix-prov">{tpl.view} view · {tpl.rows.length} rows</span>
                  </div>
                  <strong style={{ fontSize: 14.5 }}>{tpl.name}</strong>
                  <p style={{ margin: 0, fontSize: 12.5, color: "var(--brix-muted)", lineHeight: 1.45 }}>{tpl.desc}</p>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    style={{ marginTop: "auto" }}
                    onClick={() => {
                      onApplyTemplate(tpl);
                      setViewMode(tpl.view || "table");
                      setTemplatesOpen(false);
                    }}
                  >
                    Use Template
                  </button>
                </article>
              ))}
            </div>

            <form
              className="brix-inner-row"
              style={{ marginTop: 6, flexWrap: "wrap", gap: 8 }}
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTplName.trim()) return;
                onSaveCurrentTemplate(newTplName.trim(), viewMode);
                setNewTplName("");
              }}
            >
              <strong style={{ fontSize: 12.5 }}>Save Current Setup as Template:</strong>
              <input
                type="text"
                placeholder="e.g. Q1 Dallas Electrical CRM..."
                value={newTplName}
                onChange={(e) => setNewTplName(e.target.value)}
                style={{
                  flex: "1 1 200px",
                  minHeight: 34,
                  padding: "0 12px",
                  borderRadius: 10,
                  border: "1px solid var(--brix-border-strong)",
                  background: "var(--brix-panel)",
                  color: "var(--brix-ink)",
                  font: "inherit",
                  fontSize: 13
                }}
              />
              <button type="submit" className="brix-btn brix-btn--ghost brix-btn--sm">Save Template</button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
