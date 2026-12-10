/* Brix Platform · Multi-Discipline Engineering Computation Kernel & 14-Volume Textbook Corpus
 * Grounded in 14 open-access engineering textbooks (Electrical DC/AC/Digital, Industrial Engineering,
 * Structural Dynamics, Fluid Mechanics, Traffic Flow Theory, Fracture Mechanics, Transportation Math/Physics,
 * Infrastructure Management, Architectural Structural Design, BIM/Brix BIM, and Building Construction Management).
 * Pure-JS · Zero-Eval CSP-Safe · Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */

export const ENGINEERING_CORPUS = [
  {
    id: "book-dc",
    title: "Lessons in Electric Circuits · Volume I (DC)",
    author: "Tony R. Kuphaldt",
    discipline: "Electrical",
    sizeMb: 4.30,
    file: "DC.pdf",
    topics: ["Ohm's Law", "Kirchhoff's Laws", "Series-Parallel Networks", "DC Busbar Drop", "Battery Banks", "Conductors & Ampacity"],
    formulas: ["V = I · R", "P = V · I = I²R", "R_wire = ρ · (L / A)"],
    brixUsage: "48V DC AI GPU rack busbars, UPS battery string sizing, and DC distribution drop checks."
  },
  {
    id: "book-ac",
    title: "Lessons in Electric Circuits · Volume II (AC)",
    author: "Tony R. Kuphaldt",
    discipline: "Electrical",
    sizeMb: 4.34,
    file: "AC.pdf",
    topics: ["3-Phase Power", "Power Factor Correction", "Impedance & Reactance", "Transformers", "Harmonics", "Short-Circuit Fault Current"],
    formulas: ["S = √3 · V_L · I_L", "P = S · cos(φ)", "Q_c = P · (tan φ₁ - tan φ₂)", "ΔV = √3 · I · L · (R cos φ + X sin φ)"],
    brixUsage: "13.8kV/34.5kV MV switchgear lineups, transformer loading, power factor kVAR banks, and busway voltage drop."
  },
  {
    id: "book-digi",
    title: "Lessons in Electric Circuits · Volume IV (Digital)",
    author: "Tony R. Kuphaldt",
    discipline: "Controls & PLC",
    sizeMb: 3.49,
    file: "DIGI.pdf",
    topics: ["Binary / Hex / BCD", "Boolean Algebra", "Logic Gates", "PLC Ladder & Voting", "Modbus Registers", "Digital Telemetry"],
    formulas: ["2oo3 Voting: (A·B) + (B·C) + (A·C)", "N+2 Availability = 1 - Σ P(fail > 2)"],
    brixUsage: "EPMS / BMS PLC interlocks, ATS 2-out-of-3 trip voting, and Modbus register telemetry diagnostics."
  },
  {
    id: "book-ie",
    title: "Introduction to Industrial Engineering",
    author: "UT Arlington (Mavs Open Press)",
    discipline: "Industrial & Ops",
    sizeMb: 2.36,
    file: "Introduction to Industrial Engineering.pdf",
    topics: ["Little's Law", "Queueing Theory", "Operations Research", "Lean Manufacturing", "Facility Layout", "Quality Control"],
    formulas: ["L = λ · W", "ρ = λ / (c · μ)", "OEE = Availability × Performance × Quality"],
    brixUsage: "Loading dock throughput, factory acceptance throughput, and supply chain queue bottlenecks."
  },
  {
    id: "book-sd-pdf",
    title: "Structural Dynamics (Textbook & Companion Archive)",
    author: "Open Textbook Library",
    discipline: "Structural",
    sizeMb: 7.71,
    file: "Structural-Dynamics.pdf",
    topics: ["SDOF Oscillators", "Natural Frequency", "Viscous Damping", "Response Spectra", "Seismic Base Shear", "Vibration Isolation"],
    formulas: ["f_n = (1 / 2π) · √(k / m)", "ζ = c / (2√(k·m))", "V = C_s · W"],
    brixUsage: "Seismic Zone D busway bracing, chiller spring isolators, and Tier-4F generator slab vibration checks."
  },
  {
    id: "book-sd-zip",
    title: "Structural Dynamics Supplemental Dataset & Models",
    author: "Open Textbook Library",
    discipline: "Structural",
    sizeMb: 7.50,
    file: "structural_dynamics_gx41mj48g.zip",
    topics: ["Modal Matrices", "Time-History Integrators", "Damping Calibration", "Seismic Ground Motion"],
    formulas: ["M·ü + C·u̇ + K·u = -M·ü_g(t)"],
    brixUsage: "Multi-degree-of-freedom harmonic checks for data hall raised-floor pedestals and rooftop chiller decks."
  },
  {
    id: "book-fluid",
    title: "Basics of Fluid Mechanics",
    author: "Genick Bar-Meir",
    discipline: "Mechanical & Cooling",
    sizeMb: 16.44,
    file: "fluidMechanics.pdf",
    topics: ["Reynolds Number", "Darcy-Weisbach Head Loss", "Bernoulli Equation", "Pump Hydraulic Power", "Heat Transfer & Cooling Loops"],
    formulas: ["Re = (ρ · v · D) / μ", "h_f = f · (L / D) · (v² / 2g)", "Q_heat = ṁ · c_p · ΔT", "P_pump = (ρ · g · Q · H) / η"],
    brixUsage: "120 kW/rack BX-200 liquid cooling CDU flow rate (GPM), chilled water pipe head loss, and pump kW sizing."
  },
  {
    id: "book-traffic",
    title: "Traffic Flow Theory: An Introduction with Exercises",
    author: "Victor L. Knoop (TU Delft)",
    discipline: "Site Logistics",
    sizeMb: 36.26,
    file: "Knoop+-+Traffic+Flow+Theory.pdf",
    topics: ["Fundamental Diagram", "Greenshields Model", "Shockwaves", "Queue Dissipation", "Bottleneck Capacity"],
    formulas: ["q = k · v", "q_max = (k_j · v_f) / 4", "w = Δq / Δk"],
    brixUsage: "Gate B heavy-haul delivery scheduling, concrete truck staging capacity, and site congestion prevention."
  },
  {
    id: "book-fracture",
    title: "Fracture Mechanics: An Engineering Primer",
    author: "Open Textbook Library",
    discipline: "Materials & QA",
    sizeMb: 40.91,
    file: "Fracture+Mechanics.pdf",
    topics: ["Brix Sprints Elastic Fracture Mechanics (LEFM)", "Stress Intensity Factor K_I", "Critical Crack Length", "Fatigue Paris Law", "Weld Inspection"],
    formulas: ["K_I = Y · σ · √(π · a)", "a_c = (1 / π) · (K_IC / (Y · σ))²", "da/dN = C · (ΔK)^m"],
    brixUsage: "Structural steel weld QA/QC, crane boom fatigue inspection, and high-pressure manifold fracture safety."
  },
  {
    id: "book-transpo-math",
    title: "Fundamentals of Math, Physics, and Statistics for Transportation",
    author: "Open Textbook Library",
    discipline: "Math & Statistics",
    sizeMb: 2.02,
    file: "Fundamentals-of-Math-Physics-and-Statistics-for-Future-Transportation-Professionals-1730154600.html",
    topics: ["Kinematics & Braking", "Probability Distributions", "Confidence Intervals", "Regression & Forecasting", "P50/P90 Percentiles"],
    formulas: ["P90 = μ + 1.282 · σ", "d_stop = v·t_r + v² / (2·a)"],
    brixUsage: "OEM P50/P90 lead-time risk modeling, schedule float Monte Carlo variance, and freight stopping envelopes."
  },
  {
    id: "book-infra",
    title: "Fundamentals of Infrastructure Management (3rd Edition)",
    author: "Open Textbook Library",
    discipline: "Infrastructure Ops",
    sizeMb: 9.94,
    file: "Fundamentals of Infrastructure Management_3rdEdition.pdf",
    topics: ["Life-Cycle Cost Analysis (LCCA)", "Net Present Value (NPV)", "Equivalent Annual Cost", "Condition Deterioration", "Capital Renewal"],
    formulas: ["NPV = Σ CF_t / (1 + r)^t", "EAC = NPV · [r(1+r)^n / ((1+r)^n - 1)]"],
    brixUsage: "20-year hyperscale campus CAPEX/OPEX life-cycle comparison (e.g., adiabatic chillers vs air-cooled)."
  },
  {
    id: "book-arch-struct",
    title: "Basic Concepts of Structural Design for Architecture Students",
    author: "Open Textbook Library",
    discipline: "Architecture & Structural",
    sizeMb: 20.99,
    file: "Basic Concepts of Structural Design for Architecture Students.pdf",
    topics: ["Statics & Equilibrium", "Shear & Bending Moment", "Beam Deflection", "Column Buckling", "Floor Live Loads"],
    formulas: ["M_max = w · L² / 8", "δ_max = (5 · w · L⁴) / (384 · E · I)", "P_cr = π²EI / (KL)²"],
    brixUsage: "Data hall structural bay span sizing, heavy transformer pad flexure, and deflection limit (L/360) checks."
  },
  {
    id: "book-bim-revit",
    title: "Building Information Modeling using Brix BIM for Architects and Engineers",
    author: "Open Textbook Library",
    discipline: "Architecture & BIM",
    sizeMb: 0.48,
    file: "Building-Information-Modeling-using-Brix BIM-for-Architects-and-Engineers-1730155473.html",
    topics: ["BIM LOD 100-500", "MEP Clash Detection", "Parametric Families", "Worksharing & ACC", "Quantity Takeoffs (QTO)"],
    formulas: ["Power Density = IT_MW × 1000 / WhiteSpace_ft²", "Clash Tolerance ≤ 25 mm (LOD 400)"],
    brixUsage: "3D Building Twin layer mapping, LOD 400 MEP clearance validation, and automated OFCI quantity takeoffs."
  },
  {
    id: "book-cm",
    title: "Fundamentals of Building Construction Management",
    author: "John Messner (Penn State)",
    discipline: "Construction Mgmt",
    sizeMb: 30.68,
    file: "Fundamentals-of-Building-Construction-Management-1657133403.pdf",
    topics: ["CPM Scheduling & Float", "Earned Value Management (EVM)", "Delivery Methods (DB/IPD/CMAR)", "Submittals & RFIs", "Site Safety & Logistics"],
    formulas: ["CPI = EV / AC", "SPI = EV / PV", "EAC = BAC / CPI", "TF = LS - ES"],
    brixUsage: "Master P&D Log float impact, Smart Cash Forecast EAC variance, and CSI submittal workflow governance."
  }
];

const n = (v, fallback = 0) => {
  const x = Number(v);
  return Number.isFinite(x) ? x : fallback;
};

/** 1. Electrical: 3-Phase AC Power, Power Factor Correction & Voltage Drop (Kuphaldt DC/AC) */
export function computeElectrical3Phase({
  voltageKv = 13.8,
  currentAmps = 180,
  powerFactor = 0.85,
  targetPf = 0.96,
  cableLengthM = 180,
  rOhmPerKm = 0.082,
  xOhmPerKm = 0.095
} = {}) {
  const vL = Math.max(0.1, n(voltageKv, 13.8)) * 1000;
  const iL = Math.max(0, n(currentAmps, 180));
  const pf = Math.max(0.1, Math.min(1, n(powerFactor, 0.85)));
  const tPf = Math.max(pf, Math.min(1, n(targetPf, 0.96)));
  const lenKm = Math.max(0, n(cableLengthM, 180)) / 1000;
  const r = Math.max(0, n(rOhmPerKm, 0.082));
  const x = Math.max(0, n(xOhmPerKm, 0.095));

  const apparentKva = (Math.sqrt(3) * vL * iL) / 1000;
  const realKw = apparentKva * pf;
  const phi1 = Math.acos(pf);
  const phi2 = Math.acos(tPf);
  const reactiveKvar = apparentKva * Math.sin(phi1);
  const capBankKvar = Math.max(0, realKw * (Math.tan(phi1) - Math.tan(phi2)));

  const vDropVolts = Math.sqrt(3) * iL * lenKm * (r * pf + x * Math.sin(phi1));
  const vDropPct = (vDropVolts / vL) * 100;

  return {
    apparentKva: Number(apparentKva.toFixed(1)),
    realKw: Number(realKw.toFixed(1)),
    reactiveKvar: Number(reactiveKvar.toFixed(1)),
    capBankKvar: Number(capBankKvar.toFixed(1)),
    vDropVolts: Number(vDropVolts.toFixed(2)),
    vDropPct: Number(vDropPct.toFixed(3)),
    necPass: vDropPct <= 3.0,
    citation: "Kuphaldt AC/DC · Ch. 10-11 (3-Phase Power & Voltage Drop)"
  };
}

/** 2. Digital Logic & PLC Redundancy Voting (Kuphaldt Digital) */
export function computeDigitalRedundancy({
  decimalValue = 4096,
  sensorA = true,
  sensorB = true,
  sensorC = false,
  unitReliability = 0.995
} = {}) {
  const dec = Math.max(0, Math.floor(n(decimalValue, 4096)));
  const a = Boolean(sensorA);
  const b = Boolean(sensorB);
  const c = Boolean(sensorC);
  const r = Math.max(0.5, Math.min(0.999999, n(unitReliability, 0.995)));
  const q = 1 - r;

  const trip2oo3 = (a && b) || (b && c) || (a && c);
  const sysReliability2oo3 = Math.pow(r, 3) + 3 * Math.pow(r, 2) * q;

  return {
    binary: dec.toString(2).padStart(16, "0"),
    hex: "0x" + dec.toString(16).toUpperCase().padStart(4, "0"),
    trip2oo3,
    sysReliabilityPct: Number((sysReliability2oo3 * 100).toFixed(4)),
    citation: "Kuphaldt Digital · Ch. 7 (Boolean Algebra & 2oo3 PLC Voting)"
  };
}

/** 3. Fluid Mechanics & BX-200 Liquid Cooling CDU Sizing (Bar-Meir Fluid Mechanics) */
export function computeFluidCooling({
  itLoadKw = 1500,
  deltaTC = 10,
  pipeDiameterMm = 150,
  pipeLengthM = 120,
  frictionFactor = 0.019,
  pumpEfficiency = 0.78
} = {}) {
  const loadKw = Math.max(1, n(itLoadKw, 1500));
  const dT = Math.max(1, n(deltaTC, 10));
  const diaM = Math.max(0.01, n(pipeDiameterMm, 150) / 1000);
  const lenM = Math.max(1, n(pipeLengthM, 120));
  const f = Math.max(0.005, n(frictionFactor, 0.019));
  const eta = Math.max(0.2, Math.min(0.98, n(pumpEfficiency, 0.78)));

  const rho = 997; // kg/m3 water
  const cp = 4.186; // kJ/(kg*K)
  const mu = 0.00089; // Pa*s
  const g = 9.81;

  const massFlowKgS = loadKw / (cp * dT);
  const volFlowM3S = massFlowKgS / rho;
  const flowGpm = volFlowM3S * 15850.32;
  const area = (Math.PI * diaM * diaM) / 4;
  const velocityMs = volFlowM3S / area;
  const reynolds = (rho * velocityMs * diaM) / mu;
  const headLossM = f * (lenM / diaM) * ((velocityMs * velocityMs) / (2 * g));
  const pumpPowerKw = (rho * g * volFlowM3S * (headLossM + 12)) / (eta * 1000);

  return {
    massFlowKgS: Number(massFlowKgS.toFixed(2)),
    flowGpm: Number(flowGpm.toFixed(1)),
    velocityMs: Number(velocityMs.toFixed(2)),
    reynolds: Math.round(reynolds),
    regime: reynolds > 4000 ? "Turbulent" : reynolds < 2300 ? "Laminar" : "Transitional",
    headLossM: Number(headLossM.toFixed(2)),
    pumpPowerKw: Number(pumpPowerKw.toFixed(2)),
    velocityPass: velocityMs <= 3.0,
    citation: "Bar-Meir Fluid Mechanics · Darcy-Weisbach & Heat Rejection"
  };
}

/** 4. Structural Dynamics & Architectural Beam Design (Structural Dynamics + Arch Structural Design) */
export function computeStructuralDesign({
  massKg = 18500,
  stiffnessKnM = 6200,
  dampingKnSM = 68,
  spanM = 9.0,
  uniformLoadKnM = 28,
  modulusGpa = 200,
  inertiaCm4 = 18500
} = {}) {
  const m = Math.max(10, n(massKg, 18500));
  const k = Math.max(1, n(stiffnessKnM, 6200)) * 1000; // N/m
  const c = Math.max(0, n(dampingKnSM, 68)) * 1000; // N*s/m
  const L = Math.max(0.5, n(spanM, 9.0));
  const w = Math.max(0.1, n(uniformLoadKnM, 28)) * 1000; // N/m
  const E = Math.max(1, n(modulusGpa, 200)) * 1e9; // Pa
  const I = Math.max(1, n(inertiaCm4, 18500)) * 1e-8; // m^4

  const omegaN = Math.sqrt(k / m);
  const freqHz = omegaN / (2 * Math.PI);
  const periodSec = 1 / Math.max(0.001, freqHz);
  const dampingRatio = c / (2 * Math.sqrt(k * m));

  const maxMomentKnm = ((w * L * L) / 8) / 1000;
  const maxDeflectionMm = ((5 * w * Math.pow(L, 4)) / (384 * E * I)) * 1000;
  const allowDeflectionMm = (L * 1000) / 360;

  return {
    freqHz: Number(freqHz.toFixed(2)),
    periodSec: Number(periodSec.toFixed(3)),
    dampingRatioPct: Number((dampingRatio * 100).toFixed(2)),
    maxMomentKnm: Number(maxMomentKnm.toFixed(1)),
    maxDeflectionMm: Number(maxDeflectionMm.toFixed(2)),
    allowDeflectionMm: Number(allowDeflectionMm.toFixed(2)),
    deflectionPass: maxDeflectionMm <= allowDeflectionMm,
    citation: "Structural Dynamics & Arch Structural Design · SDOF & Flexure (L/360)"
  };
}

/** 5. Fracture Mechanics (LEFM Stress Intensity & Critical Crack Length) */
export function computeFractureSafety({
  appliedStressMpa = 165,
  crackLengthMm = 8.0,
  geometryFactorY = 1.12,
  toughnessKicMpaRootM = 55
} = {}) {
  const sigma = Math.max(1, n(appliedStressMpa, 165));
  const aM = Math.max(0.0001, n(crackLengthMm, 8.0) / 1000);
  const Y = Math.max(0.5, n(geometryFactorY, 1.12));
  const Kic = Math.max(1, n(toughnessKicMpaRootM, 55));

  const kI = Y * sigma * Math.sqrt(Math.PI * aM);
  const safetyFactor = Kic / Math.max(0.001, kI);
  const criticalCrackMm = (1 / Math.PI) * Math.pow(Kic / (Y * sigma), 2) * 1000;

  return {
    kI: Number(kI.toFixed(2)),
    safetyFactor: Number(safetyFactor.toFixed(2)),
    criticalCrackMm: Number(criticalCrackMm.toFixed(1)),
    safePass: safetyFactor >= 1.5,
    citation: "Fracture Mechanics Primer · LEFM K_I = Y·σ·√(πa)"
  };
}

/** 6. Construction Mgmt (EVM) + Industrial Engineering (Little's Law) + Infrastructure LCCA */
export function computeConstructionEvm({
  bacMusd = 940,
  plannedPct = 68,
  earnedPct = 64,
  actualCostMusd = 615,
  arrivalRatePerHr = 8,
  serviceHours = 0.65,
  discountRatePct = 6.5,
  horizonYears = 15
} = {}) {
  const bac = Math.max(1, n(bacMusd, 940));
  const pv = bac * (Math.max(1, n(plannedPct, 68)) / 100);
  const ev = bac * (Math.max(1, n(earnedPct, 64)) / 100);
  const ac = Math.max(1, n(actualCostMusd, 615));

  const cpi = ev / ac;
  const spi = ev / pv;
  const eac = bac / Math.max(0.1, cpi);
  const vac = bac - eac;

  const lam = Math.max(0.1, n(arrivalRatePerHr, 8));
  const wHrs = Math.max(0.05, n(serviceHours, 0.65));
  const avgQueueTrucks = lam * wHrs;

  const r = Math.max(0.005, n(discountRatePct, 6.5) / 100);
  const yrs = Math.max(1, Math.round(n(horizonYears, 15)));
  const crf = (r * Math.pow(1 + r, yrs)) / (Math.pow(1 + r, yrs) - 1);
  const equivalentAnnualMusd = eac * crf;

  return {
    cpi: Number(cpi.toFixed(3)),
    spi: Number(spi.toFixed(3)),
    eacMusd: Number(eac.toFixed(1)),
    vacMusd: Number(vac.toFixed(1)),
    avgQueueTrucks: Number(avgQueueTrucks.toFixed(2)),
    equivalentAnnualMusd: Number(equivalentAnnualMusd.toFixed(1)),
    healthPass: cpi >= 0.95 && spi >= 0.95,
    citation: "Messner Construction Mgmt + UTA Industrial Eng + Infrastructure Mgmt (3rd Ed)"
  };
}

/** 7. Traffic Flow Theory & Site Gate Logistics (Knoop + Transportation Math) */
export function computeTrafficLogistics({
  freeFlowKmh = 35,
  jamDensityVehKm = 120,
  currentDensityVehKm = 48,
  leadMeanWks = 34,
  leadStdWks = 5.5
} = {}) {
  const vf = Math.max(5, n(freeFlowKmh, 35));
  const kj = Math.max(10, n(jamDensityVehKm, 120));
  const k = Math.max(0, Math.min(kj, n(currentDensityVehKm, 48)));

  const speedKmh = vf * (1 - k / kj);
  const flowVehHr = k * speedKmh;
  const maxCapacityVehHr = (kj * vf) / 4;
  const utilizationPct = (flowVehHr / Math.max(1, maxCapacityVehHr)) * 100;

  const p50Wks = n(leadMeanWks, 34);
  const p90Wks = p50Wks + 1.282 * Math.max(0, n(leadStdWks, 5.5));

  return {
    speedKmh: Number(speedKmh.toFixed(1)),
    flowVehHr: Math.round(flowVehHr),
    maxCapacityVehHr: Math.round(maxCapacityVehHr),
    utilizationPct: Number(utilizationPct.toFixed(1)),
    p50Wks: Number(p50Wks.toFixed(1)),
    p90Wks: Number(p90Wks.toFixed(1)),
    congested: k > kj / 2,
    citation: "Knoop Traffic Flow Theory (Greenshields) & Transportation Statistics (P90)"
  };
}

/** 8. BIM / Brix BIM Density & MEP Clearance Validator */
export function computeBimCoordination({
  itMw = 148,
  whiteSpaceSqFt = 220000,
  lodLevel = 400,
  mepClearanceMm = 32
} = {}) {
  const mw = Math.max(1, n(itMw, 148));
  const area = Math.max(1000, n(whiteSpaceSqFt, 220000));
  const lod = Math.max(100, Math.min(500, n(lodLevel, 400)));
  const clr = Math.max(0, n(mepClearanceMm, 32));

  const wattsPerSqFt = (mw * 1e6) / area;
  const requiredMinMm = lod >= 400 ? 25 : 50;

  return {
    wattsPerSqFt: Number(wattsPerSqFt.toFixed(1)),
    requiredMinMm,
    clashFree: clr >= requiredMinMm,
    coolingClass: wattsPerSqFt >= 500 ? "Direct-to-Chip Liquid (BX-200/BX-72)" : wattsPerSqFt >= 250 ? "Rear-Door Hybrid Cooling" : "Air-Cooled Cold Aisle",
    citation: "BIM using Brix BIM for Architects & Engineers · LOD 400 MEP Coordination"
  };
}

/** Search the 14-volume engineering textbook corpus for Brix AI RAG grounding */
export function searchEngineeringCorpus(query) {
  const q = String(query || "").toLowerCase().trim();
  if (!q) return [];
  const terms = q.split(/\s+/).filter((t) => t.length >= 2);
  return ENGINEERING_CORPUS
    .map((book) => {
      const hay = `${book.title} ${book.discipline} ${book.topics.join(" ")} ${book.formulas.join(" ")} ${book.brixUsage}`.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (hay.includes(t)) score += 1;
      }
      return { book, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.book);
}
