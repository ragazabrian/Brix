/* Brix Obsidian-Style Force-Directed Knowledge Graph
 * Live Physics Engine (Spring + Repulsion + Gravity) · Drag Nodes · Hover Neighborhoods · Zoom & Filter
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";

const GRAPH_NODES = [
  // Campuses
  { id: "dfw", label: "DFW 11.034 Dallas", type: "campus", r: 13, meta: "94% Phase 1 · $940M committed · 168 packages" },
  { id: "iad", label: "IAD 08.112 Ashburn", type: "campus", r: 12, meta: "62% Phase 2 · $1.12B committed · 166 packages" },
  { id: "cmh", label: "CMH 05.019 Columbus", type: "campus", r: 12, meta: "38% Hall C · $1.38B committed · 167 packages" },
  { id: "phx", label: "PHX 03.008 Mesa", type: "campus", r: 11, meta: "86% Hall B · $620M committed · 166 packages" },

  // Critical OFCI Packages
  { id: "p-el1", label: "OFCI-EL-0001 UPS", type: "package", status: "critical", r: 11, meta: "3.0 MW Switchgear · -15d float · Eaton Log v14" },
  { id: "p-me2", label: "OFCI-ME-0002 Chiller", type: "package", status: "at-risk", r: 10, meta: "2,200T Centrifugal Chiller · -6d float · Trane" },
  { id: "p-el4", label: "OFCI-EL-0004 Busway", type: "package", status: "on-track", r: 10, meta: "4000A Copper Busway · +5d early · Schneider" },
  { id: "p-gn8", label: "OFCI-GN-0008 GenSet", type: "package", status: "on-track", r: 10, meta: "3.25 MW Tier-4F Generator · FAT passed · Cat" },
  { id: "p-lc3", label: "OFCI-LC-0003 CDU", type: "package", status: "on-track", r: 10, meta: "1.5 MW Liquid Cooling CDU · Vertiv · ORv3" },
  { id: "p-204", label: "PKG-204 Switchgear RFP", type: "package", status: "at-risk", r: 10, meta: "Vertiv 94/100 ($4.61M) vs Eaton 86/100 ($4.82M)" },

  // OEM Vendors
  { id: "v-eaton", label: "Eaton Power Systems", type: "vendor", r: 10, meta: "42w median lead time · 1 open log diff (v14)" },
  { id: "v-vertiv", label: "Vertiv Critical Power", type: "vendor", r: 10, meta: "34w median lead time · Recommended for PKG-204" },
  { id: "v-trane", label: "Trane Mission Critical", type: "vendor", r: 9.5, meta: "38w lead time · Rev C acoustic submittal" },
  { id: "v-schneider", label: "Schneider Electric", type: "vendor", r: 9.5, meta: "26w lead time · Irving Hub staging active" },
  { id: "v-cat", label: "Caterpillar Power", type: "vendor", r: 9.5, meta: "52w lead time · P90 tail risk monitored" },

  // OCP Specs & Standards
  { id: "s-orv3", label: "OCP Open Rack v3", type: "spec", r: 9.5, meta: "Rev 2.0 · 48V busbar & blind-mate liquid cooling" },
  { id: "s-ul1778", label: "UL 1778 / Seismic D", type: "spec", r: 9, meta: "IBC Seismic Design Category D anchorage" },
  { id: "s-epd", label: "Scope 3 EPD Ledger", type: "spec", r: 9, meta: "78.4% verified EPDs · -14.2% embodied carbon" },

  // Site Logistics Gates
  { id: "g-a", label: "Gate A Heavy Haul", type: "gate", r: 8.5, meta: "Cleared · 09:00 CST reroute window open" },
  { id: "g-b", label: "Gate B Crane Pad", type: "gate", r: 8.5, meta: "10:00 CST concrete pour conflict flagged" }
];

const GRAPH_EDGES = [
  ["dfw", "p-el1"], ["dfw", "p-me2"], ["dfw", "p-el4"], ["dfw", "g-a"], ["dfw", "g-b"],
  ["iad", "p-204"], ["iad", "p-gn8"], ["iad", "p-lc3"],
  ["cmh", "p-lc3"], ["cmh", "p-me2"], ["phx", "p-el4"], ["phx", "p-gn8"],
  ["p-el1", "v-eaton"], ["p-el1", "s-ul1778"], ["p-el1", "g-b"],
  ["p-me2", "v-trane"], ["p-me2", "g-b"], ["p-me2", "s-epd"],
  ["p-el4", "v-schneider"], ["p-el4", "g-a"], ["p-el4", "s-epd"],
  ["p-gn8", "v-cat"], ["p-gn8", "s-epd"],
  ["p-lc3", "v-vertiv"], ["p-lc3", "s-orv3"],
  ["p-204", "v-vertiv"], ["p-204", "v-eaton"], ["p-204", "s-ul1778"],
  ["v-vertiv", "s-orv3"], ["v-eaton", "s-ul1778"], ["g-a", "g-b"]
];

const TYPE_META = {
  campus: { label: "Campuses", color: "#296ef1" },
  package: { label: "OFCI Packages", color: "#a855f7" },
  vendor: { label: "OEM Vendors", color: "#14b8a6" },
  spec: { label: "OCP & Standards", color: "#f59e0b" },
  gate: { label: "Site Gates", color: "#ec4899" }
};

export default function ObsidianGraph({ theme = "dark", onJumpToNode, onAskAi }) {
  const canvasRef = useRef(null);
  const [typeFilter, setTypeFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showLabels, setShowLabels] = useState(true);
  const [physicsPaused, setPhysicsPaused] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState("dfw");
  const [revealedIds, setRevealedIds] = useState(() => new Set(["dfw", "iad", "cmh", "phx", "p-el1", "p-me2", "p-el4"]));
  const [zoom, setZoom] = useState(1);

  const simRef = useRef({
    nodes: [],
    panX: 0,
    panY: 0,
    hoverId: null,
    dragNode: null,
    panning: false,
    lastX: 0,
    lastY: 0,
    moved: false,
    energy: 0.4
  });

  // Initialize well-spaced non-overlapping constellation positions once
  useEffect(() => {
    const CAMPUS_POS = {
      dfw: { x: -165, y: -75 },
      iad: { x: 165, y: -75 },
      cmh: { x: -165, y: 85 },
      phx: { x: 165, y: 85 }
    };
    simRef.current.nodes = GRAPH_NODES.map((n, i) => {
      if (CAMPUS_POS[n.id]) {
        return { ...n, x: CAMPUS_POS[n.id].x, y: CAMPUS_POS[n.id].y, vx: 0, vy: 0 };
      }
      const angle = (i / GRAPH_NODES.length) * Math.PI * 2;
      const rad = 140 + (i % 3) * 48;
      return {
        ...n,
        x: Math.cos(angle) * rad,
        y: Math.sin(angle) * rad,
        vx: 0,
        vy: 0
      };
    });
    simRef.current.energy = 0.5;
  }, []);

  const visibleIds = useMemo(() => {
    const q = search.trim().toLowerCase();
    return new Set(
      GRAPH_NODES.filter((n) => {
        if (!q && typeFilter === "all" && !revealedIds.has(n.id)) return false;
        if (typeFilter !== "all" && n.type !== typeFilter) return false;
        if (q && !n.label.toLowerCase().includes(q) && !n.meta.toLowerCase().includes(q)) return false;
        return true;
      }).map((n) => n.id)
    );
  }, [typeFilter, search, revealedIds]);

  const adjacency = useMemo(() => {
    const map = new Map();
    GRAPH_NODES.forEach((n) => map.set(n.id, new Set()));
    GRAPH_EDGES.forEach(([a, b]) => {
      map.get(a)?.add(b);
      map.get(b)?.add(a);
    });
    return map;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let animId = 0;
    let pulseTick = 0;

    const stepPhysics = () => {
      const nodes = simRef.current.nodes;
      if (physicsPaused || nodes.length === 0 || simRef.current.energy <= 0.01) return;

      const activeNodes = nodes.filter((n) => visibleIds.has(n.id));
      const energy = simRef.current.energy;

      // Strong collision repulsion so nodes spread cleanly and never clump in center
      for (let i = 0; i < activeNodes.length; i += 1) {
        for (let j = i + 1; j < activeNodes.length; j += 1) {
          const a = activeNodes[i];
          const b = activeNodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          const minDist = 108;
          if (dist < minDist) {
            const push = ((minDist - dist) / minDist) * 2.4 * energy;
            const fx = (dx / dist) * push;
            const fy = (dy / dist) * push;
            a.vx -= fx;
            a.vy -= fy;
            b.vx += fx;
            b.vy += fy;
          }
        }
      }

      // Gentle edge spring to keep expanded children neatly tethered around parent
      const byId = new Map(activeNodes.map((n) => [n.id, n]));
      GRAPH_EDGES.forEach(([aid, bid]) => {
        const a = byId.get(aid);
        const b = byId.get(bid);
        if (!a || !b) return;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const target = 128;
        const k = (dist - target) * 0.012 * energy;
        const fx = (dx / dist) * k;
        const fy = (dy / dist) * k;
        a.vx += fx;
        a.vy += fy;
        b.vx -= fx;
        b.vy -= fy;
      });

      // Heavy damping & zero center-orbit pull so graph settles calmly in place
      activeNodes.forEach((n) => {
        if (simRef.current.dragNode === n) {
          n.vx = 0;
          n.vy = 0;
          return;
        }
        n.vx *= 0.72;
        n.vy *= 0.72;
        n.x += Math.max(-6, Math.min(6, n.vx));
        n.y += Math.max(-6, Math.min(6, n.vy));
      });

      // Smoothly cool energy to 0 so dots never circle or jitter
      simRef.current.energy *= 0.965;
    };

    const draw = () => {
      pulseTick += 0.012;
      stepPhysics();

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
      ctx.clearRect(0, 0, w, h);

      // Subtle Obsidian dot grid
      ctx.fillStyle = isLight ? "rgba(17,18,22,0.08)" : "rgba(255,255,255,0.06)";
      const gap = 26;
      for (let gx = (simRef.current.panX % gap); gx < w; gx += gap) {
        for (let gy = (simRef.current.panY % gap); gy < h; gy += gap) {
          ctx.fillRect(gx, gy, 1.2, 1.2);
        }
      }

      const cx = w / 2 + simRef.current.panX;
      const cy = h / 2 + simRef.current.panY;
      const focusId = simRef.current.hoverId || selectedNodeId;
      const focusNeighbors = focusId ? adjacency.get(focusId) : null;
      const byId = new Map(simRef.current.nodes.map((n) => [n.id, n]));

      // Draw edges + live traveling data pulses
      GRAPH_EDGES.forEach(([aid, bid], eIdx) => {
        if (!visibleIds.has(aid) || !visibleIds.has(bid)) return;
        const a = byId.get(aid);
        const b = byId.get(bid);
        if (!a || !b) return;
        const isLit = focusId && (aid === focusId || bid === focusId);
        const ax = cx + a.x * zoom;
        const ay = cy + a.y * zoom;
        const bx = cx + b.x * zoom;
        const by = cy + b.y * zoom;

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = isLit
          ? "#296ef1"
          : isLight
            ? (focusId ? "rgba(17,18,22,0.06)" : "rgba(17,18,22,0.14)")
            : (focusId ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.14)");
        ctx.lineWidth = isLit ? 2 : 1;
        ctx.stroke();

        // Streaming telemetry packet pulse on lit edges (and subtle background traffic)
        if (isLit || (!focusId && eIdx % 3 === 0)) {
          const t = (pulseTick * (isLit ? 1.35 : 0.75) + eIdx * 0.19) % 1;
          const px = ax + (bx - ax) * t;
          const py = ay + (by - ay) * t;
          ctx.beginPath();
          ctx.arc(px, py, isLit ? 3.2 : 2.1, 0, Math.PI * 2);
          ctx.fillStyle = isLit ? "#60a5fa" : "rgba(41, 110, 241, 0.55)";
          ctx.fill();
        }
      });

      // Draw nodes
      simRef.current.nodes.forEach((n) => {
        if (!visibleIds.has(n.id)) return;
        const sx = cx + n.x * zoom;
        const sy = cy + n.y * zoom;
        const isFocus = n.id === focusId;
        const isNeighbor = focusNeighbors?.has(n.id);
        const dimmed = focusId && !isFocus && !isNeighbor;
        const baseColor = n.status === "critical" ? "#ef4444" : TYPE_META[n.type]?.color || "#296ef1";

        ctx.globalAlpha = dimmed ? 0.24 : 1;

        if (isFocus) {
          ctx.beginPath();
          ctx.arc(sx, sy, (n.r + 7) * zoom, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(41, 110, 241, 0.22)";
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(sx, sy, n.r * zoom, 0, Math.PI * 2);
        ctx.fillStyle = baseColor;
        ctx.fill();
        ctx.strokeStyle = isFocus ? "#ffffff" : isLight ? "#ffffff" : "#0b0c10";
        ctx.lineWidth = isFocus ? 2.2 : 1.5;
        ctx.stroke();

        if (showLabels || isFocus || isNeighbor) {
          ctx.font = `${isFocus ? "600" : "500"} ${Math.max(10, 11 * zoom)}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
          ctx.fillStyle = isLight ? "#111216" : "#e8e9ed";
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText(n.label, sx, sy + (n.r + 5) * zoom);
        }

        ctx.globalAlpha = 1;
      });

      ctx.restore();
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [theme, visibleIds, adjacency, showLabels, physicsPaused, selectedNodeId, zoom]);

  const toWorld = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const wx = (x - rect.width / 2 - simRef.current.panX) / zoom;
    const wy = (y - rect.height / 2 - simRef.current.panY) / zoom;
    return { x, y, wx, wy };
  };

  const findNodeAt = (wx, wy) => {
    for (let i = simRef.current.nodes.length - 1; i >= 0; i -= 1) {
      const n = simRef.current.nodes[i];
      if (!visibleIds.has(n.id)) continue;
      if (Math.hypot(n.x - wx, n.y - wy) <= n.r + 7) return n;
    }
    return null;
  };

  const handlePointerDown = (e) => {
    const { x, y, wx, wy } = toWorld(e);
    const hit = findNodeAt(wx, wy);
    simRef.current.lastX = x;
    simRef.current.lastY = y;
    simRef.current.moved = false;
    if (hit) {
      simRef.current.dragNode = hit;
      setSelectedNodeId(hit.id);
    } else {
      simRef.current.panning = true;
    }
  };

  const handlePointerMove = (e) => {
    const { x, y, wx, wy } = toWorld(e);
    if (simRef.current.dragNode) {
      simRef.current.dragNode.x = wx;
      simRef.current.dragNode.y = wy;
      simRef.current.moved = true;
      return;
    }
    if (simRef.current.panning) {
      simRef.current.panX += x - simRef.current.lastX;
      simRef.current.panY += y - simRef.current.lastY;
      simRef.current.lastX = x;
      simRef.current.lastY = y;
      simRef.current.moved = true;
      return;
    }
    const hit = findNodeAt(wx, wy);
    simRef.current.hoverId = hit ? hit.id : null;
  };

  const expandNodeNeighbors = (node) => {
    const neighbors = Array.from(adjacency.get(node.id) || []);
    const hiddenNeighbors = neighbors.filter((nid) => !revealedIds.has(nid));
    if (hiddenNeighbors.length > 0) {
      // Place newly expanded child nodes radially outward around the clicked node
      const byId = new Map(simRef.current.nodes.map((n) => [n.id, n]));
      hiddenNeighbors.forEach((nid, idx) => {
        const child = byId.get(nid);
        if (child) {
          const angle = (idx / Math.max(hiddenNeighbors.length, 1)) * Math.PI * 2 - Math.PI / 4;
          const dist = 122;
          child.x = node.x + Math.cos(angle) * dist;
          child.y = node.y + Math.sin(angle) * dist;
          child.vx = 0;
          child.vy = 0;
        }
      });
      setRevealedIds((prev) => {
        const next = new Set(prev);
        hiddenNeighbors.forEach((nid) => next.add(nid));
        return next;
      });
      simRef.current.energy = 0.85;
    }
  };

  const handlePointerUp = () => {
    if (simRef.current.dragNode && !simRef.current.moved) {
      expandNodeNeighbors(simRef.current.dragNode);
    }
    simRef.current.dragNode = null;
    simRef.current.panning = false;
  };

  const selectedNode = GRAPH_NODES.find((n) => n.id === selectedNodeId) || GRAPH_NODES[0];
  const connectedList = Array.from(adjacency.get(selectedNode.id) || [])
    .map((id) => GRAPH_NODES.find((n) => n.id === id))
    .filter(Boolean);

  return (
    <div className="brix-graph-shell">
      <div className="brix-3d-toolbar">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          <button
            type="button"
            className={`brix-btn brix-btn--sm ${typeFilter === "all" ? "brix-btn--primary" : "brix-btn--ghost"}`}
            onClick={() => setTypeFilter("all")}
          >
            All ({GRAPH_NODES.length})
          </button>
          {Object.entries(TYPE_META).map(([k, v]) => (
            <button
              key={k}
              type="button"
              className={`brix-btn brix-btn--sm ${typeFilter === k ? "brix-btn--primary" : "brix-btn--ghost"}`}
              onClick={() => setTypeFilter(k)}
            >
              <span className="brix-legend-dot" style={{ background: v.color }} />
              {v.label}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => {
              setRevealedIds(new Set(GRAPH_NODES.map((n) => n.id)));
              simRef.current.energy = 0.9;
            }}
          >
            Expand All
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => {
              setRevealedIds(new Set(["dfw", "iad", "cmh", "phx"]));
              setSelectedNodeId("dfw");
              simRef.current.energy = 0.4;
            }}
          >
            Collapse
          </button>
          <input
            type="search"
            placeholder="Filter graph nodes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              minHeight: 32,
              padding: "0 12px",
              borderRadius: 999,
              border: "1px solid var(--brix-border-strong)",
              background: "var(--brix-surface-2)",
              color: "var(--brix-ink)",
              font: "inherit",
              fontSize: 12.5
            }}
          />
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => setShowLabels((v) => !v)}
          >
            {showLabels ? "Hide Labels" : "Show Labels"}
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => setPhysicsPaused((v) => !v)}
          >
            {physicsPaused ? "Resume Physics" : "Freeze"}
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => {
              simRef.current.panX = 0;
              simRef.current.panY = 0;
              setZoom(1);
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="brix-graph-grid">
        <div className="brix-graph-stage">
          <canvas
            ref={canvasRef}
            className="brix-3d-canvas"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          />
          <div className="brix-3d-hint">Click any dot to expand connected nodes · Drag to reposition · Drag background to pan</div>
          <div className="brix-graph-zoom">
            <button
              type="button"
              className="brix-canvas-zoom-btn"
              aria-label="Zoom in knowledge graph"
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
            >
              +
            </button>
            <button
              type="button"
              className="brix-canvas-zoom-btn"
              aria-label="Zoom out knowledge graph"
              onClick={() => setZoom((z) => Math.max(0.65, +(z - 0.15).toFixed(2)))}
            >
              −
            </button>
          </div>
        </div>

        <aside className="brix-graph-inspector">
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span className="brix-legend-dot" style={{ background: TYPE_META[selectedNode.type]?.color }} />
            <span className="brix-prov">{TYPE_META[selectedNode.type]?.label}</span>
          </div>
          <h3 style={{ margin: "6px 0 4px", fontSize: 16, letterSpacing: "-0.02em" }}>{selectedNode.label}</h3>
          <p style={{ margin: 0, fontSize: 12.5, color: "var(--brix-muted)", lineHeight: 1.5 }}>{selectedNode.meta}</p>

          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--brix-muted)", marginBottom: 8 }}>
              Linked Nodes ({connectedList.length})
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {connectedList.map((cn) => (
                <button
                  key={cn.id}
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => setSelectedNodeId(cn.id)}
                >
                  <span className="brix-legend-dot" style={{ background: TYPE_META[cn.type]?.color }} />
                  {cn.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: "auto", paddingTop: 14, flexWrap: "wrap" }}>
            {onJumpToNode && (
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => onJumpToNode(selectedNode)}
              >
                Open Records
              </button>
            )}
            {onAskAi && (
              <button
                type="button"
                className="brix-btn brix-btn--primary brix-btn--sm"
                onClick={() => onAskAi(`Trace supply chain dependencies for ${selectedNode.label}`)}
              >
                Trace with Brix AI
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
