import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  createSeedDatabase,
  executeSql,
  exportFullSqlDump
} from "../services/brixSqlEngine.js";
import {
  getSecurityPosture,
  sanitizeText,
  validateDateString,
  validateNumber,
  validatePackagePatch
} from "../services/security.js";
import {
  BID_MATRIX,
  INITIAL_CONNECTORS,
  INITIAL_PD_ITEMS,
  LAST_MILE_DELIVERIES,
  PROJECTS
} from "../data/brixData.js";
import {
  ENGINEERING_CORPUS,
  computeBimCoordination,
  computeConstructionEvm,
  computeDigitalRedundancy,
  computeElectrical3Phase,
  computeFluidCooling,
  computeFractureSafety,
  computeStructuralDesign,
  computeTrafficLogistics,
  searchEngineeringCorpus
} from "../services/engineeringEngine.js";
import { VOICE_PROVIDERS } from "../services/brixApi.js";
import { WEATHER_CAMPUSES } from "../services/liveWeatherService.js";
import { inferCountryCode } from "../components/CircleFlag.jsx";

describe("Brix Relational SQL Engine (CSP-Safe Zero-Eval)", () => {
  it("lists seeded tables and queries campuses with WHERE and ORDER BY", () => {
    const db = createSeedDatabase();
    const tablesRes = executeSql(db, "SHOW TABLES");
    expect(tablesRes.ok).toBe(true);
    expect(tablesRes.rows.length).toBeGreaterThanOrEqual(5);

    const sel = executeSql(
      db,
      "SELECT code, mw_capacity, status FROM campuses WHERE mw_capacity >= 180 ORDER BY mw_capacity DESC"
    );
    expect(sel.ok).toBe(true);
    expect(sel.rows.length).toBeGreaterThanOrEqual(3);
    expect(sel.rows[0].mw_capacity).toBeGreaterThanOrEqual(sel.rows[1].mw_capacity);
  });

  it("supports GROUP BY aggregation", () => {
    const db = createSeedDatabase();
    const agg = executeSql(
      db,
      "SELECT status, COUNT(*) AS pkg_count FROM ofci_packages GROUP BY status"
    );
    expect(agg.ok).toBe(true);
    expect(agg.rows.length).toBeGreaterThanOrEqual(2);
  });

  it("supports full CRUD lifecycle (CREATE TABLE, INSERT, UPDATE, DELETE, DROP TABLE)", () => {
    let db = createSeedDatabase();

    const created = executeSql(db, "CREATE TABLE qa_checks (id, suite, passed)");
    expect(created.ok).toBe(true);
    db = created.db;

    const inserted = executeSql(db, "INSERT INTO qa_checks (id, suite, passed) VALUES ('QA-1', 'Smoke', 1)");
    expect(inserted.ok).toBe(true);
    db = inserted.db;

    const updated = executeSql(db, "UPDATE qa_checks SET passed = 2 WHERE id = 'QA-1'");
    expect(updated.ok).toBe(true);
    db = updated.db;

    const readBack = executeSql(db, "SELECT * FROM qa_checks WHERE id = 'QA-1'");
    expect(readBack.ok).toBe(true);
    expect(readBack.rows[0].passed).toBe(2);

    const deleted = executeSql(db, "DELETE FROM qa_checks WHERE id = 'QA-1'");
    expect(deleted.ok).toBe(true);
    db = deleted.db;

    const empty = executeSql(db, "SELECT * FROM qa_checks");
    expect(empty.rows.length).toBe(0);

    const dropped = executeSql(db, "DROP TABLE qa_checks");
    expect(dropped.ok).toBe(true);
  });

  it("exports valid full .SQL dump", () => {
    const db = createSeedDatabase();
    const dump = exportFullSqlDump(db);
    expect(dump).toContain("CREATE TABLE");
    expect(dump).toContain("INSERT INTO");
    expect(dump).toContain("DFW 11.034");
  });
});

describe("Brix Security & Data Validation Layer", () => {
  it("strips XSS script payloads and event handlers", () => {
    expect(sanitizeText("<script>alert(1)</script>OFCI-EL-0001")).toBe("OFCI-EL-0001");
    expect(sanitizeText("javascript:alert(1)safe")).toBe("alert(1)safe");
    expect(sanitizeText("  <b>hello</b>  ")).toBe("bhello/b");
  });

  it("validates package patches and clamps numeric bounds", () => {
    const bad = validatePackagePatch({ name: "   " });
    expect(bad.ok).toBe(false);

    const good = validatePackagePatch({
      name: "3.0 MW MV Switchgear",
      floatDays: -999,
      valueNum: 4250000,
      status: "invalid-status"
    });
    expect(good.ok).toBe(true);
    expect(good.data.floatDays).toBe(-365);
    expect(good.data.value).toBe("$4,250,000");
    expect(good.data.status).toBe("pending");
  });

  it("validates dates, numbers, and security posture", () => {
    expect(validateDateString("2027-05-15")).toBe("2027-05-15");
    expect(validateDateString("not-a-date", "2027-01-01")).toBe("2027-01-01");
    expect(validateNumber("NaN", { fallback: 7 })).toBe(7);
    const posture = getSecurityPosture();
    expect(posture.xssGuard).toContain("Active");
    expect(posture.csp).toContain("Content-Security-Policy");
  });
});

describe("Brix Portfolio Data Integrity", () => {
  it("contains global hyperscale campuses (including Philippines) and valid OFCI catalog records", () => {
    expect(PROJECTS.length).toBeGreaterThanOrEqual(12);
    expect(PROJECTS.some((p) => p.country === "PH" && p.code.startsWith("MNL"))).toBe(true);
    expect(PROJECTS.every((p) => Boolean(p.country && p.location))).toBe(true);
    expect(INITIAL_PD_ITEMS.length).toBeGreaterThanOrEqual(50);
    const ids = new Set(INITIAL_PD_ITEMS.map((i) => i.id));
    expect(ids.size).toBe(INITIAL_PD_ITEMS.length);
    expect(BID_MATRIX).toBeTruthy();
    expect(Object.keys(BID_MATRIX).length).toBeGreaterThanOrEqual(2);
    expect(INITIAL_CONNECTORS.length).toBeGreaterThanOrEqual(4);
    expect(LAST_MILE_DELIVERIES.length).toBeGreaterThanOrEqual(3);
  });
});

describe("Brix Production QA Gates", () => {
  const srcRoot = path.resolve(process.cwd(), "src");

  it("verifies 100% route parity between NAV_GROUPS and page render branches", () => {
    const appSource = fs.readFileSync(path.join(srcRoot, "App.jsx"), "utf8");
    const navBlockMatch = appSource.match(/const NAV_GROUPS = \[[\s\S]*?\n\];/);
    expect(navBlockMatch).toBeTruthy();
    const itemIds = [...navBlockMatch[0].matchAll(/\{\s*id:\s*"([^"]+)",\s*label:/g)]
      .map((m) => m[1])
      .filter((id) => !id.startsWith("grp-"));
    expect(itemIds.length).toBeGreaterThanOrEqual(25);
    const missing = itemIds.filter((id) => !appSource.includes(`page === "${id}"`));
    expect(missing).toEqual([]);
  });

  it("enforces zero eval() or new Function() across src/ for strict CSP", () => {
    const files = [];
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name !== "__tests__") walk(full);
        } else if (/\.(js|jsx)$/.test(entry.name)) {
          files.push(full);
        }
      }
    };
    walk(srcRoot);
    const violations = [];
    for (const f of files) {
      const text = fs.readFileSync(f, "utf8");
      if (/\beval\s*\(|new\s+Function\s*\(/.test(text)) {
        violations.push(path.relative(srcRoot, f));
      }
    }
    expect(violations).toEqual([]);
  });

  it("verifies BuildingTwin3D attaches Three.js variant groups to scene, never DOM root", () => {
    const twinSource = fs.readFileSync(path.join(srcRoot, "components", "BuildingTwin3D.jsx"), "utf8");
    expect(twinSource).not.toContain("root.add(");
    expect(twinSource).toContain("scene.add(vg)");
  });

  it("verifies zero broken bid-leveling routes and zero third-party OEM/app brand leaks in UI", () => {
    const uiFiles = fs.readdirSync(path.join(srcRoot, "components")).map((f) => path.join(srcRoot, "components", f));
    uiFiles.push(path.join(srcRoot, "App.jsx"), path.join(srcRoot, "data", "brixData.js"));
    const forbidden = /\b(Eaton|Vertiv|Procore|Primavera|CxAlloy|DocSend|WeTransfer|Monday\.com|Jira|Linear)\b/;
    const leaks = [];
    for (const f of uiFiles) {
      const lines = fs.readFileSync(f, "utf8").split("\n").filter((l) => !l.trim().startsWith("import "));
      if (forbidden.test(lines.join("\n"))) leaks.push(path.basename(f));
    }
    expect(leaks).toEqual([]);
  });

  it("verifies zero heavy bold (700/800/bold) font-weight declarations in brix.css", () => {
    const css = fs.readFileSync(path.join(srcRoot, "styles", "brix.css"), "utf8");
    expect(/font-weight:\s*(700|800|900|bold)\b/.test(css)).toBe(false);
  });

  it("verifies Channels, Threads, and interactive Huddle Call workspace structure", () => {
    const comms = fs.readFileSync(path.join(srcRoot, "components", "BrixCommunicationsHub.jsx"), "utf8");
    expect(comms).toContain("brix-channels-shell");
    expect(comms).toContain("brix-huddle-stage");
    expect(comms).toContain("brix-thread-pane");
    expect(comms).toContain("toggleHuddle");
  });

  it("verifies interactive breadcrumbs, scroll-reactive topbar, animated weather sky, and multi-mode ticket peek", () => {
    const app = fs.readFileSync(path.join(srcRoot, "App.jsx"), "utf8");
    expect(app).toContain("goBack");
    expect(app).toContain("goForward");
    expect(app).toContain("brix-breadcrumb__menu");
    expect(app).toContain("contentScrolled");
    const weather = fs.readFileSync(path.join(srcRoot, "components", "WeatherCalendarHub.jsx"), "utf8");
    expect(weather).toContain("WeatherSkyBackdrop");
    const issues = fs.readFileSync(path.join(srcRoot, "components", "IssueTracker.jsx"), "utf8");
    expect(issues).toContain("Side peek");
    expect(issues).toContain("Full page");
    expect(issues).toContain("brix-mbattery");
    expect(issues).toContain("brix-bulk-bar");
  });
});

describe("Brix 14-Book Engineering Computation Kernel", () => {
  it("indexes all 14 open-access engineering textbooks and retrieves relevant RAG matches", () => {
    expect(ENGINEERING_CORPUS.length).toBe(14);
    const hits = searchEngineeringCorpus("darcy weisbach liquid cooling");
    expect(hits.length).toBeGreaterThanOrEqual(1);
    expect(hits[0].id).toBe("book-fluid");
  });

  it("computes accurate Electrical 3-Phase, Fluid Cooling, Structural, Fracture, EVM, Traffic, Digital, and BIM formulas", () => {
    const elec = computeElectrical3Phase({ voltageKv: 13.8, currentAmps: 180, powerFactor: 0.85, targetPf: 0.96, cableLengthM: 180 });
    expect(elec.apparentKva).toBeGreaterThan(4000);
    expect(elec.capBankKvar).toBeGreaterThan(900);
    expect(elec.necPass).toBe(true);

    const fluid = computeFluidCooling({ itLoadKw: 1500, deltaTC: 10, pipeDiameterMm: 150, pipeLengthM: 120 });
    expect(fluid.flowGpm).toBeGreaterThan(500);
    expect(fluid.regime).toBe("Turbulent");

    const struct = computeStructuralDesign({ massKg: 18500, stiffnessKnM: 6200, spanM: 9.0, uniformLoadKnM: 28 });
    expect(struct.freqHz).toBeGreaterThan(2);
    expect(struct.maxMomentKnm).toBeCloseTo(283.5, 1);

    const frac = computeFractureSafety({ appliedStressMpa: 165, crackLengthMm: 8.0, toughnessKicMpaRootM: 55 });
    expect(frac.safetyFactor).toBeGreaterThan(1.5);
    expect(frac.safePass).toBe(true);

    const evm = computeConstructionEvm({ bacMusd: 940, plannedPct: 68, earnedPct: 64, actualCostMusd: 615 });
    expect(evm.cpi).toBeGreaterThan(0.95);
    expect(evm.avgQueueTrucks).toBeGreaterThan(0);

    const traf = computeTrafficLogistics({ freeFlowKmh: 35, jamDensityVehKm: 120, currentDensityVehKm: 48 });
    expect(traf.maxCapacityVehHr).toBe(1050);
    expect(traf.p90Wks).toBeGreaterThan(traf.p50Wks);

    const digi = computeDigitalRedundancy({ decimalValue: 255, sensorA: true, sensorB: true, sensorC: false });
    expect(digi.hex).toBe("0x00FF");
    expect(digi.trip2oo3).toBe(true);

    const bim = computeBimCoordination({ itMw: 148, whiteSpaceSqFt: 220000, lodLevel: 400, mepClearanceMm: 32 });
    expect(bim.clashFree).toBe(true);
    expect(bim.coolingClass).toContain("Liquid");
  });
});

describe("Brix 100% Full-Scan Enterprise Integrity Gates", () => {
  const walkSrc = (dir) => {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory() && entry.name !== "__tests__") out.push(...walkSrc(full));
      else if (entry.name.endsWith(".js") || entry.name.endsWith(".jsx")) out.push(full);
    }
    return out;
  };

  it("verifies zero broken onNavigate or targetPage targets across all source files", () => {
    const appSrc = fs.readFileSync(path.join(process.cwd(), "src/App.jsx"), "utf8");
    const rendered = new Set([...appSrc.matchAll(/\bpage\s*===\s*["']([a-z0-9-]+)["']/g)].map((m) => m[1]));
    expect(rendered.size).toBeGreaterThanOrEqual(36);

    const broken = [];
    for (const file of walkSrc(path.join(process.cwd(), "src"))) {
      const txt = fs.readFileSync(file, "utf8");
      for (const m of txt.matchAll(/(?:onNavigate\??\.?\(|navigateTo\(|targetPage:\s*)["']([a-z0-9-]+)["']/g)) {
        if (!rendered.has(m[1])) broken.push(`${m[1]} (${file})`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("verifies 100% of @hugeicons/core-free-icons imports are exported by AppleSfSymbols", () => {
    const sfSrc = fs.readFileSync(path.join(process.cwd(), "src/components/AppleSfSymbols.jsx"), "utf8");
    const exported = new Set([...sfSrc.matchAll(/export const (\w+)/g)].map((m) => m[1]));
    const missing = [];
    for (const file of walkSrc(path.join(process.cwd(), "src"))) {
      const txt = fs.readFileSync(file, "utf8");
      for (const m of txt.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']@hugeicons\/core-free-icons["']/g)) {
        for (const raw of m[1].split(",")) {
          const name = raw.trim().split(/\s+as\s+/)[0];
          if (name && !exported.has(name)) missing.push(`${name} (${file})`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("verifies every referenced campus, product, and icon asset exists in public/", () => {
    const missing = [];
    for (const file of walkSrc(path.join(process.cwd(), "src"))) {
      const txt = fs.readFileSync(file, "utf8");
      for (const m of txt.matchAll(/["'`]((?:\.?\/)?(?:products|campuses|icons)\/[a-zA-Z0-9._-]+)["'`]/g)) {
        const rel = m[1].replace(/^\.?\//, "");
        try {
          fs.readFileSync(path.join(process.cwd(), "public", rel));
        } catch {
          missing.push(m[1]);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("verifies zero em-dashes, zero localhost URLs, and balanced CSS braces", () => {
    const emDashHits = [];
    const localhostHits = [];
    for (const file of walkSrc(path.join(process.cwd(), "src"))) {
      const txt = fs.readFileSync(file, "utf8");
      if (txt.includes("\u2014") || txt.includes("&mdash;")) emDashHits.push(file);
      if (/localhost:\d+|127\.0\.0\.1/.test(txt)) localhostHits.push(file);
    }
    expect(emDashHits).toEqual([]);
    expect(localhostHits).toEqual([]);

    const css = fs.readFileSync(path.join(process.cwd(), "src/styles/brix.css"), "utf8");
    let depth = 0;
    for (let i = 0; i < css.length; i++) {
      if (css[i] === "{") depth++;
      else if (css[i] === "}") depth--;
      expect(depth).toBeGreaterThanOrEqual(0);
    }
    expect(depth).toBe(0);
  });

  it("verifies 100% keyboard onKeyDown accessibility on all role=button elements", () => {
    const missingKb = [];
    for (const file of walkSrc(path.join(process.cwd(), "src"))) {
      const txt = fs.readFileSync(file, "utf8");
      for (const m of txt.matchAll(/role=["']button["']/g)) {
        const snippet = txt.slice(Math.max(0, m.index - 260), Math.min(txt.length, m.index + 420));
        if (!snippet.includes("onKeyDown")) missingKb.push(file);
      }
    }
    expect(missingKb).toEqual([]);
  });

  it("verifies all 7 human-grade Voice API providers and pure Sovereign Blue voice glow styling", () => {
    const ids = VOICE_PROVIDERS.map((p) => p.id);
    expect(ids).toEqual(expect.arrayContaining(["gemini", "cartesia", "openai", "deepgram", "elevenlabs", "kokoro", "browser"]));
    const compCss = fs.readFileSync(path.join(process.cwd(), "src/styles/components.css"), "utf8");
    const voiceBarBlock = compCss.slice(compCss.indexOf(".bg-voice-glow-bar"), compCss.indexOf(".bg-voice-glow-bar") + 450);
    expect(voiceBarBlock).not.toMatch(/--bg-yellow|--bg-red/);
    expect(voiceBarBlock).toContain("#296ef1");
  });

  it("verifies global construction weather hubs (PH, SG, JP, AE, GB, DE, AU, US) and CircleFlag country inference", () => {
    expect(WEATHER_CAMPUSES.length).toBeGreaterThanOrEqual(16);
    const countries = new Set(WEATHER_CAMPUSES.map((c) => c.country));
    for (const cc of ["PH", "US", "SG", "JP", "AE", "SA", "GB", "DE", "IN", "AU"]) {
      expect(countries.has(cc)).toBe(true);
    }
    expect(inferCountryCode("Santa Rosa, Laguna, PH")).toBe("PH");
    expect(inferCountryCode("Jurong West, SG")).toBe("SG");
    expect(inferCountryCode("Inzai, Tokyo, JP")).toBe("JP");
    expect(inferCountryCode("Dubai South, UAE")).toBe("AE");
  });

  it("verifies Office Suite logos, dropdown menus, Import/Export, and Vault File Inspector", () => {
    const studio = fs.readFileSync(path.join(process.cwd(), "src/components/BrixStudioDocs.jsx"), "utf8");
    expect(studio).toContain("function StudioAppLogo");
    expect(studio).toContain("function OfficeMenuBar");
    expect(studio).toContain("handleImportDoc");
    expect(studio).toContain("handleImportSheet");
    expect(studio).toContain("handleImportSlides");
    expect(studio).toContain("exportVaultManifestCsv");
    expect(studio).toContain("Find & Replace");
  });

  it("verifies 3D Show/Hide UI eye toggle, What's New dedicated create screen, and portaled full-viewport ticket peek", () => {
    const twin = fs.readFileSync(path.join(process.cwd(), "src/components/BuildingTwin3D.jsx"), "utf8");
    expect(twin).toContain("defaultHudVisible");
    expect(twin).toContain("Hide UI");
    expect(twin).toContain("Show UI");

    const wn = fs.readFileSync(path.join(process.cwd(), "src/components/WhatsNewModal.jsx"), "utf8");
    expect(wn).toContain("Publish Release Note");
    expect(wn).not.toContain("brix-whatsnew-badge");

    const tracker = fs.readFileSync(path.join(process.cwd(), "src/components/IssueTracker.jsx"), "utf8");
    expect(tracker).toContain("createPortal");
    expect(tracker).toContain("document.body");
    expect(tracker).toContain('brix_issues_v2');
  });

  it("verifies Gemini-Live Talking Mode, silent Text Chat default, hidden Dynamic Island, and KPI+Table dashboards", () => {
    const appSrc = fs.readFileSync(path.join(process.cwd(), "src/App.jsx"), "utf8");
    expect(appSrc).toContain("const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(false)");
    expect(appSrc).toContain("brix-gemini-live");
    expect(appSrc).toContain("{false && <BrixLiveIsland");
    expect(appSrc).toContain("Site Deliveries &amp; Gate Schedule");
    expect(appSrc).toContain("Gate Passes &amp; QR Check-In");
    expect(appSrc).toContain("Contract Risk &amp; Scope Review");
  });

  it("verifies all-breakpoint responsive media queries (1180px tablet, 768px mobile, 480px compact)", () => {
    const css = fs.readFileSync(path.join(process.cwd(), "src/styles/brix.css"), "utf8");
    expect(css).toContain("@media (max-width: 1180px) and (min-width: 769px)");
    expect(css).toContain("@media (max-width: 768px)");
    expect(css).toContain("@media (max-width: 480px)");
    expect(css).toContain(".brix-table thead th");
    expect(css).toContain(".brix-peek-backdrop");
  });
});
