/* Brix Platform · Polyglot Multi-API Gateway (Python FastAPI + Java Enterprise + Local Fallback)
 * Connects the code-split React/HTML/CSS frontend to distributed microservices with zero-latency static fallback.
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */

const PYTHON_API = (typeof import.meta !== "undefined" && import.meta.env?.VITE_PYTHON_API_URL) || "";
const JAVA_API = (typeof import.meta !== "undefined" && import.meta.env?.VITE_JAVA_API_URL) || "";

export const SERVICE_TOPOLOGY = [
  { id: "ui-shell", name: "Brix Web Client", lang: "React · HTML5 · CSS3", mode: "Code-Split Lazy Chunks", status: "Active" },
  { id: "python-eng", name: "Engineering & AI Kernel", lang: "Python · FastAPI", endpoint: PYTHON_API || "/api/v1/engineering", status: PYTHON_API ? "Remote" : "Local Fallback" },
  { id: "java-ofci", name: "Supply Chain & Cash Ledger", lang: "Java · JDK HTTP", endpoint: JAVA_API || "/api/java/v1/ofci-packages", status: JAVA_API ? "Remote" : "Local Fallback" },
  { id: "sql-core", name: "Relational SQL Store", lang: "SQL · ANSI Schema", endpoint: "database/schema.sql", status: "Active" }
];

export async function callPolyglotApi(service, path, options = {}) {
  const base = service === "python" ? PYTHON_API : service === "java" ? JAVA_API : "";
  if (!base) {
    return { ok: false, fallback: true, source: "local-engine" };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs || 3500);
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}${path}`, {
      method: options.method || "GET",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal
    });
    if (!res.ok) return { ok: false, fallback: true, status: res.status };
    const data = await res.json();
    return { ok: true, fallback: false, data, source: service };
  } catch {
    return { ok: false, fallback: true, source: "local-engine" };
  } finally {
    clearTimeout(timer);
  }
}
