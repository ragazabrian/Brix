/* Brix Platform · Unified Industry Command Suite
 * Adapts flagship Construction, Data Center DCIM, OFCI/Procurement 3-Way Match, and Multi-Modal Supply Chain / Last-Mile workflows
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  Chart01Icon,
  DeliveryTruck01Icon,
  SparklesIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";

const INITIAL_SUBMITTALS = [
  { id: "SUB-412", spec: "26 24 13", title: "4000A MV Switchgear Coordination Study · Rev 14", disc: "Electrical", reviewer: "L. Chen (EoR)", due: "2d", status: "Pending Review" },
  { id: "SUB-418", spec: "23 64 16", title: "BX-200 Direct-to-Chip CDU Manifold Shop Drawings", disc: "Liquid Cooling", reviewer: "D. Patel (MEP)", due: "Today", status: "Approved" },
  { id: "SUB-425", spec: "05 12 00", title: "Seismic Zone D Busway Bracing PE Calculations", disc: "Structural", reviewer: "B. Ragaza", due: "1d", status: "Revise & Resubmit" },
  { id: "SUB-431", spec: "26 32 13", title: "3.25 MW Tier-4F Acoustic Enclosure Attenuation", disc: "Power Gen", reviewer: "M. Reyes", due: "4d", status: "Approved" }
];

const INITIAL_DCIM_HALLS = [
  { id: "h12", name: "Hall 1 & 2 · Core Compute", mwCap: 36, mwLoad: 29.4, pue: "1.16", tempF: "70.2°F", upsRedundancy: "N+2 Active", status: "Normal" },
  { id: "h34", name: "Hall 3 & 4 · BX-200 Liquid Cooled", mwCap: 48, mwLoad: 44.1, pue: "1.11", tempF: "68.0°F", upsRedundancy: "2N Active", status: "Normal" },
  { id: "sub", name: "345kV Main Utility Substation", mwCap: 148, mwLoad: 112.8, pue: "1.14", tempF: "64.5°F", upsRedundancy: "Dual Feed", status: "Normal" }
];

const INITIAL_OFCI_MATCH = [
  { id: "PO-8841", pkg: "OFCI-EL-0001 · VoltaGrid MV Switchgear", amount: "$4.82M", po: true, fat: true, received: false, invoice: "Hold (-15d Slip)" },
  { id: "PO-8849", pkg: "OFCI-LC-0003 · CryoCore 1.5 MW CDU", amount: "$3.28M", po: true, fat: true, received: true, invoice: "Ready to Release" },
  { id: "PO-8854", pkg: "OFCI-EL-0004 · Helios 4000A Busway", amount: "$1.65M", po: true, fat: true, received: true, invoice: "Paid · Verified" },
  { id: "PO-8862", pkg: "OFCI-ME-0002 · Aether 2,200T Chiller", amount: "$4.11M", po: true, fat: true, received: false, invoice: "In Transit" }
];

const INITIAL_SHIPMENTS = [
  { id: "SHP-901", cargo: "4000A Copper Busway (14 Crates)", mode: "Heavy-Haul Flatbed", origin: "Seneca, SC", dest: "DFW 11.034 · Gate A", eta: "Arrived · Gate A", shock: "0.18G OK", stage: "At Gate" },
  { id: "SHP-904", cargo: "3.0 MW MV Switchgear Lineup #3", mode: "Air-Ride Dedicated", origin: "Greenwood, SC", dest: "Irving Hub Staging", eta: "Tomorrow 07:30", shock: "0.22G OK", stage: "In Transit" },
  { id: "SHP-909", cargo: "OCP ORv3 Liquid Cooling Manifolds", mode: "Ocean -> Drayage", origin: "Monterrey, MX", dest: "CMH 05.019 · Gate 1", eta: "In 3 Days", shock: "0.14G OK", stage: "Customs Cleared" }
];

export default function IndustryCommandSuite({ onNotify, onAskAi }) {
  const [vertical, setVertical] = useState("construction"); // construction | dcim | ofci | freight
  const [submittals, setSubmittals] = useState(INITIAL_SUBMITTALS);
  const [halls, setHalls] = useState(INITIAL_DCIM_HALLS);
  const [failoverActive, setFailoverActive] = useState(false);
  const [ofciRows, setOfciRows] = useState(INITIAL_OFCI_MATCH);
  const [shipments, setShipments] = useState(INITIAL_SHIPMENTS);

  function triggerFailoverTest() {
    const next = !failoverActive;
    setFailoverActive(next);
    setHalls((prev) =>
      prev.map((h) => ({
        ...h,
        upsRedundancy: next ? "Battery / Gen Transfer (0ms)" : h.id === "h34" ? "2N Active" : "N+2 Active",
        status: next ? "Failover Test" : "Normal"
      }))
    );
    onNotify?.(next ? "Simulated N+2 UPS & Generator Failover across all halls (0ms transfer)" : "Restored utility dual-feed normal operation");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 className="brix-card__title">Unified Industry Command Suite</h2>
            <p className="brix-card__sub">
              Best-in-class Construction Field Control, Data Center DCIM Telemetry, OFCI 3-Way Procurement Match, and Multi-Modal Freight &amp; Last-Mile Tracking in one OS.
            </p>
          </div>
          <div className="brix-seg">
            {[
              { id: "construction", label: "Construction & Submittals" },
              { id: "dcim", label: "Data Center DCIM" },
              { id: "ofci", label: "OFCI 3-Way Match" },
              { id: "freight", label: "Freight & Last-Mile" }
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                className={`brix-seg__btn ${vertical === v.id ? "is-active" : ""}`}
                onClick={() => setVertical(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* 1. CONSTRUCTION & SUBMITTALS (PROCORE / ACC / BLUEBEAM WORKFLOW) */}
        {vertical === "construction" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {submittals.map((s) => (
              <div key={s.id} className="brix-inner-row" style={{ flexWrap: "wrap", gap: 12, padding: "12px 14px" }}>
                <div style={{ flex: "1 1 280px" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                    <strong style={{ fontSize: 14 }}>{s.id} · {s.title}</strong>
                    <span className="brix-prov">CSI {s.spec}</span>
                    <span className="brix-prov brix-prov--observed">{s.disc}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: "var(--brix-muted)", marginTop: 3 }}>
                    Reviewer: {s.reviewer} · Due: {s.due}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                  <span className={`brix-status brix-status--${s.status === "Approved" ? "on-track" : s.status === "Revise & Resubmit" ? "critical" : "at-risk"}`}>
                    {s.status}
                  </span>
                  {s.status !== "Approved" && (
                    <button
                      type="button"
                      className="brix-btn brix-btn--primary brix-btn--sm"
                      onClick={() => {
                        setSubmittals((prev) => prev.map((x) => (x.id === s.id ? { ...x, status: "Approved" } : x)));
                        onNotify?.(`Stamped ${s.id} as Approved`);
                      }}
                    >
                      <HugeiconsIcon icon={Tick02Icon} size={13} /> Stamp Approved
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. DATA CENTER DCIM & TELEMETRY (SUNBIRD / NLYTE / CXALLOY WORKFLOW) */}
        {vertical === "dcim" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="brix-inner-row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div><span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Campus PUE</span><strong className="tabular" style={{ display: "block", fontSize: 22 }}>1.14</strong></div>
                <div><span style={{ fontSize: 12, color: "var(--brix-muted)" }}>WUE Efficiency</span><strong className="tabular" style={{ display: "block", fontSize: 22 }}>0.32 L/kWh</strong></div>
                <div><span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Active IT Load</span><strong className="tabular" style={{ display: "block", fontSize: 22 }}>112.8 MW</strong></div>
              </div>
              <button type="button" className={`brix-btn brix-btn--sm ${failoverActive ? "brix-btn--danger" : "brix-btn--primary"}`} onClick={triggerFailoverTest}>
                <HugeiconsIcon icon={Alert02Icon} size={14} /> {failoverActive ? "Restore Utility Feed" : "Test N+2 Failover"}
              </button>
            </div>

            <div className="brix-grid-3">
              {halls.map((h) => {
                const pct = Math.round((h.mwLoad / h.mwCap) * 100);
                return (
                  <article key={h.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 10, padding: 15 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                      <strong style={{ fontSize: 14 }}>{h.name}</strong>
                      <span className={`brix-status brix-status--${h.status === "Normal" ? "on-track" : "at-risk"}`}>{h.status}</span>
                    </div>
                    <div className="tabular" style={{ fontSize: 24, fontWeight: 500 }}>
                      {h.mwLoad} <span style={{ fontSize: 13, fontWeight: 500, color: "var(--brix-muted)" }}>/ {h.mwCap} MW ({pct}%)</span>
                    </div>
                    <div className="brix-bar-track">
                      <div className="brix-bar-fill" style={{ width: `${pct}%`, background: pct > 85 ? "#f59e0b" : "#296ef1" }} />
                    </div>
                    <div style={{ fontSize: 12.5, color: "var(--brix-muted)", display: "flex", justifyContent: "space-between" }}>
                      <span>PUE {h.pue} · {h.tempF}</span>
                      <strong>{h.upsRedundancy}</strong>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. OFCI 3-WAY PROCUREMENT & MILESTONE MATCH (COUPA / ARIBA WORKFLOW) */}
        {vertical === "ofci" && (
          <div className="brix-table-wrap brix-sheet-wrap">
            <table className="brix-table brix-sheet-table is-clipped">
              <thead>
                <tr>
                  <th style={{ width: 100 }}>PO #</th>
                  <th style={{ width: 260 }}>OFCI Equipment Package</th>
                  <th style={{ width: 105 }}>Value</th>
                  <th style={{ width: 95 }}>PO Issued</th>
                  <th style={{ width: 95 }}>FAT Signed</th>
                  <th style={{ width: 105 }}>Site Recv'd</th>
                  <th style={{ width: 150 }}>Milestone Status</th>
                  <th style={{ width: 145 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {ofciRows.map((r) => (
                  <tr key={r.id}>
                    <td className="tabular"><strong>{r.id}</strong></td>
                    <td>{r.pkg}</td>
                    <td className="tabular" style={{ fontWeight: 600 }}>{r.amount}</td>
                    <td>{r.po ? "✓ Yes" : "Pending"}</td>
                    <td>{r.fat ? "✓ Passed" : "Pending"}</td>
                    <td>{r.received ? "✓ Verified" : "In Transit"}</td>
                    <td><span className="brix-prov">{r.invoice}</span></td>
                    <td>
                      <button
                        type="button"
                        className="brix-btn brix-btn--ghost brix-btn--sm"
                        onClick={() => {
                          setOfciRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, received: true, invoice: "Paid · Verified" } : x)));
                          onNotify?.(`Released milestone payment for ${r.id}`);
                        }}
                      >
                        Release Milestone
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 4. MULTI-MODAL FREIGHT & LAST-MILE TELEMETRY (PROJECT44 / FOURKITES / SAMSARA) */}
        {vertical === "freight" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {shipments.map((sh) => (
              <div key={sh.id} className="brix-inner-row" style={{ flexWrap: "wrap", gap: 12, padding: "12px 14px" }}>
                <div style={{ flex: "1 1 280px" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                    <HugeiconsIcon icon={DeliveryTruck01Icon} size={15} />
                    <strong style={{ fontSize: 14 }}>{sh.id} · {sh.cargo}</strong>
                    <span className="brix-prov">{sh.mode}</span>
                    <span className="brix-prov brix-prov--confirmed">{sh.shock}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: "var(--brix-muted)", marginTop: 4 }}>
                    {sh.origin} → <strong>{sh.dest}</strong> · ETA: {sh.eta}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                  <span className="brix-prov brix-prov--observed">{sh.stage}</span>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => {
                      setShipments((prev) => prev.map((x) => (x.id === sh.id ? { ...x, stage: "Cleared for Crane Hook", eta: "On Pad" } : x)));
                      onNotify?.(`Dispatched ${sh.id} directly to Crane Hook`);
                    }}
                  >
                    Dispatch to Gate
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => onAskAi?.(`Audit telemetry and customs ETA for shipment ${sh.id} (${sh.cargo})`)}
                  >
                    <HugeiconsIcon icon={SparklesIcon} size={13} /> Trace AI
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
