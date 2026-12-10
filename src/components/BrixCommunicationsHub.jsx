/* Brix Platform · Real-Time Messenger, Secure Transfer (Tracked Links), Alerts Dashboard & Cross-Platform Install Hub
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BRIX_SPRING, CHAT_BUBBLE_MOTION } from "../utils/brixMotion.js";
import {
  Add01Icon,
  Alert02Icon,
  Cancel01Icon,
  Copy01Icon,
  File01Icon,
  Mic01Icon,
  SendIcon,
  Share01Icon,
  Tick02Icon,
  Video01Icon
} from "@hugeicons/core-free-icons";
import RealQrCode from "./RealQrCode.jsx";
import FileTypeLogo from "./FileTypeLogo.jsx";
import { BrixSwitch } from "./BrixPrimitives.jsx";

const COMMS_KEY = "brix_comms_hub_v1";

const INITIAL_THREADS = [
  {
    id: "th-1",
    name: "DFW 11.034 Core Team",
    role: "Group · 6 online",
    online: true,
    unread: 2,
    muted: false,
    messages: [
      { id: "m1", from: "M. Reyes", mine: false, time: "09:12", text: "VoltaGrid Greenwood just uploaded Log v14. Busbar sub-tier delay is +15d unless we stage at Irving Hub.", reactions: ["⚠️"] },
      { id: "m2", from: "D. Patel", mine: false, time: "09:15", text: "Hall 3-4 BX-200 liquid cooling manifolds passed pressure test at 150 PSI. Ready for L3.", reactions: ["✅", "🔥"] },
      { id: "m3", from: "Brian", mine: true, time: "09:18", text: "Approved Irving Hub staging. Send me the CryoCore PKG-204 RTA link via Transfer so I can sign.", seen: true, reactions: ["👍"] }
    ]
  },
  {
    id: "th-2",
    name: "M. Reyes · Procurement",
    role: "Lead Procurement · Active now",
    online: true,
    unread: 1,
    muted: false,
    messages: [
      { id: "m4", from: "M. Reyes", mine: false, time: "08:50", text: "PKG-204 bid leveling is locked. CryoCore leads at 94/100 ($210k under VoltaGrid and 8 weeks faster).", reactions: [] }
    ]
  },
  {
    id: "th-3",
    name: "Gate B Logistics & Security",
    role: "Field Ops · Active 3m ago",
    online: true,
    unread: 0,
    muted: false,
    messages: [
      { id: "m5", from: "Gate Security", mine: false, time: "08:30", text: "Carrier Barnhart Heavy Haul checked in at Gate A with QR Pass MP-2041 (OTP 482-910 verified).", reactions: ["✅"] }
    ]
  },
  {
    id: "th-4",
    name: "L. Chen · Ashburn IAD",
    role: "Power Systems Lead",
    online: false,
    unread: 0,
    muted: false,
    messages: [
      { id: "m6", from: "L. Chen", mine: false, time: "Yesterday", text: "345kV substation energization checklist is 94% signed in Brix Commissioning.", reactions: ["👍"] }
    ]
  }
];

const INITIAL_TRANSFERS = [
  {
    id: "tr-1",
    title: "PKG-204 CryoCore Switchgear RTA & Bid Matrix.pdf",
    size: "14.8 MB",
    expiry: "7 Days",
    passcode: true,
    ndaGate: true,
    allowDownload: true,
    active: true,
    views: 14,
    downloads: 4,
    avgTime: "3m 42s",
    lastViewer: "Executive Sponsor · Dallas, TX",
    url: "https://ragazabrian.github.io/Brix/?share=TR-204-RTA"
  },
  {
    id: "tr-2",
    title: "DFW-11034-Hall3-IFC4-Coordination-Pack.zip",
    size: "312.4 MB",
    expiry: "30 Days",
    passcode: false,
    ndaGate: true,
    allowDownload: true,
    active: true,
    views: 29,
    downloads: 11,
    avgTime: "6m 15s",
    lastViewer: "Structural EoR · Austin, TX",
    url: "https://ragazabrian.github.io/Brix/?share=TR-DFW-IFC4"
  }
];

const INITIAL_ALERTS = [
  { id: "al-1", sev: "critical", cat: "Schedule", title: "OFCI-EL-0001 MV Switchgear +15d Slip (VoltaGrid Log v14)", campus: "DFW 11.034", time: "4m ago", ack: false },
  { id: "al-2", sev: "warning", cat: "Logistics", title: "Gate B 10:00 CST Concrete Pour Overlaps 60t Crane Lift", campus: "DFW 11.034", time: "14m ago", ack: false },
  { id: "al-3", sev: "warning", cat: "Commercial", title: "VoltaGrid Clause 11.2 Warranty Exception Flagged (+18m risk)", campus: "IAD 08.112", time: "32m ago", ack: false },
  { id: "al-4", sev: "info", cat: "Commissioning", title: "BX-200 Cold Aisle CDU Pressure Test Passed (150 PSI)", campus: "DFW 11.034", time: "1h ago", ack: true },
  { id: "al-5", sev: "critical", cat: "Safety", title: "Crane Swing Radius Proximity Alert Cleared at Hall 4", campus: "CMH 05.019", time: "2h ago", ack: true }
];

export default function BrixCommunicationsHub({ onNotify }) {
  const saved = useMemo(() => {
    try {
      const raw = localStorage.getItem(COMMS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, []);

  const [tab, setTab] = useState("messenger"); // "messenger" | "transfer" | "alerts" | "apps"

  // Messenger state
  const [threads, setThreads] = useState(() => saved.threads || INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = useState(() => saved.threads?.[0]?.id || INITIAL_THREADS[0].id);
  const [chatSearch, setChatSearch] = useState("");
  const [msgDraft, setMsgDraft] = useState("");
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [newChatName, setNewChatName] = useState("");
  const [typingThreadId, setTypingThreadId] = useState("");
  const msgEndRef = useRef(null);

  // Full-Layout Thread Drawer & Live Huddle Call state
  const [openReplyMsgId, setOpenReplyMsgId] = useState(null);
  const [replyDraft, setReplyDraft] = useState("");
  const [huddleActive, setHuddleActive] = useState(false);
  const [huddleChannelName, setHuddleChannelName] = useState("");
  const [huddleMuted, setHuddleMuted] = useState(false);
  const [huddleCam, setHuddleCam] = useState(false);
  const [huddleScreen, setHuddleScreen] = useState(false);
  const [huddleSeconds, setHuddleSeconds] = useState(0);
  const [huddleSpeakerIdx, setHuddleSpeakerIdx] = useState(0);
  const [huddleBurst, setHuddleBurst] = useState("");

  useEffect(() => {
    if (!huddleActive) return undefined;
    const id = setInterval(() => {
      setHuddleSeconds((s) => s + 1);
      setHuddleSpeakerIdx((idx) => (idx + 1) % 3);
    }, 1000);
    return () => clearInterval(id);
  }, [huddleActive]);

  const formatHuddleTimer = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  function toggleHuddle(channelName) {
    if (huddleActive && huddleChannelName === channelName) {
      setHuddleActive(false);
      setHuddleSeconds(0);
      setHuddleCam(false);
      setHuddleScreen(false);
      onNotify?.(`Left Huddle in ${channelName}`);
    } else {
      setHuddleActive(true);
      setHuddleChannelName(channelName);
      setHuddleSeconds(0);
      setHuddleMuted(false);
      onNotify?.(`Joined live Huddle in ${channelName}`);
    }
  }

  function sendThreadReply(e) {
    e.preventDefault();
    const txt = replyDraft.trim();
    if (!txt || !openReplyMsgId || !activeThread) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === openReplyMsgId
                  ? {
                      ...m,
                      replies: [...(m.replies || []), { id: `rep-${Date.now()}`, from: "Brian Ragaza", time: now, text: txt }]
                    }
                  : m
              )
            }
          : t
      )
    );
    setReplyDraft("");
  }

  // Secure Transfer state (Brix Share + Brix Transfer style)
  const [transfers, setTransfers] = useState(() => saved.transfers || INITIAL_TRANSFERS);
  const [trTitle, setTrTitle] = useState("");
  const [trSize, setTrSize] = useState("42.0 MB");
  const [trExpiry, setTrExpiry] = useState("7 Days");
  const [trPasscode, setTrPasscode] = useState(true);
  const [trNda, setTrNda] = useState(true);
  const [trDownload, setTrDownload] = useState(true);
  const [selectedTransferId, setSelectedTransferId] = useState(() => saved.transfers?.[0]?.id || INITIAL_TRANSFERS[0].id);

  // Alerts & Notifications state
  const [alerts, setAlerts] = useState(() => saved.alerts || INITIAL_ALERTS);
  const [alertFilter, setAlertFilter] = useState("all");
  const [channels, setChannels] = useState({
    browserPush: true,
    mobilePush: true,
    smsCritical: true,
    emailDigest: false
  });
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(COMMS_KEY, JSON.stringify({ threads, transfers, alerts }));
    } catch { }
  }, [threads, transfers, alerts]);

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];
  const selectedTransfer = transfers.find((t) => t.id === selectedTransferId) || transfers[0];

  useEffect(() => {
    msgEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeThread?.messages?.length]);

  function sendMessengerText(e) {
    e.preventDefault();
    const text = msgDraft.trim();
    if (!text || !activeThread) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const newMsg = { id: `m-${Date.now()}`, from: "Brian", mine: true, time: now, text, seen: true, reactions: [] };
    const tid = activeThread.id;
    setThreads((prev) =>
      prev.map((t) => (t.id === tid ? { ...t, unread: 0, messages: [...t.messages, newMsg] } : t))
    );
    setMsgDraft("");
    setTypingThreadId(tid);
    setTimeout(() => {
      setTypingThreadId("");
      setThreads((prev) =>
        prev.map((t) =>
          t.id === tid
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    id: `m-r-${Date.now()}`,
                    from: t.name.split("·")[0].trim(),
                    mine: false,
                    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                    text: `Copy that, Brian. Logged "${text.slice(0, 48)}${text.length > 48 ? "..." : ""}" and synced with the campus board.`,
                    reactions: ["👍"]
                  }
                ]
              }
            : t
        )
      );
    }, 850);
  }

  function addReaction(msgId, emoji) {
    if (!activeThread) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === msgId
                  ? { ...m, reactions: m.reactions.includes(emoji) ? m.reactions.filter((x) => x !== emoji) : [...m.reactions, emoji] }
                  : m
              )
            }
          : t
      )
    );
  }

  function handleCreateTransfer(e) {
    e.preventDefault();
    const name = trTitle.trim() || "DFW-11034-Engineering-Package.zip";
    const code = `TR-${Math.floor(1000 + Math.random() * 8999)}`;
    const rec = {
      id: `tr-${Date.now()}`,
      title: name,
      size: trSize,
      expiry: trExpiry,
      passcode: trPasscode,
      ndaGate: trNda,
      allowDownload: trDownload,
      active: true,
      views: 1,
      downloads: 0,
      avgTime: "0m 48s",
      lastViewer: "Link Created · Ready to share",
      url: `https://ragazabrian.github.io/Brix/?share=${code}`
    };
    setTransfers((prev) => [rec, ...prev]);
    setSelectedTransferId(rec.id);
    setTrTitle("");
    onNotify?.(`Created tracked transfer link (${code})`);
  }

  async function triggerRealBrowserAlert() {
    if (typeof window === "undefined" || !("Notification" in window)) {
      onNotify?.("Alert dispatched across Brix in-app notification center");
      return;
    }
    try {
      const perm = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
      if (perm === "granted") {
        new Notification("Brix Critical Alert · DFW 11.034", {
          body: "OFCI-EL-0001 MV Switchgear (+15d slip) requires approval. Tap to open.",
          icon: "./brix-logo.svg"
        });
        onNotify?.("Sent live OS push notification!");
      } else {
        onNotify?.("OS notification blocked by browser; shown in Brix Alert Feed");
      }
    } catch {
      onNotify?.("Live alert broadcasted to connected channels");
    }
  }

  async function handlePwaInstall() {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
      onNotify?.("Launched native Brix OS app installation!");
    } else {
      onNotify?.("Use browser menu -> 'Add to Home Screen' (iOS/Android) or 'Install Brix OS' (Mac/Windows)");
    }
  }

  const unreadAlerts = alerts.filter((a) => !a.ack).length;
  const criticalAlerts = alerts.filter((a) => a.sev === "critical" && !a.ack).length;
  const visibleAlerts = alerts.filter((a) => alertFilter === "all" || a.sev === alertFilter);

  const openReplyParent = activeThread?.messages?.find((m) => m.id === openReplyMsgId) || null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div>
          <h2 className="brix-card__title" style={{ fontSize: 20 }}>Brix Channels, Huddles &amp; Transfers</h2>
          <p className="brix-card__sub">
            Full-layout team channels, live audio/video huddles, threaded discussions, tracked file transfers, and incident alerts.
          </p>
        </div>
        <div className="brix-seg">
          {[
            { id: "messenger", label: "Channels & Huddles" },
            { id: "transfer", label: `Share & Transfer (${transfers.length})` },
            { id: "alerts", label: `Alerts (${unreadAlerts})` },
            { id: "apps", label: "Mobile & Desktop" }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`brix-seg__btn ${tab === t.id ? "is-active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ===================== 1. FULL-LAYOUT CHANNELS, THREADS & LIVE HUDDLE CALL ===================== */}
      {tab === "messenger" && (
        <div className={`brix-channels-shell ${openReplyParent ? "has-thread-open" : ""}`}>
          {/* Left Channel & Direct Message Sidebar */}
          <aside className="brix-channels-sidebar">
            <div className="brix-channels-sidebar__top">
              <strong style={{ fontSize: 14 }}>Brix Ops HQ</strong>
              <button
                type="button"
                className="brix-hscroll-btn"
                style={{ width: 28, height: 28 }}
                onClick={() => setNewChatOpen((v) => !v)}
                aria-label="New channel or message"
                title="New channel or direct message"
              >
                <HugeiconsIcon icon={Add01Icon} size={14} />
              </button>
            </div>

            <div style={{ padding: "0 10px 8px" }}>
              <input
                type="search"
                placeholder="Jump to channel or DM..."
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
                style={{ width: "100%", minHeight: 32, padding: "0 10px", borderRadius: 10, border: "1px solid var(--brix-border)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
              />
            </div>

            {newChatOpen && (
              <form
                style={{ display: "flex", gap: 6, padding: "0 10px 8px" }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newChatName.trim()) return;
                  const nt = {
                    id: `th-${Date.now()}`,
                    name: newChatName.trim(),
                    role: "Channel · Active now",
                    online: true,
                    unread: 0,
                    muted: false,
                    messages: [{ id: `m-${Date.now()}`, from: "Brian Ragaza", mine: true, time: "Now", text: `Created channel #${newChatName.trim().toLowerCase().replace(/\s+/g, "-")}.`, reactions: [] }]
                  };
                  setThreads((prev) => [nt, ...prev]);
                  setActiveThreadId(nt.id);
                  setNewChatName("");
                  setNewChatOpen(false);
                }}
              >
                <input
                  type="text"
                  placeholder="channel-name..."
                  value={newChatName}
                  onChange={(e) => setNewChatName(e.target.value)}
                  style={{ flex: 1, minHeight: 30, padding: "0 9px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 12 }}
                />
                <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm" style={{ minHeight: 30, padding: "0 10px" }}>Add</button>
              </form>
            )}

            <div className="brix-channels-list">
              <div className="brix-channels-section-label">Channels</div>
              {threads
                .filter((t) => t.name.toLowerCase().includes(chatSearch.trim().toLowerCase()))
                .map((t, idx) => {
                  const isDm = idx >= 2;
                  const slug = t.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
                  return (
                    <React.Fragment key={t.id}>
                      {idx === 2 && <div className="brix-channels-section-label" style={{ marginTop: 12 }}>Direct Messages</div>}
                      <button
                        type="button"
                        className={`brix-channel-item ${activeThread?.id === t.id ? "is-active" : ""} ${t.unread > 0 ? "is-unread" : ""}`}
                        onClick={() => {
                          setActiveThreadId(t.id);
                          setOpenReplyMsgId(null);
                          setThreads((prev) => prev.map((x) => (x.id === t.id ? { ...x, unread: 0 } : x)));
                        }}
                      >
                        <span className="brix-channel-item__prefix">
                          {isDm ? (
                            <span className={`brix-presence-dot ${t.online ? "is-online" : ""}`} />
                          ) : (
                            "#"
                          )}
                        </span>
                        <span className="brix-channel-item__name">{isDm ? t.name : slug}</span>
                        {t.unread > 0 && <span className="brix-channel-item__badge tabular">{t.unread}</span>}
                      </button>
                    </React.Fragment>
                  );
                })}
            </div>

            {/* Docked Bottom Live Huddle Mini-Bar */}
            <div className="brix-huddle-dock">
              {huddleActive ? (
                <div className="brix-huddle-dock__live">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                      <span className="brix-presence-dot is-online" />
                      <strong>Huddle Live</strong>
                    </span>
                    <span className="tabular" style={{ fontSize: 11.5, opacity: 0.85 }}>{formatHuddleTimer(huddleSeconds)}</span>
                  </div>
                  <div style={{ fontSize: 11.5, opacity: 0.8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {huddleChannelName}
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                    <button type="button" className="brix-huddle-mini-btn" onClick={() => setHuddleMuted((m) => !m)}>
                      {huddleMuted ? "Unmute" : "Mute"}
                    </button>
                    <button type="button" className="brix-huddle-mini-btn is-leave" onClick={() => toggleHuddle(huddleChannelName)}>
                      Leave
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  className="brix-huddle-dock__idle"
                  onClick={() => toggleHuddle(activeThread?.name || "DFW 11.034 Core Team")}
                >
                  <HugeiconsIcon icon={Video01Icon} size={15} />
                  <span>Start Huddle</span>
                </button>
              )}
            </div>
          </aside>

          {/* Center Full-Height Channel Message Stream */}
          {activeThread && (
            <div className="brix-channels-main">
              <header className="brix-channels-header">
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 15.5 }}># {activeThread.name}</strong>
                    <span className="brix-prov">{activeThread.role}</span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    type="button"
                    className={`brix-btn brix-btn--sm ${huddleActive ? "brix-btn--primary" : "brix-btn--ghost"}`}
                    onClick={() => toggleHuddle(activeThread.name)}
                  >
                    <HugeiconsIcon icon={Video01Icon} size={14} />
                    <span>{huddleActive ? `Huddle · ${formatHuddleTimer(huddleSeconds)}` : "Huddle"}</span>
                  </button>
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => {
                      setThreads((prev) => prev.map((x) => (x.id === activeThread.id ? { ...x, muted: !x.muted } : x)));
                      onNotify?.(`${activeThread.muted ? "Unmuted" : "Muted"} ${activeThread.name}`);
                    }}
                  >
                    {activeThread.muted ? "Unmute" : "Mute"}
                  </button>
                </div>
              </header>

              {/* Live Interactive Huddle Call Stage */}
              <AnimatePresence>
              {huddleActive && (
                <motion.div
                  key="brix-huddle-stage"
                  className="brix-huddle-stage"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={BRIX_SPRING.gentle}
                >
                  <div className="brix-huddle-stage__head">
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span className="brix-presence-dot is-online" />
                      <strong style={{ fontSize: 13 }}>Huddle · {huddleChannelName}</strong>
                      <span className="tabular" style={{ fontSize: 12, opacity: 0.78 }}>{formatHuddleTimer(huddleSeconds)}</span>
                      {huddleBurst && (
                        <motion.span initial={{ scale: 0.5, y: 6 }} animate={{ scale: 1.25, y: 0 }} style={{ fontSize: 16 }}>
                          {huddleBurst}
                        </motion.span>
                      )}
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {["👍", "🔥", "🎉"].map((em) => (
                        <button
                          key={em}
                          type="button"
                          className="brix-huddle-ctrl"
                          onClick={() => {
                            setHuddleBurst(em);
                            setTimeout(() => setHuddleBurst(""), 1600);
                          }}
                          aria-label={`Send ${em} in huddle`}
                        >
                          {em}
                        </button>
                      ))}
                      <button type="button" className={`brix-huddle-ctrl ${huddleMuted ? "is-off" : ""}`} onClick={() => setHuddleMuted((m) => !m)}>
                        <HugeiconsIcon icon={Mic01Icon} size={13} /> {huddleMuted ? "Muted" : "Mic On"}
                      </button>
                      <button type="button" className={`brix-huddle-ctrl ${huddleCam ? "is-on" : ""}`} onClick={() => setHuddleCam((c) => !c)}>
                        <HugeiconsIcon icon={Video01Icon} size={13} /> {huddleCam ? "Cam On" : "Cam Off"}
                      </button>
                      <button type="button" className={`brix-huddle-ctrl ${huddleScreen ? "is-on" : ""}`} onClick={() => { setHuddleScreen((s) => !s); onNotify?.(`${!huddleScreen ? "Sharing" : "Stopped sharing"} Brix 3D Twin screen in Huddle`); }}>
                        {huddleScreen ? "Sharing Screen" : "Share Screen"}
                      </button>
                      <button type="button" className="brix-huddle-ctrl is-leave" onClick={() => toggleHuddle(huddleChannelName)}>
                        Leave
                      </button>
                    </div>
                  </div>
                  <div className="brix-huddle-participants">
                    {[
                      { name: "Brian Ragaza (You)", init: "BR", img: "./profile-brian.jpg", muted: huddleMuted },
                      { name: "M. Reyes · Procurement", init: "MR", muted: false },
                      { name: "D. Patel · Mechanical", init: "DP", muted: false }
                    ].map((p, idx) => (
                      <div key={p.name} className={`brix-huddle-tile ${huddleSpeakerIdx === idx && !p.muted ? "is-speaking" : ""}`}>
                        {p.img ? (
                          <img src={p.img} alt={p.name} className="brix-huddle-tile__av" />
                        ) : (
                          <span className="brix-huddle-tile__init">{p.init}</span>
                        )}
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                          <div style={{ fontSize: 11, opacity: 0.72 }}>
                            {p.muted ? "Muted" : huddleSpeakerIdx === idx ? "Speaking..." : "Listening"}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
              </AnimatePresence>

              {/* Full-Width Stacked Channel Messages (Zero Card/Bubble Clutter) */}
              <div className="brix-channels-stream">
                <AnimatePresence initial={false}>
                {activeThread.messages.map((m) => (
                  <motion.div
                    key={m.id}
                    layout="position"
                    className="brix-channel-msg"
                    {...CHAT_BUBBLE_MOTION}
                  >
                    {m.mine ? (
                      <img src="./profile-brian.jpg" alt={m.from} className="brix-channel-msg__av" />
                    ) : (
                      <span className="brix-channel-msg__av brix-channel-msg__av--init">
                        {m.from.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    <div className="brix-channel-msg__body">
                      <div className="brix-channel-msg__meta">
                        <strong style={{ fontSize: 13.5 }}>{m.from}</strong>
                        <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{m.time}</span>
                        {m.mine && m.seen && <span style={{ fontSize: 11, color: "var(--brix-accent)" }}>Seen</span>}
                      </div>
                      <div className="brix-channel-msg__text">{m.text}</div>

                      <div className="brix-channel-msg__foot">
                        {m.reactions?.map((r) => (
                          <button key={r} type="button" className="brix-msgr-react-pill" onClick={() => addReaction(m.id, r)}>
                            {r} 1
                          </button>
                        ))}
                        {(m.replies?.length || 0) > 0 && (
                          <button
                            type="button"
                            className="brix-thread-link"
                            onClick={() => setOpenReplyMsgId(m.id)}
                          >
                            {m.replies.length} {m.replies.length === 1 ? "reply" : "replies"} →
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Hover Action Toolbar */}
                    <div className="brix-channel-msg__actions">
                      {["👍", "🔥", "✅"].map((em) => (
                        <button key={em} type="button" onClick={() => addReaction(m.id, em)} aria-label={`React ${em}`}>{em}</button>
                      ))}
                      <button type="button" onClick={() => setOpenReplyMsgId(m.id)} title="Reply in thread">
                        Thread
                      </button>
                    </div>
                  </motion.div>
                ))}
                </AnimatePresence>

                <AnimatePresence>
                {typingThreadId === activeThread.id && (
                  <motion.div
                    key="msgr-typing"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 16px", fontSize: 12, color: "var(--brix-muted)" }}
                  >
                    <span>Someone is typing</span>
                    <span className="brix-typing-dots" aria-hidden="true"><span /><span /><span /></span>
                  </motion.div>
                )}
                </AnimatePresence>
                <div ref={msgEndRef} />
              </div>

              {/* Full-Width Docked Channel Composer */}
              <form className="brix-channels-composer" onSubmit={sendMessengerText}>
                <input
                  type="text"
                  placeholder={`Message #${activeThread.name}...`}
                  value={msgDraft}
                  onChange={(e) => setMsgDraft(e.target.value)}
                />
                <div className="brix-channels-composer__bar">
                  <div style={{ display: "flex", gap: 6 }}>
                    <button type="button" className="brix-agents-tool-btn" onClick={() => setMsgDraft((d) => `${d} @M.Reyes `)} title="Mention teammate">@</button>
                    <button type="button" className="brix-agents-tool-btn" onClick={() => toggleHuddle(activeThread.name)} title="Start Huddle">
                      <HugeiconsIcon icon={Video01Icon} size={14} />
                    </button>
                  </div>
                  <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">
                    <HugeiconsIcon icon={SendIcon} size={13} /> Send
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Right Thread Replies Drawer */}
          <AnimatePresence>
          {openReplyParent && (
            <motion.aside
              key="brix-thread-drawer"
              className="brix-thread-pane"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={BRIX_SPRING.drawer}
            >
              <div className="brix-channels-header">
                <strong style={{ fontSize: 14 }}>Thread</strong>
                <button type="button" className="brix-hscroll-btn" style={{ width: 28, height: 28 }} onClick={() => setOpenReplyMsgId(null)} aria-label="Close thread">
                  <HugeiconsIcon icon={Cancel01Icon} size={14} />
                </button>
              </div>
              <div className="brix-thread-pane__body">
                <div className="brix-channel-msg" style={{ padding: "8px 0", borderBottom: "1px solid var(--brix-border)" }}>
                  <span className="brix-channel-msg__av brix-channel-msg__av--init">{openReplyParent.from.slice(0, 2).toUpperCase()}</span>
                  <div className="brix-channel-msg__body">
                    <div className="brix-channel-msg__meta">
                      <strong style={{ fontSize: 13 }}>{openReplyParent.from}</strong>
                      <span className="tabular" style={{ fontSize: 11, color: "var(--brix-quiet)" }}>{openReplyParent.time}</span>
                    </div>
                    <div className="brix-channel-msg__text">{openReplyParent.text}</div>
                  </div>
                </div>
                {(openReplyParent.replies || []).map((rep) => (
                  <div key={rep.id} className="brix-channel-msg" style={{ padding: "8px 0" }}>
                    <img src="./profile-brian.jpg" alt={rep.from} className="brix-channel-msg__av" />
                    <div className="brix-channel-msg__body">
                      <div className="brix-channel-msg__meta">
                        <strong style={{ fontSize: 13 }}>{rep.from}</strong>
                        <span className="tabular" style={{ fontSize: 11, color: "var(--brix-quiet)" }}>{rep.time}</span>
                      </div>
                      <div className="brix-channel-msg__text">{rep.text}</div>
                    </div>
                  </div>
                ))}
              </div>
              <form className="brix-channels-composer" style={{ margin: 10 }} onSubmit={sendThreadReply}>
                <input
                  type="text"
                  placeholder="Reply in thread..."
                  value={replyDraft}
                  onChange={(e) => setReplyDraft(e.target.value)}
                />
                <div className="brix-channels-composer__bar">
                  <span style={{ fontSize: 11, color: "var(--brix-quiet)" }}>Also notify channel</span>
                  <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Reply</button>
                </div>
              </form>
            </motion.aside>
          )}
          </AnimatePresence>
        </div>
      )}

      {/* Remaining Comms Tabs inside clean surface */}
      {tab !== "messenger" && (
      <section className="brix-card">

        {/* ===================== 2. SECURE SHARE & TRANSFER (DOCSEND + WETRANSFER) ===================== */}
        {tab === "transfer" && (
          <div className="brix-grid-2" style={{ alignItems: "start" }}>
            <form className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 12, padding: 16 }} onSubmit={handleCreateTransfer}>
              <strong style={{ fontSize: 16 }}>Create Tracked Share &amp; Large File Transfer</strong>
              <input
                type="text"
                placeholder="Package or document name (e.g. Hall-4-IFC-Rev15.zip)"
                value={trTitle}
                onChange={(e) => setTrTitle(e.target.value)}
                style={{ minHeight: 38, padding: "0 12px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 13.5 }}
              />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                <label className="brix-btn brix-btn--ghost brix-btn--sm" style={{ cursor: "pointer" }}>
                  <HugeiconsIcon icon={File01Icon} size={14} /> Attach File (Up to 20 GB)
                  <input
                    type="file"
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        setTrTitle(f.name);
                        setTrSize(f.size > 1024 * 1024 ? `${(f.size / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB`);
                      }
                    }}
                  />
                </label>
                <select
                  className="brix-project-select"
                  value={trExpiry}
                  onChange={(e) => setTrExpiry(e.target.value)}
                  style={{ minHeight: 36, paddingLeft: 10, paddingRight: 28, fontSize: 13 }}
                >
                  <option value="24 Hours">Expires: 24 Hours</option>
                  <option value="7 Days">Expires: 7 Days</option>
                  <option value="30 Days">Expires: 30 Days</option>
                </select>
              </div>
              <BrixSwitch label="Passcode Protection" description="Require 6-digit access code before viewing" checked={trPasscode} onChange={setTrPasscode} />
              <BrixSwitch label="NDA & Watermark Gate" description="Stamp viewer email & timestamp on every page" checked={trNda} onChange={setTrNda} />
              <BrixSwitch label="Allow File Download" description="Disable for view-only executive data rooms" checked={trDownload} onChange={setTrDownload} />
              <button type="submit" className="brix-btn brix-btn--primary">
                <HugeiconsIcon icon={Share01Icon} size={15} /> Generate Tracked Link &amp; QR
              </button>
            </form>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {transfers.map((tr) => (
                <div
                  key={tr.id}
                  className={`brix-inner-row ${selectedTransfer?.id === tr.id ? "is-selected-row" : ""}`}
                  style={{ flexDirection: "column", alignItems: "stretch", gap: 10, padding: 14, cursor: "pointer" }}
                  onClick={() => setSelectedTransferId(tr.id)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                      <FileTypeLogo filename={tr.title} size={36} />
                      <strong style={{ fontSize: 14, wordBreak: "break-word" }}>{tr.title}</strong>
                    </div>
                    <span className={`brix-prov ${tr.active ? "brix-prov--confirmed" : ""}`}>{tr.active ? `Active · ${tr.expiry}` : "Revoked"}</span>
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
                    <div style={{ fontSize: 12.5, color: "var(--brix-muted)", display: "flex", flexDirection: "column", gap: 3 }}>
                      <span>{tr.size} · {tr.views} views · {tr.downloads} downloads · Avg read {tr.avgTime}</span>
                      <span>Last viewer: {tr.lastViewer}</span>
                      <span>{tr.passcode ? "🔒 Passcode" : "Open"} · {tr.ndaGate ? "Watermark ON" : "No Watermark"}</span>
                    </div>
                    <RealQrCode value={tr.url} size={76} label={`Transfer ${tr.title}`} />
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        try { navigator.clipboard?.writeText(tr.url); } catch { }
                        onNotify?.(`Copied tracked link: ${tr.url}`);
                      }}
                    >
                      <HugeiconsIcon icon={Copy01Icon} size={13} /> Copy Link
                    </button>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setTransfers((prev) => prev.map((x) => (x.id === tr.id ? { ...x, active: !x.active } : x)));
                      }}
                    >
                      {tr.active ? "Revoke Link" : "Re-Enable"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================== 3. REAL-TIME ALERTS & NOTIFICATIONS DASHBOARD ===================== */}
        {tab === "alerts" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="brix-grid-3">
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
                <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>Active Critical Alerts</span>
                <strong className="tabular" style={{ fontSize: 28, color: criticalAlerts > 0 ? "#ef4444" : "#22c55e" }}>{criticalAlerts}</strong>
              </div>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
                <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>Unacknowledged Feed</span>
                <strong className="tabular" style={{ fontSize: 28 }}>{unreadAlerts}</strong>
              </div>
              <div className="brix-inner-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: 6 }}>
                <span style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>Live OS Push Test</span>
                <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={triggerRealBrowserAlert}>
                  <HugeiconsIcon icon={Alert02Icon} size={14} /> Send Test Push Alert
                </button>
              </div>
            </div>

            <div className="brix-grid-2" style={{ alignItems: "start" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div className="brix-seg">
                  {["all", "critical", "warning", "info"].map((sev) => (
                    <button key={sev} type="button" className={`brix-seg__btn ${alertFilter === sev ? "is-active" : ""}`} onClick={() => setAlertFilter(sev)}>
                      {sev[0].toUpperCase() + sev.slice(1)}
                    </button>
                  ))}
                </div>
                {visibleAlerts.map((al) => (
                  <div key={al.id} className="brix-inner-row" style={{ padding: "12px 14px", opacity: al.ack ? 0.65 : 1 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                        <span className={`brix-status brix-status--${al.sev === "critical" ? "critical" : al.sev === "warning" ? "at-risk" : "on-track"}`}>
                          {al.sev}
                        </span>
                        <span className="brix-prov">{al.campus} · {al.cat}</span>
                        <span style={{ fontSize: 11.5, color: "var(--brix-quiet)" }}>{al.time}</span>
                      </div>
                      <strong style={{ display: "block", fontSize: 13.5, marginTop: 4 }}>{al.title}</strong>
                    </div>
                    <button
                      type="button"
                      className="brix-btn brix-btn--ghost brix-btn--sm"
                      onClick={() => {
                        setAlerts((prev) => prev.map((x) => (x.id === al.id ? { ...x, ack: !x.ack } : x)));
                        onNotify?.(`${al.ack ? "Reopened" : "Acknowledged"} alert`);
                      }}
                    >
                      {al.ack ? "Reopen" : "Ack"}
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <strong style={{ fontSize: 14 }}>Notification Routing Channels</strong>
                <BrixSwitch label="Desktop & Browser Push" description="Instant Brix Desktop / Windows native banner notifications" checked={channels.browserPush} onChange={(v) => setChannels((p) => ({ ...p, browserPush: v }))} />
                <BrixSwitch label="iOS & Android Mobile Push" description="Real-time lock-screen alerts for Gate B & critical float" checked={channels.mobilePush} onChange={(v) => setChannels((p) => ({ ...p, mobilePush: v }))} />
                <BrixSwitch label="SMS Critical Escalation" description="Auto-page Project Directors on >10d OEM slip" checked={channels.smsCritical} onChange={(v) => setChannels((p) => ({ ...p, smsCritical: v }))} />
                <BrixSwitch label="Daily 07:00 Executive Digest" description="Morning briefing email across all 6 campuses" checked={channels.emailDigest} onChange={(v) => setChannels((p) => ({ ...p, emailDigest: v }))} />
              </div>
            </div>
          </div>
        )}

        {/* ===================== 4. NATIVE iOS, ANDROID, Brix Desktop & WINDOWS INSTALL HUB ===================== */}
        {tab === "apps" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="brix-inner-row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 14, padding: 18 }}>
              <div style={{ flex: "1 1 280px" }}>
                <strong style={{ fontSize: 18 }}>Install Brix OS on iPhone, Android, Mac &amp; Windows</strong>
                <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "var(--brix-muted)", lineHeight: 1.5 }}>
                  Brix ships with a standalone Progressive Web App manifest (`manifest.json`) for zero-friction native installation, offline caching, and push notifications across mobile and desktop.
                </p>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                <RealQrCode value="https://ragazabrian.github.io/Brix/" size={88} label="Scan to install Brix on Mobile" />
                <button type="button" className="brix-btn brix-btn--primary" onClick={handlePwaInstall}>
                  Install App Now
                </button>
              </div>
            </div>

            <div className="brix-grid-2">
              {[
                { os: "iOS (iPhone & iPad)", ver: "iOS 17+ · Standalone App", steps: "Scan the QR code in Safari -> tap Share -> 'Add to Home Screen' for full-screen native app with Face ID session & haptic UI." },
                { os: "Android (Phone & Tablet)", ver: "Android 12+ · Chrome TWA / PWA", steps: "Scan the QR code in Chrome -> tap 'Install App' to add Brix OS to your app drawer with push notifications." },
                { os: "Brix Desktop (Brix Studio Silicon & Intel)", ver: "Brix Desktop Sonoma / Sequoia", steps: "Click 'Install App Now' in Chrome/Edge or Safari -> File -> 'Add to Dock' for a dedicated Brix Desktop Dock app with ⌘K support." },
                { os: "Windows 11 / 10 Desktop", ver: "x64 & ARM64 Desktop App", steps: "Click 'Install App Now' in Edge or Chrome to pin Brix OS directly to your Windows Taskbar and Start Menu." }
              ].map((p) => (
                <article key={p.os} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8, padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 15 }}>{p.os}</strong>
                    <span className="brix-prov brix-prov--confirmed">{p.ver}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: "var(--brix-muted)", lineHeight: 1.5 }}>{p.steps}</p>
                  <div>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={handlePwaInstall}>
                      <HugeiconsIcon icon={Tick02Icon} size={13} /> Install for {p.os.split(" ")[0]}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
      )}
    </div>
  );
}
