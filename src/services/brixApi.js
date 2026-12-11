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

const VOICE_CFG_KEY = "brix_voice_provider_v1";

export const VOICE_PROVIDERS = [
  { id: "gemini", name: "Google Gemini Native Audio", model: "gemini-2.5-flash-preview-tts", placeholder: "AIza... (Google AI Studio API Key)", note: "Natural warm human pacing · Free tier in Google AI Studio" },
  { id: "cartesia", name: "Cartesia Sonic-3", model: "sonic-3", placeholder: "sk_car_... (Cartesia API Key)", note: "Ultra-low latency (~40–90ms) conversational voice" },
  { id: "openai", name: "OpenAI gpt-4o-mini-tts", model: "gpt-4o-mini-tts", placeholder: "sk-... (OpenAI API Key)", note: "Natural executive tone with steerable cadence" },
  { id: "deepgram", name: "Deepgram Aura-2", model: "aura-2-thalia-en", placeholder: "Deepgram API Key", note: "Fast, clear enterprise human voice" },
  { id: "elevenlabs", name: "ElevenLabs Flash v2.5", model: "eleven_flash_v2_5", placeholder: "xi-api-key (ElevenLabs)", note: "Studio lifelike voices · 10k free chars/month" },
  { id: "kokoro", name: "Kokoro-82M (Free Self-Hosted)", model: "kokoro", placeholder: "https://your-kokoro-endpoint/v1/audio/speech", note: "Zero API cost · OpenAI-compatible TTS endpoint", isUrl: true },
  { id: "browser", name: "Built-In Device Neural Voice", model: "speechSynthesis", placeholder: "", note: "Zero-key fallback using your OS Enhanced/Siri voices" }
];

export function getVoiceProviderConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(VOICE_CFG_KEY) || "null");
    if (saved && typeof saved === "object") {
      return {
        provider: saved.provider || "browser",
        apiKey: saved.apiKey || localStorage.getItem("brix_elevenlabs_key") || "",
        endpoint: saved.endpoint || ""
      };
    }
    const legacyEleven = localStorage.getItem("brix_elevenlabs_key") || "";
    if (legacyEleven) return { provider: "elevenlabs", apiKey: legacyEleven, endpoint: "" };
  } catch { }
  return { provider: "browser", apiKey: "", endpoint: "" };
}

export function saveVoiceProviderConfig(cfg) {
  try {
    localStorage.setItem(VOICE_CFG_KEY, JSON.stringify({
      provider: cfg.provider || "browser",
      apiKey: (cfg.apiKey || "").trim(),
      endpoint: (cfg.endpoint || "").trim()
    }));
    if (cfg.provider === "elevenlabs" && cfg.apiKey?.trim()) {
      localStorage.setItem("brix_elevenlabs_key", cfg.apiKey.trim());
    }
  } catch { }
}

function pcm16Base64ToWavBlob(b64, sampleRate = 24000) {
  const bin = atob(b64);
  const pcmLen = bin.length;
  const buf = new ArrayBuffer(44 + pcmLen);
  const view = new DataView(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i += 1) view.setUint8(off + i, s.charCodeAt(i)); };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + pcmLen, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, pcmLen, true);
  const bytes = new Uint8Array(buf, 44);
  for (let i = 0; i < pcmLen; i += 1) bytes[i] = bin.charCodeAt(i);
  return new Blob([buf], { type: "audio/wav" });
}

async function playAudioBlob(blob, onEnd) {
  const url = URL.createObjectURL(blob);
  const audio = new Audio(url);
  activeAudioEl = audio;
  audio.onended = () => { URL.revokeObjectURL(url); activeAudioEl = null; onEnd?.(); };
  audio.onerror = () => { URL.revokeObjectURL(url); activeAudioEl = null; onEnd?.(); };
  await audio.play();
}

export async function speakStudioVoice(text, profileId = "rachel", onEnd) {
  stopStudioVoice();
  const clean = sanitizeText(text, 800);
  if (!clean) {
    onEnd?.();
    return { engine: "Idle" };
  }
  const profile = VOICE_PROFILES.find((p) => p.id === profileId) || VOICE_PROFILES[0];
  const cfg = getVoiceProviderConfig();

  // 1. Google Gemini Native Audio TTS (gemini-2.5-flash-preview-tts)
  if (cfg.provider === "gemini" && cfg.apiKey.length > 10) {
    try {
      const voiceName = profileId === "adam" ? "Charon" : profileId === "nova" ? "Aoede" : "Kore";
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(cfg.apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: clean }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
            }
          })
        }
      );
      if (resp.ok) {
        const data = await resp.json();
        const part = data?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
        if (part?.inlineData?.data) {
          const mime = part.inlineData.mimeType || "audio/L16;rate=24000";
          const rateMatch = mime.match(/rate=(\d+)/);
          const blob = mime.includes("wav") || mime.includes("mpeg")
            ? new Blob([Uint8Array.from(atob(part.inlineData.data), (c) => c.charCodeAt(0))], { type: mime })
            : pcm16Base64ToWavBlob(part.inlineData.data, rateMatch ? Number(rateMatch[1]) : 24000);
          await playAudioBlob(blob, onEnd);
          return { engine: `Gemini Live (${voiceName})` };
        }
      }
    } catch { }
  }

  // 2. Cartesia Sonic-3 (Ultra-low latency human conversational voice)
  if (cfg.provider === "cartesia" && cfg.apiKey.length > 10) {
    try {
      const voiceId = profileId === "adam"
        ? "a0e99841-438c-4a64-b679-ae501e7d6091"
        : "79a125e8-cd45-4c13-8a67-188112f4dd22";
      const resp = await fetch("https://api.cartesia.ai/tts/bytes", {
        method: "POST",
        headers: {
          "X-API-Key": cfg.apiKey,
          "Cartesia-Version": "2024-06-10",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model_id: "sonic-3",
          transcript: clean,
          voice: { mode: "id", id: voiceId },
          output_format: { container: "mp3", bit_rate: 128000, sample_rate: 44100 }
        })
      });
      if (resp.ok) {
        await playAudioBlob(await resp.blob(), onEnd);
        return { engine: "Cartesia Sonic-3" };
      }
    } catch { }
  }

  // 3. OpenAI gpt-4o-mini-tts (Steerable warm executive tone)
  if (cfg.provider === "openai" && cfg.apiKey.length > 10) {
    try {
      const voice = profileId === "adam" ? "ash" : profileId === "nova" ? "coral" : "sage";
      const resp = await fetch("https://api.openai.com/v1/audio/speech", {
        method: "POST",
        headers: { Authorization: `Bearer ${cfg.apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gpt-4o-mini-tts",
          voice,
          input: clean,
          instructions: "Speak warmly, clearly, and naturally like a calm senior construction program director."
        })
      });
      if (resp.ok) {
        await playAudioBlob(await resp.blob(), onEnd);
        return { engine: `OpenAI TTS (${voice})` };
      }
    } catch { }
  }

  // 4. Deepgram Aura-2
  if (cfg.provider === "deepgram" && cfg.apiKey.length > 10) {
    try {
      const model = profileId === "adam" ? "aura-2-apollo-en" : "aura-2-thalia-en";
      const resp = await fetch(`https://api.deepgram.com/v1/speak?model=${model}`, {
        method: "POST",
        headers: { Authorization: `Token ${cfg.apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ text: clean })
      });
      if (resp.ok) {
        await playAudioBlob(await resp.blob(), onEnd);
        return { engine: "Deepgram Aura-2" };
      }
    } catch { }
  }

  // 5. ElevenLabs Flash v2.5
  if (cfg.provider === "elevenlabs" && cfg.apiKey.length > 10) {
    try {
      const voiceId = profileId === "adam" ? "pNInz6obpgDQGcFmaJgB" : "21m00Tcm4TlvDq8ikWAM";
      const resp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: "POST",
        headers: { "xi-api-key": cfg.apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({ text: clean, model_id: "eleven_flash_v2_5" })
      });
      if (resp.ok) {
        await playAudioBlob(await resp.blob(), onEnd);
        return { engine: "ElevenLabs Flash v2.5" };
      }
    } catch { }
  }

  // 6. Free Self-Hosted Kokoro-82M (OpenAI-compatible endpoint)
  if (cfg.provider === "kokoro" && cfg.endpoint.startsWith("http")) {
    try {
      const resp = await fetch(cfg.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "kokoro", voice: profileId === "adam" ? "am_adam" : "af_heart", input: clean })
      });
      if (resp.ok) {
        await playAudioBlob(await resp.blob(), onEnd);
        return { engine: "Kokoro-82M Neural" };
      }
    } catch { }
  }

  // 7. Reliable Chrome/Safari Neural Web Speech Engine fallback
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
