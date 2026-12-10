/* Brix Platform · Apple macOS + Studio AI Settings Window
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

const SECTIONS = [
  { id: "account", label: "Account", icon: SparklesIcon },
  { id: "appearance", label: "Appearance & HIG", icon: Sun01Icon },
  { id: "team", label: "Team & Access", icon: Briefcase01Icon },
  { id: "billing", label: "Billing & Storage", icon: CloudIcon },
  { id: "voice", label: "AI Voice & API", icon: Mic01Icon },
  { id: "security", label: "Security & Privacy", icon: SlidersHorizontalIcon }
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
        {/* Left macOS Translucent Sidebar */}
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
                      <div className="brix-apple-row__sub">Authenticated via {authSession?.provider === "work-email" ? "Work Email" : "Google One-Tap"}</div>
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
                      <span>Obsidian Dark</span>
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
            {activeTab === "voice" && (
              <>
                <div className="brix-apple-label">Neural Voice Engine</div>
                <div className="brix-apple-group">
                  <div className="brix-apple-row">
                    <div>
                      <div className="brix-apple-row__title">Built-In Neural Studio Voice</div>
                      <div className="brix-apple-row__sub">Free browser neural speech active by default (Rachel, Adam, Nova)</div>
                    </div>
                    <span className="brix-prov brix-prov--confirmed">Active</span>
                  </div>
                </div>

                <div className="brix-apple-label">Optional ElevenLabs Turbo v2.5 Key (Local Only)</div>
                <form
                  className="brix-apple-group"
                  onSubmit={(e) => {
                    e.preventDefault();
                    try {
                      if (elevenKeyDraft.trim()) {
                        localStorage.setItem("brix_elevenlabs_key", elevenKeyDraft.trim());
                        onNotify?.("Saved ElevenLabs Turbo v2.5 key locally (browser-only)");
                      } else {
                        localStorage.removeItem("brix_elevenlabs_key");
                        onNotify?.("Cleared key; using free built-in Neural Studio Voice");
                      }
                    } catch { }
                  }}
                >
                  <div className="brix-apple-row" style={{ gap: 8 }}>
                    <input
                      type="password"
                      placeholder="xi-api-key (stored only in your browser)"
                      value={elevenKeyDraft}
                      onChange={(e) => setElevenKeyDraft(e.target.value)}
                      style={{ flex: 1, minHeight: 34, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 12 }}
                    />
                    <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Save key</button>
                  </div>
                </form>
              </>
            )}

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
          </div>
        </section>
      </motion.div>
    </motion.div>
  );
}
