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
  SendIcon,
  Share01Icon,
  Tick02Icon,
  Video01Icon
} from "@hugeicons/core-free-icons";
import RealQrCode from "./RealQrCode.jsx";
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

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 className="brix-card__title">Brix Comms, Secure Transfer, Alerts &amp; Native Apps</h2>
            <p className="brix-card__sub">
              Real-time team Messenger, tracked link &amp; large-file Transfer, live incident Alerts, and installable iOS, Android, Brix Desktop, and Windows apps.
            </p>
          </div>
          <div className="brix-seg">
            {[
              { id: "messenger", label: "Messenger" },
              { id: "transfer", label: `Share & Transfer (${transfers.length})` },
              { id: "alerts", label: `Alerts (${unreadAlerts})` },
              { id: "apps", label: "iOS · Android · Mac · Win" }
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

        {/* ===================== 1. META MESSENGER-STYLE CHAT ===================== */}
        {tab === "messenger" && (
          <div className="brix-messenger-grid">
            {/* Left Thread List */}
            <aside className="brix-messenger-list">
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <input
                  type="search"
                  placeholder="Search Messenger..."
                  value={chatSearch}
                  onChange={(e) => setChatSearch(e.target.value)}
                  style={{ flex: 1, minHeight: 34, padding: "0 12px", borderRadius: 999, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
                />
                <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={() => setNewChatOpen((v) => !v)} aria-label="New chat">
                  <HugeiconsIcon icon={Add01Icon} size={14} />
                </button>
              </div>

              {newChatOpen && (
                <form
                  style={{ display: "flex", gap: 6 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newChatName.trim()) return;
                    const nt = {
                      id: `th-${Date.now()}`,
                      name: newChatName.trim(),
                      role: "Direct · Online",
                      online: true,
                      unread: 0,
                      muted: false,
                      messages: [{ id: `m-${Date.now()}`, from: newChatName.trim(), mine: false, time: "Now", text: "Connected on Brix Messenger. Ready for updates.", reactions: [] }]
                    };
                    setThreads((prev) => [nt, ...prev]);
                    setActiveThreadId(nt.id);
                    setNewChatName("");
                    setNewChatOpen(false);
                  }}
                >
                  <input
                    type="text"
                    placeholder="Person or group name..."
                    value={newChatName}
                    onChange={(e) => setNewChatName(e.target.value)}
                    style={{ flex: 1, minHeight: 32, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface)", color: "var(--brix-ink)", font: "inherit", fontSize: 12.5 }}
                  />
                  <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">Start</button>
                </form>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {threads
                  .filter((t) => t.name.toLowerCase().includes(chatSearch.trim().toLowerCase()))
                  .map((t) => {
                    const last = t.messages[t.messages.length - 1];
                    return (
                      <button
                        key={t.id}
                        type="button"
                        className={`brix-msgr-thread ${activeThread?.id === t.id ? "is-active" : ""}`}
                        onClick={() => {
                          setActiveThreadId(t.id);
                          setThreads((prev) => prev.map((x) => (x.id === t.id ? { ...x, unread: 0 } : x)));
                        }}
                      >
                        <span className="brix-msgr-av">
                          {t.name.slice(0, 2).toUpperCase()}
                          {t.online && <span className="brix-msgr-dot" />}
                        </span>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                            <strong style={{ fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.name}</strong>
                            {t.unread > 0 && <span className="brix-msgr-badge">{t.unread}</span>}
                          </div>
                          <div style={{ fontSize: 12, color: "var(--brix-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {last?.text}
                          </div>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </aside>

            {/* Center Chat Stage */}
            {activeThread && (
              <div className="brix-messenger-stage">
                <div className="brix-msgr-head">
                  <div>
                    <strong style={{ fontSize: 15 }}>{activeThread.name}</strong>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{activeThread.role}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => onNotify?.(`Started encrypted voice/video huddle with ${activeThread.name}`)}>
                      <HugeiconsIcon icon={Video01Icon} size={14} /> Huddle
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
                </div>

                <div className="brix-msgr-messages">
                  <AnimatePresence initial={false}>
                  {activeThread.messages.map((m) => (
                    <motion.div
                      key={m.id}
                      layout="position"
                      className={`brix-msgr-bubble-wrap ${m.mine ? "is-mine" : ""}`}
                      {...CHAT_BUBBLE_MOTION}
                    >
                      {!m.mine && <div style={{ fontSize: 11, color: "var(--brix-quiet)", marginBottom: 3 }}>{m.from} · {m.time}</div>}
                      <div className={`brix-msgr-bubble ${m.mine ? "is-mine" : ""}`}>
                        <div>{m.text}</div>
                        <div className="brix-msgr-react-bar">
                          {["👍", "🔥", "✅", "⚠️"].map((em) => (
                            <motion.button
                              key={em}
                              type="button"
                              whileHover={{ scale: 1.28, y: -2 }}
                              whileTap={{ scale: 0.9 }}
                              transition={BRIX_SPRING.snappy}
                              onClick={() => addReaction(m.id, em)}
                              aria-label={`React ${em}`}
                            >
                              {em}
                            </motion.button>
                          ))}
                        </div>
                      </div>
                      {(m.reactions?.length > 0 || m.seen) && (
                        <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 3, fontSize: 11, color: "var(--brix-quiet)" }}>
                          {m.reactions?.map((r) => (
                            <motion.span
                              key={r}
                              initial={{ scale: 0.5, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={BRIX_SPRING.snappy}
                              className="brix-msgr-react-pill"
                            >
                              {r}
                            </motion.span>
                          ))}
                          {m.mine && m.seen && <span>Seen · {m.time}</span>}
                        </div>
                      )}
                    </motion.div>
                  ))}
                  </AnimatePresence>
                  <AnimatePresence>
                  {typingThreadId === activeThread.id && (
                    <motion.div
                      key="msgr-typing"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={BRIX_SPRING.snappy}
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--brix-muted)", fontStyle: "italic" }}
                    >
                      <span>Typing</span>
                      <span className="brix-typing-dots" aria-hidden="true">
                        <span /><span /><span />
                      </span>
                    </motion.div>
                  )}
                  </AnimatePresence>
                  <div ref={msgEndRef} />
                </div>

                <form className="brix-msgr-composer" onSubmit={sendMessengerText}>
                  <input
                    type="text"
                    placeholder={`Message ${activeThread.name}...`}
                    value={msgDraft}
                    onChange={(e) => setMsgDraft(e.target.value)}
                  />
                  <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">
                    <HugeiconsIcon icon={SendIcon} size={14} /> Send
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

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
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 14 }}>{tr.title}</strong>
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
    </div>
  );
}
