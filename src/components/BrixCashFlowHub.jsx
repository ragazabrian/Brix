/* Brix Platform · Smart Cash Flow Forecast, Project-Agnostic Vendor Log Mapping,
 * Owner Sharing & Source-Linked Bid QA, Data Health Cadence & In-App Release Notes
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Alert02Icon,
  Chart01Icon,
  Copy01Icon,
  File01Icon,
  Layers01Icon,
  Share01Icon,
  SparklesIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";
import { BRIX_SPRING } from "../utils/brixMotion.js";
import { sanitizeText } from "../services/security.js";

const CASH_STORAGE_KEY = "brix_cash_forecast_v1";
const VENDOR_MAP_KEY = "brix_vendor_log_maps_v1";
const OWNER_SHARE_KEY = "brix_owner_shares_v1";
const RELEASE_NOTES_KEY = "brix_release_notes_v1";

const INITIAL_PO_LINES = [
  {
    id: "cf-1",
    poNumber: "PO-2026-4410",
    sowRef: "SOW-DFW-014",
    vendor: "VoltaGrid Power",
    equipment: "3.0 MW MV Switchgear Lineup",
    campus: "DFW 11.034",
    totalUsd: 14800000,
    event: "Factory Witness Test (FAT)",
    mode: "By Delivery Set",
    pct: 35,
    linkedCol: "Factory Ship Date",
    netTerms: 30,
    cancelTerm: "15% restocking after copper fabrication · 14d notice",
    cashMonth: "2027-01",
    confirmed: true,
    evidence: "Linked to OFCI-EL-0001 · VoltaGrid Log v14 · Page 12 Clause 6.1"
  },
  {
    id: "cf-2",
    poNumber: "PO-2026-4418",
    sowRef: "SOW-DFW-019",
    vendor: "CryoCore Systems",
    equipment: "1.5 MW BX-200 Liquid Cooling CDU",
    campus: "DFW 11.034",
    totalUsd: 11200000,
    event: "Site Delivery Gate B",
    mode: "Single Payment",
    pct: 40,
    linkedCol: "ROJ Date",
    netTerms: 45,
    cancelTerm: "10% prior to manifold assembly · 21d notice",
    cashMonth: "2027-02",
    confirmed: true,
    evidence: "Linked to OFCI-LC-0003 · CryoCore Release Rev 4 · Page 8"
  },
  {
    id: "cf-3",
    poNumber: "PO-2026-4429",
    sowRef: "SOW-IAD-008",
    vendor: "Aether Thermal",
    equipment: "2,200T Adiabatic Centrifugal Chiller",
    campus: "IAD 08.112",
    totalUsd: 16400000,
    event: "BOL Shipment Departure",
    mode: "By Delivery Set",
    pct: 30,
    linkedCol: "Factory Ship Date",
    netTerms: 30,
    cancelTerm: "20% after compressor balancing · 30d notice",
    cashMonth: "2027-02",
    confirmed: false,
    evidence: "Linked to OFCI-ME-0002 · Aether Schedule v11 · Page 19"
  },
  {
    id: "cf-4",
    poNumber: "PO-2026-4441",
    sowRef: "SOW-CMH-003",
    vendor: "IronPeak Generation",
    equipment: "3.25 MW Tier-4F Standby GenSet",
    campus: "CMH 05.019",
    totalUsd: 22500000,
    event: "L4 Commissioning Energize",
    mode: "Single Payment",
    pct: 25,
    linkedCol: "Energization Milestone",
    netTerms: 60,
    cancelTerm: "25% post-UL witness test · 30d notice",
    cashMonth: "2027-03",
    confirmed: false,
    evidence: "Linked to OFCI-GN-0008 · Brix Commissioning L4 Gate · Page 27"
  },
  {
    id: "cf-5",
    poNumber: "TBD-UNEXECUTED",
    sowRef: "RFP-PHX-022",
    vendor: "Supplier TBD (Unexecuted)",
    equipment: "Phase 3 Busway & Substation Breakers",
    campus: "PHX 03.008",
    totalUsd: 9600000,
    event: "Contract Execution Deposit",
    mode: "Single Payment",
    pct: 20,
    linkedCol: "Award Target Date",
    netTerms: 30,
    cancelTerm: "Pending RFP award execution",
    cashMonth: "2027-04",
    confirmed: true,
    isTbd: true,
    evidence: "Projected reserve from Capital Budget · Pending Award"
  }
];

const INITIAL_VENDOR_LOGS = [
  {
    id: "vl-1",
    vendor: "VoltaGrid Power",
    logName: "VoltaGrid Master MV Switchgear Schedule v14",
    projects: ["DFW 11.034", "IAD 08.112"],
    columns: [
      { key: "Fab Lead Time (Wks)", policy: "Transfer Lead Time", mappedTo: "leadTimeWeeks", active: true },
      { key: "Factory Ship Date", policy: "Project-Specific Locked", mappedTo: "deliveryDate", active: true },
      { key: "UL Witness Test Date", policy: "Project-Specific Locked", mappedTo: "stage", active: true },
      { key: "Copper Escalation %", policy: "Needs User Routing", mappedTo: "", active: false }
    ],
    lastUpload: "12m ago · Email Attachment"
  },
  {
    id: "vl-2",
    vendor: "CryoCore Systems",
    logName: "CryoCore Global CDU & UPS Allocation",
    projects: ["DFW 11.034", "CMH 05.019", "PHX 03.008"],
    columns: [
      { key: "Standard Lead Time (Wks)", policy: "Transfer Lead Time", mappedTo: "leadTimeWeeks", active: true },
      { key: "Crate Dimensions", policy: "Transfer Commodity Spec", mappedTo: "spec", active: true },
      { key: "Assigned Bay ROJ", policy: "Project-Specific Locked", mappedTo: "needBy", active: true },
      { key: "Manifold Serial Batch", policy: "Needs User Routing", mappedTo: "", active: false }
    ],
    lastUpload: "1h ago · Vendor Portal"
  }
];

const INITIAL_OWNER_SHARES = [
  {
    id: "sh-1",
    ownerOrg: "Hyperscale Infrastructure Partners",
    contact: "S. Alvarez (Owner Rep)",
    campus: "DFW 11.034",
    columns: ["Code", "Equipment", "ROJ Date", "Status", "Float"],
    requireAck: true,
    pendingDiffs: 2,
    active: true
  },
  {
    id: "sh-2",
    ownerOrg: "Atlantic Cloud Holdings",
    contact: "R. Kim (VP Delivery)",
    campus: "IAD 08.112",
    columns: ["Code", "Equipment", "Submittal Stage", "Status"],
    requireAck: true,
    pendingDiffs: 0,
    active: true
  }
];

const BID_DEVIATIONS = [
  {
    id: "dev-1",
    severity: "critical",
    vendor: "VoltaGrid Power",
    title: "Acoustic spec deviation: 85 dB quoted vs 75 dB RFP max",
    impact: "+$185,000 acoustic enclosure required",
    citation: "VoltaGrid Proposal PDF · Page 27 · Section 4.2.1",
    quote: "Standard enclosure rated at 85 dBA @ 7m; 75 dBA attenuation requires optional sound-attenuated housing."
  },
  {
    id: "dev-2",
    severity: "critical",
    vendor: "Aether Thermal",
    title: "Clearance mismatch: 7m service pull quoted vs 10ft bay envelope",
    impact: "Structural clash in Hall 4 Mechanical Yard",
    citation: "Aether Submittal Rev 3 · Page 14 · Dimensional Table",
    quote: "Tube pull clearance minimum 7.0 meters unobstructed on condenser end."
  },
  {
    id: "dev-3",
    severity: "at-risk",
    vendor: "Helios Switchgear",
    title: "Un-bid field commissioning & relay testing excluded",
    impact: "$420,000 hidden scope gap vs CryoCore turnkey bid",
    citation: "Helios Commercial Exclusions · Page 31 · Item 19",
    quote: "On-site NETA acceptance testing, relay coordination programming, and L3-L4 witness labor excluded."
  },
  {
    id: "dev-4",
    severity: "at-risk",
    vendor: "IronPeak Generation",
    title: "Boilerplate lead time conflicts with RFP milestone",
    impact: "54 weeks boilerplate vs 42 weeks agreed schedule",
    citation: "CAT Terms & Conditions · Page 9 · Clause 8.4",
    quote: "Lead times are non-binding estimates subject to Tier-4F engine block allocation."
  }
];

const DATA_HEALTH_SOURCES = [
  { id: "dh-1", source: "FieldCore Submittals", owner: "M. Reyes", cadence: "Every 4h", lastSync: "18m ago", status: "healthy", anomalies: 0 },
  { id: "dh-2", source: "Chronos Schedule Schedule", owner: "L. Chen", cadence: "Daily 06:00", lastSync: "3h ago", status: "healthy", anomalies: 0 },
  { id: "dh-3", source: "ModelSync BIM / BIM", owner: "D. Patel", cadence: "Every 6h", lastSync: "19h ago", status: "stale", anomalies: 2 },
  { id: "dh-4", source: "Brix Commissioning Commissioning", owner: "B. Ragaza", cadence: "Real-time", lastSync: "2m ago", status: "healthy", anomalies: 0 },
  { id: "dh-5", source: "LedgerFlow ERP / LedgerFlow POs", owner: "K. Morales", cadence: "Daily 02:00", lastSync: "29h ago", status: "stale", anomalies: 1 }
];

const INITIAL_RELEASES = [
  {
    id: "rel-1",
    date: "2026-12-11",
    pod: "Supply Chain",
    bucket: "Shipped This Week",
    title: "Smart Cash Flow Forecast & One PO Record",
    outcome: "Finance and procurement teams can map PO milestones to live Procurement Log columns, view unexecuted Supplier TBD reserves, and inspect point-in-time forecast snapshots."
  },
  {
    id: "rel-2",
    date: "2026-12-11",
    pod: "Procurement",
    bucket: "Shipped This Week",
    title: "Source-Linked Bid Deviation & Fine-Print Guard",
    outcome: "Automatically flags acoustic, clearance, tariff, and excluded field-service gaps with page-and-clause citations so buyers catch page-27 mistakes in minutes."
  },
  {
    id: "rel-3",
    date: "2026-12-09",
    pod: "Supply Chain",
    bucket: "Shipped This Week",
    title: "Project-Agnostic Vendor Logs & Owner Sharing",
    outcome: "Link one master OEM schedule across multiple campuses with per-column transfer rules, and share live read-only P&D views with owner acknowledgement."
  },
  {
    id: "rel-4",
    date: "2026-12-18",
    pod: "Last-Mile Delivery",
    bucket: "Coming Soon",
    title: "Warehouse Barcode Scanning & Auto Delivery Group Chats",
    outcome: "Drivers and site logistics teams scan QR/barcodes at Gate B to trigger instant discrepancy threads and update Brix Commissioning delivery readiness."
  }
];

export default function BrixCashFlowHub({ onNotify, onAskAi, onNavigate }) {
  const [subTab, setSubTab] = useState("cash"); // cash | vendor-maps | owner-bid | health-releases
  const [poLines, setPoLines] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CASH_STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch { }
    return INITIAL_PO_LINES;
  });
  const [asOfDate, setAsOfDate] = useState("live");
  const [publishedAt, setPublishedAt] = useState(null);
  const [selectedEvidence, setSelectedEvidence] = useState(null);

  const [vendorLogs, setVendorLogs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(VENDOR_MAP_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch { }
    return INITIAL_VENDOR_LOGS;
  });

  const [ownerShares, setOwnerShares] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(OWNER_SHARE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch { }
    return INITIAL_OWNER_SHARES;
  });
  const [newOwnerOrg, setNewOwnerOrg] = useState("");
  const [newOwnerContact, setNewOwnerContact] = useState("");
  const [activeCitation, setActiveCitation] = useState(BID_DEVIATIONS[0]);

  const [dataSources, setDataSources] = useState(DATA_HEALTH_SOURCES);
  const [releases, setReleases] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RELEASE_NOTES_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch { }
    return INITIAL_RELEASES;
  });
  const [podFilter, setPodFilter] = useState("All");
  const [releaseDraft, setReleaseDraft] = useState({ pod: "Supply Chain", bucket: "Shipped This Week", title: "", outcome: "" });

  useEffect(() => {
    try { localStorage.setItem(CASH_STORAGE_KEY, JSON.stringify(poLines)); } catch { }
  }, [poLines]);

  useEffect(() => {
    try { localStorage.setItem(VENDOR_MAP_KEY, JSON.stringify(vendorLogs)); } catch { }
  }, [vendorLogs]);

  useEffect(() => {
    try { localStorage.setItem(OWNER_SHARE_KEY, JSON.stringify(ownerShares)); } catch { }
  }, [ownerShares]);

  useEffect(() => {
    try { localStorage.setItem(RELEASE_NOTES_KEY, JSON.stringify(releases)); } catch { }
  }, [releases]);

  const unconfirmedCount = poLines.filter((l) => !l.confirmed).length;
  const forecastStep = publishedAt ? 3 : unconfirmedCount === 0 ? 3 : 2;

  const monthlyForecast = useMemo(() => {
    const scale = asOfDate === "nov15" ? 0.88 : asOfDate === "dec01" ? 0.94 : 1;
    const months = ["2027-01", "2027-02", "2027-03", "2027-04"];
    return months.map((m) => {
      const lines = poLines.filter((l) => l.cashMonth === m);
      const committed = lines
        .filter((l) => !l.isTbd)
        .reduce((acc, l) => acc + Math.round(((l.totalUsd * (l.pct / 100)) / 1e6) * scale * 10) / 10, 0);
      const tbd = lines
        .filter((l) => l.isTbd)
        .reduce((acc, l) => acc + Math.round(((l.totalUsd * (l.pct / 100)) / 1e6) * scale * 10) / 10, 0);
      return { month: m, committed: Number(committed.toFixed(1)), tbd: Number(tbd.toFixed(1)), total: Number((committed + tbd).toFixed(1)) };
    });
  }, [poLines, asOfDate]);

  const maxMonthly = Math.max(1, ...monthlyForecast.map((m) => m.total));
  const totalForecastM = monthlyForecast.reduce((acc, m) => acc + m.total, 0);
  const totalTbdM = monthlyForecast.reduce((acc, m) => acc + m.tbd, 0);

  function updatePoLine(id, patch) {
    setPoLines((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    setPublishedAt(null);
  }

  function routeVendorColumn(logId, colKey, targetCol) {
    setVendorLogs((prev) =>
      prev.map((log) =>
        log.id === logId
          ? {
              ...log,
              columns: log.columns.map((c) =>
                c.key === colKey
                  ? { ...c, policy: targetCol ? "Project-Specific Mapped" : "Ignored", mappedTo: targetCol, active: Boolean(targetCol) }
                  : c
              )
            }
          : log
      )
    );
    onNotify?.(`Updated column routing for ${colKey}`);
  }

  function handleAddOwnerShare(e) {
    e.preventDefault();
    const org = sanitizeText(newOwnerOrg, 80);
    const contact = sanitizeText(newOwnerContact, 80);
    if (!org) return;
    setOwnerShares((prev) => [
      {
        id: `sh-${Date.now()}`,
        ownerOrg: org,
        contact: contact || "Owner Representative",
        campus: "DFW 11.034",
        columns: ["Code", "Equipment", "ROJ Date", "Status"],
        requireAck: true,
        pendingDiffs: 0,
        active: true
      },
      ...prev
    ]);
    setNewOwnerOrg("");
    setNewOwnerContact("");
    onNotify?.(`Issued read-only Owner Portal link for ${org}`);
  }

  function handlePublishRelease(e) {
    e.preventDefault();
    const title = sanitizeText(releaseDraft.title, 120);
    const outcome = sanitizeText(releaseDraft.outcome, 300);
    if (!title || !outcome) return;
    setReleases((prev) => [
      {
        id: `rel-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        pod: releaseDraft.pod,
        bucket: releaseDraft.bucket,
        title,
        outcome
      },
      ...prev
    ]);
    setReleaseDraft({ pod: "Supply Chain", bucket: "Shipped This Week", title: "", outcome: "" });
    onNotify?.(`Published release note: ${title}`);
  }

  return (
    <section className="brix-section-stack">
      <div className="brix-welcome-bar" style={{ paddingBottom: 6 }}>
        <div>
          <h1 className="brix-page-h1">Cash Flow &amp; Enterprise Ops</h1>
          <p className="brix-card__sub" style={{ marginTop: 4 }}>
            Smart PO-to-Milestone cash forecasting, project-agnostic vendor log routing, owner portal sharing, source-linked bid QA, and live release notes.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[
            { id: "cash", label: "Smart Cash Forecast" },
            { id: "vendor-maps", label: "Vendor Log Mapper" },
            { id: "owner-bid", label: "Owner Share & Bid QA" },
            { id: "health-releases", label: "Data Health & What's New" }
          ].map((t) => (
            <motion.button
              key={t.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              className={`brix-btn brix-btn--sm ${subTab === t.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
              onClick={() => setSubTab(t.id)}
            >
              {t.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* ===================== 1. SMART CASH FORECAST ENGINE ===================== */}
      {subTab === "cash" && (
        <div className="brix-section-stack">
          {/* 3-Step Cash Flow Header */}
          <div className="brix-card" style={{ gap: 14 }}>
            <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 10 }}>
              <div>
                <h2 className="brix-card__title">One PO Record &amp; Smart Cash Forecast</h2>
                <p className="brix-card__sub">
                  Confirm milestone mappings linked to live Procurement Log dates. Publish unlocks once all PO lines reconcile.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <div className="brix-select-wrap">
                  <select
                    className="brix-project-select"
                    aria-label="View forecast as of date"
                    value={asOfDate}
                    onChange={(e) => setAsOfDate(e.target.value)}
                  >
                    <option value="live">View As Of: Live Forecast</option>
                    <option value="dec01">Snapshot: Dec 1, 2026</option>
                    <option value="nov15">Snapshot: Nov 15, 2026</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="brix-btn brix-btn--primary brix-btn--sm"
                  disabled={unconfirmedCount > 0}
                  onClick={() => {
                    const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
                    setPublishedAt(ts);
                    onNotify?.(`Published Smart Cash Forecast ($${totalForecastM.toFixed(1)}M) at ${ts}`);
                  }}
                >
                  <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} />
                  <span>
                    {publishedAt
                      ? `Published ${publishedAt}`
                      : unconfirmedCount > 0
                      ? `Confirm ${unconfirmedCount} Line${unconfirmedCount > 1 ? "s" : ""} to Publish`
                      : "Publish Live Forecast"}
                  </span>
                </button>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
              {[
                { step: 1, title: "1. Collect Inputs", desc: "5 POs & SOWs vectorized" },
                { step: 2, title: "2. Review Mappings", desc: `${poLines.length - unconfirmedCount}/${poLines.length} lines confirmed` },
                { step: 3, title: "3. Publish Forecast", desc: publishedAt ? `Live (${publishedAt})` : "Awaiting sign-off" }
              ].map((s) => (
                <div
                  key={s.step}
                  className="brix-inner-row"
                  style={{
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: 2,
                    borderColor: forecastStep >= s.step ? "var(--brix-accent)" : "var(--brix-border)"
                  }}
                >
                  <strong style={{ fontSize: 13 }}>{s.title}</strong>
                  <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>{s.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Recalculating Monthly Cash Chart + KPI Summary */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            <div className="brix-card">
              <div className="brix-card__head">
                <h3 className="brix-card__title">Monthly Cash Outflow Forecast ($M)</h3>
                <span className="brix-prov brix-prov--observed">Live Recalc</span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 185, paddingTop: 12 }}>
                {monthlyForecast.map((m) => (
                  <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%", justifyContent: "flex-end" }}>
                    <span className="tabular" style={{ fontSize: 12, fontWeight: 500 }}>${m.total.toFixed(1)}M</span>
                    <div style={{ width: "100%", maxWidth: 68, display: "flex", flexDirection: "column-reverse", gap: 2, height: `${Math.max(12, Math.round((m.total / maxMonthly) * 130))}px` }}>
                      {m.committed > 0 && (
                        <motion.div
                          layout
                          style={{
                            flex: m.committed,
                            borderRadius: 8,
                            background: "linear-gradient(180deg, #3b82f6, #1d4ed8)"
                          }}
                          title={`Committed: $${m.committed}M`}
                        />
                      )}
                      {m.tbd > 0 && (
                        <motion.div
                          layout
                          style={{
                            flex: m.tbd,
                            borderRadius: 8,
                            background: "repeating-linear-gradient(45deg, rgba(148,163,184,0.45), rgba(148,163,184,0.45) 6px, rgba(148,163,184,0.22) 6px, rgba(148,163,184,0.22) 12px)",
                            border: "1px dashed var(--brix-border-strong)"
                          }}
                          title={`Unexecuted Supplier TBD: $${m.tbd}M`}
                        />
                      )}
                    </div>
                    <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{m.month}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 16, fontSize: 12, color: "var(--brix-muted)", paddingTop: 6, borderTop: "1px solid var(--brix-border)" }}>
                <span><strong style={{ color: "#3b82f6" }}>■</strong> Committed PO Milestones (${(totalForecastM - totalTbdM).toFixed(1)}M)</span>
                <span><strong style={{ color: "var(--brix-quiet)" }}>■</strong> Unexecuted Supplier TBD (${totalTbdM.toFixed(1)}M)</span>
              </div>
            </div>

            <div className="brix-card">
              <div className="brix-card__head">
                <h3 className="brix-card__title">How It&apos;s Calculated &amp; Early Alerts</h3>
                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => onAskAi?.("Analyze our Q1 2027 cash flow forecast and flag any early cash alerts from VoltaGrid v14 or Aether milestones.")}
                >
                  <HugeiconsIcon icon={SparklesIcon} size={13} /> Ask Brix AI
                </button>
              </div>
              {selectedEvidence ? (
                <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 6 }}>
                  <strong>{selectedEvidence.poNumber} · {selectedEvidence.vendor}</strong>
                  <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{selectedEvidence.evidence}</span>
                  <span style={{ fontSize: 12, color: "var(--brix-accent)" }}>
                    Formula: ${(selectedEvidence.totalUsd / 1e6).toFixed(1)}M × {selectedEvidence.pct}% = ${((selectedEvidence.totalUsd * selectedEvidence.pct) / 1e8).toFixed(2)}M due {selectedEvidence.cashMonth} (Net {selectedEvidence.netTerms}d)
                  </span>
                  <span style={{ fontSize: 12, color: "var(--brix-critical)" }}>
                    Cancellation / Restocking: {selectedEvidence.cancelTerm}
                  </span>
                </div>
              ) : (
                <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 6 }}>
                  <strong>Click any PO line below to inspect calculation evidence</strong>
                  <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                    Every forecast dollar traces directly to a Procurement Log date column, SOW payment schedule, and signed cancellation clause.
                  </span>
                </div>
              )}
              <div className="brix-inner-row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <strong style={{ fontSize: 12.5 }}>Early Cash Alert · VoltaGrid v14</strong>
                  <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>+15d busbar slip shifts $5.18M FAT milestone from Jan to Feb 2027.</div>
                </div>
                <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => onNavigate?.("supply-chain")}>
                  Open P&amp;D Row →
                </button>
              </div>
            </div>
          </div>

          {/* Editable Payment Mapping Table */}
          <div className="brix-card">
            <div className="brix-card__head">
              <h3 className="brix-card__title">Editable PO-to-Procurement Payment Mapping</h3>
              <span className="brix-card__sub">Edit % or Net Terms to recalculate cash outflow live</span>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="brix-table">
                <thead>
                  <tr>
                    <th>PO / SOW</th>
                    <th>Vendor &amp; Equipment</th>
                    <th>Billable Event</th>
                    <th>Linked Log Column</th>
                    <th>% Milestone</th>
                    <th>Net Terms</th>
                    <th>Cash Month</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {poLines.map((line) => (
                    <tr
                      key={line.id}
                      onClick={() => setSelectedEvidence(line)}
                      style={{ cursor: "pointer" }}
                    >
                      <td>
                        <strong>{line.poNumber}</strong>
                        <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{line.sowRef} · {line.campus}</div>
                      </td>
                      <td>
                        <div>{line.vendor}</div>
                        <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{line.equipment}</div>
                      </td>
                      <td>{line.event}</td>
                      <td><span className="brix-prov">{line.linkedCol}</span></td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <input
                          type="number"
                          min={5}
                          max={100}
                          value={line.pct}
                          aria-label={`Milestone percent for ${line.poNumber}`}
                          onChange={(e) => updatePoLine(line.id, { pct: Math.max(5, Math.min(100, Number(e.target.value) || 0)) })}
                          style={{ width: 64, padding: "4px 8px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
                        />
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <select
                          value={line.netTerms}
                          aria-label={`Net terms for ${line.poNumber}`}
                          onChange={(e) => updatePoLine(line.id, { netTerms: Number(e.target.value) })}
                          style={{ padding: "4px 8px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
                        >
                          <option value={15}>Net 15</option>
                          <option value={30}>Net 30</option>
                          <option value={45}>Net 45</option>
                          <option value={60}>Net 60</option>
                        </select>
                      </td>
                      <td className="tabular">{line.cashMonth}</td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className={`brix-btn brix-btn--sm ${line.confirmed ? "brix-btn--ghost" : "brix-btn--primary"}`}
                          onClick={() => {
                            updatePoLine(line.id, { confirmed: !line.confirmed });
                            onNotify?.(`${!line.confirmed ? "Confirmed" : "Reopened"} ${line.poNumber} mapping`);
                          }}
                        >
                          {line.confirmed ? "Confirmed ✓" : "Confirm Line"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===================== 2. PROJECT-AGNOSTIC VENDOR LOG MAPPER ===================== */}
      {subTab === "vendor-maps" && (
        <div className="brix-section-stack">
          {vendorLogs.map((log) => (
            <div key={log.id} className="brix-card">
              <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 10 }}>
                <div>
                  <h3 className="brix-card__title">{log.logName}</h3>
                  <p className="brix-card__sub">
                    {log.vendor} · Associated Projects: <strong>{log.projects.join(", ")}</strong> · {log.lastUpload}
                  </p>
                </div>
                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => onNavigate?.("vendor-logs")}
                >
                  Open Diff Queue →
                </button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 10 }}>
                {log.columns.map((col) => (
                  <div key={col.key} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                      <strong style={{ fontSize: 13 }}>{col.key}</strong>
                      <span className={`brix-status ${col.policy === "Needs User Routing" ? "brix-status--critical" : "brix-status--on-track"}`}>
                        {col.policy}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {col.policy === "Needs User Routing" ? (
                        <>
                          <button
                            type="button"
                            className="brix-btn brix-btn--primary brix-btn--sm"
                            onClick={() => routeVendorColumn(log.id, col.key, "customSpec")}
                          >
                            Map to P&amp;D Log
                          </button>
                          <button
                            type="button"
                            className="brix-btn brix-btn--ghost brix-btn--sm"
                            onClick={() => routeVendorColumn(log.id, col.key, "")}
                          >
                            Ignore Column
                          </button>
                        </>
                      ) : (
                        <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>
                          Target field: <code>{col.mappedTo || "Ignored"}</code>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===================== 3. OWNER SHARING & SOURCE-LINKED BID QA ===================== */}
      {subTab === "owner-bid" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 16 }}>
          {/* Source-Linked Bid Deviation Guard */}
          <div className="brix-card">
            <div className="brix-card__head">
              <div>
                <h3 className="brix-card__title">Trust-But-Verify Bid Deviation Guard</h3>
                <p className="brix-card__sub">Catch page-27 exclusions, acoustic/clearance mismatches, and hidden adders before award.</p>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {BID_DEVIATIONS.map((dev) => (
                <button
                  key={dev.id}
                  type="button"
                  className="brix-inner-row"
                  style={{
                    width: "100%",
                    textAlign: "left",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: 4,
                    cursor: "pointer",
                    borderColor: activeCitation?.id === dev.id ? "var(--brix-accent)" : "var(--brix-border)"
                  }}
                  onClick={() => setActiveCitation(dev)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 13 }}>{dev.vendor}</strong>
                    <span className={`brix-status brix-status--${dev.severity}`}>{dev.severity}</span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{dev.title}</div>
                  <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{dev.impact} · {dev.citation}</div>
                </button>
              ))}
            </div>
            {activeCitation && (
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 8, background: "var(--brix-surface-2)" }}>
                <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--brix-accent)" }}>SOURCE PDF CITATION · {activeCitation.citation}</div>
                <blockquote style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5, borderLeft: "3px solid var(--brix-accent)", paddingLeft: 10 }}>
                  &ldquo;{activeCitation.quote}&rdquo;
                </blockquote>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => onAskAi?.(`Draft a clarification RFI to ${activeCitation.vendor} regarding: ${activeCitation.title} (${activeCitation.citation}).`)}
                  >
                    Draft RFI with Brix AI
                  </button>
                  <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => onNavigate?.("procure")}>
                    Open Bid Matrix →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Share with Owners Portal Manager */}
          <div className="brix-card">
            <div className="brix-card__head">
              <div>
                <h3 className="brix-card__title">Share with Owners (Live Read-Only P&amp;D)</h3>
                <p className="brix-card__sub">Pick columns, enforce owner acknowledgement on vendor diffs, and revoke access instantly.</p>
              </div>
            </div>

            <form onSubmit={handleAddOwnerShare} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input
                type="text"
                placeholder="Owner organization..."
                value={newOwnerOrg}
                onChange={(e) => setNewOwnerOrg(e.target.value)}
                style={{ flex: "1 1 160px", minHeight: 38, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
              />
              <input
                type="text"
                placeholder="Owner rep contact..."
                value={newOwnerContact}
                onChange={(e) => setNewOwnerContact(e.target.value)}
                style={{ flex: "1 1 140px", minHeight: 38, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit" }}
              />
              <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">
                <HugeiconsIcon icon={Share01Icon} size={14} /> Share Link
              </button>
            </form>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {ownerShares.map((sh) => (
                <div key={sh.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center", gap: 8 }}>
                    <div>
                      <strong style={{ fontSize: 13.5 }}>{sh.ownerOrg}</strong>
                      <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{sh.contact} · {sh.campus}</div>
                    </div>
                    <span className={`brix-status ${sh.active ? "brix-status--on-track" : "brix-status--pending"}`}>
                      {sh.active ? "Live Link" : "Revoked"}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>
                    Shared columns: {sh.columns.join(", ")} · Owner Ack: <strong>{sh.requireAck ? "Required" : "Auto"}</strong>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={() => {
                        navigator.clipboard?.writeText(`https://ragazabrian.github.io/Brix/?ownerShare=${sh.id}`);
                        onNotify?.(`Copied read-only Owner Portal link for ${sh.ownerOrg}`);
                      }}
                    >
                      <HugeiconsIcon icon={Copy01Icon} size={13} /> Copy Link
                    </button>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={() => {
                        setOwnerShares((prev) => prev.map((x) => (x.id === sh.id ? { ...x, active: !x.active } : x)));
                        onNotify?.(`${sh.active ? "Revoked" : "Re-enabled"} owner access for ${sh.ownerOrg}`);
                      }}
                    >
                      {sh.active ? "Revoke Access" : "Restore Access"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================== 4. DATA HEALTH & IN-APP WHAT'S NEW ===================== */}
      {subTab === "health-releases" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 16 }}>
          {/* Data Health & Source Cadence Monitor */}
          <div className="brix-card">
            <div className="brix-card__head">
              <div>
                <h3 className="brix-card__title">Connector Data Health &amp; Cadence</h3>
                <p className="brix-card__sub">Track agreed refresh cadence, stale feeds, and import anomalies per source.</p>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {dataSources.map((src) => (
                <div key={src.id} className="brix-inner-row" style={{ justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <div>
                    <strong style={{ fontSize: 13 }}>{src.source}</strong>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>
                      Owner: {src.owner} · Cadence: {src.cadence} · Last sync: {src.lastSync}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className={`brix-status ${src.status === "healthy" ? "brix-status--on-track" : "brix-status--critical"}`}>
                      {src.status === "healthy" ? "Healthy" : `Stale (${src.anomalies})`}
                    </span>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={() => {
                        setDataSources((prev) => prev.map((d) => (d.id === src.id ? { ...d, status: "healthy", lastSync: "Just now", anomalies: 0 } : d)));
                        onNotify?.(`Synced ${src.source} and cleared anomalies`);
                      }}
                    >
                      Sync Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* In-App What's New & Release Publisher */}
          <div className="brix-card">
            <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 8 }}>
              <div>
                <h3 className="brix-card__title">What&apos;s New · Pod Release Notes</h3>
                <p className="brix-card__sub">Outcome-focused updates scoped by pod and client rollout.</p>
              </div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {["All", "Supply Chain", "Procurement", "Last-Mile Delivery"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`bg-chip ${podFilter === p ? "is-active" : ""}`}
                    style={{ fontSize: 11, padding: "4px 9px" }}
                    onClick={() => setPodFilter(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 280, overflowY: "auto" }}>
              {releases
                .filter((r) => podFilter === "All" || r.pod === podFilter)
                .map((r) => (
                  <div key={r.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center", gap: 8 }}>
                      <span className="brix-prov brix-prov--observed">{r.pod} · {r.bucket}</span>
                      <span className="tabular" style={{ fontSize: 11, color: "var(--brix-quiet)" }}>{r.date}</span>
                    </div>
                    <strong style={{ fontSize: 13 }}>{r.title}</strong>
                    <p style={{ margin: 0, fontSize: 12.5, color: "var(--brix-muted)", lineHeight: 1.45 }}>{r.outcome}</p>
                  </div>
                ))}
            </div>

            <form onSubmit={handlePublishRelease} style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 10, borderTop: "1px solid var(--brix-border)" }}>
              <strong style={{ fontSize: 12.5 }}>Publish In-App Release Note</strong>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <select
                  value={releaseDraft.pod}
                  onChange={(e) => setReleaseDraft((p) => ({ ...p, pod: e.target.value }))}
                  style={{ padding: "6px 10px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                >
                  <option value="Supply Chain">Supply Chain</option>
                  <option value="Procurement">Procurement</option>
                  <option value="Last-Mile Delivery">Last-Mile Delivery</option>
                  <option value="Platform & AI">Platform &amp; AI</option>
                </select>
                <input
                  type="text"
                  placeholder="Release title..."
                  value={releaseDraft.title}
                  onChange={(e) => setReleaseDraft((p) => ({ ...p, title: e.target.value }))}
                  style={{ flex: 1, minWidth: 160, padding: "6px 10px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="text"
                  placeholder="Client outcome summary..."
                  value={releaseDraft.outcome}
                  onChange={(e) => setReleaseDraft((p) => ({ ...p, outcome: e.target.value }))}
                  style={{ flex: 1, padding: "6px 10px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                />
                <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Publish</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
