/* Brix Platform · Multi-Discipline Engineering Computation Lab & 14-Volume Training Corpus
 * Powered by engineeringEngine.js (Pure-JS CSP-Safe) · Copyright (c) 2026 Brian Jess Ragaza.
 */
import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { SparklesIcon } from "@hugeicons/core-free-icons";
import {
  ENGINEERING_CORPUS,
  computeBimCoordination,
  computeConstructionEvm,
  computeDigitalRedundancy,
  computeElectrical3Phase,
  computeFluidCooling,
  computeFractureSafety,
  computeStructuralDesign,
  computeTrafficLogistics
} from "../services/engineeringEngine.js";

const LAB_TABS = [
  { id: "electrical", label: "Electrical AC/DC" },
  { id: "fluid", label: "Fluid & Liquid Cooling" },
  { id: "structural", label: "Structural & Dynamics" },
  { id: "fracture", label: "Fracture & Materials" },
  { id: "evm", label: "CM, IE & LCCA" },
  { id: "traffic", label: "Traffic & Gate Flow" },
  { id: "digital", label: "Digital & PLC" },
  { id: "bim", label: "BIM & Brix BIM LOD" },
  { id: "corpus", label: "14-Book Corpus" }
];

function NumField({ label, value, onChange, step = "any", min, max }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span className="brix-field-label" style={{ margin: 0 }}>{label}</span>
      <input
        type="number"
        step={step}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          minHeight: 38,
          padding: "0 12px",
          borderRadius: 10,
          border: "1px solid var(--brix-border-strong)",
          background: "var(--brix-surface-2)",
          color: "var(--brix-ink)",
          font: "inherit"
        }}
      />
    </label>
  );
}

function MetricTile({ label, value, sub, status }) {
  return (
    <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>{label}</span>
        {status && <span className={`brix-status brix-status--${status === "PASS" ? "on-track" : "critical"}`}>{status}</span>}
      </div>
      <strong className="tabular" style={{ fontSize: 22, letterSpacing: "-0.02em" }}>{value}</strong>
      {sub && <span style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{sub}</span>}
    </div>
  );
}

export default function EngineeringStudio({ onAskAi, onNotify }) {
  const [tab, setTab] = useState("electrical");
  const [corpusQuery, setCorpusQuery] = useState("");

  // 1. Electrical state
  const [elec, setElec] = useState({ voltageKv: 13.8, currentAmps: 180, powerFactor: 0.85, targetPf: 0.96, cableLengthM: 180 });
  const elecRes = useMemo(() => computeElectrical3Phase(elec), [elec]);

  // 2. Fluid & Cooling state
  const [fluid, setFluid] = useState({ itLoadKw: 1500, deltaTC: 10, pipeDiameterMm: 150, pipeLengthM: 120, pumpEfficiency: 0.78 });
  const fluidRes = useMemo(() => computeFluidCooling(fluid), [fluid]);

  // 3. Structural & Dynamics state
  const [struct, setStruct] = useState({ massKg: 18500, stiffnessKnM: 6200, dampingKnSM: 68, spanM: 9.0, uniformLoadKnM: 28, inertiaCm4: 18500 });
  const structRes = useMemo(() => computeStructuralDesign(struct), [struct]);

  // 4. Fracture Mechanics state
  const [frac, setFrac] = useState({ appliedStressMpa: 165, crackLengthMm: 8.0, geometryFactorY: 1.12, toughnessKicMpaRootM: 55 });
  const fracRes = useMemo(() => computeFractureSafety(frac), [frac]);

  // 5. EVM + Industrial + LCCA state
  const [evm, setEvm] = useState({ bacMusd: 940, plannedPct: 68, earnedPct: 64, actualCostMusd: 615, arrivalRatePerHr: 8, serviceHours: 0.65, discountRatePct: 6.5, horizonYears: 15 });
  const evmRes = useMemo(() => computeConstructionEvm(evm), [evm]);

  // 6. Traffic & Gate Logistics state
  const [traf, setTraf] = useState({ freeFlowKmh: 35, jamDensityVehKm: 120, currentDensityVehKm: 48, leadMeanWks: 34, leadStdWks: 5.5 });
  const trafRes = useMemo(() => computeTrafficLogistics(traf), [traf]);

  // 7. Digital & PLC state
  const [digi, setDigi] = useState({ decimalValue: 4096, sensorA: true, sensorB: true, sensorC: false, unitReliability: 0.995 });
  const digiRes = useMemo(() => computeDigitalRedundancy(digi), [digi]);

  // 8. BIM & Brix BIM LOD state
  const [bim, setBim] = useState({ itMw: 148, whiteSpaceSqFt: 220000, lodLevel: 400, mepClearanceMm: 32 });
  const bimRes = useMemo(() => computeBimCoordination(bim), [bim]);

  const filteredBooks = useMemo(() => {
    const q = corpusQuery.trim().toLowerCase();
    if (!q) return ENGINEERING_CORPUS;
    return ENGINEERING_CORPUS.filter((b) =>
      `${b.title} ${b.author} ${b.discipline} ${b.topics.join(" ")} ${b.brixUsage}`.toLowerCase().includes(q)
    );
  }, [corpusQuery]);

  const [savedCalcs, setSavedCalcs] = useState(() => {
    try {
      const raw = localStorage.getItem("brix_eng_saved_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  function logCalculation(moduleName, summary) {
    const entry = {
      id: `calc-${Date.now()}`,
      module: moduleName,
      summary,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    const next = [entry, ...savedCalcs].slice(0, 20);
    setSavedCalcs(next);
    try { localStorage.setItem("brix_eng_saved_v1", JSON.stringify(next)); } catch { }
    onNotify?.(`Logged ${moduleName}: ${summary}`);
  }

  const totalMb = useMemo(() => ENGINEERING_CORPUS.reduce((acc, b) => acc + b.sizeMb, 0).toFixed(1), []);

  return (
    <section className="brix-section-stack">
      <div className="brix-welcome-bar" style={{ paddingBottom: 6 }}>
        <div>
          <h1 className="brix-page-h1">Engineering Computation Lab</h1>
          <p className="brix-card__sub" style={{ marginTop: 4 }}>
            Live multi-discipline physics, power, cooling, structural, fracture, traffic, BIM, and EVM calculators grounded in {ENGINEERING_CORPUS.length} integrated engineering textbooks ({totalMb} MB corpus).
          </p>
        </div>
        <button
          type="button"
          className="brix-btn brix-btn--primary brix-btn--sm"
          onClick={() => onAskAi?.("Explain the key 3-phase power factor and BX-200 liquid cooling CDU Darcy-Weisbach formulas from our 14-book engineering corpus.")}
        >
          <HugeiconsIcon icon={SparklesIcon} size={14} /> Ask Brix Engineering AI
        </button>
      </div>

      {/* Discipline Tabs */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {LAB_TABS.map((t) => (
          <motion.button
            key={t.id}
            type="button"
            whileTap={{ scale: 0.96 }}
            className={`brix-btn brix-btn--sm ${tab === t.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </motion.button>
        ))}
      </div>

      {/* 1. ELECTRICAL AC/DC */}
      {tab === "electrical" && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">3-Phase AC Switchgear, Power Factor &amp; Voltage Drop</h2>
              <p className="brix-card__sub">{elecRes.citation}</p>
            </div>
            <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => logCalculation("3-Phase Electrical", `${elecRes.realKw} kW · ${elecRes.vDropPct}% drop · ${elecRes.capBankKvar} kVAR`)}>
              Log to Audit
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
            <NumField label="Line Voltage (kV)" value={elec.voltageKv} onChange={(v) => setElec((p) => ({ ...p, voltageKv: v }))} />
            <NumField label="Line Current (A)" value={elec.currentAmps} onChange={(v) => setElec((p) => ({ ...p, currentAmps: v }))} />
            <NumField label="Current PF (cos φ)" value={elec.powerFactor} step="0.01" min={0.1} max={1} onChange={(v) => setElec((p) => ({ ...p, powerFactor: v }))} />
            <NumField label="Target PF" value={elec.targetPf} step="0.01" min={0.1} max={1} onChange={(v) => setElec((p) => ({ ...p, targetPf: v }))} />
            <NumField label="Feeder Length (m)" value={elec.cableLengthM} onChange={(v) => setElec((p) => ({ ...p, cableLengthM: v }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
            <MetricTile label="Real Power (P)" value={`${elecRes.realKw} kW`} sub={`Apparent S = ${elecRes.apparentKva} kVA`} />
            <MetricTile label="Reactive Power (Q)" value={`${elecRes.reactiveKvar} kVAR`} sub="Inductive switchgear load" />
            <MetricTile label="Capacitor Bank Needed" value={`${elecRes.capBankKvar} kVAR`} sub={`To correct PF -> ${elec.targetPf}`} />
            <MetricTile label="Feeder Voltage Drop" value={`${elecRes.vDropPct}%`} sub={`${elecRes.vDropVolts} V · NEC ≤ 3.0% limit`} status={elecRes.necPass ? "PASS" : "FAIL"} />
          </div>
        </div>
      )}

      {/* 2. FLUID MECHANICS & LIQUID COOLING */}
      {tab === "fluid" && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">BX-200 Liquid Cooling CDU &amp; Darcy-Weisbach Pipe Head Loss</h2>
              <p className="brix-card__sub">{fluidRes.citation}</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
            <NumField label="IT Rack Load (kW)" value={fluid.itLoadKw} onChange={(v) => setFluid((p) => ({ ...p, itLoadKw: v }))} />
            <NumField label="Loop ΔT (°C)" value={fluid.deltaTC} onChange={(v) => setFluid((p) => ({ ...p, deltaTC: v }))} />
            <NumField label="Pipe Diameter (mm)" value={fluid.pipeDiameterMm} onChange={(v) => setFluid((p) => ({ ...p, pipeDiameterMm: v }))} />
            <NumField label="Loop Length (m)" value={fluid.pipeLengthM} onChange={(v) => setFluid((p) => ({ ...p, pipeLengthM: v }))} />
            <NumField label="Pump Efficiency (η)" value={fluid.pumpEfficiency} step="0.02" onChange={(v) => setFluid((p) => ({ ...p, pumpEfficiency: v }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
            <MetricTile label="Required Coolant Flow" value={`${fluidRes.flowGpm} GPM`} sub={`Mass flow: ${fluidRes.massFlowKgS} kg/s`} />
            <MetricTile label="Pipe Velocity" value={`${fluidRes.velocityMs} m/s`} sub={`Re = ${fluidRes.reynolds.toLocaleString()} (${fluidRes.regime})`} status={fluidRes.velocityPass ? "PASS" : "FAIL"} />
            <MetricTile label="Darcy-Weisbach Head Loss" value={`${fluidRes.headLossM} m`} sub="Friction loss across loop" />
            <MetricTile label="Hydraulic Pump Power" value={`${fluidRes.pumpPowerKw} kW`} sub="Includes 12m CDU coil drop" />
          </div>
        </div>
      )}

      {/* 3. STRUCTURAL DYNAMICS & BEAM FLEXURE */}
      {tab === "structural" && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Structural Dynamics (SDOF Seismic) &amp; Data Hall Beam Flexure</h2>
              <p className="brix-card__sub">{structRes.citation}</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
            <NumField label="Equipment Mass (kg)" value={struct.massKg} onChange={(v) => setStruct((p) => ({ ...p, massKg: v }))} />
            <NumField label="Stiffness k (kN/m)" value={struct.stiffnessKnM} onChange={(v) => setStruct((p) => ({ ...p, stiffnessKnM: v }))} />
            <NumField label="Damping c (kN·s/m)" value={struct.dampingKnSM} onChange={(v) => setStruct((p) => ({ ...p, dampingKnSM: v }))} />
            <NumField label="Beam Span L (m)" value={struct.spanM} onChange={(v) => setStruct((p) => ({ ...p, spanM: v }))} />
            <NumField label="Uniform Load w (kN/m)" value={struct.uniformLoadKnM} onChange={(v) => setStruct((p) => ({ ...p, uniformLoadKnM: v }))} />
            <NumField label="Moment of Inertia I (cm⁴)" value={struct.inertiaCm4} onChange={(v) => setStruct((p) => ({ ...p, inertiaCm4: v }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
            <MetricTile label="Natural Frequency (f_n)" value={`${structRes.freqHz} Hz`} sub={`Fundamental period T = ${structRes.periodSec} s`} />
            <MetricTile label="Damping Ratio (ζ)" value={`${structRes.dampingRatioPct}%`} sub={structRes.dampingRatioPct < 100 ? "Underdamped isolator" : "Overdamped"} />
            <MetricTile label="Max Bending Moment" value={`${structRes.maxMomentKnm} kN·m`} sub="M_max = wL² / 8" />
            <MetricTile label="Max Midspan Deflection" value={`${structRes.maxDeflectionMm} mm`} sub={`L/360 limit: ${structRes.allowDeflectionMm} mm`} status={structRes.deflectionPass ? "PASS" : "FAIL"} />
          </div>
        </div>
      )}

      {/* 4. FRACTURE MECHANICS */}
      {tab === "fracture" && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Brix Sprints Elastic Fracture Mechanics (Weld &amp; Steel Inspection)</h2>
              <p className="brix-card__sub">{fracRes.citation}</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10 }}>
            <NumField label="Applied Stress σ (MPa)" value={frac.appliedStressMpa} onChange={(v) => setFrac((p) => ({ ...p, appliedStressMpa: v }))} />
            <NumField label="Detected Flaw a (mm)" value={frac.crackLengthMm} onChange={(v) => setFrac((p) => ({ ...p, crackLengthMm: v }))} />
            <NumField label="Geometry Factor Y" value={frac.geometryFactorY} step="0.02" onChange={(v) => setFrac((p) => ({ ...p, geometryFactorY: v }))} />
            <NumField label="Fracture Toughness K_IC (MPa√m)" value={frac.toughnessKicMpaRootM} onChange={(v) => setFrac((p) => ({ ...p, toughnessKicMpaRootM: v }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
            <MetricTile label="Stress Intensity (K_I)" value={`${fracRes.kI} MPa√m`} sub="K_I = Y · σ · √(πa)" />
            <MetricTile label="Fracture Safety Factor" value={`${fracRes.safetyFactor}×`} sub="Minimum required: 1.50×" status={fracRes.safePass ? "PASS" : "FAIL"} />
            <MetricTile label="Critical Crack Length (a_c)" value={`${fracRes.criticalCrackMm} mm`} sub="Threshold before rapid brittle fracture" />
          </div>
        </div>
      )}

      {/* 5. CONSTRUCTION MGMT (EVM), INDUSTRIAL ENG & INFRASTRUCTURE LCCA */}
      {tab === "evm" && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Earned Value (EVM), Little&apos;s Law Queueing &amp; Infrastructure LCCA</h2>
              <p className="brix-card__sub">{evmRes.citation}</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
            <NumField label="Budget BAC ($M)" value={evm.bacMusd} onChange={(v) => setEvm((p) => ({ ...p, bacMusd: v }))} />
            <NumField label="Planned Progress (%)" value={evm.plannedPct} onChange={(v) => setEvm((p) => ({ ...p, plannedPct: v }))} />
            <NumField label="Earned Progress (%)" value={evm.earnedPct} onChange={(v) => setEvm((p) => ({ ...p, earnedPct: v }))} />
            <NumField label="Actual Cost AC ($M)" value={evm.actualCostMusd} onChange={(v) => setEvm((p) => ({ ...p, actualCostMusd: v }))} />
            <NumField label="Dock Arrival λ (trucks/hr)" value={evm.arrivalRatePerHr} onChange={(v) => setEvm((p) => ({ ...p, arrivalRatePerHr: v }))} />
            <NumField label="Unload Time W (hrs)" value={evm.serviceHours} step="0.05" onChange={(v) => setEvm((p) => ({ ...p, serviceHours: v }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
            <MetricTile label="Cost Perf. Index (CPI)" value={evmRes.cpi} sub={`Schedule SPI = ${evmRes.spi}`} status={evmRes.healthPass ? "PASS" : "FAIL"} />
            <MetricTile label="Estimate at Completion (EAC)" value={`$${evmRes.eacMusd}M`} sub={`Variance VAC: ${evmRes.vacMusd >= 0 ? "+" : ""}$${evmRes.vacMusd}M`} />
            <MetricTile label="Little's Law Queue (L)" value={`${evmRes.avgQueueTrucks} trucks`} sub="Average vehicles staging at dock" />
            <MetricTile label="Equivalent Annual Cost" value={`$${evmRes.equivalentAnnualMusd}M/yr`} sub={`${evm.horizonYears}yr @ ${evm.discountRatePct}% WACC`} />
          </div>
        </div>
      )}

      {/* 6. TRAFFIC FLOW & GATE LOGISTICS */}
      {tab === "traffic" && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Greenshields Traffic Flow &amp; P90 Lead-Time Risk</h2>
              <p className="brix-card__sub">{trafRes.citation}</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
            <NumField label="Free-Flow Speed v_f (km/h)" value={traf.freeFlowKmh} onChange={(v) => setTraf((p) => ({ ...p, freeFlowKmh: v }))} />
            <NumField label="Jam Density k_j (veh/km)" value={traf.jamDensityVehKm} onChange={(v) => setTraf((p) => ({ ...p, jamDensityVehKm: v }))} />
            <NumField label="Site Density k (veh/km)" value={traf.currentDensityVehKm} onChange={(v) => setTraf((p) => ({ ...p, currentDensityVehKm: v }))} />
            <NumField label="Mean OEM Lead (wks)" value={traf.leadMeanWks} onChange={(v) => setTraf((p) => ({ ...p, leadMeanWks: v }))} />
            <NumField label="Std Dev σ (wks)" value={traf.leadStdWks} step="0.5" onChange={(v) => setTraf((p) => ({ ...p, leadStdWks: v }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
            <MetricTile label="Corridor Throughput (q)" value={`${trafRes.flowVehHr} veh/hr`} sub={`Speed: ${trafRes.speedKmh} km/h`} status={trafRes.congested ? "FAIL" : "PASS"} />
            <MetricTile label="Max Gate Capacity (q_max)" value={`${trafRes.maxCapacityVehHr} veh/hr`} sub={`Utilization: ${trafRes.utilizationPct}%`} />
            <MetricTile label="P90 Lead-Time Envelope" value={`${trafRes.p90Wks} wks`} sub={`P50 median: ${trafRes.p50Wks} wks`} />
          </div>
        </div>
      )}

      {/* 7. DIGITAL LOGIC & PLC REDUNDANCY */}
      {tab === "digital" && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">PLC Modbus Register Converter &amp; 2oo3 Redundancy Voting</h2>
              <p className="brix-card__sub">{digiRes.citation}</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10, alignItems: "end" }}>
            <NumField label="Modbus Register (Dec)" value={digi.decimalValue} step="1" onChange={(v) => setDigi((p) => ({ ...p, decimalValue: v }))} />
            <NumField label="Sensor Reliability (R)" value={digi.unitReliability} step="0.001" min={0.5} max={0.9999} onChange={(v) => setDigi((p) => ({ ...p, unitReliability: v }))} />
            <div style={{ display: "flex", gap: 6 }}>
              {["sensorA", "sensorB", "sensorC"].map((k, idx) => (
                <button
                  key={k}
                  type="button"
                  className={`brix-btn brix-btn--sm ${digi[k] ? "brix-btn--primary" : "brix-btn--ghost"}`}
                  onClick={() => setDigi((p) => ({ ...p, [k]: !p[k] }))}
                >
                  Ch {idx + 1}: {digi[k] ? "1" : "0"}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
            <MetricTile label="16-Bit Binary Word" value={digiRes.binary} sub={`Hex: ${digiRes.hex}`} />
            <MetricTile label="2oo3 ATS Trip Output" value={digiRes.trip2oo3 ? "ACTIVE (1)" : "SAFE (0)"} sub="(A·B) + (B·C) + (A·C)" status={digiRes.trip2oo3 ? "PASS" : "FAIL"} />
            <MetricTile label="2oo3 System Availability" value={`${digiRes.sysReliabilityPct}%`} sub="Single-sensor failure tolerant" />
          </div>
        </div>
      )}

      {/* 8. BIM & REVIT LOD 400 */}
      {tab === "bim" && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Brix BIM BIM Power Density &amp; LOD 400 Clash Validator</h2>
              <p className="brix-card__sub">{bimRes.citation}</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
            <NumField label="Campus IT Load (MW)" value={bim.itMw} onChange={(v) => setBim((p) => ({ ...p, itMw: v }))} />
            <NumField label="White Space Area (ft²)" value={bim.whiteSpaceSqFt} onChange={(v) => setBim((p) => ({ ...p, whiteSpaceSqFt: v }))} />
            <NumField label="BIM LOD Level (100-500)" value={bim.lodLevel} step="50" onChange={(v) => setBim((p) => ({ ...p, lodLevel: v }))} />
            <NumField label="MEP Clearance (mm)" value={bim.mepClearanceMm} onChange={(v) => setBim((p) => ({ ...p, mepClearanceMm: v }))} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
            <MetricTile label="Data Hall Power Density" value={`${bimRes.wattsPerSqFt} W/ft²`} sub={bimRes.coolingClass} />
            <MetricTile label="MEP Clash Tolerance" value={`${bim.mepClearanceMm} mm`} sub={`Min for LOD ${bim.lodLevel}: ${bimRes.requiredMinMm} mm`} status={bimRes.clashFree ? "PASS" : "FAIL"} />
          </div>
        </div>
      )}

      {/* 9. 14-VOLUME ENGINEERING TRAINING CORPUS */}
      {tab === "corpus" && (
        <div className="brix-card">
          <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 10 }}>
            <div>
              <h2 className="brix-card__title">Integrated 14-Volume Engineering Knowledge Corpus</h2>
              <p className="brix-card__sub">All 14 open-access textbooks indexed into Brix AI RAG and computation logic.</p>
            </div>
            <input
              type="search"
              placeholder="Filter books, formulas, or disciplines..."
              value={corpusQuery}
              onChange={(e) => setCorpusQuery(e.target.value)}
              style={{ minHeight: 36, minWidth: 240, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12 }}>
            {filteredBooks.map((book) => (
              <article key={book.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center", gap: 8 }}>
                  <span className="brix-prov brix-prov--observed">{book.discipline}</span>
                  <span className="tabular" style={{ fontSize: 11, color: "var(--brix-quiet)" }}>{book.sizeMb} MB · Indexed</span>
                </div>
                <strong style={{ fontSize: 13.5 }}>{book.title}</strong>
                <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{book.author}</div>
                <div style={{ fontSize: 12, color: "var(--brix-accent)", fontWeight: 600 }}>
                  {book.formulas.join(" · ")}
                </div>
                <div style={{ fontSize: 12, color: "var(--brix-muted)", lineHeight: 1.4 }}>{book.brixUsage}</div>
                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => onAskAi?.(`Using ${book.title}, explain how ${book.formulas[0]} applies to our hyperscale campuses.`)}
                >
                  Ask Brix AI →
                </button>
              </article>
            ))}
          </div>
        </div>
      )}

      {savedCalcs.length > 0 && (
        <div className="brix-card">
          <div className="brix-card__head">
            <div>
              <h2 className="brix-card__title">Saved Engineering Audit Log ({savedCalcs.length})</h2>
              <p className="brix-card__sub">Persisted calculation snapshots ready for submittal review or CSV export.</p>
            </div>
            <button
              type="button"
              className="brix-btn brix-btn--ghost brix-btn--sm"
              onClick={() => {
                const csv = ["Time,Module,Summary", ...savedCalcs.map((c) => `"${c.time}","${c.module}","${c.summary}"`)].join("\n");
                const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "brix-engineering-audit-log.csv";
                a.click();
                URL.revokeObjectURL(url);
                onNotify?.("Exported Engineering Audit Log CSV");
              }}
            >
              Export CSV
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {savedCalcs.map((c) => (
              <div key={c.id} className="brix-inner-row" style={{ justifyContent: "space-between", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                  <span className="brix-prov brix-prov--observed">{c.module}</span>
                  <span style={{ fontSize: 13 }}>{c.summary}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{c.time}</span>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => {
                      const next = savedCalcs.filter((x) => x.id !== c.id);
                      setSavedCalcs(next);
                      try { localStorage.setItem("brix_eng_saved_v1", JSON.stringify(next)); } catch { }
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
