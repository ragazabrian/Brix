/* Brix Platform · Pure-JS CSP-Safe Relational SQL Engine (Persisted in localStorage)
 * Supports SHOW TABLES, DESCRIBE, SELECT (WHERE, AND/OR, LIKE, ORDER BY, LIMIT, GROUP BY, COUNT/SUM/AVG/MIN/MAX),
 * INSERT INTO, UPDATE ... SET ... WHERE, DELETE FROM, CREATE TABLE, DROP TABLE, and full .SQL Dump Export.
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */

const DB_STORAGE_KEY = "brix_sql_db_v1";

export function createSeedDatabase() {
  return {
    campuses: {
      columns: ["id", "code", "name", "city", "mw_capacity", "spend_musd", "readiness_pct", "pue", "status"],
      rows: [
        { id: "dfw-11", code: "DFW 11.034", name: "Dallas Hyperscale", city: "Irving, TX", mw_capacity: 148, spend_musd: 940, readiness_pct: 94, pue: 1.14, status: "on-track" },
        { id: "iad-08", code: "IAD 08.112", name: "Ashburn Critical Core", city: "Ashburn, VA", mw_capacity: 210, spend_musd: 1120, readiness_pct: 62, pue: 1.16, status: "at-risk" },
        { id: "cmh-05", code: "CMH 05.019", name: "Columbus AI Cluster", city: "New Albany, OH", mw_capacity: 330, spend_musd: 1380, readiness_pct: 38, pue: 1.15, status: "critical" },
        { id: "phx-03", code: "PHX 03.008", name: "Mesa Edge Facility", city: "Mesa, AZ", mw_capacity: 120, spend_musd: 620, readiness_pct: 86, pue: 1.18, status: "on-track" },
        { id: "pdx-02", code: "PDX 02.041", name: "Hillsboro Compute", city: "Hillsboro, OR", mw_capacity: 180, spend_musd: 510, readiness_pct: 79, pue: 1.11, status: "on-track" },
        { id: "slc-04", code: "SLC 04.012", name: "Salt Lake Mega-Site", city: "West Jordan, UT", mw_capacity: 280, spend_musd: 780, readiness_pct: 54, pue: 1.13, status: "at-risk" }
      ]
    },
    ofci_packages: {
      columns: ["code", "campus_code", "equipment", "discipline", "vendor", "value_musd", "float_days", "status", "need_by"],
      rows: [
        { code: "OFCI-EL-0001", campus_code: "DFW 11.034", equipment: "3.0 MW MV Switchgear Lineup", discipline: "Electrical", vendor: "Eaton Power Systems", value_musd: 14.8, float_days: -15, status: "critical", need_by: "2026-12-28" },
        { code: "OFCI-LC-0003", campus_code: "DFW 11.034", equipment: "1.5 MW GB200 Liquid Cooling CDU", discipline: "Liquid Cooling", vendor: "Vertiv Critical Power", value_musd: 11.2, float_days: 4, status: "on-track", need_by: "2026-12-19" },
        { code: "OFCI-ME-0002", campus_code: "DFW 11.034", equipment: "2,200T Adiabatic Centrifugal Chiller", discipline: "Mechanical", vendor: "Trane Mission Critical", value_musd: 16.4, float_days: -6, status: "at-risk", need_by: "2027-01-12" },
        { code: "OFCI-EL-0004", campus_code: "DFW 11.034", equipment: "4000A Sandwich Copper Busway", discipline: "Electrical", vendor: "Schneider Electric", value_musd: 6.8, float_days: 5, status: "on-track", need_by: "2026-12-22" },
        { code: "OFCI-GN-0008", campus_code: "IAD 08.112", equipment: "3.25 MW Tier-4F Standby GenSet", discipline: "Power Gen", vendor: "Caterpillar Power", value_musd: 22.5, float_days: 2, status: "on-track", need_by: "2027-01-20" },
        { code: "PKG-204", campus_code: "IAD 08.112", equipment: "Critical Power Switchgear RFP", discipline: "Electrical", vendor: "Vertiv Critical Power", value_musd: 4.61, float_days: 8, status: "on-track", need_by: "2027-02-04" },
        { code: "OFCI-ST-0012", campus_code: "CMH 05.019", equipment: "Hall C Structural Steel Package", discipline: "Structural", vendor: "Nucor Vulcraft", value_musd: 19.3, float_days: -18, status: "critical", need_by: "2026-12-30" },
        { code: "OFCI-ME-0019", campus_code: "PHX 03.008", equipment: "Solar Carport Inverter Array", discipline: "Electrical", vendor: "Schneider Electric", value_musd: 8.4, float_days: 6, status: "on-track", need_by: "2027-01-15" }
      ]
    },
    oem_vendors: {
      columns: ["id", "name", "median_lead_wks", "p90_lead_wks", "otd_pct", "committed_musd", "risk_tier"],
      rows: [
        { id: "v-schneider", name: "Schneider Electric", median_lead_wks: 26, p90_lead_wks: 31, otd_pct: 97, committed_musd: 842, risk_tier: "Low" },
        { id: "v-vertiv", name: "Vertiv Critical Power", median_lead_wks: 34, p90_lead_wks: 40, otd_pct: 95, committed_musd: 910, risk_tier: "Low" },
        { id: "v-trane", name: "Trane Mission Critical", median_lead_wks: 38, p90_lead_wks: 46, otd_pct: 91, committed_musd: 760, risk_tier: "Medium" },
        { id: "v-eaton", name: "Eaton Power Systems", median_lead_wks: 42, p90_lead_wks: 54, otd_pct: 84, committed_musd: 1040, risk_tier: "High" },
        { id: "v-cat", name: "Caterpillar Power", median_lead_wks: 52, p90_lead_wks: 64, otd_pct: 88, committed_musd: 690, risk_tier: "Medium" }
      ]
    },
    gate_passes: {
      columns: ["id", "direction", "item", "campus_code", "otp", "stage"],
      rows: [
        { id: "MP-2041", direction: "Inbound", item: "4000A Copper Busway (14 Crates)", campus_code: "DFW 11.034", otp: "482-910", stage: "Issued" },
        { id: "MP-2042", direction: "Outbound", item: "200T Hydraulic Jack-and-Slide Rigging", campus_code: "DFW 11.034", otp: "739-104", stage: "Pending Gate Check" },
        { id: "MP-2043", direction: "Inbound", item: "OCP Liquid Cooling Manifold Spares", campus_code: "CMH 05.019", otp: "615-382", stage: "In Transit" }
      ]
    },
    submittals: {
      columns: ["id", "csi_spec", "title", "discipline", "reviewer", "status"],
      rows: [
        { id: "SUB-412", csi_spec: "26 24 13", title: "4000A MV Switchgear Coordination Study", discipline: "Electrical", reviewer: "L. Chen", status: "Pending Review" },
        { id: "SUB-418", csi_spec: "23 64 16", title: "GB200 CDU Manifold Shop Drawings", discipline: "Liquid Cooling", reviewer: "D. Patel", status: "Approved" },
        { id: "SUB-425", csi_spec: "05 12 00", title: "Seismic Zone D Busway Bracing Calcs", discipline: "Structural", reviewer: "B. Ragaza", status: "Revise & Resubmit" }
      ]
    }
  };
}

export function loadSqlDatabase() {
  try {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { }
  return createSeedDatabase();
}

export function saveSqlDatabase(db) {
  try {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db));
  } catch { }
}

function parseLiteral(raw) {
  const s = raw.trim();
  if ((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) {
    return s.slice(1, -1);
  }
  if (s.toUpperCase() === "NULL") return null;
  if (s.toLowerCase() === "true") return true;
  if (s.toLowerCase() === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return s;
}

function splitArgs(str) {
  const out = [];
  let cur = "";
  let quote = null;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if ((ch === "'" || ch === '"') && (!quote || quote === ch)) {
      quote = quote ? null : ch;
      cur += ch;
    } else if (ch === "," && !quote) {
      out.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function evalCondition(row, condStr) {
  const c = condStr.trim();
  const likeMatch = c.match(/^([a-zA-Z0-9_]+)\s+LIKE\s+(.+)$/i);
  if (likeMatch) {
    const val = String(row[likeMatch[1]] ?? "").toLowerCase();
    const pat = String(parseLiteral(likeMatch[2])).toLowerCase().replace(/%/g, ".*");
    return new RegExp(`^${pat}$`).test(val);
  }
  const opMatch = c.match(/^([a-zA-Z0-9_]+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (!opMatch) return true;
  const col = opMatch[1];
  const op = opMatch[2];
  const rhs = parseLiteral(opMatch[3]);
  const lhs = row[col];
  if (op === "=") return String(lhs).toLowerCase() === String(rhs).toLowerCase();
  if (op === "!=" || op === "<>") return String(lhs).toLowerCase() !== String(rhs).toLowerCase();
  const ln = Number(lhs);
  const rn = Number(rhs);
  if (op === ">") return ln > rn;
  if (op === "<") return ln < rn;
  if (op === ">=") return ln >= rn;
  if (op === "<=") return ln <= rn;
  return true;
}

function matchesWhere(row, whereClause) {
  if (!whereClause) return true;
  const orGroups = whereClause.split(/\s+OR\s+/i);
  return orGroups.some((grp) =>
    grp.split(/\s+AND\s+/i).every((cond) => evalCondition(row, cond))
  );
}

export function executeSql(db, rawSql) {
  const t0 = performance.now();
  const sql = String(rawSql || "").trim().replace(/;+\s*$/, "");
  if (!sql) return { ok: false, error: "Enter a SQL statement to run." };

  const upper = sql.toUpperCase();

  // SHOW TABLES
  if (upper === "SHOW TABLES") {
    const rows = Object.entries(db).map(([name, tbl]) => ({
      table_name: name,
      columns: tbl.columns.length,
      row_count: tbl.rows.length
    }));
    return { ok: true, db, columns: ["table_name", "columns", "row_count"], rows, message: `${rows.length} tables`, ms: (performance.now() - t0).toFixed(2) };
  }

  // DESCRIBE <table>
  const descMatch = sql.match(/^DESCRIBE\s+([a-zA-Z0-9_]+)$/i);
  if (descMatch) {
    const tbl = db[descMatch[1]];
    if (!tbl) return { ok: false, error: `Table "${descMatch[1]}" does not exist.` };
    const rows = tbl.columns.map((c, idx) => ({
      ordinal: idx + 1,
      column_name: c,
      sample_value: tbl.rows[0]?.[c] ?? "NULL"
    }));
    return { ok: true, db, columns: ["ordinal", "column_name", "sample_value"], rows, message: `Schema for ${descMatch[1]}`, ms: (performance.now() - t0).toFixed(2) };
  }

  // CREATE TABLE <name> (col1, col2, ...)
  const createMatch = sql.match(/^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-zA-Z0-9_]+)\s*\((.+)\)$/is);
  if (createMatch) {
    const name = createMatch[1].toLowerCase();
    const cols = splitArgs(createMatch[2]).map((c) => c.trim().split(/\s+/)[0]).filter(Boolean);
    if (!cols.length) return { ok: false, error: "Provide at least one column definition." };
    const nextDb = { ...db, [name]: { columns: cols, rows: [] } };
    return { ok: true, db: nextDb, mutated: true, columns: ["status", "table_name", "columns"], rows: [{ status: "CREATED", table_name: name, columns: cols.join(", ") }], message: `Created table "${name}"`, ms: (performance.now() - t0).toFixed(2) };
  }

  // DROP TABLE <name>
  const dropMatch = sql.match(/^DROP\s+TABLE\s+(?:IF\s+EXISTS\s+)?([a-zA-Z0-9_]+)$/i);
  if (dropMatch) {
    const name = dropMatch[1].toLowerCase();
    if (!db[name]) return { ok: false, error: `Table "${name}" does not exist.` };
    const nextDb = { ...db };
    delete nextDb[name];
    return { ok: true, db: nextDb, mutated: true, columns: ["status", "table_name"], rows: [{ status: "DROPPED", table_name: name }], message: `Dropped table "${name}"`, ms: (performance.now() - t0).toFixed(2) };
  }

  // INSERT INTO <table> (cols) VALUES (vals)
  const insertMatch = sql.match(/^INSERT\s+INTO\s+([a-zA-Z0-9_]+)\s*(?:\(([^)]+)\))?\s*VALUES\s*\((.+)\)$/is);
  if (insertMatch) {
    const name = insertMatch[1].toLowerCase();
    const tbl = db[name];
    if (!tbl) return { ok: false, error: `Table "${name}" does not exist.` };
    const cols = insertMatch[2] ? splitArgs(insertMatch[2]) : tbl.columns;
    const vals = splitArgs(insertMatch[3]).map(parseLiteral);
    const row = {};
    tbl.columns.forEach((c) => { row[c] = null; });
    cols.forEach((c, i) => { row[c] = vals[i] ?? null; });
    const nextDb = { ...db, [name]: { ...tbl, rows: [...tbl.rows, row] } };
    return { ok: true, db: nextDb, mutated: true, columns: tbl.columns, rows: [row], message: `Inserted 1 row into ${name}`, ms: (performance.now() - t0).toFixed(2) };
  }

  // UPDATE <table> SET col=val, ... [WHERE ...]
  const updateMatch = sql.match(/^UPDATE\s+([a-zA-Z0-9_]+)\s+SET\s+(.+?)(?:\s+WHERE\s+(.+))?$/is);
  if (updateMatch) {
    const name = updateMatch[1].toLowerCase();
    const tbl = db[name];
    if (!tbl) return { ok: false, error: `Table "${name}" does not exist.` };
    const assigns = splitArgs(updateMatch[2]).map((a) => {
      const idx = a.indexOf("=");
      return [a.slice(0, idx).trim(), parseLiteral(a.slice(idx + 1))];
    });
    let count = 0;
    const nextRows = tbl.rows.map((r) => {
      if (!matchesWhere(r, updateMatch[3])) return r;
      count += 1;
      const copy = { ...r };
      assigns.forEach(([k, v]) => { copy[k] = v; });
      return copy;
    });
    const nextDb = { ...db, [name]: { ...tbl, rows: nextRows } };
    return { ok: true, db: nextDb, mutated: true, columns: ["table_name", "rows_updated"], rows: [{ table_name: name, rows_updated: count }], message: `Updated ${count} row(s) in ${name}`, ms: (performance.now() - t0).toFixed(2) };
  }

  // DELETE FROM <table> [WHERE ...]
  const delMatch = sql.match(/^DELETE\s+FROM\s+([a-zA-Z0-9_]+)(?:\s+WHERE\s+(.+))?$/is);
  if (delMatch) {
    const name = delMatch[1].toLowerCase();
    const tbl = db[name];
    if (!tbl) return { ok: false, error: `Table "${name}" does not exist.` };
    const kept = tbl.rows.filter((r) => !matchesWhere(r, delMatch[2]));
    const removed = tbl.rows.length - kept.length;
    const nextDb = { ...db, [name]: { ...tbl, rows: kept } };
    return { ok: true, db: nextDb, mutated: true, columns: ["table_name", "rows_deleted"], rows: [{ table_name: name, rows_deleted: removed }], message: `Deleted ${removed} row(s) from ${name}`, ms: (performance.now() - t0).toFixed(2) };
  }

  // SELECT ... FROM <table> [WHERE ...] [GROUP BY ...] [ORDER BY ...] [LIMIT ...]
  const selMatch = sql.match(
    /^SELECT\s+(.+?)\s+FROM\s+([a-zA-Z0-9_]+)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+([a-zA-Z0-9_]+))?(?:\s+ORDER\s+BY\s+([a-zA-Z0-9_]+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/is
  );
  if (!selMatch) {
    return { ok: false, error: "Unsupported SQL syntax. Try SELECT, INSERT INTO, UPDATE, DELETE FROM, CREATE TABLE, SHOW TABLES, or DESCRIBE." };
  }

  const [, projStr, tableNameRaw, whereClause, groupCol, orderCol, orderDir, limitStr] = selMatch;
  const tableName = tableNameRaw.toLowerCase();
  const tbl = db[tableName];
  if (!tbl) return { ok: false, error: `Table "${tableName}" does not exist. Run SHOW TABLES to inspect.` };

  let rows = tbl.rows.filter((r) => matchesWhere(r, whereClause));
  const projs = splitArgs(projStr);
  const hasAgg = projs.some((p) => /^(COUNT|SUM|AVG|MIN|MAX)\(/i.test(p));

  let outCols = [];
  let outRows = [];

  if (groupCol || hasAgg) {
    const groups = new Map();
    rows.forEach((r) => {
      const k = groupCol ? String(r[groupCol] ?? "NULL") : "__all__";
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(r);
    });
    outCols = projs.map((p) => p.replace(/\s+AS\s+.+$/i, (m) => m).trim());
    const colLabels = projs.map((p) => {
      const asM = p.match(/\s+AS\s+([a-zA-Z0-9_]+)$/i);
      return asM ? asM[1] : p;
    });
    outCols = colLabels;
    groups.forEach((grpRows) => {
      const obj = {};
      projs.forEach((p, i) => {
        const cleanExpr = p.replace(/\s+AS\s+[a-zA-Z0-9_]+$/i, "").trim();
        const label = colLabels[i];
        const fnM = cleanExpr.match(/^(COUNT|SUM|AVG|MIN|MAX)\((.+)\)$/i);
        if (fnM) {
          const fn = fnM[1].toUpperCase();
          const arg = fnM[2].trim();
          if (fn === "COUNT") {
            obj[label] = grpRows.length;
          } else {
            const nums = grpRows.map((x) => Number(x[arg])).filter((n) => !Number.isNaN(n));
            if (fn === "SUM") obj[label] = Number(nums.reduce((a, b) => a + b, 0).toFixed(2));
            if (fn === "AVG") obj[label] = nums.length ? Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2)) : 0;
            if (fn === "MIN") obj[label] = nums.length ? Math.min(...nums) : null;
            if (fn === "MAX") obj[label] = nums.length ? Math.max(...nums) : null;
          }
        } else {
          obj[label] = grpRows[0]?.[cleanExpr] ?? null;
        }
      });
      outRows.push(obj);
    });
  } else {
    outCols = projStr.trim() === "*" ? tbl.columns : projs.map((p) => p.replace(/\s+AS\s+[a-zA-Z0-9_]+$/i, "").trim());
    outRows = rows.map((r) => {
      const obj = {};
      outCols.forEach((c) => { obj[c] = r[c]; });
      return obj;
    });
  }

  if (orderCol) {
    const mult = (orderDir || "ASC").toUpperCase() === "DESC" ? -1 : 1;
    outRows.sort((a, b) => {
      const av = a[orderCol];
      const bv = b[orderCol];
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * mult;
      return String(av ?? "").localeCompare(String(bv ?? "")) * mult;
    });
  }

  if (limitStr) {
    outRows = outRows.slice(0, parseInt(limitStr, 10));
  }

  return {
    ok: true,
    db,
    columns: outCols,
    rows: outRows,
    message: `${outRows.length} row(s) returned`,
    ms: (performance.now() - t0).toFixed(2)
  };
}

export function exportFullSqlDump(db) {
  const lines = ["-- Brix OS SQL Database Dump", `-- Generated ${new Date().toISOString()}`, ""];
  Object.entries(db).forEach(([name, tbl]) => {
    lines.push(`CREATE TABLE IF NOT EXISTS ${name} (${tbl.columns.map((c) => `${c} TEXT`).join(", ")});`);
    tbl.rows.forEach((r) => {
      const vals = tbl.columns.map((c) => {
        const v = r[c];
        if (v === null || v === undefined) return "NULL";
        if (typeof v === "number") return String(v);
        return `'${String(v).replace(/'/g, "''")}'`;
      });
      lines.push(`INSERT INTO ${name} (${tbl.columns.join(", ")}) VALUES (${vals.join(", ")});`);
    });
    lines.push("");
  });
  return lines.join("\n");
}
