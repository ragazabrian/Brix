/* Brix Platform · Studio Sign-In Experience
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BRIX_SPRING } from "../utils/brixMotion.js";
import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  Cancel01Icon,
  Chart01Icon,
  Database01Icon,
  DeliveryTruck01Icon,
  File01Icon,
  Home01Icon,
  Layers01Icon,
  Mic01Icon,
  Moon02Icon,
  Plug01Icon,
  Search01Icon,
  SparklesIcon,
  Sun01Icon,
  Tick02Icon
} from "@hugeicons/core-free-icons";
import { sanitizeText } from "../services/security.js";

const INFO_MODALS = {
  overview: {
    title: "Brix Platform Overview",
    body: "Brix is an AI-native construction supply chain, OFCI procurement, and mission-critical data center delivery operating system. Connect FieldCore, Chronos Schedule, BIM/IFC models, and OEM production logs into one autonomous workspace.",
    bullets: [
      "Real-time 3D Digital Twin with interactive CAD explode and interior hall walk-through",
      "Autonomous RFP builder, bid leveling matrix, and Recommendation to Award export",
      "Live vendor log diff engine, Gate B last-mile logistics, and two-way voice AI co-pilot"
    ]
  },
  privacy: {
    title: "Privacy, Security & Terms",
    body: "Brix workspaces are protected by enterprise-grade transport encryption, strict Content Security Policy isolation, client-side input sanitization, and SOC 2 Type II aligned audit trails.",
    bullets: [
      "Master Services Agreement (MSA) & Enterprise Data Processing Addendum",
      "Zero training on private project schedules, OEM pricing, or bid matrices",
      "Role-based access control across all hyperscale campus programs"
    ]
  },
  faq: {
    title: "Frequently Asked Questions",
    body: "Quick answers for project executives, general contractors, and hyperscale owner teams onboarding onto Brix.",
    bullets: [
      "How do I sign in? Use Brix Single Sign-On above or enter your corporate work email for instant workspace access.",
      "Can I connect existing FieldCore & P6 data? Yes, native read/write connectors sync schedules and submittals automatically.",
      "Does Brix support dark and light studio modes? Yes, switch anytime from the top corner or inside workspace preferences."
    ]
  }
};

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

export default function BrixLogin({ theme, onToggleTheme, onSignIn }) {
  const [step, setStep] = useState("signin"); // "signin" | "workspace"
  const [pendingUser, setPendingUser] = useState(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loadingMode, setLoadingMode] = useState(""); // "" | "google" | "email" | "enter"
  const [activeInfo, setActiveInfo] = useState(null);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState({
    name: "Brian Jess",
    email: "ragazabrian@gmail.com",
    role: "Workspace Owner"
  });
  const [inviteRequested, setInviteRequested] = useState(false);

  const ACCOUNTS = [
    { name: "Brian Jess", email: "ragazabrian@gmail.com", role: "Workspace Owner" },
    { name: "Brian Ragaza", email: "brian@brix.build", role: "Enterprise Admin" }
  ];

  const WORKSPACES = [
    { id: "ws-brix-os", name: "Brix Hyperscale OS", meta: "6 Campuses · 42 Active Agents", role: "Owner" },
    { id: "ws-dfw-11", name: "DFW 11.034 Delivery Program", meta: "Irving, TX · Phase 2 Electrical", role: "Admin" }
  ];

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  function handleGoogleContinue() {
    setError("");
    setLoadingMode("google");
    setTimeout(() => {
      setLoadingMode("");
      setPendingUser({
        name: selectedAccount.name,
        email: selectedAccount.email,
        provider: "google"
      });
      setStep("workspace");
    }, 280);
  }

  function handleEmailSubmit(e) {
    e.preventDefault();
    const cleaned = sanitizeText(email.trim().toLowerCase(), 120);
    if (!cleaned) {
      setError("Enter your work email address to continue.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Please enter a valid work email (e.g. name@company.com).");
      return;
    }
    setError("");
    setLoadingMode("email");
    const derivedName = cleaned
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    setTimeout(() => {
      setLoadingMode("");
      setPendingUser({
        name: derivedName || "Brian Jess",
        email: cleaned,
        provider: "work-email"
      });
      setStep("workspace");
    }, 280);
  }

  function handleEnterWorkspace(ws) {
    setLoadingMode("enter");
    setTimeout(() => {
      onSignIn({
        name: pendingUser?.name || "Brian Jess",
        email: pendingUser?.email || "ragazabrian@gmail.com",
        provider: pendingUser?.provider || "google",
        workspace: ws.name,
        signedInAt: new Date().toISOString()
      });
    }, 220);
  }

  function handleLogoutToSignIn() {
    setPendingUser(null);
    setInviteRequested(false);
    setStep("signin");
  }

  const infoContent = activeInfo ? INFO_MODALS[activeInfo] : null;

  return (
    <div className="brix-login-shell" data-theme={theme}>
      {/* Top Bar: Minimal Brand Mark + Centered Floating Pill Nav + Theme Toggle */}
      <header className="brix-login-header">
        <a
          href="#brix-signin"
          className="brix-login-brand"
          onClick={(e) => {
            e.preventDefault();
            setActiveInfo(null);
          }}
          aria-label="Brix Home"
        >
          <img src="./brix-logo.svg" alt="Brix" className="brix-login-brand__mark" />
        </a>

        {step === "signin" && (
          <nav className="brix-login-pillnav" aria-label="Sign in navigation">
            <button type="button" className={`brix-login-pillnav__item ${activeInfo === "overview" ? "is-active" : ""}`} onClick={() => setActiveInfo("overview")}>
              Overview
            </button>
            <button type="button" className={`brix-login-pillnav__item ${activeInfo === "privacy" ? "is-active" : ""}`} onClick={() => setActiveInfo("privacy")}>
              Privacy and terms
            </button>
            <button type="button" className={`brix-login-pillnav__item ${activeInfo === "faq" ? "is-active" : ""}`} onClick={() => setActiveInfo("faq")}>
              FAQ
            </button>
          </nav>
        )}

        <button
          type="button"
          className="brix-login-theme-btn"
          onClick={onToggleTheme}
          title={`Switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
          aria-label={`Switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
        >
          <HugeiconsIcon icon={theme === "dark" ? Sun01Icon : Moon02Icon} size={15} strokeWidth={1.9} />
        </button>
      </header>

      {/* Main Split Stage */}
      <main className="brix-login-stage">
        {/* Left Auth Column */}
        <section className="brix-login-left" aria-label={step === "signin" ? "Sign in to Brix" : "Join a Brix workspace"}>
          <AnimatePresence mode="wait" initial={false}>
          {step === "signin" ? (
          <motion.div
            key="login-step-signin"
            className="brix-login-form-wrap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={BRIX_SPRING.gentle}
          >
            <h1 className="brix-login-h1">Welcome to Brix</h1>
            <p className="brix-login-sub">Your AI agent for work</p>
            <div className="brix-login-eyebrow">Sign in</div>

            {/* Brix Single Sign-On Account Pill */}
            <div className="brix-login-google-wrap">
              <button
                type="button"
                className="brix-login-google-btn"
                onClick={handleGoogleContinue}
                disabled={Boolean(loadingMode)}
              >
                <img src="./profile-brian.jpg" alt={selectedAccount.name} className="brix-login-google-btn__avatar" />
                <span className="brix-login-google-btn__meta">
                  <span className="brix-login-google-btn__name">
                    {loadingMode === "google" ? "Signing in..." : `Continue as ${selectedAccount.name}`}
                  </span>
                  <span className="brix-login-google-btn__email">
                    {selectedAccount.email}
                    <span
                      role="button"
                      tabIndex={0}
                      className="brix-login-acct-caret"
                      aria-label="Switch Brix SSO account"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAccountMenuOpen((o) => !o);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          setAccountMenuOpen((o) => !o);
                        }
                      }}
                    >
                      <HugeiconsIcon icon={ArrowDown01Icon} size={11} strokeWidth={2.2} />
                    </span>
                  </span>
                </span>
                <span className="brix-login-google-btn__badge">
                  <GoogleMark />
                </span>
              </button>

              {accountMenuOpen && (
                <div className="brix-login-acct-menu" role="menu">
                  {ACCOUNTS.map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      className="brix-login-acct-menu__item"
                      onClick={() => {
                        setSelectedAccount(acc);
                        setAccountMenuOpen(false);
                      }}
                    >
                      <div>
                        <div className="brix-login-acct-menu__name">{acc.name}</div>
                        <div className="brix-login-acct-menu__email">{acc.email}</div>
                      </div>
                      {selectedAccount.email === acc.email && <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.2} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="brix-login-or">or</div>

            {/* Work Email Form */}
            <form className="brix-login-email-form" onSubmit={handleEmailSubmit} noValidate>
              <input
                type="email"
                className="brix-login-input"
                placeholder="name@work-email.com"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                aria-label="Work email address"
              />
              {error && <div className="brix-login-error" role="alert">{error}</div>}
              <button
                type="submit"
                className={`brix-login-submit ${isEmailValid ? "is-ready" : ""}`}
                disabled={Boolean(loadingMode)}
              >
                {loadingMode === "email"
                  ? "Entering workspace..."
                  : isEmailValid
                  ? "Continue with work email"
                  : "Enter your work email"}
              </button>
            </form>

            <p className="brix-login-legal">
              By signing in to a free or Team workspace, you agree to the{" "}
              <button type="button" className="brix-login-legal__link" onClick={() => setActiveInfo("privacy")}>MSA</button>,{" "}
              <button type="button" className="brix-login-legal__link" onClick={() => setActiveInfo("privacy")}>Product Terms</button>,{" "}
              <button type="button" className="brix-login-legal__link" onClick={() => setActiveInfo("privacy")}>Policies</button>,{" "}
              <button type="button" className="brix-login-legal__link" onClick={() => setActiveInfo("privacy")}>Privacy Notice</button>, and{" "}
              <button type="button" className="brix-login-legal__link" onClick={() => setActiveInfo("privacy")}>Cookie Notice</button>. By signing in to an Enterprise workspace, you agree to the{" "}
              <button type="button" className="brix-login-legal__link" onClick={() => setActiveInfo("privacy")}>Policies</button>,{" "}
              <button type="button" className="brix-login-legal__link" onClick={() => setActiveInfo("privacy")}>Privacy Notice</button>, and{" "}
              <button type="button" className="brix-login-legal__link" onClick={() => setActiveInfo("privacy")}>Cookie Notice</button>.
            </p>
          </motion.div>
          ) : (
            <motion.div
              key="login-step-workspace"
              className="brix-login-ws-wrap"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={BRIX_SPRING.gentle}
            >
              <h1 className="brix-login-ws-h1">Welcome to Brix Agents</h1>
              <p className="brix-login-ws-sub">Join a workspace</p>
              <p className="brix-login-ws-desc">
                Select an authorized workspace below to launch your live supply chain, 3D twin, and procurement agents.
              </p>

              <div className="brix-login-ws-list">
                {WORKSPACES.map((ws) => (
                  <button
                    key={ws.id}
                    type="button"
                    className="brix-login-ws-row"
                    onClick={() => handleEnterWorkspace(ws)}
                    disabled={loadingMode === "enter"}
                  >
                    <div className="brix-login-ws-row__left">
                      <span className="brix-login-ws-row__icon">
                        <img src="./brix-logo.svg" alt="" width="15" height="15" />
                      </span>
                      <div>
                        <div className="brix-login-ws-row__name">{ws.name}</div>
                        <div className="brix-login-ws-row__meta">{ws.meta}</div>
                      </div>
                    </div>
                    <span className="brix-login-ws-row__action">
                      <span>{loadingMode === "enter" ? "Opening..." : ws.role}</span>
                      <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
                    </span>
                  </button>
                ))}
              </div>

              <div className="brix-login-ws-divider" />

              <div className="brix-login-ws-alt">
                <div>
                  <div className="brix-login-ws-alt__title">Not seeing your workspace?</div>
                  <div className="brix-login-ws-alt__sub">
                    {inviteRequested
                      ? "Workspace access request sent to admin."
                      : "Try logging in with a different email"}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {!inviteRequested && (
                    <button
                      type="button"
                      className="brix-login-ws-logout"
                      onClick={() => setInviteRequested(true)}
                    >
                      Request invite
                    </button>
                  )}
                  <button
                    type="button"
                    className="brix-login-ws-logout"
                    onClick={handleLogoutToSignIn}
                  >
                    Log out
                  </button>
                </div>
              </div>

              <div className="brix-login-ws-signed">
                Signed in as <strong>{pendingUser?.email || "ragazabrian@gmail.com"}</strong>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </section>

        {/* Right Real-DOM Brix Desktop Studio Window Preview (Zero Blurry AI Raster Text) */}
        <section className="brix-login-right" aria-label="Brix OS Live Preview">
          <motion.div
            className="brix-login-showcase brix-login-showcase--studio"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...BRIX_SPRING.gentle, delay: 0.08 }}
          >
            <div className="brix-studio-frame">
              {/* Brix Desktop Window Titlebar */}
              <div className="brix-studio-frame__bar">
                <div className="brix-login-dots">
                  <span className="dot-r" />
                  <span className="dot-y" />
                  <span className="dot-g" />
                </div>
                <div className="brix-studio-frame__url">app.brix.build · DFW 11.034 Hyperscale Program</div>
                <span className="brix-studio-frame__live">● Live Sync</span>
              </div>

              {/* Crisp Real Industry UI Inside Frame */}
              <div className="brix-studio-frame__body">
                <div className="brix-studio-kpis">
                  <div className="brix-studio-kpi">
                    <span>Active Capacity</span>
                    <strong className="tabular">1.27 GW</strong>
                    <small>6 US Campuses</small>
                  </div>
                  <div className="brix-studio-kpi">
                    <span>OFCI Committed</span>
                    <strong className="tabular">$5.35B</strong>
                    <small>94.2% On-Schedule</small>
                  </div>
                  <div className="brix-studio-kpi">
                    <span>Brix Commissioning L1-L5</span>
                    <strong className="tabular">78.4%</strong>
                    <small>Hall 3-4 L3 Active</small>
                  </div>
                </div>

                <div className="brix-studio-section-label">CRITICAL PATH DECISIONS · TODAY</div>

                <div className="brix-studio-list">
                  <div className="brix-studio-row brix-studio-row--priority">
                    <div>
                      <div className="brix-studio-row__top">
                        <strong>OFCI-EL-0001 · 4000A MV Switchgear</strong>
                        <span className="brix-studio-tag brix-studio-tag--crit">+15d Slip</span>
                      </div>
                      <p>VoltaGrid Greenwood v14 log detected copper busbar delay impacting DFW 11.034 Hall 2 energization.</p>
                    </div>
                  </div>

                  <div className="brix-studio-row">
                    <div>
                      <div className="brix-studio-row__top">
                        <strong>OFCI-LC-0003 · BX-200 Liquid Cooling CDU</strong>
                        <span className="brix-studio-tag brix-studio-tag--ok">92% Ready</span>
                      </div>
                      <p>120 kW/rack cold aisle manifold pressure-tested · Ready for L3 Functional Performance Testing.</p>
                    </div>
                  </div>

                  <div className="brix-studio-row">
                    <div>
                      <div className="brix-studio-row__top">
                        <strong>PKG-204 · CryoCore Systems Award</strong>
                        <span className="brix-studio-tag brix-studio-tag--blue">$210k Under</span>
                      </div>
                      <p>Leveled across 4 OEM bids · 8 weeks faster lead time than alternate · RTA ready for signature.</p>
                    </div>
                  </div>
                </div>

                <div className="brix-studio-footer">
                  <span>Connected:</span>
                  <span className="brix-studio-conn">FieldCore</span>
                  <span className="brix-studio-conn">Chronos Schedule</span>
                  <span className="brix-studio-conn">ModelSync BIM</span>
                  <span className="brix-studio-conn">Brix Commissioning</span>
                  <span className="brix-studio-conn">LedgerFlow ERP</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Info Modal for Overview / Privacy and terms / FAQ */}
      {infoContent && (
        <div
          className="brix-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={infoContent.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveInfo(null);
          }}
        >
          <div className="brix-login-modal">
            <div className="brix-login-modal__head">
              <strong>{infoContent.title}</strong>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => setActiveInfo(null)} aria-label="Close">
                <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={2} />
              </button>
            </div>
            <p className="brix-login-modal__body">{infoContent.body}</p>
            <ul className="brix-login-modal__list">
              {infoContent.bullets.map((b) => (
                <li key={b}>
                  <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.2} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
