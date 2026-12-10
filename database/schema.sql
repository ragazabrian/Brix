-- Brix Platform · Production Relational SQL Schema (PostgreSQL / SQLite / Cloud SQL compatible)
-- Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.

CREATE TABLE IF NOT EXISTS campuses (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  mw_capacity INTEGER NOT NULL,
  spend_musd NUMERIC(10,2) NOT NULL,
  readiness_pct INTEGER NOT NULL,
  pue NUMERIC(4,2) NOT NULL,
  status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS ofci_packages (
  code TEXT PRIMARY KEY,
  campus_code TEXT NOT NULL REFERENCES campuses(code),
  equipment TEXT NOT NULL,
  discipline TEXT NOT NULL,
  vendor TEXT NOT NULL,
  value_musd NUMERIC(10,2) NOT NULL,
  float_days INTEGER NOT NULL,
  status TEXT NOT NULL,
  need_by DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS oem_vendors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  median_lead_wks INTEGER NOT NULL,
  p90_lead_wks INTEGER NOT NULL,
  otd_pct INTEGER NOT NULL,
  committed_musd NUMERIC(10,2) NOT NULL,
  risk_tier TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS gate_passes (
  id TEXT PRIMARY KEY,
  direction TEXT NOT NULL,
  item TEXT NOT NULL,
  campus_code TEXT NOT NULL REFERENCES campuses(code),
  otp TEXT NOT NULL,
  stage TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS submittals (
  id TEXT PRIMARY KEY,
  csi_spec TEXT NOT NULL,
  title TEXT NOT NULL,
  discipline TEXT NOT NULL,
  reviewer TEXT NOT NULL,
  status TEXT NOT NULL
);
