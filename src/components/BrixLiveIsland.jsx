/* Brix Platform · Cross-Device Dynamic Island & Live Activity Delivery Widget
 * Works on iOS PWA, Android, macOS & Windows · Live Countdown ETA · Native Push & App Badging
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  DeliveryTruck01Icon,
  Location01Icon,
  SparklesIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";
import { BRIX_SPRING } from "../utils/brixMotion.js";

const LIVE_ACTIVITIES = [
  {
    id: "convoy-1",
    kind: "delivery",
    badge: "DFW Gate A",
    title: "Barnhart Heavy Haul · 4000A Busway",
    subtitle: "Irving Staging Hub -> DFW 11.034 Gate A",
    etaSecInit: 862,
    progressInit: 72,
    otp: "482-910",
    targetPage: "last-mile",
    accent: "#00c875"
  },
  {
    id: "crane-2",
    kind: "crane",
    badge: "Hall 4 Lift",
    title: "60t Mobile Crane Exclusion Window",
    subtitle: "Wind 11 mph · OSHA Lift Clear · Rerouted Gate B",
    etaSecInit: 1540,
    progressInit: 48,
    otp: "LIFT-04",
    targetPage: "weather-cal",
    accent: "#296ef1"
  },
  {
    id: "switchgear-3",
    kind: "freight",
    badge: "IAD Convoy",
    title: "CryoCore BX-200 CDU Air-Ride Freight",
    subtitle: "Dulles Corridor -> IAD 08.112 Loading Dock 2",
    etaSecInit: 2180,
    progressInit: 34,
    otp: "915-204",
    targetPage: "material-passes",
    accent: "#fdab3d"
  }
];

function fmtCountdown(sec) {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}m ${String(s).padStart(2, "0")}s`;
}

export default function BrixLiveIsland({ onNavigate, onNotify }) {
  const [expanded, setExpanded] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [notifGranted, setNotifGranted] = useState(() => {
    try {
      return typeof Notification !== "undefined" && Notification.permission === "granted";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Sync live unread delivery count onto installed PWA / OS App Icon badge
  useEffect(() => {
    try {
      if (typeof navigator !== "undefined" && typeof navigator.setAppBadge === "function") {
        navigator.setAppBadge(LIVE_ACTIVITIES.length).catch(() => {});
      }
    } catch { }
  }, []);

  const current = LIVE_ACTIVITIES[activeIdx] || LIVE_ACTIVITIES[0];
  const remainingSec = Math.max(15, current.etaSecInit - elapsed);
  const liveProgress = Math.min(98, current.progressInit + Math.floor(elapsed / 25));

  async function enableNativeAlerts() {
    try {
      if (typeof Notification === "undefined") {
        onNotify?.("Live Activity banner active on this device");
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        setNotifGranted(true);
        new Notification(`Brix Live Activity · ${current.badge}`, {
          body: `${current.title} · Arriving in ${fmtCountdown(remainingSec)} (OTP ${current.otp})`,
          icon: "./icons/icon-192.png",
          badge: "./icons/icon-192.png"
        });
        onNotify?.("Native Live Delivery Notifications enabled");
      } else {
        onNotify?.("Enable browser notifications in device settings for Lock Screen alerts");
      }
    } catch {
      onNotify?.("Live Activity active inside Brix OS");
    }
  }

  if (hidden) {
    return (
      <button
        type="button"
        className="brix-island-restore"
        onClick={() => setHidden(false)}
        title="Show Live Activity Island"
        aria-label="Show Live Activity Island"
      >
        <span className="brix-island-dot" style={{ background: current.accent }} />
        <span className="tabular">{fmtCountdown(remainingSec)}</span>
      </button>
    );
  }

  return (
    <div className="brix-island-anchor" role="region" aria-label="Live Delivery Activity">
      <motion.div
        layout
        transition={BRIX_SPRING.snappy}
        className={`brix-island ${expanded ? "is-expanded" : ""}`}
      >
        {/* COMPACT DYNAMIC ISLAND PILL */}
        {!expanded && (
          <button
            type="button"
            className="brix-island__compact"
            onClick={() => setExpanded(true)}
            aria-expanded="false"
          >
            <span className="brix-island__icon" style={{ background: `${current.accent}26`, color: current.accent }}>
              <HugeiconsIcon icon={DeliveryTruck01Icon} size={14} />
            </span>
            <span className="brix-island__compact-title">{current.badge}</span>
            <span className="brix-island__mini-bar" aria-hidden="true">
              <span style={{ width: `${liveProgress}%`, background: current.accent }} />
            </span>
            <span className="brix-island__eta tabular" style={{ color: current.accent }}>
              {fmtCountdown(remainingSec)}
            </span>
          </button>
        )}

        {/* EXPANDED LIVE ACTIVITY CARD */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              className="brix-island__expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <div className="brix-island__exp-head">
                <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                  <span className="brix-island__icon brix-island__icon--lg" style={{ background: `${current.accent}24`, color: current.accent }}>
                    <HugeiconsIcon icon={DeliveryTruck01Icon} size={18} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 500, color: "#ffffff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {current.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.68)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {current.subtitle}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span className="brix-island__eta brix-island__eta--lg tabular" style={{ color: current.accent }}>
                    {fmtCountdown(remainingSec)}
                  </span>
                  <button
                    type="button"
                    className="brix-island__close"
                    onClick={() => setExpanded(false)}
                    aria-label="Collapse Live Activity"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={13} />
                  </button>
                </div>
              </div>

              {/* Animated Delivery Route Progress Track */}
              <div className="brix-island__route">
                <div className="brix-island__track">
                  <div className="brix-island__track-fill" style={{ width: `${liveProgress}%`, background: current.accent }} />
                  <span className="brix-island__truck-pin" style={{ left: `${liveProgress}%`, background: current.accent }}>
                    <HugeiconsIcon icon={DeliveryTruck01Icon} size={11} color="#000" />
                  </span>
                </div>
                <div className="brix-island__route-meta">
                  <span>In Transit · {liveProgress}%</span>
                  <span className="tabular">Gate OTP: {current.otp}</span>
                </div>
              </div>

              {/* Switch Between Live Activities */}
              <div className="brix-island__switcher">
                {LIVE_ACTIVITIES.map((act, idx) => (
                  <button
                    key={act.id}
                    type="button"
                    className={`brix-island__pill ${idx === activeIdx ? "is-active" : ""}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="brix-island-dot" style={{ background: act.accent }} />
                    <span>{act.badge}</span>
                  </button>
                ))}
              </div>

              {/* Quick Actions: Open Gate + Enable Native Push + Hide */}
              <div className="brix-island__actions">
                <button
                  type="button"
                  className="brix-island__cta brix-island__cta--primary"
                  onClick={() => {
                    setExpanded(false);
                    onNavigate?.(current.targetPage);
                  }}
                >
                  <HugeiconsIcon icon={Location01Icon} size={13} /> Track Gate
                </button>
                <button
                  type="button"
                  className="brix-island__cta"
                  onClick={enableNativeAlerts}
                >
                  <HugeiconsIcon icon={notifGranted ? Tick02Icon : SparklesIcon} size={13} />
                  {notifGranted ? "OS Alerts On" : "Enable Phone Alerts"}
                </button>
                <button
                  type="button"
                  className="brix-island__cta"
                  onClick={() => {
                    setExpanded(false);
                    setHidden(true);
                  }}
                >
                  Hide
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
