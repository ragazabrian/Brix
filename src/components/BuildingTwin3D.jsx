/* Brix Real-Time WebGL 3D Hyperscale Data Center Digital Twin (Three.js)
 * PBR Lighting · PCF Soft Shadows · Spinning Roof Chiller Fans · 345kV Substation · 60t Crane · Raycast Selection
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const ZONES = [
  {
    id: "hall-1",
    name: "Data Hall 1 & 2 (Core Compute)",
    code: "OFCI-EL-0001",
    status: "critical",
    readiness: 82,
    mw: "36 MW",
    cam: { yaw: -0.78, pitch: 0.48, dist: 16.5 },
    detail: "UPS Switchgear (Eaton Log v14) -15d float · 142 racks staged · N+2 power spine"
  },
  {
    id: "hall-3",
    name: "Data Hall 3 & 4 (AI Liquid Cooled)",
    code: "OFCI-ME-0002",
    status: "on-track",
    readiness: 94,
    mw: "48 MW",
    cam: { yaw: 0.62, pitch: 0.46, dist: 16.5 },
    detail: "OCP ORv3 Direct-to-Chip manifolds pressurized · 94% ready to commission"
  },
  {
    id: "roof-chillers",
    name: "Roof Chiller & Cooling Deck",
    code: "OFCI-ME-0014",
    status: "at-risk",
    readiness: 76,
    mw: "12x 2,200T",
    cam: { yaw: -0.35, pitch: 0.78, dist: 15.2 },
    detail: "Trane centrifugal chillers · 8 active condenser fan bays · Crane lift 09:30 to 11:30"
  },
  {
    id: "cup",
    name: "Central Utility Plant & Gen Yard",
    code: "OFCI-GN-0008",
    status: "on-track",
    readiness: 91,
    mw: "64 MW Gen",
    cam: { yaw: -2.25, pitch: 0.45, dist: 15.8 },
    detail: "6x Tier-4F standby diesel generators with acoustic stacks · FAT witness passed"
  },
  {
    id: "substation",
    name: "345kV Substation & MV Yard",
    code: "OFCI-EL-0004",
    status: "on-track",
    readiness: 97,
    mw: "120 MVA",
    cam: { yaw: 2.35, pitch: 0.44, dist: 15.5 },
    detail: "3x 120 MVA transformers + 4000A Schneider busway bridge · Energization ready"
  },
  {
    id: "gate-b",
    name: "Gate B 60t Crane & Laydown Pad",
    code: "DEL-108",
    status: "at-risk",
    readiness: 68,
    mw: "60t Crane",
    cam: { yaw: 1.48, pitch: 0.42, dist: 15.0 },
    detail: "Concrete pour overlap at 10:00 CST · Reroute to Gate A active"
  }
];

function statusHex(status, mode) {
  if (mode === "thermal") {
    if (status === "critical") return 0xef4444;
    if (status === "at-risk") return 0xf59e0b;
    return 0x06b6d4;
  }
  if (mode === "xray") {
    if (status === "critical") return 0xef4444;
    if (status === "at-risk") return 0xf59e0b;
    return 0x3b82f6;
  }
  return null;
}

export default function BuildingTwin3D({ theme = "dark", compact = false, onInspectZone, onAskAi }) {
  const mountRef = useRef(null);
  const [viewMode, setViewMode] = useState("arch"); // arch | xray | thermal
  const [exploded, setExploded] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [selectedZone, setSelectedZone] = useState(ZONES[0]);
  const [zoom, setZoom] = useState(compact ? 18.5 : 16.5);

  const stateRef = useRef({
    viewMode: "arch",
    exploded: false,
    autoSpin: true,
    theme,
    selectedId: ZONES[0].id,
    yaw: -0.68,
    pitch: 0.52,
    dist: compact ? 18.5 : 16.5,
    targetYaw: -0.68,
    targetPitch: 0.52,
    targetDist: compact ? 18.5 : 16.5,
    dragging: false,
    moved: false,
    lastX: 0,
    lastY: 0,
    explodeVal: 0
  });

  useEffect(() => {
    stateRef.current.viewMode = viewMode;
    stateRef.current.exploded = exploded;
    stateRef.current.autoSpin = autoSpin;
    stateRef.current.theme = theme;
    stateRef.current.selectedId = selectedZone?.id || ZONES[0].id;
    stateRef.current.targetDist = zoom;
  }, [viewMode, exploded, autoSpin, theme, selectedZone, zoom]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 120);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lighting rig (hemisphere sky + directional sun + subtle rim light)
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.95);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.55);
    sunLight.position.set(14, 22, 12);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 55;
    sunLight.shadow.camera.left = -14;
    sunLight.shadow.camera.right = 14;
    sunLight.shadow.camera.top = 14;
    sunLight.shadow.camera.bottom = -14;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.55);
    rimLight.position.set(-14, 10, -12);
    scene.add(rimLight);

    // Campus Ground Slab + Perimeter Asphalt Ring + Architectural Grid
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x14171f, roughness: 0.92, metalness: 0.05 });
    const ground = new THREE.Mesh(new THREE.BoxGeometry(22, 0.3, 16), groundMat);
    ground.position.y = -0.15;
    ground.receiveShadow = true;
    scene.add(ground);

    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1f2430, roughness: 0.88, metalness: 0.08 });
    const roadLoop = new THREE.Mesh(new THREE.RingGeometry(6.9, 8.1, 4), roadMat);
    roadLoop.rotation.x = -Math.PI / 2;
    roadLoop.rotation.z = Math.PI / 4;
    roadLoop.position.y = 0.01;
    roadLoop.scale.set(1.25, 0.92, 1);
    roadLoop.receiveShadow = true;
    scene.add(roadLoop);

    const gridHelper = new THREE.GridHelper(24, 24, 0x296ef1, 0x2a3140);
    gridHelper.position.y = 0.015;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.25;
    scene.add(gridHelper);

    const interactiveMeshes = [];
    const zoneMaterials = [];
    const fanMeshes = [];
    const beaconRings = [];
    const xrayConduits = [];

    const registerZoneMesh = (mesh, zoneId, status, baseColor, metalness = 0.35, roughness = 0.45) => {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData.zoneId = zoneId;
      interactiveMeshes.push(mesh);
      zoneMaterials.push({ mat: mesh.material, baseColor, status, metalness, roughness, zoneId });
    };

    const addBeacon = (x, y, z, status, zoneId) => {
      const col = status === "critical" ? 0xef4444 : status === "at-risk" ? 0xf59e0b : 0x22c55e;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), new THREE.MeshBasicMaterial({ color: col }));
      dot.position.set(x, y, z);
      dot.userData.zoneId = zoneId;
      scene.add(dot);
      interactiveMeshes.push(dot);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.22, 0.34, 24),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, y - 0.08, z);
      scene.add(ring);
      beaconRings.push({ ring, baseY: y - 0.08, phase: Math.random() * Math.PI * 2 });
    };

    // 1. DATA HALL 1 & 2 (Core Compute)
    const hall1Group = new THREE.Group();
    const h1Body = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 2.35, 3.8),
      new THREE.MeshStandardMaterial({ color: 0x2a3345, metalness: 0.38, roughness: 0.42 })
    );
    h1Body.position.set(-2.9, 1.175, -2.1);
    registerZoneMesh(h1Body, "hall-1", "critical", 0x2a3345);
    hall1Group.add(h1Body);

    // Architectural cladding ribs on Data Hall 1
    for (let r = -2.2; r <= 2.2; r += 0.55) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 2.25, 3.92),
        new THREE.MeshStandardMaterial({ color: 0x3b475e, metalness: 0.55, roughness: 0.3 })
      );
      rib.position.set(-2.9 + r, 1.18, -2.1);
      hall1Group.add(rib);
    }
    // Glazed clerestory window band
    const h1Glass = new THREE.Mesh(
      new THREE.BoxGeometry(5.28, 0.38, 3.88),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, emissive: 0x1e3a8a, emissiveIntensity: 0.4, metalness: 0.85, roughness: 0.12 })
    );
    h1Glass.position.set(-2.9, 1.85, -2.1);
    hall1Group.add(h1Glass);
    scene.add(hall1Group);
    addBeacon(-2.9, 2.75, -2.1, "critical", "hall-1");

    // 2. DATA HALL 3 & 4 (AI Liquid Cooled)
    const h3Body = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 2.35, 3.8),
      new THREE.MeshStandardMaterial({ color: 0x2d384c, metalness: 0.4, roughness: 0.4 })
    );
    h3Body.position.set(2.9, 1.175, -2.1);
    registerZoneMesh(h3Body, "hall-3", "on-track", 0x2d384c);
    scene.add(h3Body);

    for (let r = -2.2; r <= 2.2; r += 0.55) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 2.25, 3.92),
        new THREE.MeshStandardMaterial({ color: 0x41506b, metalness: 0.55, roughness: 0.3 })
      );
      rib.position.set(2.9 + r, 1.18, -2.1);
      scene.add(rib);
    }
    const h3Glass = new THREE.Mesh(
      new THREE.BoxGeometry(5.28, 0.38, 3.88),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0369a1, emissiveIntensity: 0.45, metalness: 0.85, roughness: 0.12 })
    );
    h3Glass.position.set(2.9, 1.85, -2.1);
    scene.add(h3Glass);
    addBeacon(2.9, 2.75, -2.1, "on-track", "hall-3");

    // Connecting Glass Spine Atrium between Halls 1-2 and 3-4
    const spine = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 2.1, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, metalness: 0.7, roughness: 0.15 })
    );
    spine.position.set(0, 1.05, -2.1);
    scene.add(spine);

    // Internal Glowing Server Rack Rows & MEP Coolant Pipes (Visible in X-Ray)
    const pipeMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.8 });
    [-3.8, -2.0, 2.0, 3.8].forEach((px) => {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.4, 12), pipeMat);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(px, 1.1, -2.1);
      pipe.visible = false;
      scene.add(pipe);
      xrayConduits.push(pipe);
    });

    // 3. ROOF CHILLER & COOLING DECK (Explodable Group + Spinning Fans)
    const roofGroup = new THREE.Group();
    const roofDeck = new THREE.Mesh(
      new THREE.BoxGeometry(10.6, 0.24, 3.3),
      new THREE.MeshStandardMaterial({ color: 0x3b4456, metalness: 0.45, roughness: 0.5 })
    );
    roofDeck.position.set(0, 2.48, -2.1);
    registerZoneMesh(roofDeck, "roof-chillers", "at-risk", 0x3b4456);
    roofGroup.add(roofDeck);

    // 8 Industrial Rooftop Chiller Units with Spinning Condenser Fans
    for (let i = 0; i < 8; i += 1) {
      const cx = -4.2 + i * 1.2;
      const unit = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.62, 1.85),
        new THREE.MeshStandardMaterial({ color: 0x526078, metalness: 0.52, roughness: 0.38 })
      );
      unit.position.set(cx, 2.91, -2.1);
      registerZoneMesh(unit, "roof-chillers", "at-risk", 0x526078);
      roofGroup.add(unit);

      // Condenser Fan Shroud + Rotating Blade Cross
      [-0.45, 0.45].forEach((fz) => {
        const shroud = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.34, 0.14, 16),
          new THREE.MeshStandardMaterial({ color: 0x1e2532, metalness: 0.6, roughness: 0.3 })
        );
        shroud.position.set(cx, 3.26, -2.1 + fz);
        roofGroup.add(shroud);

        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.52, 0.04, 0.1),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 })
        );
        blade.position.set(cx, 3.32, -2.1 + fz);
        roofGroup.add(blade);
        fanMeshes.push(blade);
      });
    }
    scene.add(roofGroup);
    addBeacon(0, 3.9, -2.1, "at-risk", "roof-chillers");

    // 4. CENTRAL UTILITY PLANT (CUP) & 6x TIER-4F GENERATOR YARD
    const cupPad = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 0.25, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x262d3b, roughness: 0.85 })
    );
    cupPad.position.set(-3.1, 0.125, 2.4);
    registerZoneMesh(cupPad, "cup", "on-track", 0x262d3b);
    scene.add(cupPad);

    for (let g = 0; g < 6; g += 1) {
      const gx = -5.0 + g * 0.76;
      const gen = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 1.05, 2.1),
        new THREE.MeshStandardMaterial({ color: 0x3e4c63, metalness: 0.5, roughness: 0.4 })
      );
      gen.position.set(gx, 0.78, 2.4);
      registerZoneMesh(gen, "cup", "on-track", 0x3e4c63);
      scene.add(gen);

      // Vertical exhaust stack
      const stack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, 1.25, 10),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 })
      );
      stack.position.set(gx, 1.75, 1.75);
      stack.castShadow = true;
      scene.add(stack);
    }
    addBeacon(-3.1, 2.6, 2.4, "on-track", "cup");

    // 5. 345kV SUBSTATION & MV TRANSFORMER YARD + BUSWAY BRIDGE
    const subPad = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.22, 3.1),
      new THREE.MeshStandardMaterial({ color: 0x232936, roughness: 0.9 })
    );
    subPad.position.set(1.85, 0.11, 2.4);
    registerZoneMesh(subPad, "substation", "on-track", 0x232936);
    scene.add(subPad);

    [0.75, 1.85, 2.95].forEach((tx) => {
      const xfmr = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 1.15, 1.1),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.62, roughness: 0.35 })
      );
      xfmr.position.set(tx, 0.78, 2.4);
      registerZoneMesh(xfmr, "substation", "on-track", 0x475569);
      scene.add(xfmr);

      // 3 HV Ceramic Bushing Insulators per Transformer
      [-0.22, 0, 0.22].forEach((bx) => {
        const bush = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.065, 0.55, 8),
          new THREE.MeshStandardMaterial({ color: 0x60a5fa, metalness: 0.3, roughness: 0.2 })
        );
        bush.position.set(tx + bx, 1.6, 2.4);
        scene.add(bush);
      });
    });

    // Overhead Copper Busway Bridge connecting Substation -> Data Hall 3
    const busBridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.26, 2.8),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.25 })
    );
    busBridge.position.set(1.85, 1.55, 0.5);
    busBridge.castShadow = true;
    scene.add(busBridge);
    addBeacon(1.85, 2.35, 2.4, "on-track", "substation");

    // 6. GATE B 60T CRANE & HEAVY-HAUL LAYDOWN PAD
    const gatePad = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.18, 3.1),
      new THREE.MeshStandardMaterial({ color: 0x2c3342, roughness: 0.88 })
    );
    gatePad.position.set(5.4, 0.09, 2.4);
    registerZoneMesh(gatePad, "gate-b", "at-risk", 0x2c3342);
    scene.add(gatePad);

    // 60t Crane Chassis + Angled Boom
    const craneBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.55, 1.4),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.4, roughness: 0.45 })
    );
    craneBase.position.set(5.3, 0.46, 2.4);
    registerZoneMesh(craneBase, "gate-b", "at-risk", 0xf59e0b);
    scene.add(craneBase);

    const craneBoom = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 3.8, 0.24),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.55, roughness: 0.35 })
    );
    craneBoom.position.set(4.8, 2.15, 1.45);
    craneBoom.rotation.x = -0.58;
    craneBoom.rotation.z = 0.22;
    registerZoneMesh(craneBoom, "gate-b", "at-risk", 0xfbbf24);
    scene.add(craneBoom);
    addBeacon(5.4, 3.4, 2.4, "at-risk", "gate-b");

    // Raycaster for 3D clicking
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerDown = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      stateRef.current.dragging = true;
      stateRef.current.moved = false;
      stateRef.current.lastX = e.clientX - rect.left;
      stateRef.current.lastY = e.clientY - rect.top;
    };

    const onPointerMove = (e) => {
      if (!stateRef.current.dragging) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const dx = x - stateRef.current.lastX;
      const dy = y - stateRef.current.lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) stateRef.current.moved = true;
      stateRef.current.targetYaw += dx * 0.008;
      stateRef.current.targetPitch = Math.max(0.2, Math.min(1.22, stateRef.current.targetPitch + dy * 0.006));
      stateRef.current.lastX = x;
      stateRef.current.lastY = y;
    };

    const onPointerUp = (e) => {
      const wasMoved = stateRef.current.moved;
      stateRef.current.dragging = false;
      if (!wasMoved) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        if (hits.length > 0) {
          const hitZoneId = hits[0].object.userData.zoneId;
          const found = ZONES.find((z) => z.id === hitZoneId);
          if (found) setSelectedZone(found);
        }
      }
    };

    const onWheel = (e) => {
      e.preventDefault();
      const next = Math.max(11, Math.min(25, stateRef.current.targetDist + e.deltaY * 0.01));
      stateRef.current.targetDist = next;
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let animId = 0;
    let tick = 0;

    const animate = () => {
      tick += 0.025;
      const st = stateRef.current;

      if (st.autoSpin && !st.dragging) {
        st.targetYaw += 0.0032;
      }

      // Smooth damped camera & explode interpolation
      st.yaw += (st.targetYaw - st.yaw) * 0.1;
      st.pitch += (st.targetPitch - st.pitch) * 0.1;
      st.dist += (st.targetDist - st.dist) * 0.1;
      st.explodeVal += ((st.exploded ? 1 : 0) - st.explodeVal) * 0.1;

      // Update camera orbit position
      camera.position.x = Math.sin(st.yaw) * Math.cos(st.pitch) * st.dist;
      camera.position.y = Math.sin(st.pitch) * st.dist + 1.4;
      camera.position.z = Math.cos(st.yaw) * Math.cos(st.pitch) * st.dist;
      camera.lookAt(0, 1.0, 0);

      // Spin rooftop condenser fans continuously
      fanMeshes.forEach((blade, i) => {
        blade.rotation.y += 0.16 + (i % 3) * 0.03;
      });

      // Smoothly lift exploded roof chiller deck
      roofGroup.position.y = st.explodeVal * 2.1 + (st.explodeVal > 0.05 ? Math.sin(tick * 1.6) * 0.06 * st.explodeVal : 0);

      // Pulse status beacon rings
      beaconRings.forEach((b) => {
        const s = 1 + ((Math.sin(tick * 2.4 + b.phase) + 1) * 0.45);
        b.ring.scale.set(s, s, 1);
      });

      // Live material update for Architectural / MEP X-Ray / Thermal / Light-Dark Theme
      const isLight = st.theme === "light";
      groundMat.color.setHex(isLight ? 0xe6e9f0 : 0x14171f);
      roadMat.color.setHex(isLight ? 0xcfd6e3 : 0x1f2430);
      hemiLight.intensity = isLight ? 1.25 : 0.95;

      const isXray = st.viewMode === "xray";
      xrayConduits.forEach((p) => { p.visible = isXray; });

      zoneMaterials.forEach((zm) => {
        const override = statusHex(zm.status, st.viewMode);
        const isSel = zm.zoneId === st.selectedId;
        if (override !== null) {
          zm.mat.color.setHex(override);
        } else {
          zm.mat.color.setHex(isLight ? 0xdbe2ef : zm.baseColor);
        }
        zm.mat.wireframe = isXray;
        zm.mat.transparent = isXray;
        zm.mat.opacity = isXray ? 0.55 : 1;
        zm.mat.emissive.setHex(isSel ? 0x296ef1 : 0x000000);
        zm.mat.emissiveIntensity = isSel ? 0.28 : 0;
      });

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("wheel", onWheel);
      renderer.dispose();
    };
  }, []);

  const focusZone = (z) => {
    setSelectedZone(z);
    setAutoSpin(false);
    stateRef.current.targetYaw = z.cam.yaw;
    stateRef.current.targetPitch = z.cam.pitch;
    stateRef.current.targetDist = z.cam.dist;
    setZoom(z.cam.dist);
  };

  return (
    <div className="brix-3d-shell">
      <div className="brix-3d-toolbar">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[
            { id: "arch", label: "WebGL Architectural" },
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
            {exploded ? "Collapse Roof" : "Explode Roof"}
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
            onClick={() => setZoom((z) => Math.max(11, +(z - 1.8).toFixed(1)))}
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            className="brix-btn brix-btn--ghost brix-btn--sm"
            onClick={() => setZoom((z) => Math.min(24, +(z + 1.8).toFixed(1)))}
            aria-label="Zoom out"
          >
            -
          </button>
        </div>
      </div>

      {/* Quick Camera Preset Pills */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {ZONES.map((z) => (
          <button
            key={z.id}
            type="button"
            className={`brix-btn brix-btn--sm ${selectedZone?.id === z.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
            style={{ fontSize: 11.5, minHeight: 28, padding: "0 10px" }}
            onClick={() => focusZone(z)}
          >
            <span
              className="brix-legend-dot"
              style={{ background: z.status === "critical" ? "#ef4444" : z.status === "at-risk" ? "#f59e0b" : "#22c55e" }}
            />
            {z.name.split(" (")[0]}
          </button>
        ))}
      </div>

      <div className={`brix-3d-stage ${compact ? "is-compact" : ""}`}>
        <div ref={mountRef} className="brix-3d-canvas" />
        <div className="brix-3d-hint">Real-time WebGL 3D · Drag to orbit · Scroll to zoom · Click any building</div>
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
