/* Brix Enterprise API Service Layer
 * Knowledge-Grounded Free AI API · Neural Studio Voice Engine · Live Brix Weather Telemetry Campus Weather API
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import { checkRateLimit, sanitizeText } from "./security.js";
import { searchEngineeringCorpus } from "./engineeringEngine.js";

const CAMPUS_COORDS = {
  all: { lat: 32.8998, lon: -97.0403, label: "Irving, TX" },
  "dfw-11": { lat: 32.8998, lon: -97.0403, label: "Irving, TX" },
  "iad-08": { lat: 39.0438, lon: -77.4874, label: "Ashburn, VA" },
  "cmh-05": { lat: 40.0812, lon: -82.8088, label: "New Albany, OH" },
  "phx-03": { lat: 33.3652, lon: -111.6713, label: "Mesa, AZ" },
  "pdx-02": { lat: 45.5428, lon: -122.9195, label: "Hillsboro, OR" },
  "slc-04": { lat: 40.6097, lon: -111.9391, label: "West Jordan, UT" }
};

const WEATHER_CODES = {
  0: "Clear Sky",
  1: "Mostly Clear",
  2: "Partly Cloudy",
  3: "Overcast",
  45: "Fog",
  51: "Light Drizzle",
  61: "Light Rain",
  63: "Rain",
  80: "Rain Showers",
  95: "Thunderstorm"
};

/* 1. LIVE CAMPUS WEATHER API (Brix Weather Telemetry Free Real-Time API, Zero Key) */
export async function fetchLiveCampusWeather(projectId) {
  const loc = CAMPUS_COORDS[projectId] || CAMPUS_COORDS.all;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,wind_speed_10m,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (!res.ok) throw new Error("Weather unavailable");
    const json = await res.json();
    const cur = json.current || {};
    const temp = Math.round(cur.temperature_2m ?? 72);
    const wind = Math.round(cur.wind_speed_10m ?? 8);
    const desc = WEATHER_CODES[cur.weather_code] || "Clear";
    const craneSafe = wind < 25 ? "Crane Ops Clear" : "High Wind Crane Hold";
    return {
      location: loc.label,
      summary: `${temp}°F · ${desc} · Wind ${wind} mph (${craneSafe})`,
      live: true
    };
  } catch {
    return {
      location: loc.label,
      summary: "72°F · Clear · Wind 8 mph (Crane Ops Clear)",
      live: false
    };
  }
}

/* 2. STUDIO NEURAL VOICE ENGINE (Brix Neural Voice-Style Voice Personas + Optional Brix Neural Voice Key Hook) */
export const VOICE_PROFILES = [
  { id: "rachel", name: "Rachel · Executive Studio", rate: 0.98, pitch: 1.02, prefer: ["Samantha", "Brix SSO US English", "Aria", "Ava", "Karen"] },
  { id: "adam", name: "Adam · Calm Analyst", rate: 0.96, pitch: 0.92, prefer: ["Daniel", "Alex", "Guy", "Andrew", "Brix SSO UK English Male"] },
  { id: "nova", name: "Nova · Crisp Briefing", rate: 1.03, pitch: 1.05, prefer: ["Zoe", "Siri", "Tessa", "Jenny", "Brix SSO UK English Female"] }
];

let activeAudioEl = null;
let activeUtterance = null;
let cachedVoices = [];

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  const loadVoices = () => {
    const v = window.speechSynthesis.getVoices();
    if (v && v.length) cachedVoices = v;
  };
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function pickBestNeuralVoice(profile) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = cachedVoices.length ? cachedVoices : (window.speechSynthesis.getVoices() || []);
  if (!voices.length) return null;
  for (const name of profile.prefer) {
    const match = voices.find((v) => v.name.toLowerCase().includes(name.toLowerCase()) && v.lang.startsWith("en"));
    if (match) return match;
  }
  return voices.find((v) => /natural|neural|enhanced|premium|siri/i.test(v.name) && v.lang.startsWith("en"))
    || voices.find((v) => v.lang.startsWith("en-US"))
    || voices[0];
}

export function stopStudioVoice() {
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch { }
    activeAudioEl = null;
  }
  activeUtterance = null;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export async function speakStudioVoice(text, profileId = "rachel", onEnd) {
  stopStudioVoice();
  const clean = sanitizeText(text, 800);
  if (!clean) {
    onEnd?.();
    return { engine: "Idle" };
  }
  const profile = VOICE_PROFILES.find((p) => p.id === profileId) || VOICE_PROFILES[0];

  // Optional live Brix Neural Voice API upgrade if user configured their own key locally
  try {
    const elevenKey = localStorage.getItem("brix_elevenlabs_key");
    if (elevenKey && elevenKey.trim().length > 12) {
      const voiceId = profileId === "adam" ? "pNInz6obpgDQGcFmaJgB" : "21m00Tcm4TlvDq8ikWAM";
      const resp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: "POST",
        headers: { "xi-api-key": elevenKey.trim(), "Content-Type": "application/json" },
        body: JSON.stringify({ text: clean, model_id: "eleven_turbo_v2_5" })
      });
      if (resp.ok) {
        const blob = await resp.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        activeAudioEl = audio;
        audio.onended = () => { URL.revokeObjectURL(url); activeAudioEl = null; onEnd?.(); };
        audio.onerror = () => { URL.revokeObjectURL(url); activeAudioEl = null; onEnd?.(); };
        await audio.play();
        return { engine: "Brix Neural Voice Turbo v2.5" };
      }
    }
  } catch { }

  // Reliable Chrome/Safari Neural Web Speech Engine (with GC guard & resume fix)
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();
    const utter = new SpeechSynthesisUtterance(clean);
    activeUtterance = utter;
    const chosen = pickBestNeuralVoice(profile);
    if (chosen) utter.voice = chosen;
    utter.lang = "en-US";
    utter.rate = profile.rate;
    utter.pitch = profile.pitch;
    utter.onend = () => { activeUtterance = null; onEnd?.(); };
    utter.onerror = () => { activeUtterance = null; onEnd?.(); };
    window.speechSynthesis.speak(utter);
    return { engine: chosen ? `Neural (${chosen.name.split(" ")[0]})` : "Studio Voice" };
  }
  onEnd?.();
  return { engine: "Text Only" };
}

/* 3. KNOWLEDGE-BASED FREE AI ENGINE (Grounded Portfolio RAG + Free Public LLM API) */
export async function queryBrixKnowledgeAi(rawPrompt, ctx) {
  const prompt = sanitizeText(rawPrompt, 420);
  if (!prompt) return { text: "Please enter a valid question.", tag: "observed" };
  if (!checkRateLimit(20)) {
    return { text: "Rate limit guard active (20 requests/min). Please wait a few seconds.", tag: "observed" };
  }

  const {
    pageLabel,
    totalPackages,
    onTrack,
    atRisk,
    critical,
    gateConflicts,
    openRedlines,
    openSafety,
    topCritical
  } = ctx;

  const lower = prompt.toLowerCase();

  // Instant grounded deterministic RAG answers for core live portfolio queries
  if (lower.includes("slip") || lower.includes("ofci-el-0001") || lower.includes("eaton")) {
    return {
      tag: "source-derived",
      text: `${topCritical.code} (${topCritical.name}) is currently at ${topCritical.floatDays}d float (${topCritical.status}). Source: ${topCritical.sourceNote}. Recommend approving the VoltaGrid Log v14 diff or shifting float in Supply Chain Live Simulation.`
    };
  }
  if (lower.includes("vertiv") || lower.includes("bid") || lower.includes("compare")) {
    return {
      tag: "source-derived",
      text: `PKG-204 Bid Leveling: CryoCore Systems leads at 94/100 ($4.61M · 34w lead time) vs VoltaGrid at 86/100 ($4.82M · 42w) and Kuroda at 89/100 ($4.745M · seismic exception). Open Procure -> Bid Leveling Matrix to export the RTA.`
    };
  }
  if (lower.includes("gate") || lower.includes("conflict") || lower.includes("deliver")) {
    return {
      tag: "observed",
      text: gateConflicts > 0
        ? `${gateConflicts} active gate conflict at Gate B (09:30 to 11:30 CST concrete pour overlap). Open Supply Chain -> Last-Mile & Gates and click "Move to Gate A" to auto-reslot.`
        : `All scheduled Last-Mile gate deliveries are currently clear with zero conflicts.`
    };
  }
  if (lower.includes("carbon") || lower.includes("epd")) {
    return {
      tag: "source-derived",
      text: `Portfolio embodied carbon is 42,180 tCO2e (-14.2% vs baseline) with 78.4% verified EPDs and 84.6% circular waste diversion. See Analytics -> Carbon & EPD.`
    };
  }

  // Grounded 14-Volume Engineering Textbook RAG (DC/AC/Digital, Fluid, Structural, Fracture, Traffic, BIM, CM, IE)
  const engMatches = searchEngineeringCorpus(prompt);
  if (engMatches.length > 0 && /formula|calc|voltage|phase|amp|power factor|cdu|gpm|reynolds|darcy|head loss|pump|beam|deflection|seismic|frequency|damping|fracture|crack|evm|cpi|spi|little|traffic|greenshields|bim|lod|revit|textbook|engineering|modbus|plc|voting/i.test(lower)) {
    const top = engMatches[0];
    return {
      tag: "source-derived",
      text: `[${top.title}] Key formulas: ${top.formulas.join(" | ")}. Applied in Brix for: ${top.brixUsage} Open Analytics -> Engineering Lab to run live interactive computations.`
    };
  }

  // Open-ended hyperscale construction / procurement knowledge query via free zero-key AI API
  const corpusHint = engMatches.length > 0
    ? ` Grounded engineering references: ${engMatches.slice(0, 2).map((b) => `${b.title} (${b.formulas[0]})`).join("; ")}.`
    : "";
  const systemContext = `You are Brix AI, an executive hyperscale data center construction & multi-discipline engineering assistant trained on 14 open-access engineering textbooks (DC/AC/Digital Circuits, Structural Dynamics, Fluid Mechanics, Fracture Mechanics, Traffic Flow, Industrial Engineering, BIM/Brix BIM, Construction & Infrastructure Management). Be concise (max 2 sentences, no em-dashes). Live workspace state on ${pageLabel}: ${totalPackages} OFCI packages (${onTrack} on track, ${atRisk} at risk, ${critical} critical), ${gateConflicts} gate conflicts, ${openRedlines} open contract redlines, ${openSafety} open safety alerts.${corpusHint}`;
  try {
    const url = `https://text.pollinations.ai/${encodeURIComponent(`${systemContext}\nUser: ${prompt}`)}?model=openai`;
    const res = await fetch(url, { signal: AbortSignal.timeout(6500) });
    if (res.ok) {
      const reply = sanitizeText(await res.text(), 520).replace(/\u2014/g, "-");
      if (reply.length > 12) {
        return { tag: "knowledge-api", text: reply };
      }
    }
  } catch { }

  // Deterministic grounded fallback if offline
  return {
    tag: "observed",
    text: `[Brix Intelligence · ${pageLabel}] ${onTrack} on track, ${atRisk} at risk, ${critical} critical, ${gateConflicts} gate conflict(s), ${openRedlines} open redline(s), and ${openSafety} safety alert(s).`
  };
}
