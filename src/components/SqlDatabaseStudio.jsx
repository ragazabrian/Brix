/* Brix Platform · Interactive Relational SQL Database Studio (Zero-Eval CSP-Safe Engine)
 * Live Schema Browser · SQL Query Runner · Mutations (INSERT/UPDATE/DELETE/CREATE TABLE) · CSV & .SQL Dump Export
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Database01Icon,
  PlayIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";
import {
  createSeedDatabase,
  executeSql,
  exportFullSqlDump,
  loadSqlDatabase,
  saveSqlDatabase
} from "../services/brixSqlEngine.js";

const PRESET_QUERIES = [
  {
    label: "Critical OFCI Packages",
    sql: "SELECT code, campus_code, equipment, vendor, float_days, value_musd FROM ofci_packages WHERE status = 'critical' ORDER BY float_days ASC;"
  },
  {
    label: "Spend by Discipline",
    sql: "SELECT discipline, COUNT(*) AS pkg_count, SUM(value_musd) AS total_musd FROM ofci_packages GROUP BY discipline ORDER BY total_musd DESC;"
  },
  {
    label: "High-Risk OEMs (>35w)",
    sql: "SELECT name, median_lead_wks, p90_lead_wks, otd_pct, risk_tier FROM oem_vendors WHERE median_lead_wks > 35 ORDER BY p90_lead_wks DESC;"
  },
  {
    label: "All 6 Campuses",
    sql: "SELECT code, name, city, mw_capacity, spend_musd, readiness_pct, pue, status FROM campuses ORDER BY mw_capacity DESC;"
  },
  {
    label: "Insert Sample Package",
    sql: "INSERT INTO ofci_packages (code, campus_code, equipment, discipline, vendor, value_musd, float_days, status, need_by) VALUES ('OFCI-LC-0099', 'DFW 11.034', '2.0 MW GB200 Rear-Door Heat Exchanger', 'Liquid Cooling', 'Vertiv Critical Power', 9.4, 3, 'on-track', '2027-01-25');"
  },
  {
    label: "Create Custom Table",
    sql: "CREATE TABLE safety_audits (id, campus_code, inspector, score_pct, status);"
  }
];

export default function SqlDatabaseStudio({ onNotify }) {
  const [db, setDb] = useState(() => loadSqlDatabase());
  const [sql, setSql] = useState(PRESET_QUERIES[0].sql);
  const [result, setResult] = useState(() => executeSql(loadSqlDatabase(), PRESET_QUERIES[0].sql));
  const [activeTable, setActiveTable] = useState("ofci_packages");

  function runQuery(queryText = sql) {
    const out = executeSql(db, queryText);
    setResult(out);
    if (out.ok && out.mutated) {
      setDb(out.db);
      saveSqlDatabase(out.db);
      onNotify?.(out.message);
    }
  }

  function inspectTable(tableName) {
    setActiveTable(tableName);
    const q = `SELECT * FROM ${tableName} LIMIT 25;`;
    setSql(q);
    const out = executeSql(db, q);
    setResult(out);
  }

  function handleExportCsv() {
    if (!result?.ok || !result.rows?.length) return;
    const csv = [
      result.columns.join(","),
      ...result.rows.map((r) => result.columns.map((c) => `"${String(r[c] ?? "").replace(/"/g, '""')}"`).join(","))
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `brix-sql-result-${activeTable}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onNotify?.("Exported SQL query result (.csv)");
  }

  function handleExportDump() {
    const dump = exportFullSqlDump(db);
    const blob = new Blob([dump], { type: "text/sql;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "brix-database-dump.sql";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onNotify?.("Exported full PostgreSQL/SQLite dump (.sql)");
  }

  function handleResetDb() {
    const seed = createSeedDatabase();
    setDb(seed);
    saveSqlDatabase(seed);
    const q = "SHOW TABLES;";
    setSql(q);
    setResult(executeSql(seed, q));
    onNotify?.("Reset Brix SQL Database to default schema");
  }

  const tableEntries = Object.entries(db);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 className="brix-card__title">Brix SQL Database Studio</h2>
            <p className="brix-card__sub">
              Live relational SQL engine persisted locally (PostgreSQL / SQLite DDL compatible). Run SELECT, GROUP BY, INSERT, UPDATE, DELETE, and CREATE TABLE queries directly.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={handleExportDump}>
              Export .SQL Dump ↓
            </button>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={handleExportCsv}>
              Export Result CSV ↓
            </button>
            <button type="button" className="brix-btn brix-btn--danger brix-btn--sm" onClick={handleResetDb}>
              Reset DB
            </button>
          </div>
        </div>

        <div className="brix-studio-docs-grid">
          {/* Left Schema Explorer */}
          <aside style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--brix-quiet)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Tables ({tableEntries.length})
            </div>
            {tableEntries.map(([name, tbl]) => (
              <button
                key={name}
                type="button"
                className={`brix-ring-row ${activeTable === name ? "is-active" : ""}`}
                onClick={() => inspectTable(name)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 7, minWidth: 0 }}>
                  <HugeiconsIcon icon={Database01Icon} size={14} strokeWidth={1.9} />
                  <strong style={{ fontSize: 13, overflow: "hidden", textOverflow: "ellipsis" }}>{name}</strong>
                </span>
                <span className="brix-prov tabular">{tbl.rows.length}</span>
              </button>
            ))}

            {db[activeTable] && (
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4, marginTop: 6, padding: "10px 12px" }}>
                <strong style={{ fontSize: 12 }}>Columns ({activeTable})</strong>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {db[activeTable].columns.map((c) => (
                    <span key={c} className="brix-prov" style={{ fontSize: 11 }}>{c}</span>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Query Editor + Results */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {PRESET_QUERIES.map((pq) => (
                <button
                  key={pq.label}
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => {
                    setSql(pq.sql);
                    runQuery(pq.sql);
                  }}
                >
                  {pq.label}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <textarea
                value={sql}
                onChange={(e) => setSql(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                    e.preventDefault();
                    runQuery();
                  }
                }}
                rows={4}
                aria-label="SQL query editor"
                style={{
                  width: "100%",
                  padding: 14,
                  borderRadius: 12,
                  border: "1px solid var(--brix-border-strong)",
                  background: "var(--brix-bg)",
                  color: "var(--brix-ink)",
                  font: "inherit",
                  fontSize: 13.5,
                  lineHeight: 1.55
                }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                  Press ⌘Enter / Ctrl+Enter to execute · Persisted in browser storage
                </span>
                <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => runQuery()}>
                  <HugeiconsIcon icon={PlayIcon} size={13} /> Run SQL Query
                </button>
              </div>
            </div>

            {/* Execution Banner */}
            {result && (
              <div className={`brix-banner ${result.ok ? "brix-banner--info" : "brix-banner--critical"}`}>
                <div className="brix-banner__body" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                  <strong style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    {result.ok && <HugeiconsIcon icon={Tick02Icon} size={14} />}
                    {result.ok ? result.message : result.error}
                  </strong>
                  {result.ms && <span className="tabular" style={{ fontSize: 12, opacity: 0.75 }}>{result.ms} ms</span>}
                </div>
              </div>
            )}

            {/* Results Grid */}
            {result?.ok && result.columns?.length > 0 && (
              <div className="brix-table-wrap brix-sheet-wrap">
                <table className="brix-table brix-sheet-table is-clipped">
                  <thead>
                    <tr>
                      {result.columns.map((c) => (
                        <th key={c} style={{ width: 150 }}>{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.length === 0 ? (
                      <tr>
                        <td colSpan={result.columns.length} style={{ textAlign: "center", color: "var(--brix-muted)", padding: 18 }}>
                          Query succeeded with 0 rows.
                        </td>
                      </tr>
                    ) : (
                      result.rows.map((r, ri) => (
                        <tr key={ri}>
                          {result.columns.map((c) => (
                            <td key={c} className={typeof r[c] === "number" ? "tabular" : undefined}>
                              {r[c] === null || r[c] === undefined ? "NULL" : String(r[c])}
                            </td>
                          ))}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
