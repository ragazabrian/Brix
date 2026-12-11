/* Brix Studio-Grade WebGL 3D Hyperscale Data Center Digital Twin (Three.js + Studio IBL + Physical PBR)
 * PMREM RoomEnvironment Reflections · MeshPhysicalMaterial Glass & Clearcoat · Procedural Rack/Floor Textures · Explode & Walk-Inside
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const CAMPUS_PROFILES = [
  { id: "dfw-11", short: "DFW 11.034", name: "DFW 11.034 · Dallas Hyperscale", spec: "148 MW · Dual-Hall BX-200 Liquid-Cooled AI Campus · Irving, TX" },
  { id: "iad-08", short: "IAD 08.112", name: "IAD 08.112 · Ashburn Critical Core", spec: "210 MW · Multi-Story Data Center Alley + Glass Atrium · Ashburn, VA" },
  { id: "cmh-05", short: "CMH 05.019", name: "CMH 05.019 · Columbus AI Cluster", spec: "330 MW · Active Structural Steel & Dual Tower Cranes · New Albany, OH" },
  { id: "phx-03", short: "PHX 03.008", name: "PHX 03.008 · Mesa Edge Facility", spec: "120 MW · Solar Carport Canopies & Desert Cooling Yard · Mesa, AZ" },
  { id: "pdx-02", short: "PDX 02.041", name: "PDX 02.041 · Hillsboro Compute", spec: "180 MW · 345kV Hydro Substation Gantries & Free-Air Cooling · OR" },
  { id: "slc-04", short: "SLC 04.012", name: "SLC 04.012 · Salt Lake Mega-Site", spec: "280 MW · 3-Hall Brix Sprints Mega-Campus & Extended CUP · West Jordan, UT" }
];

const PARTS = [
  {
    id: "hall-1",
    name: "Data Hall 1 & 2 Shell (Core Compute)",
    code: "OFCI-EL-0001",
    layer: "shell",
    status: "critical",
    readiness: 82,
    mw: "36 MW",
    detail: "Anodized aluminum & precast architectural envelope · UPS Switchgear -15d float · Click 'Visit Inside' to tour"
  },
  {
    id: "hall-3",
    name: "Data Hall 3 & 4 Shell (AI Liquid Cooled)",
    code: "OFCI-ME-0002",
    layer: "shell",
    status: "on-track",
    readiness: 94,
    mw: "48 MW",
    detail: "High-density AI compute hall · OCP ORv3 Direct-to-Chip manifolds pressurized · 94% ready to commission"
  },
  {
    id: "interior-racks",
    name: "Interior GPU Rack Aisles (Cold Aisle Containment)",
    code: "OFCI-LC-0003",
    layer: "interior",
    status: "on-track",
    readiness: 92,
    mw: "120 kW/Rack",
    detail: "12 liquid-cooled AI GPU cabinet rows · 48V DC busbar · Cold aisle 68°F · Micro-perforated telemetry doors"
  },
  {
    id: "interior-ups",
    name: "Interior 3.0 MW UPS Switchgear Lineup",
    code: "OFCI-EL-0001",
    layer: "interior",
    status: "critical",
    readiness: 74,
    mw: "3.0 MW N+2",
    detail: "Main-Tie-Main 13.8kV switchgear & lithium battery cabinets · VoltaGrid Log v14 recovery active"
  },
  {
    id: "mep-busway",
    name: "Overhead 4000A Copper Busway & Coolant Headers",
    code: "OFCI-EL-0004",
    layer: "mep",
    status: "on-track",
    readiness: 97,
    mw: "4000A · 150 PSI",
    detail: "Dual-fed sandwich copper busway + insulated supply/return chilled-water headers"
  },
  {
    id: "roof-chillers",
    name: "Roof Chiller & Condenser Fan Deck",
    code: "OFCI-ME-0014",
    layer: "roof",
    status: "at-risk",
    readiness: 76,
    mw: "12x 2,200T",
    detail: "8 Aether centrifugal chillers with spinning condenser fans · Crane lift 09:30 to 11:30"
  },
  {
    id: "cup",
    name: "Central Utility Plant & 6x Generator Yard",
    code: "OFCI-GN-0008",
    layer: "yard",
    status: "on-track",
    readiness: 91,
    mw: "64 MW Gen",
    detail: "6x Tier-4F standby diesel generators with stainless acoustic exhaust stacks · FAT passed"
  },
  {
    id: "substation",
    name: "345kV Substation & MV Transformer Yard",
    code: "OFCI-EL-0004",
    layer: "yard",
    status: "on-track",
    readiness: 97,
    mw: "120 MVA",
    detail: "3x 120 MVA step-down transformers with finned radiators, ceramic bushings & copper busway bridge"
  },
  {
    id: "gate-b",
    name: "Gate B 60t Crane & Laydown Pad",
    code: "DEL-108",
    layer: "yard",
    status: "at-risk",
    readiness: 68,
    mw: "60t Crane",
    detail: "Concrete pour overlap at 10:00 CST · Reroute to Gate A active"
  }
];

const INTERIOR_SPOTS = [
  { id: "aisle-ai", label: "Hall 3–4 GPU Aisle", pos: [2.9, 1.02, -0.45], partId: "interior-racks" },
  { id: "aisle-ups", label: "Hall 1–2 UPS Room", pos: [-2.9, 1.02, -0.45], partId: "interior-ups" },
  { id: "atrium", label: "Central Glass Spine", pos: [0.0, 1.15, 0.15], partId: "mep-busway" }
];

// Procedural Studio PBR Texture: Anti-Static Raised Data Center Floor Tiles
function createRaisedFloorTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1d2432";
  ctx.fillRect(0, 0, 512, 512);
  const step = 64;
  for (let x = 0; x < 512; x += step) {
    for (let y = 0; y < 512; y += step) {
      ctx.fillStyle = (x + y) % 128 === 0 ? "#21293a" : "#1b2230";
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
      ctx.strokeStyle = "rgba(148,163,184,0.16)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, step - 1, step - 1);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 2.2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural Studio PBR Texture: Liquid-Cooled GPU Server Rack Front Mesh & Telemetry LEDs
function createServerRackTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0b0f18";
  ctx.fillRect(0, 0, 256, 512);

  // Blade chassis slots
  for (let y = 20; y < 492; y += 22) {
    ctx.fillStyle = "#141b2b";
    ctx.fillRect(16, y, 224, 16);
    ctx.fillStyle = "#090d14";
    ctx.fillRect(24, y + 3, 174, 10);
    // Glowing telemetry LEDs per blade
    ctx.fillStyle = y % 66 === 0 ? "#38bdf8" : "#22c55e";
    ctx.fillRect(208, y + 5, 10, 5);
    ctx.fillStyle = "#296ef1";
    ctx.fillRect(222, y + 5, 8, 5);
  }
  // Brushed frame bezel
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 250, 506);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural Studio PBR Texture: Architectural Cladding Panels
function createFacadeTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#3b475d");
  grad.addColorStop(1, "#252e3f");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);
  for (let x = 0; x < 512; x += 32) {
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(x, 0, 2, 256);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(x + 2, 0, 2, 256);
  }
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.lineTo(512, 128);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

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

export default function BuildingTwin3D({
  theme = "dark",
  compact = false,
  campusId: controlledCampusId,
  onCampusChange,
  onInspectZone,
  onAskAi,
  title,
  subtitle,
  onOpenFull,
  openFullLabel = "Open Full 3D Sites View →",
  defaultHudVisible = true
}) {
  const mountRef = useRef(null);
  const [hudVisible, setHudVisible] = useState(defaultHudVisible);
  const [internalCampusId, setInternalCampusId] = useState(controlledCampusId || "dfw-11");
  const activeCampusId = controlledCampusId || internalCampusId;
  const activeCampus = CAMPUS_PROFILES.find((c) => c.id === activeCampusId) || CAMPUS_PROFILES[0];

  const handleSelectCampus = (id) => {
    setInternalCampusId(id);
    onCampusChange?.(id);
  };

  const [viewMode, setViewMode] = useState("arch");
  const [explodePct, setExplodePct] = useState(0);
  const [insideMode, setInsideMode] = useState(false);
  const [insideSpotId, setInsideSpotId] = useState("aisle-ai");
  const [autoSpin, setAutoSpin] = useState(true);
  const [selectedPart, setSelectedPart] = useState(PARTS[2]);
  const [layers, setLayers] = useState({ roof: true, shell: true, mep: true, interior: true, yard: true });

  const stateRef = useRef({
    campusId: activeCampusId,
    viewMode: "arch",
    explodeTarget: 0,
    explodeCur: 0,
    insideMode: false,
    autoSpin: true,
    theme,
    selectedId: PARTS[2].id,
    hoverId: null,
    layers: { roof: true, shell: true, mep: true, interior: true, yard: true },
    yaw: -0.66,
    pitch: 0.48,
    dist: compact ? 18.2 : 15.8,
    targetYaw: -0.66,
    targetPitch: 0.48,
    targetDist: compact ? 18.2 : 15.8,
    inPos: new THREE.Vector3(2.9, 1.02, -0.45),
    inTargetPos: new THREE.Vector3(2.9, 1.02, -0.45),
    inYaw: Math.PI,
    inPitch: -0.04,
    dragging: false,
    moved: false,
    lastX: 0,
    lastY: 0,
    keys: {}
  });

  useEffect(() => {
    stateRef.current.campusId = activeCampusId;
    stateRef.current.viewMode = viewMode;
    stateRef.current.explodeTarget = explodePct / 100;
    stateRef.current.insideMode = insideMode;
    stateRef.current.autoSpin = autoSpin;
    stateRef.current.theme = theme;
    stateRef.current.selectedId = selectedPart?.id || PARTS[0].id;
    stateRef.current.layers = layers;
  }, [activeCampusId, viewMode, explodePct, insideMode, autoSpin, theme, selectedPart, layers]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 140);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Real Studio IBL Environment Reflections (Brix 3D / Brix Studio Keynote Look)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // 3-Point Studio Lighting Rig (Warm Sun Key + Cool Cyan Rim + Soft Indigo Fill)
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.72);
    scene.add(hemiLight);

    const keySun = new THREE.DirectionalLight(0xfff7ed, 1.85);
    keySun.position.set(14, 24, 14);
    keySun.castShadow = true;
    keySun.shadow.mapSize.set(2048, 2048);
    keySun.shadow.camera.near = 2;
    keySun.shadow.camera.far = 60;
    keySun.shadow.camera.left = -15;
    keySun.shadow.camera.right = 15;
    keySun.shadow.camera.top = 15;
    keySun.shadow.camera.bottom = -15;
    keySun.shadow.bias = -0.0004;
    keySun.shadow.radius = 3.5;
    scene.add(keySun);

    const rimCyan = new THREE.DirectionalLight(0x60a5fa, 0.9);
    rimCyan.position.set(-16, 11, -12);
    scene.add(rimCyan);

    const fillIndigo = new THREE.DirectionalLight(0x818cf8, 0.45);
    fillIndigo.position.set(10, 6, -16);
    scene.add(fillIndigo);

    // Interior Cleanroom Ceiling Lights
    const hallLight1 = new THREE.PointLight(0x93c5fd, 1.8, 10);
    hallLight1.position.set(-2.9, 2.05, -2.1);
    scene.add(hallLight1);

    const hallLight2 = new THREE.PointLight(0xbae6fd, 2.1, 10);
    hallLight2.position.set(2.9, 2.05, -2.1);
    scene.add(hallLight2);

    // Procedural PBR Textures
    const floorTex = createRaisedFloorTexture();
    const rackTex = createServerRackTexture();
    const facadeTex = createFacadeTexture();

    // Sleek Rounded Architectural Studio Plinth (Brix 3D / Brix Studio Pedestal)
    const plinthMat = new THREE.MeshPhysicalMaterial({
      color: 0x12161f,
      roughness: 0.55,
      metalness: 0.15,
      clearcoat: 0.25,
      clearcoatRoughness: 0.4
    });
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(11.6, 12.1, 0.42, 64), plinthMat);
    plinth.position.y = -0.22;
    plinth.receiveShadow = true;
    scene.add(plinth);

    // Subtle glowing architectural perimeter ring around the studio plinth
    const plinthRim = new THREE.Mesh(
      new THREE.TorusGeometry(11.65, 0.045, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0x296ef1, transparent: true, opacity: 0.55 })
    );
    plinthRim.rotation.x = Math.PI / 2;
    plinthRim.position.y = -0.01;
    scene.add(plinthRim);

    // Raised Data Center Interior Cleanroom Floor
    const raisedFloor = new THREE.Mesh(
      new THREE.BoxGeometry(11.1, 0.1, 3.9),
      new THREE.MeshPhysicalMaterial({ map: floorTex, roughness: 0.28, metalness: 0.18, clearcoat: 0.4 })
    );
    raisedFloor.position.set(0, 0.05, -2.1);
    raisedFloor.receiveShadow = true;
    scene.add(raisedFloor);

    // Modular Explodable Groups
    const shellLeftGroup = new THREE.Group();
    const shellRightGroup = new THREE.Group();
    const interiorGroup = new THREE.Group();
    const mepGroup = new THREE.Group();
    const roofGroup = new THREE.Group();
    const cupGroup = new THREE.Group();
    const subGroup = new THREE.Group();
    const gateGroup = new THREE.Group();
    scene.add(shellLeftGroup, shellRightGroup, interiorGroup, mepGroup, roofGroup, cupGroup, subGroup, gateGroup);

    const interactiveMeshes = [];
    const partMaterials = [];
    const fanMeshes = [];
    const ledMeshes = [];

    const registerPart = (mesh, partId, status, baseColor, opts = {}) => {
      mesh.castShadow = !opts.noShadow;
      mesh.receiveShadow = true;
      mesh.userData.partId = partId;
      interactiveMeshes.push(mesh);
      partMaterials.push({ mat: mesh.material, baseColor, status, partId, keepColor: !!opts.keepColor });
    };

    // ==================== A. INTERIOR GPU RACKS & UPS SWITCHGEAR ====================
    for (let row = 0; row < 2; row += 1) {
      const rx = row === 0 ? 1.55 : 4.25;
      for (let c = 0; c < 6; c += 1) {
        const rz = -3.45 + c * 0.54;
        const rackMat = new THREE.MeshPhysicalMaterial({
          map: rackTex,
          color: 0xffffff,
          metalness: 0.62,
          roughness: 0.26,
          clearcoat: 0.35
        });
        const rack = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.66, 0.45), rackMat);
        rack.position.set(rx, 0.93, rz);
        registerPart(rack, "interior-racks", "on-track", 0xffffff, { keepColor: true });
        interiorGroup.add(rack);

        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.035, 1.38, 0.06),
          new THREE.MeshBasicMaterial({ color: c % 2 === 0 ? 0x38bdf8 : 0x22c55e })
        );
        led.position.set(row === 0 ? rx + 0.38 : rx - 0.38, 0.94, rz);
        interiorGroup.add(led);
        ledMeshes.push({ mesh: led, phase: c * 0.8 + row });
      }
    }

    // Glowing Cold Aisle Glass Containment Strip
    const aisleGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 3.35),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.2, side: THREE.DoubleSide })
    );
    aisleGlow.rotation.x = -Math.PI / 2;
    aisleGlow.position.set(2.9, 0.11, -2.1);
    interiorGroup.add(aisleGlow);

    // Hall 1 & 2: Interior 3.0 MW UPS Switchgear Lineup
    for (let u = 0; u < 5; u += 1) {
      const uz = -3.3 + u * 0.62;
      const upsMat1 = new THREE.MeshPhysicalMaterial({ color: 0x334155, metalness: 0.68, roughness: 0.25, clearcoat: 0.4 });
      const upsLeft = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.74, 0.52), upsMat1);
      upsLeft.position.set(-4.15, 0.97, uz);
      registerPart(upsLeft, "interior-ups", "critical", 0x334155, { keepColor: true });
      interiorGroup.add(upsLeft);

      const upsMat2 = new THREE.MeshPhysicalMaterial({ color: 0x1e293b, metalness: 0.68, roughness: 0.25, clearcoat: 0.4 });
      const upsRight = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.74, 0.52), upsMat2);
      upsRight.position.set(-1.65, 0.97, uz);
      registerPart(upsRight, "interior-ups", "critical", 0x1e293b, { keepColor: true });
      interiorGroup.add(upsRight);

      const ind = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.14, 0.3),
        new THREE.MeshBasicMaterial({ color: u === 0 ? 0xef4444 : 0x22c55e })
      );
      ind.position.set(-3.71, 1.54, uz);
      interiorGroup.add(ind);
    }

    // ==================== B. OVERHEAD COPPER BUSWAY & COOLANT MANIFOLDS ====================
    [-4.15, -1.65, 1.55, 4.25].forEach((bx) => {
      const bus = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.14, 3.5),
        new THREE.MeshPhysicalMaterial({ color: 0xd97706, metalness: 0.92, roughness: 0.18, clearcoat: 0.5 })
      );
      bus.position.set(bx, 2.0, -2.1);
      registerPart(bus, "mep-busway", "on-track", 0xd97706, { keepColor: true });
      mepGroup.add(bus);

      const pipe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 3.5, 16),
        new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.3, metalness: 0.72, roughness: 0.18, clearcoat: 0.6 })
      );
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(bx + (bx > 0 ? -0.22 : 0.22), 2.12, -2.1);
      registerPart(pipe, "mep-busway", "on-track", 0x0ea5e9, { keepColor: true });
      mepGroup.add(pipe);
    });

    const mainBus = new THREE.Mesh(
      new THREE.BoxGeometry(9.4, 0.18, 0.26),
      new THREE.MeshPhysicalMaterial({ color: 0xd97706, metalness: 0.92, roughness: 0.18, clearcoat: 0.5 })
    );
    mainBus.position.set(0, 2.18, -0.55);
    registerPart(mainBus, "mep-busway", "on-track", 0xd97706, { keepColor: true });
    mepGroup.add(mainBus);

    // ==================== C. ARCHITECTURAL GLASS & CLADDING SHELLS ====================
    const buildStudioHallShell = (group, cx, partId, status, baseColor, accentGlass) => {
      const makeWallMat = () => new THREE.MeshPhysicalMaterial({
        map: facadeTex,
        color: baseColor,
        metalness: 0.45,
        roughness: 0.34,
        clearcoat: 0.2,
        side: THREE.DoubleSide
      });

      const backW = new THREE.Mesh(new THREE.BoxGeometry(5.22, 2.38, 0.16), makeWallMat());
      backW.position.set(cx, 1.24, -4.0);
      registerPart(backW, partId, status, baseColor);
      group.add(backW);

      const sideX = cx < 0 ? cx - 2.54 : cx + 2.54;
      const sideW = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.38, 3.84), makeWallMat());
      sideW.position.set(sideX, 1.24, -2.1);
      registerPart(sideW, partId, status, baseColor);
      group.add(sideW);

      const frontL = new THREE.Mesh(new THREE.BoxGeometry(1.72, 2.38, 0.16), makeWallMat());
      frontL.position.set(cx - 1.75, 1.24, -0.2);
      registerPart(frontL, partId, status, baseColor);
      group.add(frontL);

      const frontR = new THREE.Mesh(new THREE.BoxGeometry(1.72, 2.38, 0.16), makeWallMat());
      frontR.position.set(cx + 1.75, 1.24, -0.2);
      registerPart(frontR, partId, status, baseColor);
      group.add(frontR);

      // Frosted Physical Glass Clerestory Fascia
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: accentGlass,
        emissive: accentGlass,
        emissiveIntensity: 0.28,
        metalness: 0.1,
        roughness: 0.08,
        transmission: 0.65,
        thickness: 0.3,
        clearcoat: 1.0
      });
      const headerGlass = new THREE.Mesh(new THREE.BoxGeometry(5.26, 0.38, 0.2), glassMat);
      headerGlass.position.set(cx, 2.22, -0.18);
      group.add(headerGlass);
    };

    buildStudioHallShell(shellLeftGroup, -2.9, "hall-1", "critical", 0xb8c4d9, 0x2563eb);
    buildStudioHallShell(shellRightGroup, 2.9, "hall-3", "on-track", 0xc2cde0, 0x0ea5e9);

    // ==================== D. ROOF CHILLER DECK & SPINNING CONDENSER FANS ====================
    const roofDeck = new THREE.Mesh(
      new THREE.BoxGeometry(10.85, 0.24, 3.96),
      new THREE.MeshPhysicalMaterial({ color: 0x3b4456, metalness: 0.52, roughness: 0.38, clearcoat: 0.2 })
    );
    roofDeck.position.set(0, 2.52, -2.1);
    registerPart(roofDeck, "roof-chillers", "at-risk", 0x3b4456);
    roofGroup.add(roofDeck);

    for (let i = 0; i < 8; i += 1) {
      const cx = -4.2 + i * 1.2;
      const unit = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.64, 1.88),
        new THREE.MeshPhysicalMaterial({ color: 0x64748b, metalness: 0.65, roughness: 0.28, clearcoat: 0.3 })
      );
      unit.position.set(cx, 2.96, -2.1);
      registerPart(unit, "roof-chillers", "at-risk", 0x64748b);
      roofGroup.add(unit);

      [-0.46, 0.46].forEach((fz) => {
        const shroud = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.34, 0.14, 24),
          new THREE.MeshPhysicalMaterial({ color: 0x1e2532, metalness: 0.72, roughness: 0.24 })
        );
        shroud.position.set(cx, 3.31, -2.1 + fz);
        roofGroup.add(shroud);

        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.54, 0.04, 0.1),
          new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, metalness: 0.88, roughness: 0.18 })
        );
        blade.position.set(cx, 3.37, -2.1 + fz);
        roofGroup.add(blade);
        fanMeshes.push(blade);
      });
    }

    // ==================== E. CUP GENERATOR YARD, 345KV SUBSTATION & 60T CRANE ====================
    const cupPad = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 0.22, 3.2),
      new THREE.MeshPhysicalMaterial({ color: 0x262d3b, roughness: 0.65, metalness: 0.18 })
    );
    cupPad.position.set(-3.1, 0.11, 2.4);
    registerPart(cupPad, "cup", "on-track", 0x262d3b);
    cupGroup.add(cupPad);

    for (let g = 0; g < 6; g += 1) {
      const gx = -5.0 + g * 0.76;
      const gen = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 1.08, 2.12),
        new THREE.MeshPhysicalMaterial({ color: 0x475569, metalness: 0.64, roughness: 0.28, clearcoat: 0.3 })
      );
      gen.position.set(gx, 0.78, 2.4);
      registerPart(gen, "cup", "on-track", 0x475569);
      cupGroup.add(gen);

      const stack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, 1.28, 16),
        new THREE.MeshPhysicalMaterial({ color: 0xcbd5e1, metalness: 0.92, roughness: 0.14 })
      );
      stack.position.set(gx, 1.74, 1.75);
      cupGroup.add(stack);
    }

    const subPad = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.22, 3.1),
      new THREE.MeshPhysicalMaterial({ color: 0x232936, roughness: 0.68, metalness: 0.15 })
    );
    subPad.position.set(1.85, 0.11, 2.4);
    registerPart(subPad, "substation", "on-track", 0x232936);
    subGroup.add(subPad);

    [0.75, 1.85, 2.95].forEach((tx) => {
      const xfmr = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 1.18, 1.12),
        new THREE.MeshPhysicalMaterial({ color: 0x526078, metalness: 0.72, roughness: 0.26, clearcoat: 0.35 })
      );
      xfmr.position.set(tx, 0.8, 2.4);
      registerPart(xfmr, "substation", "on-track", 0x526078);
      subGroup.add(xfmr);

      [-0.22, 0, 0.22].forEach((bx) => {
        const bush = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.068, 0.58, 14),
          new THREE.MeshPhysicalMaterial({ color: 0x60a5fa, metalness: 0.25, roughness: 0.12, clearcoat: 0.9 })
        );
        bush.position.set(tx + bx, 1.62, 2.4);
        subGroup.add(bush);
      });
    });

    const gatePad = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.18, 3.1),
      new THREE.MeshPhysicalMaterial({ color: 0x2c3342, roughness: 0.68, metalness: 0.15 })
    );
    gatePad.position.set(5.4, 0.09, 2.4);
    registerPart(gatePad, "gate-b", "at-risk", 0x2c3342);
    gateGroup.add(gatePad);

    const craneBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.96, 0.56, 1.42),
      new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, metalness: 0.5, roughness: 0.3, clearcoat: 0.6 })
    );
    craneBase.position.set(5.3, 0.46, 2.4);
    registerPart(craneBase, "gate-b", "at-risk", 0xf59e0b, { keepColor: true });
    gateGroup.add(craneBase);

    const craneBoom = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 3.85, 0.24),
      new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, metalness: 0.62, roughness: 0.25, clearcoat: 0.5 })
    );
    craneBoom.position.set(4.8, 2.18, 1.45);
    craneBoom.rotation.x = -0.58;
    craneBoom.rotation.z = 0.22;
    registerPart(craneBoom, "gate-b", "at-risk", 0xfbbf24, { keepColor: true });
    gateGroup.add(craneBoom);

    // ==================== F. PROJECT-SPECIFIC 3D CAMPUS ARCHITECTURE & SITE ENVIRONMENTS ====================
    const variantGroups = {
      "dfw-11": new THREE.Group(),
      "iad-08": new THREE.Group(),
      "cmh-05": new THREE.Group(),
      "phx-03": new THREE.Group(),
      "pdx-02": new THREE.Group(),
      "slc-04": new THREE.Group()
    };
    Object.values(variantGroups).forEach((vg) => {
      vg.visible = false;
      scene.add(vg);
    });

    const steelMat = new THREE.MeshPhysicalMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.28 });
    const concreteMat = new THREE.MeshPhysicalMaterial({ color: 0xd6d3d1, roughness: 0.72, metalness: 0.08 });
    const trunkMat = new THREE.MeshPhysicalMaterial({ color: 0x5c4033, roughness: 0.9, metalness: 0.02 });
    const animatedCranes = [];

    // 1. DFW 11.034 (Dallas / Irving, TX): Thermal buffer tanks, overhead busway bridge & perimeter security bollards
    [-6.9, -6.9].forEach((tx, idx) => {
      const tank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.72, 0.72, 2.35, 24),
        new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, metalness: 0.65, roughness: 0.22, clearcoat: 0.45 })
      );
      tank.position.set(tx, 1.18, -3.1 + idx * 1.9);
      tank.castShadow = true;
      variantGroups["dfw-11"].add(tank);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.1, 24), steelMat);
      cap.position.set(tx, 2.38, -3.1 + idx * 1.9);
      variantGroups["dfw-11"].add(cap);
    });
    const dfwBridge = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.48, 0.95),
      new THREE.MeshPhysicalMaterial({ color: 0x2563eb, emissive: 0x1d4ed8, emissiveIntensity: 0.25, metalness: 0.5, roughness: 0.25 })
    );
    dfwBridge.position.set(-5.8, 1.95, -2.15);
    variantGroups["dfw-11"].add(dfwBridge);
    for (let b = -5; b <= 5; b += 1) {
      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 10), steelMat);
      bollard.position.set(b * 1.5, 0.21, 5.8);
      variantGroups["dfw-11"].add(bollard);
    }

    // 2. IAD 08.112 (Ashburn, VA · Data Center Alley): 2-story glass atrium, skybridge, architectural fins & Loudoun forest
    const iadGlassMat = new THREE.MeshPhysicalMaterial({ color: 0x1d4ed8, emissive: 0x2563eb, emissiveIntensity: 0.24, metalness: 0.12, roughness: 0.06, transmission: 0.58, clearcoat: 1.0 });
    const iadAtrium = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.6, 2.4), iadGlassMat);
    iadAtrium.position.set(0, 1.8, 0.85);
    iadAtrium.castShadow = true;
    variantGroups["iad-08"].add(iadAtrium);
    const iadSkybridge = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.78, 0.92), iadGlassMat);
    iadSkybridge.position.set(0, 2.95, -1.35);
    variantGroups["iad-08"].add(iadSkybridge);
    for (let f = -1.4; f <= 1.4; f += 0.45) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.65, 0.22), steelMat);
      fin.position.set(f, 1.82, 2.08);
      variantGroups["iad-08"].add(fin);
    }
    const iadLawn = new THREE.Mesh(
      new THREE.RingGeometry(8.6, 11.4, 48),
      new THREE.MeshPhysicalMaterial({ color: 0x15803d, roughness: 0.92, metalness: 0.02, side: THREE.DoubleSide })
    );
    iadLawn.rotation.x = -Math.PI / 2;
    iadLawn.position.y = 0.02;
    variantGroups["iad-08"].add(iadLawn);
    for (let i = 0; i < 16; i += 1) {
      const ang = (i / 16) * Math.PI * 2;
      const rad = 9.4 + (i % 3) * 0.55;
      const tx = Math.cos(ang) * rad;
      const tz = Math.sin(ang) * rad;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.7, 8), trunkMat);
      trunk.position.set(tx, 0.35, tz);
      const canopy = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.62 + (i % 2) * 0.18, 0),
        new THREE.MeshPhysicalMaterial({ color: i % 2 === 0 ? 0x166534 : 0x15803d, roughness: 0.85 })
      );
      canopy.position.set(tx, 1.05, tz);
      variantGroups["iad-08"].add(trunk, canopy);
    }

    // 3. CMH 05.019 (New Albany / Columbus, OH): Full structural steel skeleton wing + dual animated tower cranes + trailers
    for (let sx = 0; sx < 4; sx += 1) {
      for (let sz = 0; sz < 3; sz += 1) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.4, 0.15), steelMat);
        col.position.set(5.9 + sx * 0.85, 1.7, -3.6 + sz * 1.45);
        variantGroups["cmh-05"].add(col);
      }
      const girder = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 3.05), steelMat);
      girder.position.set(5.9 + sx * 0.85, 3.35, -2.15);
      variantGroups["cmh-05"].add(girder);
    }
    for (let sz = 0; sz < 3; sz += 1) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.16, 0.14), steelMat);
      beam.position.set(7.18, 3.35, -3.6 + sz * 1.45);
      variantGroups["cmh-05"].add(beam);
      const midBeam = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.12, 0.12), steelMat);
      midBeam.position.set(7.18, 1.8, -3.6 + sz * 1.45);
      variantGroups["cmh-05"].add(midBeam);
    }
    [-6.2, 6.8].forEach((cx, idx) => {
      const mast = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 6.6, 0.36),
        new THREE.MeshPhysicalMaterial({ color: 0xf97316, metalness: 0.55, roughness: 0.28 })
      );
      mast.position.set(cx, 3.3, idx === 0 ? -0.4 : -2.6);
      variantGroups["cmh-05"].add(mast);

      const jibPivot = new THREE.Group();
      jibPivot.position.set(cx, 6.45, idx === 0 ? -0.4 : -2.6);
      const jib = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 0.24, 0.26),
        new THREE.MeshPhysicalMaterial({ color: 0xfb923c, metalness: 0.6, roughness: 0.26 })
      );
      jib.position.x = 1.4;
      const counter = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.52, 0.55), concreteMat);
      counter.position.x = -1.45;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 0.48), iadGlassMat);
      cab.position.set(0.35, -0.32, 0.28);
      jibPivot.add(jib, counter, cab);
      variantGroups["cmh-05"].add(jibPivot);
      animatedCranes.push({ pivot: jibPivot, base: idx === 0 ? 0.3 : 2.6, amp: 0.45, speed: 0.32 + idx * 0.11 });
    });

    // 4. PHX 03.008 (Mesa, AZ · Sonoran Desert): Photovoltaic solar carports, evaporative cooling towers & desert boulders
    const solarMat = new THREE.MeshPhysicalMaterial({ color: 0x0c1e4a, emissive: 0x1d4ed8, emissiveIntensity: 0.32, metalness: 0.85, roughness: 0.1, clearcoat: 1.0 });
    [-4.6, -1.6, 1.6, 4.6].forEach((px) => {
      [4.7, 6.7].forEach((pz) => {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.08, 1.5), solarMat);
        panel.position.set(px, 1.32, pz);
        panel.rotation.x = 0.26;
        panel.castShadow = true;
        variantGroups["phx-03"].add(panel);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.25, 10), steelMat);
        post.position.set(px, 0.62, pz);
        variantGroups["phx-03"].add(post);
      });
    });
    [-7.2, -7.2].forEach((tx, idx) => {
      const tower = new THREE.Mesh(
        new THREE.CylinderGeometry(0.88, 1.15, 2.5, 24),
        new THREE.MeshPhysicalMaterial({ color: 0xe7e5e4, roughness: 0.55, metalness: 0.15 })
      );
      tower.position.set(tx, 1.25, -3.2 + idx * 2.5);
      variantGroups["phx-03"].add(tower);
    });
    const desertMat = new THREE.MeshPhysicalMaterial({ color: 0xb45309, roughness: 0.9, metalness: 0.04 });
    [[-8.5, 3.2], [8.4, 2.5], [7.8, -5.2], [-8.1, -5.6]].forEach(([bx, bz], idx) => {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + (idx % 2) * 0.25, 0), desertMat);
      rock.scale.set(1.4, 0.65, 1.1);
      rock.position.set(bx, 0.25, bz);
      variantGroups["phx-03"].add(rock);
    });

    // 5. PDX 02.041 (Hillsboro, OR · Pacific Northwest Hydro): 345kV gantries, Douglas firs & mass-timber admin wing
    [0.4, 3.2].forEach((gx) => {
      const towerL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.6, 0.2), steelMat);
      towerL.position.set(gx, 2.3, 5.2);
      const towerR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.6, 0.2), steelMat);
      towerR.position.set(gx, 2.3, 1.4);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 4.1), steelMat);
      beam.position.set(gx, 4.35, 3.3);
      variantGroups["pdx-02"].add(towerL, towerR, beam);
    });
    [2.1, 3.3, 4.5].forEach((cz) => {
      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 2.9, 8),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      cable.rotation.z = Math.PI / 2;
      cable.position.set(1.8, 4.25, cz);
      variantGroups["pdx-02"].add(cable);
    });
    const timberWing = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.65, 2.1),
      new THREE.MeshPhysicalMaterial({ color: 0x92400e, roughness: 0.62, metalness: 0.08 })
    );
    timberWing.position.set(-7.1, 0.85, 0.8);
    variantGroups["pdx-02"].add(timberWing);
    for (let i = 0; i < 14; i += 1) {
      const ang = -Math.PI * 0.85 + (i / 13) * Math.PI * 1.1;
      const rad = 9.2 + (i % 2) * 0.9;
      const fx = Math.cos(ang) * rad;
      const fz = Math.sin(ang) * rad;
      const fir = new THREE.Mesh(
        new THREE.ConeGeometry(0.55, 2.6 + (i % 3) * 0.45, 7),
        new THREE.MeshPhysicalMaterial({ color: 0x064e3b, roughness: 0.88 })
      );
      fir.position.set(fx, 1.4, fz);
      variantGroups["pdx-02"].add(fir);
    }

    // 6. SLC 04.012 (West Jordan / Salt Lake, UT): 3-Hall Mega-Wing + Wasatch snow-capped mountain ridge backdrop
    const slcHall = new THREE.Mesh(
      new THREE.BoxGeometry(3.1, 2.42, 4.2),
      new THREE.MeshPhysicalMaterial({ color: 0xcbd5e1, metalness: 0.38, roughness: 0.34, clearcoat: 0.3 })
    );
    slcHall.position.set(-7.3, 1.24, -2.1);
    slcHall.castShadow = true;
    variantGroups["slc-04"].add(slcHall);
    [-6.6, -3.2, 0.4, 3.8, 6.8].forEach((mx, idx) => {
      const h = 3.2 + (idx % 3) * 1.15;
      const peak = new THREE.Mesh(
        new THREE.ConeGeometry(2.3 + (idx % 2) * 0.6, h, 5),
        new THREE.MeshPhysicalMaterial({ color: 0x64748b, roughness: 0.82, metalness: 0.08 })
      );
      peak.position.set(mx, h / 2 - 0.1, -8.2 - (idx % 2) * 0.7);
      const snowCap = new THREE.Mesh(
        new THREE.ConeGeometry(0.95, h * 0.36, 5),
        new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.45, metalness: 0.05 })
      );
      snowCap.position.set(mx, h * 0.82 - 0.1, -8.2 - (idx % 2) * 0.7);
      variantGroups["slc-04"].add(peak, snowCap);
    });

    // Raycaster & Smooth Controls
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const getHitPart = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false).filter((h) => h.object.visible && h.object.parent?.visible !== false);
      return hits.length > 0 ? hits[0].object.userData.partId : null;
    };

    const onPointerDown = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      stateRef.current.dragging = true;
      stateRef.current.moved = false;
      stateRef.current.lastX = e.clientX - rect.left;
      stateRef.current.lastY = e.clientY - rect.top;
    };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (!stateRef.current.dragging) {
        const hovered = getHitPart(e);
        stateRef.current.hoverId = hovered;
        renderer.domElement.style.cursor = hovered ? "pointer" : "grab";
        return;
      }
      const dx = x - stateRef.current.lastX;
      const dy = y - stateRef.current.lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) stateRef.current.moved = true;
      if (stateRef.current.insideMode) {
        stateRef.current.inYaw -= dx * 0.0055;
        stateRef.current.inPitch = Math.max(-0.55, Math.min(0.65, stateRef.current.inPitch - dy * 0.0045));
      } else {
        stateRef.current.targetYaw += dx * 0.008;
        stateRef.current.targetPitch = Math.max(0.18, Math.min(1.22, stateRef.current.targetPitch + dy * 0.006));
      }
      stateRef.current.lastX = x;
      stateRef.current.lastY = y;
    };

    const onPointerUp = (e) => {
      const wasMoved = stateRef.current.moved;
      stateRef.current.dragging = false;
      if (!wasMoved) {
        const hitId = getHitPart(e);
        if (hitId) {
          const found = PARTS.find((p) => p.id === hitId);
          if (found) setSelectedPart(found);
        }
      }
    };

    const onWheel = (e) => {
      e.preventDefault();
      if (stateRef.current.insideMode) {
        const step = e.deltaY > 0 ? -0.35 : 0.35;
        stateRef.current.inTargetPos.x += Math.sin(stateRef.current.inYaw) * step;
        stateRef.current.inTargetPos.z += Math.cos(stateRef.current.inYaw) * step;
      } else {
        stateRef.current.targetDist = Math.max(7.5, Math.min(26, stateRef.current.targetDist + e.deltaY * 0.01));
      }
    };

    const onKeyDown = (e) => { stateRef.current.keys[e.key.toLowerCase()] = true; };
    const onKeyUp = (e) => { stateRef.current.keys[e.key.toLowerCase()] = false; };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, Math.max(1, container.clientHeight));
    });
    resizeObserver.observe(container);

    let animId = 0;
    let tick = 0;

    const animate = () => {
      tick += 0.025;
      const st = stateRef.current;

      st.explodeCur += (st.explodeTarget - st.explodeCur) * 0.1;
      const ex = st.explodeCur;

      roofGroup.position.set(0, ex * 3.8, 0);
      mepGroup.position.set(0, ex * 1.95, 0);
      shellLeftGroup.position.set(-ex * 2.6, ex * 0.35, -ex * 1.2);
      shellRightGroup.position.set(ex * 2.6, ex * 0.35, -ex * 1.2);
      cupGroup.position.set(-ex * 1.8, 0, ex * 1.6);
      subGroup.position.set(0, 0, ex * 1.8);
      gateGroup.position.set(ex * 1.8, 0, ex * 1.6);

      roofGroup.visible = st.layers.roof;
      shellLeftGroup.visible = st.layers.shell;
      shellRightGroup.visible = st.layers.shell;
      mepGroup.visible = st.layers.mep;
      interiorGroup.visible = st.layers.interior;
      cupGroup.visible = st.layers.yard;
      subGroup.visible = st.layers.yard;
      gateGroup.visible = st.layers.yard;

      if (st.insideMode) {
        const speed = 0.08;
        if (st.keys.w || st.keys.arrowup) {
          st.inTargetPos.x += Math.sin(st.inYaw) * speed;
          st.inTargetPos.z += Math.cos(st.inYaw) * speed;
        }
        if (st.keys.s || st.keys.arrowdown) {
          st.inTargetPos.x -= Math.sin(st.inYaw) * speed;
          st.inTargetPos.z -= Math.cos(st.inYaw) * speed;
        }
        if (st.keys.a || st.keys.arrowleft) {
          st.inTargetPos.x += Math.cos(st.inYaw) * speed;
          st.inTargetPos.z -= Math.sin(st.inYaw) * speed;
        }
        if (st.keys.d || st.keys.arrowright) {
          st.inTargetPos.x -= Math.cos(st.inYaw) * speed;
          st.inTargetPos.z += Math.sin(st.inYaw) * speed;
        }
        st.inTargetPos.x = Math.max(-5.0, Math.min(5.0, st.inTargetPos.x));
        st.inTargetPos.z = Math.max(-3.7, Math.min(2.0, st.inTargetPos.z));

        st.inPos.lerp(st.inTargetPos, 0.14);
        camera.position.copy(st.inPos);
        camera.lookAt(
          st.inPos.x + Math.sin(st.inYaw) * Math.cos(st.inPitch),
          st.inPos.y + Math.sin(st.inPitch),
          st.inPos.z + Math.cos(st.inYaw) * Math.cos(st.inPitch)
        );
      } else {
        if (st.autoSpin && !st.dragging) st.targetYaw += 0.0028;
        st.yaw += (st.targetYaw - st.yaw) * 0.1;
        st.pitch += (st.targetPitch - st.pitch) * 0.1;
        st.dist += (st.targetDist - st.dist) * 0.1;
        camera.position.x = Math.sin(st.yaw) * Math.cos(st.pitch) * st.dist;
        camera.position.y = Math.sin(st.pitch) * st.dist + 1.5;
        camera.position.z = Math.cos(st.yaw) * Math.cos(st.pitch) * st.dist;
        camera.lookAt(0, 1.0 + ex * 0.7, -0.4);
      }

      fanMeshes.forEach((b, i) => { b.rotation.y += 0.18 + (i % 3) * 0.03; });
      animatedCranes.forEach((cr) => {
        cr.pivot.rotation.y = cr.base + Math.sin(tick * cr.speed) * cr.amp;
      });
      ledMeshes.forEach((l) => {
        l.mesh.visible = Math.sin(tick * 3.2 + l.phase) > -0.65;
      });

      const isLight = st.theme === "light";
      const campusPlinthHex = {
        "dfw-11": isLight ? 0xe6e3dc : 0x16181f,
        "iad-08": isLight ? 0xdfe8e2 : 0x101815,
        "cmh-05": isLight ? 0xe7dfd6 : 0x1a1715,
        "phx-03": isLight ? 0xead8c5 : 0x261d17,
        "pdx-02": isLight ? 0xdbe5e1 : 0x0f181a,
        "slc-04": isLight ? 0xe4e8ee : 0x151821
      };
      plinthMat.color.setHex(campusPlinthHex[st.campusId] || (isLight ? 0xe5e9f2 : 0x12161f));
      hemiLight.intensity = isLight ? 1.08 : 0.78;

      const isXray = st.viewMode === "xray";
      partMaterials.forEach((pm) => {
        const override = statusHex(pm.status, st.viewMode);
        const isSel = pm.partId === st.selectedId;
        const isHov = pm.partId === st.hoverId;
        if (override !== null) {
          pm.mat.color.setHex(override);
        } else if (!pm.keepColor) {
          pm.mat.color.setHex(isLight ? 0xe2e8f0 : pm.baseColor);
        } else {
          pm.mat.color.setHex(pm.baseColor);
        }
        pm.mat.wireframe = isXray && !pm.keepColor;
        pm.mat.transparent = isXray && !pm.keepColor;
        pm.mat.opacity = isXray && !pm.keepColor ? 0.35 : 1;
        if (pm.mat.emissive) {
          pm.mat.emissive.setHex(isSel ? 0x296ef1 : isHov ? 0x60a5fa : 0x000000);
          pm.mat.emissiveIntensity = isSel ? 0.28 : isHov ? 0.16 : 0;
        }
      });

      // Toggle project-specific 3D campus architecture instantly
      Object.entries(variantGroups).forEach(([cid, grp]) => {
        grp.visible = st.campusId === cid;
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
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      pmrem.dispose();
      envTex.dispose();
      floorTex.dispose();
      rackTex.dispose();
      facadeTex.dispose();
      renderer.dispose();
    };
  }, []);

  const enterInteriorSpot = (spot) => {
    setInsideMode(true);
    setInsideSpotId(spot.id);
    setAutoSpin(false);
    stateRef.current.inTargetPos.set(...spot.pos);
    stateRef.current.inYaw = Math.PI;
    stateRef.current.inPitch = -0.05;
    const found = PARTS.find((p) => p.id === spot.partId);
    if (found) setSelectedPart(found);
  };

  const exitToExterior = () => {
    setInsideMode(false);
    stateRef.current.targetYaw = -0.66;
    stateRef.current.targetPitch = 0.48;
    stateRef.current.targetDist = compact ? 18.2 : 15.8;
  };

  return (
    <div className="brix-3d-shell">
      <div className={`brix-3d-stage ${compact ? "is-compact" : ""} ${hudVisible ? "" : "is-hud-hidden"}`}>
        <div ref={mountRef} className="brix-3d-canvas" />

        {/* Always-accessible Apple Glass Toggle Pill to Reveal / Hide 3D Overlay UI */}
        <button
          type="button"
          className={`brix-3d-hud-toggle ${hudVisible ? "is-open" : ""}`}
          onClick={() => setHudVisible((v) => !v)}
          aria-pressed={hudVisible}
          aria-label={hudVisible ? "Hide 3D UI overlays" : "Show 3D UI overlays"}
        >
          {hudVisible ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-5 0-9.27-3.11-11-8a11.08 11.08 0 0 1 4.18-5.36" />
              <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c5 0 9.27 3.11 11 8a11.06 11.06 0 0 1-2.16 3.19" />
              <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
              <line x1="2" y1="2" x2="22" y2="22" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
          <span>{hudVisible ? "Hide UI" : "Show UI"}</span>
        </button>

        {/* Floating Top Liquid Glass HUD INSIDE the 3D Viewport */}
        <div className={`brix-3d-hud-top ${hudVisible ? "" : "is-hidden"}`} aria-hidden={!hudVisible}>
          <div className="brix-3d-hud-bar" style={{ paddingRight: 96 }}>
            <div className="brix-3d-hud-title">
              <strong>{title || activeCampus.name}</strong>
              <span>{subtitle || activeCampus.spec}</span>
            </div>
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
              {onOpenFull && (
                <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={onOpenFull}>
                  {openFullLabel}
                </button>
              )}
              <button
                type="button"
                className={`brix-btn brix-btn--sm ${insideMode ? "brix-btn--primary" : "brix-btn--ghost"}`}
                onClick={() => (insideMode ? exitToExterior() : enterInteriorSpot(INTERIOR_SPOTS[0]))}
              >
                {insideMode ? "← Exit to Exterior" : "Visit Inside Halls"}
              </button>
            </div>
          </div>

          <div className="brix-3d-hud-controls">
            {/* Project / Campus 3D Architecture Switcher */}
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
              {CAMPUS_PROFILES.map((cp) => (
                <button
                  key={cp.id}
                  type="button"
                  className={`brix-btn brix-btn--sm ${activeCampusId === cp.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
                  style={{ fontSize: 11, minHeight: 24, padding: "0 8px" }}
                  onClick={() => handleSelectCampus(cp.id)}
                >
                  {cp.short}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
              {[
                { id: "arch", label: "Studio PBR" },
                { id: "xray", label: "MEP X-Ray" },
                { id: "thermal", label: "Thermal" }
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
              <label className="brix-3d-explode-pill">
                <span>Explode</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={explodePct}
                  aria-label="Explode 3D building parts"
                  onChange={(e) => setExplodePct(Number(e.target.value))}
                  style={{ width: 82, accentColor: "#296ef1" }}
                />
                <strong className="tabular" style={{ minWidth: 30 }}>{explodePct}%</strong>
              </label>
              <button
                type="button"
                className="brix-btn brix-btn--ghost brix-btn--sm"
                onClick={() => setExplodePct((v) => (v > 0 ? 0 : 100))}
              >
                {explodePct > 0 ? "Assemble" : "Explode All"}
              </button>
              {!insideMode && (
                <button
                  type="button"
                  className="brix-btn brix-btn--ghost brix-btn--sm"
                  onClick={() => setAutoSpin((v) => !v)}
                >
                  {autoSpin ? "Pause Orbit" : "Orbit"}
                </button>
              )}
            </div>

            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
              {[
                { id: "roof", label: "Roof Chillers" },
                { id: "shell", label: "Walls / Shell" },
                { id: "mep", label: "MEP Busway" },
                { id: "interior", label: "GPU Racks & UPS" },
                { id: "yard", label: "Substation & Yard" }
              ].map((ly) => (
                <button
                  key={ly.id}
                  type="button"
                  className={`brix-btn brix-btn--sm ${layers[ly.id] ? "brix-btn--ghost" : "brix-btn--danger"}`}
                  style={{ fontSize: 11, minHeight: 24, padding: "0 8px", opacity: layers[ly.id] ? 1 : 0.65 }}
                  onClick={() => setLayers((prev) => ({ ...prev, [ly.id]: !prev[ly.id] }))}
                >
                  {layers[ly.id] ? "●" : "○"} {ly.label}
                </button>
              ))}
              {insideMode &&
                INTERIOR_SPOTS.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    className={`brix-btn brix-btn--sm ${insideSpotId === sp.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
                    style={{ fontSize: 11, minHeight: 24, padding: "0 8px" }}
                    onClick={() => enterInteriorSpot(sp)}
                  >
                    {sp.label}
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* Floating Bottom Liquid Glass Inspector INSIDE the 3D Viewport */}
        <div className={`brix-3d-hud-bottom ${hudVisible ? "" : "is-hidden"}`} aria-hidden={!hudVisible}>
          {selectedPart && (
            <div className="brix-3d-hud-inspector">
              <div style={{ flex: "1 1 240px", minWidth: 0 }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginBottom: 3 }}>
                  <strong style={{ fontSize: 13 }}>{selectedPart.name}</strong>
                  <span className="brix-prov brix-prov--observed">{selectedPart.code}</span>
                  <span className="brix-prov tabular">{selectedPart.mw}</span>
                  <span className="brix-prov tabular">{selectedPart.readiness}% ready</span>
                </div>
                <div style={{ fontSize: 11.5, color: "var(--brix-muted)", lineHeight: 1.4 }}>{selectedPart.detail}</div>
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
                {onInspectZone && (
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => onInspectZone(selectedPart.code)}
                  >
                    Filter Package
                  </button>
                )}
                {onAskAi && (
                  <button
                    type="button"
                    className="brix-btn brix-btn--primary brix-btn--sm"
                    onClick={() => onAskAi(`Inspect 3D assembly ${selectedPart.name} (${selectedPart.code})`)}
                  >
                    Ask Brix AI
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
