/* Brix Platform Domain Dataset · Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved. */

export const PROJECTS = [
  { id: "dfw-11", code: "DFW 11.034", name: "Dallas Hyperscale Campus · Bldg 4", mw: "48 MW", location: "Irving, TX", weather: "68°F · Clear", siteReady: "94%" },
  { id: "iad-08", code: "IAD 08.112", name: "Ashburn Critical Core · Phase 2", mw: "64 MW", location: "Ashburn, VA", weather: "54°F · Breezy", siteReady: "89%" },
  { id: "phx-03", code: "PHX 03.209", name: "Mesa Edge Facility · Hall B", mw: "36 MW", location: "Mesa, AZ", weather: "79°F · Dry", siteReady: "97%" }
];

export const INITIAL_PD_ITEMS = [
  {
    id: "pd-101",
    code: "OFCI-EL-014",
    name: "Medium-Voltage UPS Switchgear (3.0 MW)",
    project: "DFW 11.034",
    vendor: "Eaton Power Systems",
    category: "Electrical · OFCI",
    status: "critical",
    needBy: "2026-12-28",
    deliveryDate: "2027-01-12",
    floatDays: -15,
    leadTimeWeeks: 42,
    owner: "M. Reyes",
    value: "$4,820,000",
    provenance: "source-derived",
    sourceNote: "Eaton Factory Log v14 · Row 22 (synced 14m ago)",
    stage: "Factory Witness Test (FAT)",
    discussedIn: "Weekly OFCI Sync · Dec 10"
  },
  {
    id: "pd-102",
    code: "OFCI-ME-008",
    name: "Air-Cooled Magnetic Bearing Chillers (6x 500T)",
    project: "DFW 11.034",
    vendor: "Trane Mission Critical",
    category: "Mechanical · OFCI",
    status: "at-risk",
    needBy: "2027-01-18",
    deliveryDate: "2027-01-24",
    floatDays: -6,
    leadTimeWeeks: 36,
    owner: "D. Patel",
    value: "$6,140,000",
    provenance: "ai-inferred",
    sourceNote: "Brix AI inferred from Trane email thread (2h ago)",
    stage: "Submittal Rev C Review",
    discussedIn: "Mechanical Submittal Standup · Dec 9"
  },
  {
    id: "pd-103",
    code: "OFCI-GN-003",
    name: "Tier-4F 3.25 MW Diesel Standby Generators (4x)",
    project: "IAD 08.112",
    vendor: "Caterpillar Critical Power",
    category: "Generation · OFCI",
    status: "at-risk",
    needBy: "2027-02-04",
    deliveryDate: "2027-02-09",
    floatDays: -5,
    leadTimeWeeks: 54,
    owner: "L. Chen",
    value: "$9,450,000",
    provenance: "user-confirmed",
    sourceNote: "Confirmed by L. Chen after CAT FAT call",
    stage: "Enclosure Fabrication",
    discussedIn: "IAD Power Readiness · Dec 8"
  },
  {
    id: "pd-104",
    code: "OFCI-EL-029",
    name: "4000A Overhead Busway & Tap-Off Boxes",
    project: "DFW 11.034",
    vendor: "Schneider Electric",
    category: "Electrical · Distribution",
    status: "on-track",
    needBy: "2027-01-30",
    deliveryDate: "2027-01-19",
    floatDays: 11,
    leadTimeWeeks: 22,
    owner: "M. Reyes",
    value: "$2,310,000",
    provenance: "source-derived",
    sourceNote: "Procore Submittal #408 Approved",
    stage: "Warehouse Receiving (Irving)",
    discussedIn: "Weekly OFCI Sync · Dec 10"
  },
  {
    id: "pd-105",
    code: "OFCI-ME-019",
    name: "CRAH Units · 420 kW Chilled Water (18x)",
    project: "PHX 03.209",
    vendor: "Vertiv Thermal",
    category: "Mechanical · Cooling",
    status: "on-track",
    needBy: "2027-02-14",
    deliveryDate: "2027-02-02",
    floatDays: 12,
    leadTimeWeeks: 28,
    owner: "A. Morales",
    value: "$3,680,000",
    provenance: "user-confirmed",
    sourceNote: "Confirmed by A. Morales · Last-Mile scheduled",
    stage: "In Transit · Last Mile",
    discussedIn: "PHX Site Logistics · Dec 10"
  },
  {
    id: "pd-106",
    code: "OFCI-EL-041",
    name: "13.8kV / 480V Cast-Coil Padmount Transformers",
    project: "IAD 08.112",
    vendor: "ABB Hitachi Energy",
    category: "Electrical · Medium Voltage",
    status: "pending",
    needBy: "2027-03-10",
    deliveryDate: "2027-03-04",
    floatDays: 6,
    leadTimeWeeks: 48,
    owner: "L. Chen",
    value: "$3,190,000",
    provenance: "source-derived",
    sourceNote: "Awaiting Rev G drawing addendum confirmation",
    stage: "PO Issued · Awaiting Submittal",
    discussedIn: "IAD Power Readiness · Dec 8"
  }
];

export const VENDOR_LOG_CHANGES = [
  {
    id: "vc-1",
    vendor: "Eaton Power Systems",
    logVersion: "v14 vs v13",
    itemCode: "OFCI-EL-014",
    itemName: "Medium-Voltage UPS Switchgear (3.0 MW)",
    field: "Factory Ship Date",
    oldVal: "2026-12-22",
    newVal: "2027-01-06",
    floatImpact: "-15 days (Drives DFW 11.034 critical path)",
    reason: "Breaker copper busbar sub-tier delay at Greenwood plant",
    status: "pending",
    pdId: "pd-101"
  },
  {
    id: "vc-2",
    vendor: "Trane Mission Critical",
    logVersion: "v9 vs v8",
    itemCode: "OFCI-ME-008",
    itemName: "Air-Cooled Magnetic Bearing Chillers",
    field: "Submittal Approval Target",
    oldVal: "2026-12-12",
    newVal: "2026-12-19",
    floatImpact: "-6 days (Reduces commissioning buffer)",
    reason: "Acoustic attenuation spec deviation on Rev C",
    status: "pending",
    pdId: "pd-102"
  },
  {
    id: "vc-3",
    vendor: "Schneider Electric",
    logVersion: "v11 vs v10",
    itemCode: "OFCI-EL-029",
    itemName: "4000A Overhead Busway & Tap-Off Boxes",
    field: "Warehouse Arrival",
    oldVal: "2027-01-24",
    newVal: "2027-01-19",
    floatImpact: "+5 days (Early delivery available)",
    reason: "Completed production ahead of schedule; staged at Irving hub",
    status: "pending",
    pdId: "pd-104"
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
      name: "Vertiv Critical Power",
      recommended: true,
      score: "94 / 100",
      cells: [
        { val: "$4,610,000", tag: "observed", source: "Vertiv Proposal.pdf · Page 14 · Commercial Summary Table" },
        { val: "34 weeks", tag: "confirmed", source: "Confirmed by Vertiv VP in RFI #12 (Dec 9)" },
        { val: "Full Compliance", tag: "observed", source: "Spec Div 26 33 53 · Page 42 · Cert #UL-88412" },
        { val: "Included (2 slots)", tag: "observed", source: "Commercial Exclusions · Page 19 · Line 4" },
        { val: "5-Year Full + Spares", tag: "observed", source: "Attachment B · Warranty Schedule" }
      ]
    },
    {
      name: "Eaton Power Systems",
      recommended: false,
      score: "86 / 100",
      cells: [
        { val: "$4,820,000", tag: "observed", source: "Eaton Bid Form · Tab 1 · Cell F24" },
        { val: "42 weeks", tag: "inferred", source: "Inferred from Eaton Q4 factory slot bulletin (+8 wks risk)" },
        { val: "Full Compliance", tag: "observed", source: "Eaton Technical Submittal · Sec 3.1" },
        { val: "Add $28,500", tag: "observed", source: "Eaton Exceptions List · Item 7" },
        { val: "3-Year Standard", tag: "observed", source: "Eaton T&Cs · Clause 11.2" }
      ]
    },
    {
      name: "Mitsubishi Electric Power",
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
    attendees: ["M. Reyes", "D. Patel", "B. Ragaza", "Brix AI Notetaker"],
    summary: "Eaton confirmed a 15-day busbar delay on OFCI-EL-014. Team agreed to evaluate Vertiv parallel slot and pull Schneider busway delivery forward by 5 days.",
    actionItems: [
      { id: "a1", idx: "#1", text: "OFCI-EL-014: Request formal recovery schedule from Eaton Greenwood plant", owner: "M. Reyes", ts: "08:14", filed: true },
      { id: "a2", idx: "#2", text: "OFCI-ME-008: Resolve Rev C acoustic spec comment before Dec 15", owner: "D. Patel", ts: "19:42", filed: false },
      { id: "a3", idx: "#3", text: "OFCI-EL-029: Confirm Irving warehouse dock slot for Jan 19 early receipt", owner: "Site Logistics", ts: "31:05", filed: false }
    ],
    transcript: [
      { ts: "08:14", speaker: "M. Reyes", line: "Eaton's updated v14 log pushed UPS Switchgear ship date to January 6, which puts us 15 days past DFW critical path." },
      { ts: "19:42", speaker: "D. Patel", line: "Trane chillers are waiting on acoustic attenuation sign-off on Rev C; if we clear it by Tuesday we hold our commissioning window." },
      { ts: "31:05", speaker: "Brix AI", line: "Logged action items #1 through #3 against DFW 11.034 P&D Log. Pricing and vendor contact details omitted from external recap." }
    ]
  }
];

export const ANALYTICS_WIDGETS = [
  {
    id: "w-1",
    title: "OFCI Packages On Track",
    value: "67%",
    unit: "4 of 6 active packages",
    delta: "-8% vs last week",
    tone: "at-risk",
    freshness: "Computed just now · Newest record updated 14m ago",
    calculation: "COUNT(pd_items WHERE status IN ('on-track', 'pending')) / COUNT(pd_items) * 100",
    currentBreakdown: "2 On Track, 1 Pending, 2 At Risk, 1 Critical across DFW 11.034, IAD 08.112, and PHX 03.209."
  },
  {
    id: "w-2",
    title: "Committed OFCI Spend",
    value: "$29.59M",
    unit: "USD · Approved POs",
    delta: "98.2% within budget",
    tone: "on-track",
    freshness: "Computed just now · ERP 3-way match synced 32m ago",
    calculation: "SUM(pd_items.committed_usd) GROUP BY project_portfolio",
    currentBreakdown: "DFW 11.034 ($13.27M), IAD 08.112 ($12.64M), PHX 03.209 ($3.68M)."
  },
  {
    id: "w-3",
    title: "Critical Path Float Risk",
    value: "-15d",
    unit: "Worst package slack",
    delta: "Driven by OFCI-EL-014",
    tone: "critical",
    freshness: "Computed just now · P6 Primavera baseline synced 1h ago",
    calculation: "MIN(pd_items.need_by_date - pd_items.projected_delivery_date)",
    currentBreakdown: "UPS Switchgear (OFCI-EL-014) is 15 days behind DFW 11.034 energization need-by date."
  },
  {
    id: "w-4",
    title: "Vendor Log SLA Compliance",
    value: "88%",
    unit: "Updated within 7 days",
    delta: "3 changes awaiting review",
    tone: "on-track",
    freshness: "Computed just now · Mailbox watcher active",
    calculation: "COUNT(vendors WHERE last_log_age_days <= 7) / COUNT(active_vendors)",
    currentBreakdown: "7 of 8 Tier-1 OEMs submitted weekly logs; 3 cell-level diffs queued in Vendor Logs."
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
    nextDecision: "Approve Eaton v14 ship-date update (-15d float) to P&D Log",
    steps: [
      { type: "trigger", label: "Cron · Daily 06:00 CST", status: "done", time: "06:00" },
      { type: "run", label: "Scan Outlook & BuildingConnected attachments", status: "done", time: "06:01" },
      { type: "skill", label: "Skill: Diff Vendor Log v14 vs v13 & compute P6 float", status: "done", time: "06:02" },
      { type: "await", label: "Human Approval: Write-back OFCI-EL-014 (-15d) & notify PM", status: "waiting", time: "Now" },
      { type: "execute", label: "Update P&D Master Log & post Slack digest", status: "pending", time: "Queued" }
    ],
    effects: [
      { ts: "06:01", action: "READ outlook.messages (3 vendor emails)", outcome: "Allowed · Read-only" },
      { ts: "06:02", action: "PARSE Eaton_Log_v14.xlsx (48 rows, 1 changed)", outcome: "Verified · Source-derived" },
      { ts: "06:02", action: "PROPOSE pd_log.update(OFCI-EL-014)", outcome: "Parked · Awaiting human approval" }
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
      { type: "trigger", label: "BuildingConnected Bid Package Sync", status: "done", time: "08:15" },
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
  { id: "bc", name: "BuildingConnected + ACC", category: "Procurement & Specs", status: "connected", account: "ops@brix-dc.io", detail: "Full import mode (ACC specs + proposals)", scopes: { read: true, write: false } },
  { id: "procore", name: "Procore Submittals", category: "Construction ERP", status: "connected", account: "DFW-11 & IAD-08", detail: "Synced 14m ago · Submittals & RFIs", scopes: { read: true, write: true } },
  { id: "p6", name: "Primavera P6 Schedule", category: "Schedule Intelligence", status: "connected", account: "BigQuery DataGrid", detail: "Baseline rev 12 · Float engine active", scopes: { read: true, write: false } },
  { id: "outlook", name: "Microsoft Outlook", category: "Mailbox & Connect", status: "reconnect", account: "procurement@brix-dc.io", detail: "Refresh token expired · Re-authorize to resume RFP watch", scopes: { read: true, write: false } },
  { id: "slack", name: "Slack Workspace", category: "Recaps & Approvals", status: "not-connected", account: "Not linked", detail: "Enable interactive approval buttons and meeting recaps", scopes: { read: false, write: false } }
];
