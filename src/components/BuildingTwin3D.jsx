/* Brix 3D Hyperscale Building Digital Twin & Infographic Engine
 * Pure High-DPI 3D Perspective/Isometric Canvas · Orbit, Zoom, Exploded View, X-Ray MEP
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useRef, useState } from "react";

const ZONES = [
  {
    id: "hall-1",
    name: "Data Hall 1 & 2 (Core Compute)",
    code: "OFCI-EL-0001",
    x: -1.75,
    y: 0,
    z: -0.9,
    w: 2.2,
    h: 1.15,
    d: 1.5,
    level: 0,
    status: "critical",
    readiness: 82,
    mw: "36 MW",
    detail: "UPS Switchgear (Eaton Log v14) -15d float · 142 racks staged"
  },
  {
    id: "hall-3",
    name: "Data Hall 3 & 4 (AI Liquid Cooled)",
    code: "OFCI-ME-0002",
    x: 0.75,
    y: 0,
    z: -0.9,
    w: 2.2,
    h: 1.15,
    d: 1.5,
    level: 0,
    status: "on-track",
    readiness: 94,
    mw: "48 MW",
    detail: "OCP ORv3 Direct-to-Chip manifolds pressurized · 94% ready"
  },
  {
    id: "roof-chillers",
    name: "Roof Chiller & Cooling Deck",
    code: "OFCI-ME-0014",
    x: -0.5,
    y: 1.2,
    z: -0.9,
    w: 3.6,
    h: 0.52,
    d: 1.25,
    level: 1,
    status: "at-risk",
    readiness: 76,
    mw: "12x 2,200T",
    detail: "Trane centrifugal chillers · Crane lift window 09:30 to 11:30"
  },
  {
    id: "cup",
    name: "Central Utility Plant (CUP)",
    code: "OFCI-GN-0008",
    x: -1.75,
    y: 0,
    z: 1.05,
    w: 1.75,
    h: 0.92,
    d: 1.15,
    level: 0,
    status: "on-track",
    readiness: 91,
    mw: "64 MW Gen",
    detail: "8x Tier-4F standby generators · FAT witness passed"
  },
  {
    id: "substation",
    name: "345kV Substation & MV Yard",
    code: "OFCI-EL-0004",
    x: 0.35,
    y: 0,
    z: 1.05,
    w: 1.45,
    h: 0.65,
    d: 1.05,
    level: 0,
    status: "on-track",
    readiness: 97,
    mw: "120 MVA",
    detail: "4000A Schneider busway staged 5 days early · Energization ready"
  },
  {
    id: "gate-b",
    name: "Gate B Crane & Laydown Pad",
    code: "DEL-108",
    x: 2.15,
    y: 0,
    z: 1.05,
    w: 0.95,
    h: 0.28,
    d: 1.05,
    level: 0,
    status: "at-risk",
    readiness: 68,
    mw: "60t Crane",
    detail: "Concrete pour overlap at 10:00 CST · Reroute to Gate A active"
  }
];

function getStatusColor(status, mode) {
  if (mode === "thermal") {
    if (status === "critical") return { top: "#ef4444", left: "#b91c1c", right: "#991b1b", stroke: "#fca5a5" };
    if (status === "at-risk") return { top: "#f59e0b", left: "#b45309", right: "#92400e", stroke: "#fcd34d" };
    return { top: "#06b6d4", left: "#0e7490", right: "#155e75", stroke: "#67e8f9" };
  }
  if (mode === "xray") {
    if (status === "critical") return { top: "rgba(239,68,68,0.28)", left: "rgba(239,68,68,0.18)", right: "rgba(239,68,68,0.12)", stroke: "#ef4444" };
    if (status === "at-risk") return { top: "rgba(245,158,11,0.26)", left: "rgba(245,158,11,0.16)", right: "rgba(245,158,11,0.10)", stroke: "#f59e0b" };
    return { top: "rgba(41,110,241,0.22)", left: "rgba(41,110,241,0.14)", right: "rgba(41,110,241,0.09)", stroke: "#60a5fa" };
  }
  // Architectural monochrome + semantic accent
  if (status === "critical") return { top: "#3b2329", left: "#28171c", right: "#1e1115", stroke: "#ef4444" };
  if (status === "at-risk") return { top: "#382e1e", left: "#261f14", right: "#1c170f", stroke: "#f59e0b" };
  return { top: "#273247", left: "#1c2434", right: "#151c29", stroke: "#296ef1" };
}

function getStatusColorLight(status, mode) {
  if (mode === "thermal" || mode === "xray") return getStatusColor(status, mode);
  if (status === "critical") return { top: "#fee2e2", left: "#fecaca", right: "#fca5a5", stroke: "#dc2626" };
  if (status === "at-risk") return { top: "#fef3c7", left: "#fde68a", right: "#fcd34d", stroke: "#d97706" };
  return { top: "#ffffff", left: "#e8edf7", right: "#dbe3f2", stroke: "#296ef1" };
}

export default function BuildingTwin3D({ theme = "dark", compact = false, onInspectZone, onAskAi }) {
  const canvasRef = useRef(null);
  const [viewMode, setViewMode] = useState("arch"); // arch | xray | thermal
  const [exploded, setExploded] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [selectedZone, setSelectedZone] = useState(ZONES[0]);
  const [zoom, setZoom] = useState(compact ? 0.92 : 1.08);

  const camRef = useRef({ yaw: -0.62, pitch: 0.56, dragging: false, lastX: 0, lastY: 0 });
  const animStateRef = useRef({ explodeVal: 0, zoomVal: compact ? 0.92 : 1.08 });
  const hitPolysRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let animId = 0;
    let tick = 0;

    const project = (vx, vy, vz, w, h, yaw, pitch, scale) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = vx * cosY - vz * sinY;
      const z1 = vx * sinY + vz * cosY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = vy * cosP - z1 * sinP;
      const z2 = vy * sinP + z1 * cosP;

      const persp = 9.5 / (9.5 + z2 * 0.45);
      return {
        x: w * 0.5 + x1 * scale * persp,
        y: h * 0.56 - y2 * scale * persp,
        depth: z2
      };
    };

    const draw = () => {
      tick += 0.025;
      if (autoSpin && !camRef.current.dragging) {
        camRef.current.yaw += 0.0042;
      }
      // Smooth spring-like interpolation for Explode Layers & Zoom
      const targetExplode = exploded ? 1 : 0;
      animStateRef.current.explodeVal += (targetExplode - animStateRef.current.explodeVal) * 0.12;
      animStateRef.current.zoomVal += (zoom - animStateRef.current.zoomVal) * 0.14;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }
      ctx.save();
      ctx.scale(dpr, dpr);

      const w = rect.width;
      const h = rect.height;
      const isLight = theme === "light";
      const scale = Math.min(w, h) * 0.175 * animStateRef.current.zoomVal;
      const { yaw, pitch } = camRef.current;

      // Clean architectural canvas backdrop
      ctx.clearRect(0, 0, w, h);

      // Subtle perspective ground grid
      ctx.strokeStyle = isLight ? "rgba(17, 18, 22, 0.07)" : "rgba(255, 255, 255, 0.055)";
      ctx.lineWidth = 1;
      for (let g = -4; g <= 4; g += 1) {
        const a = project(g, -0.02, -3.2, w, h, yaw, pitch, scale);
        const b = project(g, -0.02, 3.2, w, h, yaw, pitch, scale);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        const c = project(-4, -0.02, g * 0.8, w, h, yaw, pitch, scale);
        const d = project(4, -0.02, g * 0.8, w, h, yaw, pitch, scale);
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(d.x, d.y);
        ctx.stroke();
      }

      // Live BIM Telemetry Ground Scan Line
      const scanZ = Math.sin(tick * 0.7) * 2.6;
      const scA = project(-3.6, -0.01, scanZ, w, h, yaw, pitch, scale);
      const scB = project(3.6, -0.01, scanZ, w, h, yaw, pitch, scale);
      ctx.strokeStyle = "rgba(41, 110, 241, 0.35)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(scA.x, scA.y);
      ctx.lineTo(scB.x, scB.y);
      ctx.stroke();

      // Compute depth-sorted boxes with smooth exploded float
      const ex = animStateRef.current.explodeVal;
      const boxes = ZONES.map((z) => {
        const yOff = z.y + z.level * 0.9 * ex + (z.level > 0 && ex > 0.05 ? Math.sin(tick * 1.4) * 0.03 * ex : 0);
        const cx = z.x + z.w / 2;
        const cy = yOff + z.h / 2;
        const cz = z.z + z.d / 2;
        const centerProj = project(cx, cy, cz, w, h, yaw, pitch, scale);
        return { ...z, yOff, centerProj };
      }).sort((a, b) => b.centerProj.depth - a.centerProj.depth);

      const newHits = [];

      boxes.forEach((b) => {
        const x0 = b.x;
        const x1 = b.x + b.w;
        const y0 = b.yOff;
        const y1 = b.yOff + b.h;
        const z0 = b.z;
        const z1 = b.z + b.d;

        const verts = [
          project(x0, y0, z0, w, h, yaw, pitch, scale), // 0
          project(x1, y0, z0, w, h, yaw, pitch, scale), // 1
          project(x1, y0, z1, w, h, yaw, pitch, scale), // 2
          project(x0, y0, z1, w, h, yaw, pitch, scale), // 3
          project(x0, y1, z0, w, h, yaw, pitch, scale), // 4
          project(x1, y1, z0, w, h, yaw, pitch, scale), // 5
          project(x1, y1, z1, w, h, yaw, pitch, scale), // 6
          project(x0, y1, z1, w, h, yaw, pitch, scale)  // 7
        ];

        const pal = isLight ? getStatusColorLight(b.status, viewMode) : getStatusColor(b.status, viewMode);
        const isSel = selectedZone?.id === b.id;

        const faces = [
          { idx: [0, 1, 5, 4], color: pal.left },
          { idx: [1, 2, 6, 5], color: pal.right },
          { idx: [2, 3, 7, 6], color: pal.left },
          { idx: [3, 0, 4, 7], color: pal.right },
          { idx: [4, 5, 6, 7], color: pal.top }
        ].map((f) => ({
          ...f,
          depth: f.idx.reduce((s, i) => s + verts[i].depth, 0) / 4
        })).sort((a, c) => c.depth - a.depth);

        faces.forEach((face) => {
          ctx.beginPath();
          face.idx.forEach((vi, k) => {
            const p = verts[vi];
            if (k === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.closePath();
          ctx.fillStyle = face.color;
          ctx.fill();
          ctx.strokeStyle = isSel ? "#296ef1" : pal.stroke;
          ctx.lineWidth = isSel ? 2.1 : viewMode === "xray" ? 1.3 : 1;
          ctx.stroke();
        });

        // X-Ray MEP internal busway & animated coolant flow particles
        if (viewMode === "xray") {
          const m1 = project(x0 + 0.2, y0 + b.h * 0.5, z0 + b.d * 0.5, w, h, yaw, pitch, scale);
          const m2 = project(x1 - 0.2, y0 + b.h * 0.5, z0 + b.d * 0.5, w, h, yaw, pitch, scale);
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(m1.x, m1.y);
          ctx.lineTo(m2.x, m2.y);
          ctx.stroke();

          const flowT = (tick * 0.65 + (b.x + 3) * 0.2) % 1;
          const fx = m1.x + (m2.x - m1.x) * flowT;
          const fy = m1.y + (m2.y - m1.y) * flowT;
          ctx.beginPath();
          ctx.arc(fx, fy, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = "#e0f2fe";
          ctx.fill();
        }

        // Top-face status beacon & floating label
        const topCenter = project(b.x + b.w / 2, y1 + 0.08, b.z + b.d / 2, w, h, yaw, pitch, scale);
        const pulse = (Math.sin(tick * 2.2) + 1) * 0.5;
        const dotColor = b.status === "critical" ? "#ef4444" : b.status === "at-risk" ? "#f59e0b" : "#22c55e";

        if (b.status !== "on-track" || isSel) {
          ctx.beginPath();
          ctx.arc(topCenter.x, topCenter.y, 7 + pulse * 6, 0, Math.PI * 2);
          ctx.fillStyle = b.status === "critical" ? "rgba(239,68,68,0.22)" : b.status === "at-risk" ? "rgba(245,158,11,0.22)" : "rgba(41,110,241,0.22)";
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(topCenter.x, topCenter.y, isSel ? 5 : 3.8, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        // Compact floating tag on non-compact view or selected zone
        if (!compact || isSel) {
          ctx.font = "600 10.5px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
          const label = `${b.code} · ${b.readiness}%`;
          const tw = ctx.measureText(label).width + 12;
          const bx = topCenter.x - tw / 2;
          const by = topCenter.y - 24;
          ctx.fillStyle = isLight ? "rgba(255,255,255,0.92)" : "rgba(18,20,26,0.9)";
          ctx.strokeStyle = isSel ? "#296ef1" : isLight ? "rgba(17,18,22,0.14)" : "rgba(255,255,255,0.16)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, tw, 18, 9);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = isLight ? "#111216" : "#f4f4f6";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, topCenter.x, by + 9.5);
        }

        newHits.push({ zone: b, cx: topCenter.x, cy: topCenter.y, r: 34 });
      });

      hitPolysRef.current = newHits;
      ctx.restore();
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [theme, viewMode, exploded, autoSpin, selectedZone, zoom, compact]);

  const handlePointerDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    camRef.current.dragging = true;
    camRef.current.lastX = x;
    camRef.current.lastY = y;
    camRef.current.moved = false;
  };

  const handlePointerMove = (e) => {
    if (!camRef.current.dragging) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dx = x - camRef.current.lastX;
    const dy = y - camRef.current.lastY;
    if (Math.abs(dx) + Math.abs(dy) > 3) camRef.current.moved = true;
    camRef.current.yaw += dx * 0.008;
    camRef.current.pitch = Math.max(0.22, Math.min(1.12, camRef.current.pitch + dy * 0.006));
    camRef.current.lastX = x;
    camRef.current.lastY = y;
  };

  const handlePointerUp = (e) => {
    const wasMoved = camRef.current.moved;
    camRef.current.dragging = false;
    if (!wasMoved) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      let best = null;
      let bestDist = 42;
      for (const h of hitPolysRef.current) {
        const d = Math.hypot(h.cx - x, h.cy - y);
        if (d < bestDist) {
          bestDist = d;
          best = h.zone;
        }
      }
      if (best) setSelectedZone(best);
    }
  };

  return (
    <div className="brix-3d-shell">
      <div className="brix-3d-toolbar">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[
            { id: "arch", label: "Architectural" },
            { id: "xray", label: "MEP X-Ray" },
            { id: "thermal", label: "Thermal Load" }
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              className={`brix-btn brix-btn--sm ${viewMode === m.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
              onClick={() => setViewMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button
            type="button"
            className={`brix-btn brix-btn--sm ${exploded ? "brix-btn--primary" : "brix-btn--ghost"}`}
            onClick={() => setExploded((v) => !v)}
          >
            {exploded ? "Collapse Roof" : "Explode Layers"}
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => setAutoSpin((v) => !v)}
          >
            {autoSpin ? "Pause Orbit" : "Auto Orbit"}
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.12).toFixed(2)))}
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.12).toFixed(2)))}
            aria-label="Zoom out"
          >
            -
          </button>
        </div>
      </div>

      <div className={`brix-3d-stage ${compact ? "is-compact" : ""}`}>
        <canvas
          ref={canvasRef}
          className="brix-3d-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => { camRef.current.dragging = false; }}
        />
        <div className="brix-3d-hint">Drag to orbit 360° · Click any 3D block to inspect</div>
      </div>

      {selectedZone && (
        <div className="brix-inner-row" style={{ flexWrap: "wrap", gap: 12 }}>
          <div style={{ flex: "1 1 260px" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
              <strong style={{ fontSize: 14 }}>{selectedZone.name}</strong>
              <span className="brix-prov brix-prov--observed">{selectedZone.code}</span>
              <span className="brix-prov tabular">{selectedZone.mw}</span>
              <span className="brix-prov tabular">{selectedZone.readiness}% ready</span>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{selectedZone.detail}</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {onInspectZone && (
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => onInspectZone(selectedZone.code)}
              >
                Filter Package
              </button>
            )}
            {onAskAi && (
              <button
                type="button"
                className="brix-btn brix-btn--primary brix-btn--sm"
                onClick={() => onAskAi(`Analyze 3D zone ${selectedZone.name} (${selectedZone.code})`)}
              >
                Ask Brix AI
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
