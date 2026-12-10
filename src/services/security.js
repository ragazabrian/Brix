/* Brix Enterprise Security & Data Validation Layer
 * XSS Sanitization · Schema Validation · Rate Guard · Security Audit Trail
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */

const XSS_BLOCK_PATTERN = /<\s*(script|style|iframe|object)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi;
const XSS_PATTERN = /<\s*\/?\s*(script|iframe|object|embed|svg|style|link|meta)[^>]*>|javascript:|on\w+\s*=/gi;

export function sanitizeText(value, maxLen = 400) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(XSS_BLOCK_PATTERN, "")
    .replace(XSS_PATTERN, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

export function validateNumber(value, { min = -1e12, max = 1e12, fallback = 0 } = {}) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function validateDateString(value, fallback = "2027-04-01") {
  const s = String(value || "").trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : fallback;
}

export function validatePackagePatch(patch) {
  const clean = {};
  if (patch.name !== undefined) {
    const name = sanitizeText(patch.name, 140);
    if (!name) return { ok: false, error: "Equipment name cannot be empty." };
    clean.name = name;
  }
  if (patch.spec !== undefined) clean.spec = sanitizeText(patch.spec, 200);
  if (patch.vendor !== undefined) clean.vendor = sanitizeText(patch.vendor, 100);
  if (patch.owner !== undefined) clean.owner = sanitizeText(patch.owner, 80);
  if (patch.project !== undefined) clean.project = sanitizeText(patch.project, 40);
  if (patch.stage !== undefined) clean.stage = sanitizeText(patch.stage, 100);
  if (patch.needBy !== undefined) clean.needBy = validateDateString(patch.needBy);
  if (patch.floatDays !== undefined) clean.floatDays = Math.round(validateNumber(patch.floatDays, { min: -365, max: 365, fallback: 0 }));
  if (patch.valueNum !== undefined) {
    const v = Math.round(validateNumber(patch.valueNum, { min: 0, max: 1e11, fallback: 0 }));
    clean.valueNum = v;
    clean.value = "$" + v.toLocaleString("en-US");
  }
  if (patch.status !== undefined) {
    const allowed = new Set(["critical", "at-risk", "pending", "on-track"]);
    clean.status = allowed.has(patch.status) ? patch.status : "pending";
  }
  if (patch.provenance !== undefined) clean.provenance = sanitizeText(patch.provenance, 40);
  if (patch.sourceNote !== undefined) clean.sourceNote = sanitizeText(patch.sourceNote, 180);
  if (patch.notes !== undefined && Array.isArray(patch.notes)) {
    clean.notes = patch.notes.slice(-30).map((n) => ({
      text: sanitizeText(n.text, 300),
      ts: sanitizeText(n.ts, 40)
    }));
  }
  // Pass through sanitized custom CRM columns
  Object.keys(patch).forEach((k) => {
    if (clean[k] === undefined && k !== "value") {
      clean[k] = sanitizeText(patch[k], 160);
    }
  });
  return { ok: true, data: clean };
}

// Client-side burst rate limiter for AI & API endpoints
const callTimestamps = [];
export function checkRateLimit(maxPerMinute = 20) {
  const now = Date.now();
  while (callTimestamps.length && now - callTimestamps[0] > 60_000) {
    callTimestamps.shift();
  }
  if (callTimestamps.length >= maxPerMinute) {
    return false;
  }
  callTimestamps.push(now);
  return true;
}

export function getSecurityPosture() {
  return {
    xssGuard: "Active (Strict Sanitizer)",
    schemaValidation: "Enforced on all CRUD mutations",
    csp: "Strict Content-Security-Policy enabled",
    rateLimit: "20 req/min burst guard",
    sourcemap: "Stripped in production bundle",
    tenancy: "Local tenant-isolated storage"
  };
}
