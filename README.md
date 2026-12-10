# Brix

AI-native construction supply chain and mission-critical procurement OS, built on the **BetterGov.PH Design System** (`tokens.css` + `foundations.css`) and **UI Craft Review** engineering standards.

## Core Modules
- **Home (Executive Command Center):** Audio executive briefing, `Platform` / `External` Recent Changes feed, `On Site Only` / `Submittals` Lookahead table, Jobsite Weather, Action Queue (`Brief` / `Adjustments`), and Active Brix AI Runs.
- **Supply Chain (P&D Master Log + Live Simulation):** Master OFCI procurement log with WCAG 2.2 AA status badges, provenance chips (`source-derived`, `user-confirmed`, `ai-inferred`), and non-destructive lead-time date simulation with approval commit.
- **Vendor Logs (Change Review):** Version N vs N-1 cell-level diffs, P6 float impact, and one-click Approve Write-Back to the P&D Master Log.
- **Procure (Bid Leveling & Reasoning Matrix):** Multi-vendor comparison grid with clickable source passage provenance and Recommendation to Award export.
- **Meetings (Live Notetaker):** Read-back action items with one-click P&D filing and timestamped transcript.
- **Analytics (Custom Dashboards + Ask Brix AI):** Single-query-engine KPI widgets showing calculation formula, current execution breakdown, and data freshness.
- **Brix AI Runs & Connectors:** Durable execution timeline, append-only Effect Log, human approval resume, and scoped connectors (BuildingConnected + ACC, Procore, Primavera P6, Outlook, Slack).

## Run Locally
```bash
npm install
npm run dev
npm run build
```

Copyright © 2026 Brian Jess Ragaza. All Rights Reserved.
