/* Brix Platform · Brix Studio Brix Desktop + Studio AI Settings Window
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BRIX_SPRING, MODAL_BACKDROP_MOTION, MODAL_PANEL_MOTION } from "../utils/brixMotion.js";
import {
  Briefcase01Icon,
  Cancel01Icon,
  CloudIcon,
  Mic01Icon,
  Moon02Icon,
  Search01Icon,
  SlidersHorizontalIcon,
  SparklesIcon,
  Sun01Icon,
  Tick02Icon
} from "@hugeicons/core-free-icons";
import { BrixSwitch, PropertyList } from "./BrixPrimitives.jsx";
import { loadSqlDatabase } from "../services/brixSqlEngine.js";
import { sanitizeText } from "../services/security.js";
import {
  VOICE_PROVIDERS,
  getVoiceProviderConfig,
  saveVoiceProviderConfig,
  speakStudioVoice,
  stopStudioVoice
} from "../services/brixApi.js";

const SECTIONS = [
  { id: "account", label: "Account", icon: SparklesIcon },
  { id: "appearance", label: "Appearance & HIG", icon: Sun01Icon },
  { id: "team", label: "Team & Access", icon: Briefcase01Icon },
  { id: "billing", label: "Billing & Storage", icon: CloudIcon },
  { id: "voice", label: "AI Voice & API", icon: Mic01Icon },
  { id: "security", label: "Security & Privacy", icon: SlidersHorizontalIcon },
  { id: "diagnostics", label: "QA & Diagnostics", icon: Tick02Icon }
];

export default function AppleSettingsModal({
  onClose,
  theme,
  toggleTheme,
  higPrefs,
  setHigPrefs,
  workspacePlan,
  setWorkspacePlan,
  resetDemoData,
  authSession,
  onSignOut,
  elevenKeyDraft,
  setElevenKeyDraft,
  securityPosture,
  onNotify
}) {
  const [activeTab, setActiveTab] = useState("appearance");
  const [search, setSearch] = useState("");
  const [team, setTeam] = useState([
    { name: "Brian Jess Ragaza", email: "ragazabrian@gmail.com", role: "Owner · All Campuses", active: true },
    { name: "M. Reyes", email: "m.reyes@brix.build", role: "Lead Procurement · DFW 11.034", active: true },
    { name: "D. Patel", email: "d.patel@brix.build", role: "Mechanical Engineer · DFW 11.034", active: true },
    { name: "L. Chen", email: "l.chen@brix.build", role: "Power Systems Lead · IAD 08.112", active: true }
  ]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [diagResults, setDiagResults] = useState(null);
  const [voiceCfg, setVoiceCfg] = useState(() => getVoiceProviderConfig());
  const [testingVoice, setTestingVoice] = useState(false);

  function runLiveDiagnostics() {
    const t0 = performance.now();
    const checks = [];
    // 1. LocalStorage R/W + usage
    try {
      const probeKey = "__brix_diag_probe__";
      localStorage.setItem(probeKey, "ok");
      const readBack = localStorage.getItem(probeKey);
      localStorage.removeItem(probeKey);
      let bytes = 0;
      let keyCount = 0;
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && k.startsWith("brix_")) {
          keyCount += 1;
          bytes += (localStorage.getItem(k) || "").length * 2;
        }
      }
      checks.push({
        name: "Local Persistence & State Sync",
        ok: readBack === "ok",
        detail: `${keyCount} active Brix keys · ${(bytes / 1024).toFixed(1)} KB stored`
      });
    } catch {
      checks.push({ name: "Local Persistence & State Sync", ok: false, detail: "Storage unavailable" });
    }
    // 2. Relational SQL Engine integrity
    try {
      const db = loadSqlDatabase();
      const tables = Object.keys(db);
      const totalRows = tables.reduce((acc, t) => acc + (db[t]?.rows?.length || 0), 0);
      checks.push({
        name: "Brix SQL Relational Engine",
        ok: tables.length >= 5 && totalRows > 0,
        detail: `${tables.length} tables · ${totalRows} verified rows (zero-eval CSP-safe)`
      });
    } catch {
      checks.push({ name: "Brix SQL Relational Engine", ok: false, detail: "Failed to load schema" });
    }
    // 3. XSS Sanitizer active check
    const sanitized = sanitizeText("<script>alert(1)</script>OFCI-EL-0001");
    checks.push({
      name: "XSS & Schema Security Guard",
      ok: sanitized === "OFCI-EL-0001",
      detail: sanitized === "OFCI-EL-0001" ? "Active · script payload stripped cleanly" : "Sanitizer mismatch"
    });
    // 4. WebGL / 3D Digital Twin capability
    let hasWebGl = false;
    try {
      const c = document.createElement("canvas");
      hasWebGl = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch { }
    checks.push({
      name: "3D Twin WebGL Hardware Context",
      ok: hasWebGl,
      detail: hasWebGl ? "WebGL hardware acceleration ready" : "Fallback canvas mode"
    });
    // 5. Voice & Notification APIs
    const hasSpeech = typeof window !== "undefined" && "speechSynthesis" in window;
    const hasNotif = typeof window !== "undefined" && "Notification" in window;
    checks.push({
      name: "Browser Voice & Native Alerts",
      ok: hasSpeech || hasNotif,
      detail: `Speech: ${hasSpeech ? "Ready" : "Unavailable"} · Notifications: ${hasNotif ? Notification.permission : "Unavailable"}`
    });
    // 6. Session & Theme Integrity
    checks.push({
      name: "Auth Session & Theme Lock",
      ok: Boolean(authSession?.email) && (theme === "dark" || theme === "light"),
      detail: `${authSession?.email || "Guest"} · Theme: ${theme}`
    });
    setDiagResults({
      elapsedMs: Math.max(1, Math.round(performance.now() - t0)),
      passed: checks.filter((c) => c.ok).length,
      total: checks.length,
      checks
    });
    onNotify?.(`QA self-check complete: ${checks.filter((c) => c.ok).length}/${checks.length} passed`);
  }

  function exportWorkspaceSnapshot() {
    const payload = {
      exportedAt: new Date().toISOString(),
      platform: "Brix Platform v2.0",
      owner: authSession?.email || "ragazabrian@gmail.com",
      storage: {}
    };
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && k.startsWith("brix_")) {
        payload.storage[k] = localStorage.getItem(k);
      }
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `brix-workspace-snapshot-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify?.("Exported full Brix workspace snapshot (.json)");
  }

  function importWorkspaceSnapshot(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (!parsed?.storage || typeof parsed.storage !== "object") {
          onNotify?.("Invalid Brix snapshot file");
          return;
        }
        let restored = 0;
        Object.entries(parsed.storage).forEach(([k, v]) => {
          if (k.startsWith("brix_") && typeof v === "string") {
            localStorage.setItem(k, v);
            restored += 1;
          }
        });
        onNotify?.(`Restored ${restored} workspace modules. Reloading...`);
        setTimeout(() => window.location.reload(), 650);
      } catch {
        onNotify?.("Could not parse snapshot JSON");
      }
    };
    reader.readAsText(file);
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const filteredSections = SECTIONS.filter((s) =>
    s.label.toLowerCase().includes(search.trim().toLowerCase())
  );

  function handleInvite(e) {
    e.preventDefault();
    const cleaned = inviteEmail.trim().toLowerCase();
    if (!cleaned || !cleaned.includes("@")) return;
    const derived = cleaned.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    setTeam((prev) => [...prev, { name: derived, email: cleaned, role: "Member · Invited", active: true }]);
    setInviteEmail("");
    onNotify?.(`Sent workspace invite to ${cleaned}`);
  }

  return (
    <motion.div
      className="brix-apple-settings-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Brix System Settings"
      {...MODAL_BACKDROP_MOTION}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div className="brix-apple-settings" {...MODAL_PANEL_MOTION}>
        {/* Left Brix Desktop Translucent Sidebar */}
        <aside className="brix-apple-settings__nav">
          <div className="brix-apple-settings__search">
            <HugeiconsIcon icon={Search01Icon} size={13} strokeWidth={2} />
            <input
              type="search"
              placeholder="Search settings"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search settings"
            />
          </div>

          <button
            type="button"
            className={`brix-apple-settings__profile ${activeTab === "account" ? "is-active" : ""}`}
            onClick={() => setActiveTab("account")}
          >
            <img src="./profile-brian.jpg" alt="Brian Jess Ragaza" className="brix-apple-settings__av" />
            <div style={{ minWidth: 0 }}>
              <div className="brix-apple-settings__pname">{authSession?.name || "Brian Jess Ragaza"}</div>
              <div className="brix-apple-settings__pemail">Brix ID · Owner</div>
            </div>
          </button>

          <nav className="brix-apple-settings__list" aria-label="Settings categories">
            {filteredSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                className={`brix-apple-settings__item ${activeTab === sec.id ? "is-active" : ""}`}
                onClick={() => setActiveTab(sec.id)}
              >
                <span className="brix-apple-settings__icon">
                  <HugeiconsIcon icon={sec.icon} size={14} strokeWidth={1.9} />
                </span>
                <span>{sec.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Right Inset-Grouped Content Pane */}
        <section className="brix-apple-settings__main">
          <header className="brix-apple-settings__head">
            <h2>{SECTIONS.find((s) => s.id === activeTab)?.label || "Settings"}</h2>
            <button type="button" className="brix-apple-settings__close" onClick={onClose} aria-label="Close settings">
              <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2.2} />
            </button>
          </header>

          <div className="brix-apple-settings__body">
            {/* 1. ACCOUNT */}
            {activeTab === "account" && (
              <>
                <div className="brix-apple-group">
                  <div className="brix-apple-row">
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <img src="./profile-brian.jpg" alt="" style={{ width: 46, height: 46, borderRadius: 999, objectFit: "cover" }} />
                      <div>
                        <strong style={{ fontSize: 15 }}>{authSession?.name || "Brian Jess Ragaza"}</strong>
                        <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{authSession?.email || "ragazabrian@gmail.com"}</div>
                      </div>
                    </div>
                    <span className="brix-prov brix-prov--confirmed">Workspace Owner</span>
                  </div>
                  <div className="brix-apple-row">
                    <div>
                      <div className="brix-apple-row__title">Active Workspace</div>
                      <div className="brix-apple-row__sub">{authSession?.workspace || "Brix Hyperscale OS"}</div>
                    </div>
                    <span className="brix-prov">6 Campuses</span>
                  </div>
                  <div className="brix-apple-row">
                    <div>
                      <div className="brix-apple-row__title">Sign-In Provider</div>
                      <div className="brix-apple-row__sub">Authenticated via {authSession?.provider === "work-email" ? "Work Email" : "Brix Single Sign-On"}</div>
                    </div>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={onSignOut}>
                      Sign out
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* 2. APPEARANCE & HIG */}
            {activeTab === "appearance" && (
              <>
                <div className="brix-apple-label">Theme Appearance</div>
                <div className="brix-apple-theme-cards">
                  <button
                    type="button"
                    className={`brix-apple-theme-card ${theme === "dark" ? "is-active" : ""}`}
                    onClick={() => theme !== "dark" && toggleTheme()}
                  >
                    <div className="brix-apple-theme-preview brix-apple-theme-preview--dark">
                      <span className="t-bar" />
                      <span className="t-card" />
                    </div>
                    <div className="brix-apple-theme-meta">
                      <HugeiconsIcon icon={Moon02Icon} size={13} />
                      <span>Brix Graph Dark</span>
                      {theme === "dark" && <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.4} />}
                    </div>
                  </button>
                  <button
                    type="button"
                    className={`brix-apple-theme-card ${theme === "light" ? "is-active" : ""}`}
                    onClick={() => theme !== "light" && toggleTheme()}
                  >
                    <div className="brix-apple-theme-preview brix-apple-theme-preview--light">
                      <span className="t-bar" />
                      <span className="t-card" />
                    </div>
                    <div className="brix-apple-theme-meta">
                      <HugeiconsIcon icon={Sun01Icon} size={13} />
                      <span>Studio Light</span>
                      {theme === "light" && <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.4} />}
                    </div>
                  </button>
                </div>

                <div className="brix-apple-label">Human Interface Accessibility</div>
                <div className="brix-apple-group">
                  <div className="brix-apple-row">
                    <div>
                      <div className="brix-apple-row__title">Dynamic Type Size</div>
                      <div className="brix-apple-row__sub">Scales typography cleanly across all views</div>
                    </div>
                    <div className="brix-seg">
                      {[
                        { id: "default", label: "100%" },
                        { id: "large", label: "110%" },
                        { id: "ax", label: "120%" }
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className={`brix-seg__btn ${higPrefs.textScale === t.id ? "is-active" : ""}`}
                          onClick={() => setHigPrefs((p) => ({ ...p, textScale: t.id }))}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <BrixSwitch
                    label="Liquid Glass Materials"
                    description="Translucent vibrancy and specular hairlines on floating panels"
                    checked={higPrefs.liquidGlass}
                    onChange={(v) => setHigPrefs((p) => ({ ...p, liquidGlass: v }))}
                  />
                  <BrixSwitch
                    label="Increase Contrast"
                    description="Boost border and muted label contrast to WCAG AAA"
                    checked={higPrefs.highContrast}
                    onChange={(v) => setHigPrefs((p) => ({ ...p, highContrast: v }))}
                  />
                  <BrixSwitch
                    label="Reduce Motion"
                    description="Minimize spring transitions for vestibular comfort"
                    checked={higPrefs.reduceMotion}
                    onChange={(v) => setHigPrefs((p) => ({ ...p, reduceMotion: v }))}
                  />
                </div>
              </>
            )}

            {/* 3. TEAM & ACCESS */}
            {activeTab === "team" && (
              <>
                <form onSubmit={handleInvite} style={{ display: "flex", gap: 8 }}>
                  <input
                    type="email"
                    placeholder="Invite teammate by work email..."
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    style={{ flex: 1, minHeight: 34, padding: "0 12px", borderRadius: 9, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                  />
                  <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Send invite</button>
                </form>

                <div className="brix-apple-label">Active Members ({team.length})</div>
                <div className="brix-apple-group">
                  {team.map((m) => (
                    <div key={m.email} className="brix-apple-row">
                      <div>
                        <div className="brix-apple-row__title">{m.name}</div>
                        <div className="brix-apple-row__sub">{m.email} · {m.role}</div>
                      </div>
                      <span className="brix-prov brix-prov--confirmed">Active</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* 4. BILLING & STORAGE */}
            {activeTab === "billing" && (
              <>
                <div className="brix-apple-label">Workspace Plan</div>
                <div className="brix-apple-group">
                  {[
                    { tier: "Starter · $99/mo", desc: "1 campus · Core OFCI log & Gate Passes" },
                    { tier: "Growth · $199/mo", desc: "Up to 6 campuses · 3D Twin & AI Copilot" },
                    { tier: "Enterprise · $399/mo", desc: "Unlimited campuses · Custom ERP & SSO" }
                  ].map((p) => (
                    <button
                      key={p.tier}
                      type="button"
                      className="brix-apple-row brix-apple-row--btn"
                      onClick={() => {
                        setWorkspacePlan(p.tier);
                        onNotify?.(`Switched workspace tier to ${p.tier}`);
                      }}
                    >
                      <div>
                        <div className="brix-apple-row__title">{p.tier}</div>
                        <div className="brix-apple-row__sub">{p.desc}</div>
                      </div>
                      {workspacePlan === p.tier ? (
                        <span className="brix-prov brix-prov--confirmed">Current</span>
                      ) : (
                        <span className="brix-prov">Select</span>
                      )}
                    </button>
                  ))}
                </div>

                <div className="brix-apple-label">Local Workspace Storage</div>
                <div className="brix-apple-group">
                  <div className="brix-apple-row">
                    <div>
                      <div className="brix-apple-row__title">Reset Demo Data</div>
                      <div className="brix-apple-row__sub">Restore default packages, passes, and approvals</div>
                    </div>
                    <button type="button" className="brix-btn brix-btn--danger brix-btn--sm" onClick={resetDemoData}>
                      Reset data
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* 5. AI VOICE & API */}
            {activeTab === "voice" && (() => {
              const activeProvider = VOICE_PROVIDERS.find((p) => p.id === voiceCfg.provider) || VOICE_PROVIDERS[0];
              return (
              <>
                <div className="brix-apple-label">Human-Grade Voice Provider</div>
                <div className="brix-apple-group" style={{ display: "flex", flexDirection: "column", gap: 6, padding: 10 }}>
                  {VOICE_PROVIDERS.map((vp) => {
                    const isSelected = voiceCfg.provider === vp.id;
                    return (
                      <button
                        key={vp.id}
                        type="button"
                        className="brix-apple-row"
                        style={{
                          width: "100%",
                          border: 0,
                          borderRadius: 12,
                          padding: "10px 12px",
                          background: isSelected ? "rgba(41, 110, 241, 0.14)" : "transparent",
                          color: "var(--brix-ink)",
                          textAlign: "left",
                          cursor: "pointer"
                        }}
                        onClick={() => {
                          const next = { ...voiceCfg, provider: vp.id };
                          setVoiceCfg(next);
                          saveVoiceProviderConfig(next);
                        }}
                      >
                        <div>
                          <div className="brix-apple-row__title" style={{ color: isSelected ? "#296ef1" : undefined }}>{vp.name}</div>
                          <div className="brix-apple-row__sub">{vp.note}</div>
                        </div>
                        {isSelected && <span className="brix-prov brix-prov--confirmed">Selected</span>}
                      </button>
                    );
                  })}
                </div>

                {activeProvider.id !== "browser" && (
                  <>
                    <div className="brix-apple-label">
                      {activeProvider.isUrl ? `${activeProvider.name} Endpoint URL (Local Only)` : `${activeProvider.name} API Key (Stored Only in Browser)`}
                    </div>
                    <form
                      className="brix-apple-group"
                      onSubmit={(e) => {
                        e.preventDefault();
                        saveVoiceProviderConfig(voiceCfg);
                        if (voiceCfg.provider === "elevenlabs") setElevenKeyDraft?.(voiceCfg.apiKey);
                        onNotify?.(`Saved ${activeProvider.name} voice configuration locally`);
                      }}
                    >
                      <div className="brix-apple-row" style={{ gap: 8, flexWrap: "wrap" }}>
                        <input
                          type={activeProvider.isUrl ? "url" : "password"}
                          placeholder={activeProvider.placeholder}
                          value={activeProvider.isUrl ? voiceCfg.endpoint : voiceCfg.apiKey}
                          onChange={(e) =>
                            setVoiceCfg((prev) =>
                              activeProvider.isUrl ? { ...prev, endpoint: e.target.value } : { ...prev, apiKey: e.target.value }
                            )
                          }
                          style={{ flex: 1, minWidth: 180, minHeight: 34, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 12 }}
                        />
                        <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Save</button>
                      </div>
                    </form>
                  </>
                )}

                <div className="brix-apple-group">
                  <div className="brix-apple-row">
                    <div>
                      <div className="brix-apple-row__title">Test Active Voice</div>
                      <div className="brix-apple-row__sub">Preview {activeProvider.name} ({activeProvider.model})</div>
                    </div>
                    <button
                      type="button"
                      className="brix-btn brix-btn--primary brix-btn--sm"
                      onClick={async () => {
                        if (testingVoice) {
                          stopStudioVoice();
                          setTestingVoice(false);
                          return;
                        }
                        saveVoiceProviderConfig(voiceCfg);
                        setTestingVoice(true);
                        const res = await speakStudioVoice(
                          "Hello Brian. Brix Live voice is active and ready across your global campuses.",
                          "rachel",
                          () => setTestingVoice(false)
                        );
                        onNotify?.(`Playing voice via ${res?.engine || activeProvider.name}`);
                      }}
                    >
                      {testingVoice ? "Stop" : "Test Voice"}
                    </button>
                  </div>
                </div>
              </>
              );
            })()}

            {/* 6. SECURITY & PRIVACY */}
            {activeTab === "security" && (
              <>
                <div className="brix-apple-label">Enterprise Security Posture</div>
                <PropertyList
                  onCopy={(msg) => onNotify?.(msg)}
                  items={Object.entries(securityPosture || {}).map(([k, v]) => ({
                    label: k.charAt(0).toUpperCase() + k.slice(1),
                    value: String(v),
                    copyable: true
                  }))}
                />
              </>
            )}

            {/* 7. QA & DIAGNOSTICS */}
            {activeTab === "diagnostics" && (
              <>
                <div className="brix-apple-label">Client Readiness &amp; Live Self-Check</div>
                <div className="brix-apple-group" style={{ padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>Runtime QA Verification</div>
                      <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>
                        Verify persistence, SQL DB schema, XSS sanitizer, WebGL 3D context, and browser APIs.
                      </div>
                    </div>
                    <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={runLiveDiagnostics}>
                      Run Self-Check
                    </button>
                  </div>

                  {diagResults && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 10, paddingTop: 10, borderTop: "1px solid var(--brix-border)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600 }}>
                        <span>Result: {diagResults.passed} / {diagResults.total} Passed</span>
                        <span className="tabular" style={{ color: "var(--brix-muted)" }}>{diagResults.elapsedMs} ms</span>
                      </div>
                      {diagResults.checks.map((c) => (
                        <div key={c.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 10, background: "var(--brix-surface-2)", border: "1px solid var(--brix-border)" }}>
                          <div>
                            <div style={{ fontSize: 12.5, fontWeight: 600 }}>{c.name}</div>
                            <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{c.detail}</div>
                          </div>
                          <span className={`brix-status ${c.ok ? "brix-status--on-track" : "brix-status--critical"}`}>
                            {c.ok ? "PASS" : "CHECK"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="brix-apple-label">Workspace Snapshot Backup &amp; Restore</div>
                <div className="brix-apple-group" style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                    Export all local Brix state (SQL tables, tickets, custom dashboards, packages, vault files, and preferences) to share or restore exact client test environments.
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={exportWorkspaceSnapshot}>
                      Export Snapshot (.json)
                    </button>
                    <label className="brix-btn brix-btn--ghost brix-btn--sm" style={{ cursor: "pointer" }}>
                      Import Snapshot (.json)
                      <input type="file" accept=".json,application/json" style={{ display: "none" }} onChange={importWorkspaceSnapshot} />
                    </label>
                    <button type="button" className="brix-btn brix-btn--danger brix-btn--sm" onClick={resetDemoData}>
                      Reset Demo Data
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      </motion.div>
    </motion.div>
  );
}
