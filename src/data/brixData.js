/* Brix Platform Domain Dataset (Multi-Spec OFCI Packages + LMD + Lead Time Index + OCP Knowledge)
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */

export const PROJECTS = [
  { id: "dfw-11", code: "DFW 11.034", country: "US", name: "Dallas Hyperscale Campus · Bldg 4", mw: "48 MW", location: "Irving, TX", weather: "68°F · Clear", siteReady: "94%" },
  { id: "mnl-01", code: "MNL 01.008", country: "PH", name: "Manila / Laguna Hyperscale · Hall 1", mw: "50 MW", location: "Santa Rosa, Laguna, PH", weather: "86°F · Tropical", siteReady: "92%" },
  { id: "ceb-02", code: "CEB 02.014", country: "PH", name: "Cebu Visayas Edge Hub · Tower B", mw: "24 MW", location: "Cebu City, PH", weather: "85°F · Coastal", siteReady: "95%" },
  { id: "sin-03", code: "SIN 03.012", country: "SG", name: "Singapore Jurong AI Core · Block 3", mw: "60 MW", location: "Jurong West, SG", weather: "84°F · Showers", siteReady: "96%" },
  { id: "iad-08", code: "IAD 08.112", country: "US", name: "Ashburn Critical Core · Phase 2", mw: "64 MW", location: "Ashburn, VA", weather: "54°F · Breezy", siteReady: "89%" },
  { id: "tyo-04", code: "TYO 04.019", country: "JP", name: "Tokyo Inzai Cloud Campus · Bldg 2", mw: "56 MW", location: "Inzai, Chiba, JP", weather: "54°F · Fair", siteReady: "93%" },
  { id: "dxb-02", code: "DXB 02.005", country: "AE", name: "Dubai South Hyperscale · Zone C", mw: "68 MW", location: "Dubai South, UAE", weather: "79°F · Clear", siteReady: "91%" },
  { id: "ruh-01", code: "RUH 01.009", country: "SA", name: "Riyadh Sovereign AI Park · Phase 1", mw: "80 MW", location: "Riyadh, SA", weather: "75°F · Dry", siteReady: "88%" },
  { id: "fra-05", code: "FRA 05.014", country: "DE", name: "Frankfurt Main Compute · Hall A", mw: "52 MW", location: "Frankfurt, DE", weather: "43°F · Overcast", siteReady: "94%" },
  { id: "lhr-06", code: "LHR 06.011", country: "GB", name: "London Slough Edge Park · Wing 2", mw: "44 MW", location: "Slough, UK", weather: "46°F · Drizzle", siteReady: "92%" },
  { id: "bom-02", code: "BOM 02.016", country: "IN", name: "Navi Mumbai Hyperscale · Bldg 3", mw: "70 MW", location: "Navi Mumbai, IN", weather: "84°F · Clear", siteReady: "90%" },
  { id: "syd-01", code: "SYD 01.007", country: "AU", name: "Sydney West Cloud Hub · Hall 2", mw: "46 MW", location: "Sydney, AU", weather: "77°F · Sunny", siteReady: "95%" },
  { id: "phx-03", code: "PHX 03.209", country: "US", name: "Mesa Edge Facility · Hall B", mw: "36 MW", location: "Mesa, AZ", weather: "79°F · Dry", siteReady: "97%" },
  { id: "cmh-05", code: "CMH 05.410", country: "US", name: "Columbus AI Cluster · Hall C", mw: "72 MW", location: "New Albany, OH", weather: "46°F · Overcast", siteReady: "91%" },
  { id: "atl-02", code: "ATL 02.118", country: "US", name: "Atlanta Metro Cloud · Wing A", mw: "54 MW", location: "Lithia Springs, GA", weather: "63°F · Clear", siteReady: "93%" },
  { id: "slc-04", code: "SLC 04.221", country: "US", name: "Salt Lake Compute Park · Bldg 2", mw: "40 MW", location: "West Jordan, UT", weather: "49°F · Crisp", siteReady: "96%" }
];

const CORE_FLAGSHIP_ITEMS = [
  {
    id: "pd-0001",
    code: "OFCI-EL-0001",
    csi: "Div 26 33 53",
    name: "Medium-Voltage UPS Switchgear",
    spec: "3.0 MW · 13.8kV · 65kAIC · UL 1778",
    project: "DFW 11.034",
    vendor: "VoltaGrid Power",
    category: "Electrical · Medium Voltage",
    status: "critical",
    needBy: "2026-12-28",
    deliveryDate: "2027-01-12",
    floatDays: -15,
    leadTimeWeeks: 42,
    owner: "M. Reyes",
    valueNum: 4820000,
    value: "$4,820,000",
    provenance: "source-derived",
    sourceNote: "VoltaGrid Factory Log v14 · Row 22 (synced 14m ago)",
    stage: "Factory Witness Test (FAT)"
  },
  {
    id: "pd-0002",
    code: "OFCI-ME-0002",
    csi: "Div 23 64 26",
    name: "Air-Cooled Magnetic Bearing Chillers (6x)",
    spec: "500 Ton · R-513A · 0.62 kW/Ton · Free Cooling",
    project: "DFW 11.034",
    vendor: "Aether Thermal",
    category: "Mechanical · Cooling",
    status: "at-risk",
    needBy: "2027-01-18",
    deliveryDate: "2027-01-24",
    floatDays: -6,
    leadTimeWeeks: 36,
    owner: "D. Patel",
    valueNum: 6140000,
    value: "$6,140,000",
    provenance: "ai-inferred",
    sourceNote: "Brix AI inferred from Aether email thread (2h ago)",
    stage: "Submittal Rev C Review"
  },
  {
    id: "pd-0003",
    code: "OFCI-GN-0003",
    csi: "Div 26 32 13",
    name: "Tier-4F Diesel Standby Generators (4x)",
    spec: "3.25 MW · 13.8kV · 72h Sub-Base Tank · SCR",
    project: "IAD 08.112",
    vendor: "IronPeak Critical Power",
    category: "Generation · Backup Power",
    status: "at-risk",
    needBy: "2027-02-04",
    deliveryDate: "2027-02-09",
    floatDays: -5,
    leadTimeWeeks: 54,
    owner: "L. Chen",
    valueNum: 9450000,
    value: "$9,450,000",
    provenance: "user-confirmed",
    sourceNote: "Confirmed by L. Chen after CAT FAT call",
    stage: "Enclosure Fabrication"
  },
  {
    id: "pd-0004",
    code: "OFCI-EL-0004",
    csi: "Div 26 25 00",
    name: "Overhead Copper Busway & Tap-Off Boxes",
    spec: "4000A · 480V · IP54 · Dual-Feed Metered",
    project: "DFW 11.034",
    vendor: "Helios Switchgear",
    category: "Electrical · Distribution",
    status: "on-track",
    needBy: "2027-01-30",
    deliveryDate: "2027-01-19",
    floatDays: 11,
    leadTimeWeeks: 22,
    owner: "M. Reyes",
    valueNum: 2310000,
    value: "$2,310,000",
    provenance: "source-derived",
    sourceNote: "FieldCore Submittal #408 Approved",
    stage: "Warehouse Receiving (Irving)"
  },
  {
    id: "pd-0005",
    code: "OFCI-TH-0005",
    csi: "Div 23 81 23",
    name: "OCP Liquid Cooling CDU Manifold Array (12x)",
    spec: "1.35 MW L2L · Open Rack v3 · PG25 · 1800 LPM",
    project: "CMH 05.410",
    vendor: "CryoCore Thermal",
    category: "Thermal · Liquid Cooling (OCP)",
    status: "on-track",
    needBy: "2027-02-14",
    deliveryDate: "2027-02-02",
    floatDays: 12,
    leadTimeWeeks: 28,
    owner: "A. Morales",
    valueNum: 4280000,
    value: "$4,280,000",
    provenance: "user-confirmed",
    sourceNote: "Confirmed by A. Morales · Last-Mile scheduled",
    stage: "In Transit · Last Mile"
  },
  {
    id: "pd-0006",
    code: "OFCI-EL-0006",
    csi: "Div 26 12 19",
    name: "Cast-Coil Padmount Transformers (8x)",
    spec: "13.8kV / 480V · 3500 kVA · K-13 · DOE 2026",
    project: "IAD 08.112",
    vendor: "ABB Aurelia Grid",
    category: "Electrical · Medium Voltage",
    status: "pending",
    needBy: "2027-03-10",
    deliveryDate: "2027-03-04",
    floatDays: 6,
    leadTimeWeeks: 48,
    owner: "L. Chen",
    valueNum: 3190000,
    value: "$3,190,000",
    provenance: "source-derived",
    sourceNote: "Awaiting Rev G drawing addendum confirmation",
    stage: "PO Issued · Awaiting Submittal"
  }
];

const SPEC_TEMPLATES = [
  { prefix: "EL", cat: "Electrical · Medium Voltage", csi: "Div 26 13 00", names: ["Gas-Insulated Switchgear", "35kV Substation Breaker Lineup", "Padmount Step-Down Transformer", "Automatic Transfer Switch (ATS)", "Medium-Voltage Ring Main Unit"], specs: ["35kV · 3000A · 40kAIC · SF6-Free", "13.8kV · 2000A · Arc-Resistant", "2500 kVA · 13.8kV/480V · Copper Wound", "4000A · 4-Pole · Closed Transition", "15kV · 1200A · NEMA 3R Walk-In"], vendors: ["VoltaGrid Power", "Helios Switchgear", "ABB Aurelia Grid", "Vektor Controls Energy", "GE Vernova"] },
  { prefix: "ED", cat: "Electrical · Distribution", csi: "Div 26 24 00", names: ["Remote Power Panel (RPP)", "Power Distribution Unit (PDU)", "Static Transfer Switch (STS)", "Overhead Copper Busway", "Lithium-Ion Battery Cabinet"], specs: ["400A · 480V · 84-Circuit · Branch Metering", "750 kVA · Dual Input · K-20 Transformer", "1200A · 480V · <4ms Transfer · Dual Bus", "3200A · Aluminum/Copper · Tap-Off Ready", "480V DC · UL 9540A · 10-Min Runtime"], vendors: ["CryoCore Systems", "Helios Switchgear", "VoltaGrid Power", "Starline Busway", "Kuroda Power Power"] },
  { prefix: "ME", cat: "Mechanical · Cooling", csi: "Div 23 64 00", names: ["Centrifugal Water-Cooled Chiller", "CRAH Chilled Water Handler", "Evaporative Cooling Tower Cell", "Adiabatic Dry Cooler Array", "Primary Chilled Water Pump Skid"], specs: ["1200 Ton · VFD · Magnetic Bearing · ASHRAE 90.1", "420 kW Sensible · EC Fans · Raised Floor", "1500 Ton · Stainless Basin · Low Drift", "950 kW · Glycol Loop · Low Ambient -20°F", "2400 GPM · 120ft Head · N+1 Redundant"], vendors: ["Aether Thermal", "York Johnson Controls", "Carrier Commercial", "CryoCore Thermal", "Stulz Air Technology"] },
  { prefix: "TH", cat: "Thermal · Liquid Cooling (OCP)", csi: "Div 23 81 23", names: ["Row-Based Liquid-to-Liquid CDU", "In-Rack 48V Power & Cooling Shelf", "Direct-to-Chip Cold Plate Manifold", "Secondary Coolant Filtration Skid", "Rear-Door Heat Exchanger (RDHx)"], specs: ["1.5 MW · Open Rack v3 · 25% PG · Redundant Pumps", "33 kW · 48V DC · OCP Rev 2.0 Certified", "140 kW/Rack · Blind-Mate UQD · 316L SS", "5-Micron Dual Bag · Auto De-Aeration · BMS", "85 kW Active · Variable EC Fans · Zero Footprint"], vendors: ["CryoCore Thermal", "Motivair Cooling", "CoolIT Systems", "Delta Electronics", "Boyd Thermal"] },
  { prefix: "GN", cat: "Generation · Backup Power", csi: "Div 26 32 13", names: ["Tier-4F Diesel Generator Set", "Natural Gas Prime Generator", "Paralleling Switchgear Control", "Bulk Fuel Polishing & Day Tank", "Acoustic Exhaust Silencer Package"], specs: ["3.0 MW · 13.8kV · Sound Attenuated 72 dBA", "2.5 MW · Continuous Duty · Low NOx", "6-Unit Sync · PLC Load Shed · UL 891", "20,000 Gal Double-Wall · UL 2085 · Leak Detect", "Hospital Grade · 38 dB Attenuation · 304 SS"], vendors: ["IronPeak Critical Power", "TitanPrime Power Generation", "MTU Rolls-Royce", "Kohler Power Systems", "Generac Industrial"] },
  { prefix: "BM", cat: "Controls · BMS & EPMS", csi: "Div 25 50 00", names: ["EPMS High-Speed Power Quality Meter", "BMS Redundant PLC Controller Rack", "Fiber-Optic Thermal Sensing Bus", "Differential Pressure Sensor Array", "DCIM Edge Telemetry Gateway"], specs: ["0.1% Revenue Class · 1024 Samples/Cycle · Modbus", "BACnet/IP · Dual Power · Hot-Standby CPU", "Distributed DTS · 1m Resolution · 4km Loop", "0-250 Pa · +/-0.25% FS · PoE+ Powered", "MQTT + OPC-UA · Dual 10GbE · TPM 2.0"], vendors: ["Helios EcoStruxure", "Vektor Controls Desigo", "Honeywell Forge", "Automated Logic", "Rockwell Automation"] },
  { prefix: "FL", cat: "Fire & Life Safety", csi: "Div 21 22 00", names: ["Clean Agent Novec 1230 Manifold", "VESDA Aspirating Smoke Detector", "Pre-Action Double-Interlock Valve", "Fire Pump Skid (Electric + Diesel)", "Addressable Fire Alarm Control Panel"], specs: ["1400 lb Cylinder Bank · UL 2166 · Zero ODP", "4-Pipe Laser · 0.005%/ft Obs · BACnet", "6-Inch · 175 PSI · Nitrogen Supervisory", "1500 GPM · 125 PSI · NFPA 20 Listed", "3000-Point · Fiber Networked · Voice Evac"], vendors: ["Fike Protection", "Honeywell Xtralis", "Victaulic Fire", "Kidde Fenwal", "Johnson Controls Simplex"] },
  { prefix: "IC", cat: "ICT · Optical & Busway", csi: "Div 27 13 00", names: ["High-Density 6912F Trunk Fiber Cable", "Meet-Me-Room Optical Patch Frame", "Overhead Fiber Raceway & Ladder", "51.2T Spine Optical Transceiver Kit", "Structured Copper PoE++ Trunk"], specs: ["OS2 Single-Mode · Rollable Ribbon · LSZH", "3456-Port LC/APC · Front Access · 45U", "24-Inch Aluminum · Seismic Zone 4 · UL", "800G DR8 OSFP · Single-Mode · 500m", "Cat6A Shielded · 90W PoE++ · Plenum"], vendors: ["Corning Optical", "CommScope Systimax", "Panduit Infrastructure", "Leviton Network", "Belden Connectivity"] },
  { prefix: "ST", cat: "Site · Crane & Logistics", csi: "Div 01 55 00", names: ["Modular E-House Prefab Enclosure", "Seismic Equipment Isolation Pad", "Gantry Crane Overhead Hoist Kit", "Climate-Controlled Staging Container", "Heavy-Haul Rigging & Jack-and-Slide"], specs: ["16ft x 60ft · 2-Hr Fire Rated · Factory Wired", "IBC Seismic Design Cat D · 40,000 lb Load", "15-Ton Electric · 480V · Variable Speed", "40ft Insulated · 45% RH Dehumidifier", "200-Ton Hydraulic Gantry · Certified Crew"], vendors: ["VoltaGrid Modular", "CryoCore SmartMod", "Konecranes Industrial", "Barnhart Crane", "Mammoet Heavy Lift"] }
];

const OWNERS = ["M. Reyes", "D. Patel", "L. Chen", "A. Morales", "K. Santos", "R. Villanueva", "J. Tan", "S. Navarro", "E. Cruz", "T. Okafor"];
const STAGES = [
  "PO Issued · Awaiting Submittal",
  "Submittal Rev B Review",
  "Submittal Approved · In Fabrication",
  "Factory Witness Test (FAT)",
  "Ocean / Freight Transit",
  "Warehouse Receiving (Regional Hub)",
  "In Transit · Last Mile",
  "On Site · Ready for Energization"
];
const PROVENANCES = ["source-derived", "user-confirmed", "ai-inferred"];

function generateOfciCatalog(total = 1000) {
  const list = [...CORE_FLAGSHIP_ITEMS];
  for (let i = list.length + 1; i <= total; i++) {
    const t = SPEC_TEMPLATES[(i * 7) % SPEC_TEMPLATES.length];
    const name = t.names[(i * 3) % t.names.length];
    const spec = t.specs[(i * 5) % t.specs.length];
    const vendor = t.vendors[(i * 11) % t.vendors.length];
    const proj = PROJECTS[(i * 13) % PROJECTS.length];
    const owner = OWNERS[(i * 17) % OWNERS.length];
    const stage = STAGES[(i * 19) % STAGES.length];
    const prov = PROVENANCES[i % PROVENANCES.length];

    // Deterministic realistic distribution: ~8% critical, ~17% at-risk, ~60% on-track, ~15% pending
    const r = (i * 37) % 100;
    let status = "on-track";
    let floatDays = 4 + (i % 18);
    if (r < 8) {
      status = "critical";
      floatDays = -(10 + (i % 14));
    } else if (r < 25) {
      status = "at-risk";
      floatDays = -(2 + (i % 7));
    } else if (r >= 85) {
      status = "pending";
      floatDays = 1 + (i % 8);
    }

    const leadTimeWeeks = 14 + ((i * 9) % 44);
    const valueNum = 120000 + ((i * 87413) % 8900000);
    const month = 1 + ((i * 5) % 11);
    const day = 1 + ((i * 7) % 27);
    const needBy = `2027-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const dDay = Math.min(28, Math.max(1, day - Math.sign(floatDays) * Math.min(5, Math.abs(floatDays))));
    const deliveryDate = `2027-${String(month).padStart(2, "0")}-${String(dDay).padStart(2, "0")}`;
    const numStr = String(i).padStart(4, "0");

    list.push({
      id: `pd-${numStr}`,
      code: `OFCI-${t.prefix}-${numStr}`,
      csi: t.csi,
      name,
      spec,
      project: proj.code,
      vendor,
      category: t.cat,
      status,
      needBy,
      deliveryDate,
      floatDays,
      leadTimeWeeks,
      owner,
      valueNum,
      value: `$${valueNum.toLocaleString("en-US")}`,
      provenance: prov,
      sourceNote:
        prov === "source-derived"
          ? `${vendor} Log v${3 + (i % 12)} · Row ${10 + (i % 80)}`
          : prov === "user-confirmed"
            ? `Confirmed by ${owner} · Submittal #${200 + (i % 700)}`
            : `Brix AI extracted from ${t.csi} Spec Rev ${["B", "C", "D", "G"][i % 4]}`,
      stage
    });
  }
  return list;
}

export const INITIAL_PD_ITEMS = generateOfciCatalog(1000);

export const DISCIPLINE_CATEGORIES = [
  "All Disciplines",
  ...SPEC_TEMPLATES.map((t) => t.cat)
];

export const LAST_MILE_DELIVERIES = [
  {
    id: "lmd-1",
    slot: "07:00 – 09:00 CST",
    gate: "Gate A · Crane Pad 1",
    code: "OFCI-EL-0004",
    item: "4000A Overhead Copper Busway (3 Flatbeds)",
    carrier: "Barnhart Heavy Haul",
    equipment: "200T Mobile Crane · Rigging Crew Confirmed",
    status: "on-track",
    conflict: null
  },
  {
    id: "lmd-2",
    slot: "09:30 – 11:30 CST",
    gate: "Gate B · Dock 4",
    code: "OFCI-TH-0005",
    item: "OCP Liquid Cooling CDU Array (12 Units)",
    carrier: "Estes Critical Freight",
    equipment: "15K Forklift · Cleanroom Staging Ready",
    status: "at-risk",
    conflict: "Overlap with concrete pour truck at Gate B (10:00 CST)"
  },
  {
    id: "lmd-3",
    slot: "13:00 – 15:00 CST",
    gate: "Gate A · Crane Pad 1",
    code: "OFCI-EL-0006",
    item: "Cast-Coil Padmount Transformers (2 of 8)",
    carrier: "Mammoet Specialized",
    equipment: "200T Crane · Utility Escort Pending",
    status: "pending",
    conflict: null
  }
];

export const LEAD_TIME_INDEX = [
  { equipment: "Medium-Voltage Switchgear (13.8kV–35kV)", currentWks: 46, delta: "+4 wks vs Q3", p90: "58 wks", risk: "critical" },
  { equipment: "Tier-4F Diesel Generators (3.0+ MW)", currentWks: 54, delta: "+2 wks vs Q3", p90: "66 wks", risk: "critical" },
  { equipment: "Liquid Cooling CDUs (OCP 1.35 MW+)", currentWks: 28, delta: "-3 wks vs Q3", p90: "34 wks", risk: "on-track" },
  { equipment: "Magnetic Bearing Chillers (500T–1200T)", currentWks: 36, delta: "+1 wk vs Q3", p90: "44 wks", risk: "at-risk" },
  { equipment: "Cast-Coil Padmount Transformers", currentWks: 48, delta: "+5 wks vs Q3", p90: "62 wks", risk: "critical" },
  { equipment: "Overhead Copper Busway (4000A)", currentWks: 22, delta: "-2 wks vs Q3", p90: "26 wks", risk: "on-track" }
];

export const OCP_KNOWLEDGE_SPECS = [
  { id: "ocp-1", spec: "Open Rack v3 (ORv3) Base Spec", rev: "Rev 2.0 (Supersedes 1.2)", vendors: 14, diff: "Updated 48V busbar clip tolerance & blind-mate UQD manifold envelope", status: "on-track" },
  { id: "ocp-2", spec: "OCP Liquid Cooling CDU Reference", rev: "Rev 1.4 · Active", vendors: 9, diff: "Added 25% propylene glycol filtration 5-micron mandate", status: "on-track" },
  { id: "ocp-3", spec: "DC-SCM 2.1 Security Control Module", rev: "Rev 2.1 · Draft Diff", vendors: 11, diff: "New TPM 2.0 firmware attestation requirement affects Q2 RFPs", status: "at-risk" }
];

export const VENDOR_LOG_CHANGES = [
  {
    id: "vc-1",
    vendor: "VoltaGrid Power",
    logVersion: "v14 vs v13",
    itemCode: "OFCI-EL-0001",
    itemName: "Medium-Voltage UPS Switchgear (3.0 MW)",
    field: "Factory Ship Date",
    oldVal: "2026-12-22",
    newVal: "2027-01-06",
    floatImpact: "-15 days (Drives DFW 11.034 critical path)",
    reason: "Breaker copper busbar sub-tier delay at Greenwood plant",
    status: "pending",
    pdId: "pd-0001"
  },
  {
    id: "vc-2",
    vendor: "Aether Thermal",
    logVersion: "v9 vs v8",
    itemCode: "OFCI-ME-0002",
    itemName: "Air-Cooled Magnetic Bearing Chillers",
    field: "Submittal Approval Target",
    oldVal: "2026-12-12",
    newVal: "2026-12-19",
    floatImpact: "-6 days (Reduces commissioning buffer)",
    reason: "Acoustic attenuation spec deviation on Rev C",
    status: "pending",
    pdId: "pd-0002"
  },
  {
    id: "vc-3",
    vendor: "Helios Switchgear",
    logVersion: "v11 vs v10",
    itemCode: "OFCI-EL-0004",
    itemName: "4000A Overhead Busway & Tap-Off Boxes",
    field: "Warehouse Arrival",
    oldVal: "2027-01-24",
    newVal: "2027-01-19",
    floatImpact: "+5 days (Early delivery available)",
    reason: "Completed production ahead of schedule; staged at Irving hub",
    status: "pending",
    pdId: "pd-0004"
  }
];

export const BID_MATRIX = {
  packageTitle: "PKG-204 · 3.0 MW Static UPS & Battery Cabinets (DFW 11.034)",
  questions: [
    "Total Lump Sum Price",
    "Guaranteed Factory Lead Time",
    "UL 1778 & Seismic Cert",
    "FAT Witness Included",
    "Warranty & Spare Parts"
  ],
  vendors: [
    {
      name: "CryoCore Systems",
      recommended: true,
      score: "94 / 100",
      cells: [
        { val: "$4,610,000", tag: "observed", source: "CryoCore Proposal.pdf · Page 14 · Commercial Summary Table" },
        { val: "34 weeks", tag: "confirmed", source: "Confirmed by CryoCore VP in RFI #12 (Dec 9)" },
        { val: "Full Compliance", tag: "observed", source: "Spec Div 26 33 53 · Page 42 · Cert #UL-88412" },
        { val: "Included (2 slots)", tag: "observed", source: "Commercial Exclusions · Page 19 · Line 4" },
        { val: "5-Year Full + Spares", tag: "observed", source: "Attachment B · Warranty Schedule" }
      ]
    },
    {
      name: "VoltaGrid Power",
      recommended: false,
      score: "86 / 100",
      cells: [
        { val: "$4,820,000", tag: "observed", source: "VoltaGrid Bid Form · Tab 1 · Cell F24" },
        { val: "42 weeks", tag: "inferred", source: "Inferred from VoltaGrid Q4 factory slot bulletin (+8 wks risk)" },
        { val: "Full Compliance", tag: "observed", source: "VoltaGrid Technical Submittal · Sec 3.1" },
        { val: "Add $28,500", tag: "observed", source: "VoltaGrid Exceptions List · Item 7" },
        { val: "3-Year Standard", tag: "observed", source: "VoltaGrid T&Cs · Clause 11.2" }
      ]
    },
    {
      name: "Kuroda Power Power",
      recommended: false,
      score: "89 / 100",
      cells: [
        { val: "$4,745,000", tag: "observed", source: "MEPPI Bid Form · Summary Sheet" },
        { val: "38 weeks", tag: "stated", source: "Stated on Bid Call · Dec 7 (written confirmation pending)" },
        { val: "Exception on Seismic", tag: "observed", source: "MEPPI Deviations Log · Row 3 (Requires structural review)" },
        { val: "Included (1 slot)", tag: "observed", source: "MEPPI Proposal · Page 22" },
        { val: "5-Year Electronics", tag: "observed", source: "MEPPI Warranty Addendum" }
      ]
    }
  ]
};

export const MEETINGS = [
  {
    id: "mtg-1",
    title: "Weekly OFCI Supply Chain Sync · DFW 11.034",
    date: "Dec 10, 2026 · 09:00 CST",
    duration: "42 min",
    status: "Recap Ready",
    summary: "VoltaGrid confirmed a 15-day busbar delay on OFCI-EL-0001. Team agreed to evaluate CryoCore parallel slot and pull Helios busway delivery forward by 5 days.",
    actionItems: [
      { id: "a1", idx: "#1", text: "OFCI-EL-0001: Request formal recovery schedule from VoltaGrid Greenwood plant", owner: "M. Reyes", ts: "08:14", filed: true },
      { id: "a2", idx: "#2", text: "OFCI-ME-0002: Resolve Rev C acoustic spec comment before Dec 15", owner: "D. Patel", ts: "19:42", filed: false },
      { id: "a3", idx: "#3", text: "OFCI-EL-0004: Confirm Irving warehouse dock slot for Jan 19 early receipt", owner: "Site Logistics", ts: "31:05", filed: false }
    ],
    transcript: [
      { ts: "08:14", speaker: "M. Reyes", line: "VoltaGrid's updated v14 log pushed UPS Switchgear ship date to January 6, putting us 15 days past DFW critical path." },
      { ts: "19:42", speaker: "D. Patel", line: "Aether chillers are waiting on acoustic attenuation sign-off on Rev C; clearing it by Tuesday holds our commissioning window." },
      { ts: "31:05", speaker: "Brix AI", line: "Logged action items #1 through #3 against DFW 11.034 P&D Log. Pricing and vendor contact details omitted from external recap." }
    ]
  }
];

export const ANALYTICS_WIDGETS = [
  {
    id: "w-1",
    title: "OFCI Packages On Track",
    value: "75.1%",
    unit: "75.1% active packages on track",
    delta: "+2.4% vs last week",
    tone: "on-track",
    freshness: "Computed just now · Newest record updated 14m ago",
    calculation: "COUNT(pd_items WHERE status IN ('on-track', 'pending')) / COUNT(pd_items) * 100",
    currentBreakdown: "601 On Track, 150 Pending, 169 At Risk, 80 Critical across 6 hyperscale campuses."
  },
  {
    id: "w-2",
    title: "Committed Portfolio Spend",
    value: "$4.48B",
    unit: "USD · Approved Purchase Orders",
    delta: "98.4% within budget",
    tone: "on-track",
    freshness: "Computed just now · ERP 3-way match synced 32m ago",
    calculation: "SUM(pd_items.committed_usd) GROUP BY project_portfolio",
    currentBreakdown: "Distributed across DFW 11.034, IAD 08.112, PHX 03.209, CMH 05.410, ATL 02.118, and SLC 04.221."
  },
  {
    id: "w-3",
    title: "Critical Path Float Risk",
    value: "-15d",
    unit: "Worst flagship slack",
    delta: "Driven by OFCI-EL-0001",
    tone: "critical",
    freshness: "Computed just now · P6 Chronos baseline synced 1h ago",
    calculation: "MIN(pd_items.need_by_date - pd_items.projected_delivery_date)",
    currentBreakdown: "UPS Switchgear (OFCI-EL-0001) is 15 days behind DFW 11.034 energization need-by date."
  },
  {
    id: "w-4",
    title: "Vendor Log SLA Compliance",
    value: "88.9%",
    unit: "16 of 18 OEMs within 7d",
    delta: "3 changes awaiting review",
    tone: "on-track",
    freshness: "Computed just now · Mailbox watcher active",
    calculation: "COUNT(vendors WHERE last_log_age_days <= 7) / COUNT(active_vendors)",
    currentBreakdown: "16 of 18 Tier-1 OEMs submitted weekly logs; 3 cell-level diffs queued in Vendor Logs."
  }
];

export const INITIAL_RUNS = [
  {
    id: "run-409",
    name: "DFW 11.034 · Daily RFP & Vendor Log Watch",
    owner: "M. Reyes",
    status: "waiting",
    statusLabel: "Waiting on you",
    started: "Dec 11 · 06:00 CST",
    expected: "Continuous (21-day cycle)",
    nextDecision: "Approve VoltaGrid v14 ship-date update (-15d float) to P&D Log",
    steps: [
      { type: "trigger", label: "Cron · Daily 06:00 CST", status: "done", time: "06:00" },
      { type: "run", label: "Scan Brix Mail & BidPulse attachments", status: "done", time: "06:01" },
      { type: "skill", label: "Skill: Diff Vendor Log v14 vs v13 & compute P6 float", status: "done", time: "06:02" },
      { type: "await", label: "Human Approval: Write-back OFCI-EL-0001 (-15d) & notify PM", status: "waiting", time: "Now" },
      { type: "execute", label: "Update P&D Master Log & post Brix Channels digest", status: "pending", time: "Queued" }
    ],
    effects: [
      { ts: "06:01", action: "READ outlook.messages (3 vendor emails)", outcome: "Allowed · Read-only" },
      { ts: "06:02", action: "PARSE Eaton_Log_v14.xlsx (48 rows, 1 changed)", outcome: "Verified · Source-derived" },
      { ts: "06:02", action: "PROPOSE pd_log.update(OFCI-EL-0001)", outcome: "Parked · Awaiting human approval" }
    ]
  },
  {
    id: "run-412",
    name: "PKG-204 · Automated Bid Leveling & RTA Draft",
    owner: "B. Ragaza",
    status: "running",
    statusLabel: "Running",
    started: "Dec 11 · 08:15 CST",
    expected: "~4 min remaining",
    nextDecision: "Review Recommendation to Award PDF before export",
    steps: [
      { type: "trigger", label: "BidPulse Bid Package Sync", status: "done", time: "08:15" },
      { type: "skill", label: "Skill: Extract & normalize 3 vendor bid forms", status: "done", time: "08:17" },
      { type: "run", label: "Cross-check Div 26 33 53 seismic & UL 1778 exceptions", status: "running", time: "Active" },
      { type: "done", label: "Compose Recommendation to Award (PDF + PPTX)", status: "pending", time: "Queued" }
    ],
    effects: [
      { ts: "08:15", action: "READ buildingconnected.bids (3 proposals, 9 attachments)", outcome: "Allowed · OAuth 2.0" },
      { ts: "08:17", action: "INDEX 142 source passages with page provenance", outcome: "Completed" }
    ]
  }
];

export const INITIAL_CONNECTORS = [
  { id: "bc", name: "BidPulse + ModelSync", category: "Procurement & Specs", status: "connected", account: "ops@brix-dc.io", detail: "Full import mode (BIM specs + bid proposals)", scopes: { read: true, write: false } },
  { id: "procore", name: "FieldCore Submittals", category: "Construction ERP", status: "connected", account: "DFW-11 & IAD-08", detail: "Synced 14m ago · Submittals & RFIs", scopes: { read: true, write: true } },
  { id: "p6", name: "Chronos Schedule", category: "Schedule Intelligence", status: "connected", account: "Brix DataGrid", detail: "Baseline rev 12 · Float engine active", scopes: { read: true, write: false } },
  { id: "outlook", name: "Brix Mail Connect", category: "Mailbox & Connect", status: "reconnect", account: "procurement@brix-dc.io", detail: "Refresh token expired · Re-authorize to resume RFP watch", scopes: { read: true, write: false } },
  { id: "slack", name: "Brix Channels Workspace", category: "Recaps & Approvals", status: "connected", account: "Brix Ops HQ", detail: "Live channels, huddles, and approval actions active", scopes: { read: true, write: true } },
  { id: "bim", name: "ModelSync BIM", category: "3D & Clash Detection", status: "connected", account: "LOD 400 Live", detail: "Synced 18m ago · MEP busway & cooling geometry", scopes: { read: true, write: false } },
  { id: "cx", name: "Brix Commissioning", category: "L1-L5 Readiness", status: "connected", account: "Cx Live Stream", detail: "Real-time IST checklists and FAT witness logs", scopes: { read: true, write: true } },
  { id: "erp", name: "LedgerFlow ERP", category: "Capital & PO Ledger", status: "connected", account: "Enterprise Treasury", detail: "PO commitments, 3-way match, and cash forecast sync", scopes: { read: true, write: false } }
];
