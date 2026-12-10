/* Brix Interactive WebGL 3D Hyperscale Data Center Digital Twin (Three.js)
 * Full Multi-Part CAD Explode · Walk-Inside Interior Tour (GPU Aisles, UPS, CDUs, Busways) · BIM Layer Toggles · Raycasting
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PARTS = [
  {
    id: "hall-1",
    name: "Data Hall 1 & 2 Shell (Core Compute)",
    code: "OFCI-EL-0001",
    layer: "shell",
    status: "critical",
    readiness: 82,
    mw: "36 MW",
    cam: { yaw: -0.78, pitch: 0.48, dist: 16.5 },
    detail: "Anodized aluminum & precast envelope · UPS Switchgear -15d float · Click 'Visit Inside' to inspect racks"
  },
  {
    id: "hall-3",
    name: "Data Hall 3 & 4 Shell (AI Liquid Cooled)",
    code: "OFCI-ME-0002",
    layer: "shell",
    status: "on-track",
    readiness: 94,
    mw: "48 MW",
    cam: { yaw: 0.62, pitch: 0.46, dist: 16.5 },
    detail: "High-density AI compute hall · OCP ORv3 Direct-to-Chip manifolds pressurized · 94% ready"
  },
  {
    id: "interior-racks",
    name: "Interior GPU Rack Aisles (Cold Aisle Containment)",
    code: "OFCI-LC-0003",
    layer: "interior",
    status: "on-track",
    readiness: 92,
    mw: "120 kW/Rack",
    cam: { yaw: 0.25, pitch: 0.22, dist: 9.5 },
    detail: "16 liquid-cooled AI GPU cabinet rows · 48V DC busbar · Cold aisle 68°F · Live LED telemetry"
  },
  {
    id: "interior-ups",
    name: "Interior 3.0 MW UPS Switchgear Lineup",
    code: "OFCI-EL-0001",
    layer: "interior",
    status: "critical",
    readiness: 74,
    mw: "3.0 MW N+2",
    cam: { yaw: -0.45, pitch: 0.24, dist: 9.8 },
    detail: "Main-Tie-Main 13.8kV switchgear & lithium battery cabinets · Eaton Log v14 recovery active"
  },
  {
    id: "mep-busway",
    name: "Overhead 4000A Copper Busway & Coolant Headers",
    code: "OFCI-EL-0004",
    layer: "mep",
    status: "on-track",
    readiness: 97,
    mw: "4000A · 150 PSI",
    cam: { yaw: 0.15, pitch: 0.52, dist: 13.5 },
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
    cam: { yaw: -0.35, pitch: 0.78, dist: 15.2 },
    detail: "8 Trane centrifugal chillers with spinning condenser fans · Crane lift 09:30 to 11:30"
  },
  {
    id: "cup",
    name: "Central Utility Plant & 6x Generator Yard",
    code: "OFCI-GN-0008",
    layer: "yard",
    status: "on-track",
    readiness: 91,
    mw: "64 MW Gen",
    cam: { yaw: -2.25, pitch: 0.45, dist: 15.8 },
    detail: "6x Tier-4F standby diesel generators with vertical acoustic exhaust stacks · FAT passed"
  },
  {
    id: "substation",
    name: "345kV Substation & MV Transformer Yard",
    code: "OFCI-EL-0004",
    layer: "yard",
    status: "on-track",
    readiness: 97,
    mw: "120 MVA",
    cam: { yaw: 2.35, pitch: 0.44, dist: 15.5 },
    detail: "3x 120 MVA step-down transformers with ceramic bushings & overhead busway bridge"
  },
  {
    id: "gate-b",
    name: "Gate B 60t Crane & Laydown Pad",
    code: "DEL-108",
    layer: "yard",
    status: "at-risk",
    readiness: 68,
    mw: "60t Crane",
    cam: { yaw: 1.48, pitch: 0.42, dist: 15.0 },
    detail: "Concrete pour overlap at 10:00 CST · Reroute to Gate A active"
  }
];

const INTERIOR_SPOTS = [
  { id: "aisle-ai", label: "Hall 3–4 GPU Aisle", pos: [2.9, 1.05, -0.5], look: [2.9, 0.95, -3.5], partId: "interior-racks" },
  { id: "aisle-ups", label: "Hall 1–2 UPS Room", pos: [-2.9, 1.05, -0.5], look: [-2.9, 0.95, -3.5], partId: "interior-ups" },
  { id: "atrium", label: "Central Glass Spine", pos: [0.0, 1.15, 0.1], look: [0.0, 1.0, -3.2], partId: "mep-busway" }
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
  const [explodePct, setExplodePct] = useState(0); // 0..100 continuous CAD explode
  const [insideMode, setInsideMode] = useState(false);
  const [insideSpotId, setInsideSpotId] = useState("aisle-ai");
  const [autoSpin, setAutoSpin] = useState(true);
  const [selectedPart, setSelectedPart] = useState(PARTS[2]);
  const [layers, setLayers] = useState({ roof: true, shell: true, mep: true, interior: true, yard: true });

  const stateRef = useRef({
    viewMode: "arch",
    explodeTarget: 0,
    explodeCur: 0,
    insideMode: false,
    autoSpin: true,
    theme,
    selectedId: PARTS[2].id,
    hoverId: null,
    layers: { roof: true, shell: true, mep: true, interior: true, yard: true },
    // Exterior orbit camera
    yaw: -0.68,
    pitch: 0.52,
    dist: compact ? 18.5 : 16.2,
    targetYaw: -0.68,
    targetPitch: 0.52,
    targetDist: compact ? 18.5 : 16.2,
    // Interior walk camera
    inPos: new THREE.Vector3(2.9, 1.05, -0.5),
    inTargetPos: new THREE.Vector3(2.9, 1.05, -0.5),
    inYaw: Math.PI,
    inPitch: -0.04,
    dragging: false,
    moved: false,
    lastX: 0,
    lastY: 0,
    keys: {}
  });

  useEffect(() => {
    stateRef.current.viewMode = viewMode;
    stateRef.current.explodeTarget = explodePct / 100;
    stateRef.current.insideMode = insideMode;
    stateRef.current.autoSpin = autoSpin;
    stateRef.current.theme = theme;
    stateRef.current.selectedId = selectedPart?.id || PARTS[0].id;
    stateRef.current.layers = layers;
  }, [viewMode, explodePct, insideMode, autoSpin, theme, selectedPart, layers]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 140);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lighting rig (Exterior sun + interior cleanroom ceiling lights)
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.95);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
    sunLight.position.set(14, 22, 12);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 55;
    sunLight.shadow.camera.left = -15;
    sunLight.shadow.camera.right = 15;
    sunLight.shadow.camera.top = 15;
    sunLight.shadow.camera.bottom = -15;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // Interior cold-aisle lights so walking inside looks bright & crisp
    const hallLight1 = new THREE.PointLight(0x93c5fd, 1.4, 9);
    hallLight1.position.set(-2.9, 2.0, -2.1);
    scene.add(hallLight1);

    const hallLight2 = new THREE.PointLight(0xbae6fd, 1.6, 9);
    hallLight2.position.set(2.9, 2.0, -2.1);
    scene.add(hallLight2);

    // Campus Ground Slab + Perimeter Road + Grid
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x14171f, roughness: 0.92, metalness: 0.05 });
    const ground = new THREE.Mesh(new THREE.BoxGeometry(24, 0.3, 18), groundMat);
    ground.position.y = -0.15;
    ground.receiveShadow = true;
    scene.add(ground);

    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1f2430, roughness: 0.88, metalness: 0.08 });
    const roadLoop = new THREE.Mesh(new THREE.RingGeometry(7.0, 8.2, 4), roadMat);
    roadLoop.rotation.x = -Math.PI / 2;
    roadLoop.rotation.z = Math.PI / 4;
    roadLoop.position.y = 0.01;
    roadLoop.scale.set(1.26, 0.94, 1);
    roadLoop.receiveShadow = true;
    scene.add(roadLoop);

    const gridHelper = new THREE.GridHelper(26, 26, 0x296ef1, 0x2a3140);
    gridHelper.position.y = 0.015;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.22;
    scene.add(gridHelper);

    // Raised Data Center Interior Floor Slab (always anchored at Y=0.04)
    const raisedFloor = new THREE.Mesh(
      new THREE.BoxGeometry(11.1, 0.08, 3.85),
      new THREE.MeshStandardMaterial({ color: 0x242b38, roughness: 0.55, metalness: 0.2 })
    );
    raisedFloor.position.set(0, 0.04, -2.1);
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
      mesh.castShadow = opts.noShadow ? false : true;
      mesh.receiveShadow = true;
      mesh.userData.partId = partId;
      interactiveMeshes.push(mesh);
      partMaterials.push({ mat: mesh.material, baseColor, status, partId, keepColor: !!opts.keepColor });
    };

    // ==================== A. INTERIOR GPU RACKS & UPS SWITCHGEAR (WALK-INSIDE READY) ====================
    // Hall 3 & 4: Two rows of Liquid-Cooled AI GPU Server Cabinets facing a Cold Aisle Corridor!
    for (let row = 0; row < 2; row += 1) {
      const rx = row === 0 ? 1.55 : 4.25;
      for (let c = 0; c < 6; c += 1) {
        const rz = -3.45 + c * 0.54;
        const rack = new THREE.Mesh(
          new THREE.BoxGeometry(0.72, 1.62, 0.44),
          new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.6, roughness: 0.32 })
        );
        rack.position.set(rx, 0.89, rz);
        registerPart(rack, "interior-racks", "on-track", 0x111827, { keepColor: true });
        interiorGroup.add(rack);

        // Glowing blue/cyan server activity LED strip facing the center cold aisle
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.03, 1.32, 0.08),
          new THREE.MeshBasicMaterial({ color: c % 2 === 0 ? 0x38bdf8 : 0x22c55e })
        );
        led.position.set(row === 0 ? rx + 0.37 : rx - 0.37, 0.92, rz);
        interiorGroup.add(led);
        ledMeshes.push({ mesh: led, phase: c * 0.8 + row });
      }
    }
    // Cold Aisle glowing blue floor guide strip in Hall 3-4
    const aisleStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 3.3),
      new THREE.MeshBasicMaterial({ color: 0x296ef1, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    aisleStrip.rotation.x = -Math.PI / 2;
    aisleStrip.position.set(2.9, 0.09, -2.1);
    interiorGroup.add(aisleStrip);

    // Hall 1 & 2: Interior 3.0 MW UPS Switchgear Lineup + Battery Cabinets
    for (let u = 0; u < 5; u += 1) {
      const uz = -3.3 + u * 0.62;
      const upsLeft = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 1.72, 0.52),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.35 })
      );
      upsLeft.position.set(-4.15, 0.94, uz);
      registerPart(upsLeft, "interior-ups", "critical", 0x334155, { keepColor: true });
      interiorGroup.add(upsLeft);

      const upsRight = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 1.72, 0.52),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.35 })
      );
      upsRight.position.set(-1.65, 0.94, uz);
      registerPart(upsRight, "interior-ups", "critical", 0x1e293b, { keepColor: true });
      interiorGroup.add(upsRight);

      // Warning/Critical status indicator bar on UPS cabinet doors
      const ind = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.14, 0.28),
        new THREE.MeshBasicMaterial({ color: u === 0 ? 0xef4444 : 0x22c55e })
      );
      ind.position.set(-3.71, 1.52, uz);
      interiorGroup.add(ind);
    }

    // ==================== B. OVERHEAD MEP BUSWAY & LIQUID COOLING MANIFOLDS ====================
    const busMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    const coolMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0369a1, emissiveIntensity: 0.35, metalness: 0.65, roughness: 0.25 });
    [-4.15, -1.65, 1.55, 4.25].forEach((bx) => {
      const bus = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 3.45), busMat.clone());
      bus.position.set(bx, 1.98, -2.1);
      registerPart(bus, "mep-busway", "on-track", 0xd97706, { keepColor: true });
      mepGroup.add(bus);

      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.45, 12), coolMat.clone());
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(bx + (bx > 0 ? -0.22 : 0.22), 2.1, -2.1);
      registerPart(pipe, "mep-busway", "on-track", 0x0ea5e9, { keepColor: true });
      mepGroup.add(pipe);
    });
    // Cross-hall main distribution header
    const mainBus = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.18, 0.26), busMat.clone());
    mainBus.position.set(0, 2.15, -0.55);
    registerPart(mainBus, "mep-busway", "on-track", 0xd97706, { keepColor: true });
    mepGroup.add(mainBus);

    // ==================== C. EXTERIOR SHELLS (HOLLOW WALLS SO YOU CAN WALK INSIDE!) ====================
    const buildHollowHallShell = (group, cx, partId, status, baseColor, accentGlass) => {
      const wallMat = () => new THREE.MeshStandardMaterial({ color: baseColor, metalness: 0.4, roughness: 0.42, side: THREE.DoubleSide });
      // Back wall
      const backW = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.35, 0.14), wallMat());
      backW.position.set(cx, 1.22, -3.98);
      registerPart(backW, partId, status, baseColor);
      group.add(backW);

      // Outer side wall
      const sideX = cx < 0 ? cx - 2.54 : cx + 2.54;
      const sideW = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.35, 3.8), wallMat());
      sideW.position.set(sideX, 1.22, -2.1);
      registerPart(sideW, partId, status, baseColor);
      group.add(sideW);

      // Front wall with open glazed corridor entry portal
      const frontL = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.35, 0.14), wallMat());
      frontL.position.set(cx - 1.75, 1.22, -0.22);
      registerPart(frontL, partId, status, baseColor);
      group.add(frontL);

      const frontR = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.35, 0.14), wallMat());
      frontR.position.set(cx + 1.75, 1.22, -0.22);
      registerPart(frontR, partId, status, baseColor);
      group.add(frontR);

      const headerGlass = new THREE.Mesh(
        new THREE.BoxGeometry(5.22, 0.36, 0.18),
        new THREE.MeshStandardMaterial({ color: accentGlass, emissive: accentGlass, emissiveIntensity: 0.3, metalness: 0.85, roughness: 0.12 })
      );
      headerGlass.position.set(cx, 2.18, -0.2);
      group.add(headerGlass);
    };

    buildHollowHallShell(shellLeftGroup, -2.9, "hall-1", "critical", 0x2a3345, 0x2563eb);
    buildHollowHallShell(shellRightGroup, 2.9, "hall-3", "on-track", 0x2d384c, 0x0ea5e9);

    // ==================== D. ROOF CHILLER & SPINNING CONDENSER FAN DECK ====================
    const roofDeck = new THREE.Mesh(
      new THREE.BoxGeometry(10.8, 0.22, 3.9),
      new THREE.MeshStandardMaterial({ color: 0x3b4456, metalness: 0.45, roughness: 0.5 })
    );
    roofDeck.position.set(0, 2.5, -2.1);
    registerPart(roofDeck, "roof-chillers", "at-risk", 0x3b4456);
    roofGroup.add(roofDeck);

    for (let i = 0; i < 8; i += 1) {
      const cx = -4.2 + i * 1.2;
      const unit = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.62, 1.85),
        new THREE.MeshStandardMaterial({ color: 0x526078, metalness: 0.52, roughness: 0.38 })
      );
      unit.position.set(cx, 2.92, -2.1);
      registerPart(unit, "roof-chillers", "at-risk", 0x526078);
      roofGroup.add(unit);

      [-0.45, 0.45].forEach((fz) => {
        const shroud = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.34, 0.14, 16),
          new THREE.MeshStandardMaterial({ color: 0x1e2532, metalness: 0.6, roughness: 0.3 })
        );
        shroud.position.set(cx, 3.27, -2.1 + fz);
        roofGroup.add(shroud);

        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.52, 0.04, 0.1),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 })
        );
        blade.position.set(cx, 3.33, -2.1 + fz);
        roofGroup.add(blade);
        fanMeshes.push(blade);
      });
    }

    // ==================== E. CUP GENERATOR YARD, 345KV SUBSTATION & 60T CRANE ====================
    const cupPad = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.22, 3.2), new THREE.MeshStandardMaterial({ color: 0x262d3b, roughness: 0.85 }));
    cupPad.position.set(-3.1, 0.11, 2.4);
    registerPart(cupPad, "cup", "on-track", 0x262d3b);
    cupGroup.add(cupPad);

    for (let g = 0; g < 6; g += 1) {
      const gx = -5.0 + g * 0.76;
      const gen = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.05, 2.1), new THREE.MeshStandardMaterial({ color: 0x3e4c63, metalness: 0.5, roughness: 0.4 }));
      gen.position.set(gx, 0.76, 2.4);
      registerPart(gen, "cup", "on-track", 0x3e4c63);
      cupGroup.add(gen);

      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.25, 10), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 }));
      stack.position.set(gx, 1.72, 1.75);
      cupGroup.add(stack);
    }

    const subPad = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 3.1), new THREE.MeshStandardMaterial({ color: 0x232936, roughness: 0.9 }));
    subPad.position.set(1.85, 0.11, 2.4);
    registerPart(subPad, "substation", "on-track", 0x232936);
    subGroup.add(subPad);

    [0.75, 1.85, 2.95].forEach((tx) => {
      const xfmr = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.15, 1.1), new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.62, roughness: 0.35 }));
      xfmr.position.set(tx, 0.78, 2.4);
      registerPart(xfmr, "substation", "on-track", 0x475569);
      subGroup.add(xfmr);

      [-0.22, 0, 0.22].forEach((bx) => {
        const bush = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.065, 0.55, 8), new THREE.MeshStandardMaterial({ color: 0x60a5fa, metalness: 0.3, roughness: 0.2 }));
        bush.position.set(tx + bx, 1.6, 2.4);
        subGroup.add(bush);
      });
    });

    const gatePad = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 3.1), new THREE.MeshStandardMaterial({ color: 0x2c3342, roughness: 0.88 }));
    gatePad.position.set(5.4, 0.09, 2.4);
    registerPart(gatePad, "gate-b", "at-risk", 0x2c3342);
    gateGroup.add(gatePad);

    const craneBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.55, 1.4), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.4, roughness: 0.45 }));
    craneBase.position.set(5.3, 0.46, 2.4);
    registerPart(craneBase, "gate-b", "at-risk", 0xf59e0b, { keepColor: true });
    gateGroup.add(craneBase);

    const craneBoom = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.8, 0.24), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.55, roughness: 0.35 }));
    craneBoom.position.set(4.8, 2.15, 1.45);
    craneBoom.rotation.x = -0.58;
    craneBoom.rotation.z = 0.22;
    registerPart(craneBoom, "gate-b", "at-risk", 0xfbbf24, { keepColor: true });
    gateGroup.add(craneBoom);

    // Raycaster & Pointer/Keyboard Controls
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

      // Smooth Explode CAD Interpolation (0..1)
      st.explodeCur += (st.explodeTarget - st.explodeCur) * 0.1;
      const ex = st.explodeCur;

      // Apply multi-axis CAD explode offsets to every assembly!
      roofGroup.position.set(0, ex * 3.8, 0);
      mepGroup.position.set(0, ex * 1.95, 0);
      shellLeftGroup.position.set(-ex * 2.6, ex * 0.35, -ex * 1.2);
      shellRightGroup.position.set(ex * 2.6, ex * 0.35, -ex * 1.2);
      cupGroup.position.set(-ex * 1.8, 0, ex * 1.6);
      subGroup.position.set(0, 0, ex * 1.8);
      gateGroup.position.set(ex * 1.8, 0, ex * 1.6);

      // Apply BIM layer visibility toggles
      roofGroup.visible = st.layers.roof;
      shellLeftGroup.visible = st.layers.shell;
      shellRightGroup.visible = st.layers.shell;
      mepGroup.visible = st.layers.mep;
      interiorGroup.visible = st.layers.interior;
      cupGroup.visible = st.layers.yard;
      subGroup.visible = st.layers.yard;
      gateGroup.visible = st.layers.yard;

      // Camera Update: Walk-Inside First-Person vs Exterior 360 Orbit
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
        const lookX = st.inPos.x + Math.sin(st.inYaw) * Math.cos(st.inPitch);
        const lookY = st.inPos.y + Math.sin(st.inPitch);
        const lookZ = st.inPos.z + Math.cos(st.inYaw) * Math.cos(st.inPitch);
        camera.lookAt(lookX, lookY, lookZ);
      } else {
        if (st.autoSpin && !st.dragging) st.targetYaw += 0.003;
        st.yaw += (st.targetYaw - st.yaw) * 0.1;
        st.pitch += (st.targetPitch - st.pitch) * 0.1;
        st.dist += (st.targetDist - st.dist) * 0.1;
        camera.position.x = Math.sin(st.yaw) * Math.cos(st.pitch) * st.dist;
        camera.position.y = Math.sin(st.pitch) * st.dist + 1.4;
        camera.position.z = Math.cos(st.yaw) * Math.cos(st.pitch) * st.dist;
        camera.lookAt(0, 1.0 + ex * 0.7, -0.4);
      }

      // Spin rooftop condenser fans & blink server rack LEDs
      fanMeshes.forEach((b, i) => { b.rotation.y += 0.18 + (i % 3) * 0.03; });
      ledMeshes.forEach((l) => {
        l.mesh.visible = Math.sin(tick * 3.2 + l.phase) > -0.65;
      });

      // Live Theme + Mode + Hover/Select Highlights
      const isLight = st.theme === "light";
      groundMat.color.setHex(isLight ? 0xe6e9f0 : 0x14171f);
      roadMat.color.setHex(isLight ? 0xcfd6e3 : 0x1f2430);
      hemiLight.intensity = isLight ? 1.25 : 0.95;

      const isXray = st.viewMode === "xray";
      partMaterials.forEach((pm) => {
        const override = statusHex(pm.status, st.viewMode);
        const isSel = pm.partId === st.selectedId;
        const isHov = pm.partId === st.hoverId;
        if (override !== null) {
          pm.mat.color.setHex(override);
        } else if (!pm.keepColor) {
          pm.mat.color.setHex(isLight ? 0xdbe2ef : pm.baseColor);
        } else {
          pm.mat.color.setHex(pm.baseColor);
        }
        pm.mat.wireframe = isXray && !pm.keepColor;
        pm.mat.transparent = isXray && !pm.keepColor;
        pm.mat.opacity = isXray && !pm.keepColor ? 0.35 : 1;
        if (pm.mat.emissive) {
          pm.mat.emissive.setHex(isSel ? 0x296ef1 : isHov ? 0x60a5fa : 0x000000);
          pm.mat.emissiveIntensity = isSel ? 0.32 : isHov ? 0.18 : 0;
        }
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
    stateRef.current.targetYaw = -0.68;
    stateRef.current.targetPitch = 0.52;
    stateRef.current.targetDist = compact ? 18.5 : 16.2;
  };

  return (
    <div className="brix-3d-shell">
      {/* Top Toolbar: Walk Inside + View Modes + Quick Explode */}
      <div className="brix-3d-toolbar">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button
            type="button"
            className={`brix-btn brix-btn--sm ${insideMode ? "brix-btn--primary" : "brix-btn--ghost"}`}
            onClick={() => (insideMode ? exitToExterior() : enterInteriorSpot(INTERIOR_SPOTS[0]))}
          >
            {insideMode ? "← Exit to Exterior" : "Visit Inside Halls"}
          </button>
          {[
            { id: "arch", label: "Architectural" },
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
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--brix-muted)" }}>
            <span>Explode</span>
            <input
              type="range"
              min={0}
              max={100}
              value={explodePct}
              aria-label="Explode 3D building parts"
              onChange={(e) => setExplodePct(Number(e.target.value))}
              style={{ width: 92, accentColor: "#296ef1" }}
            />
            <strong className="tabular" style={{ minWidth: 32, color: "var(--brix-ink)" }}>{explodePct}%</strong>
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
      </div>

      {/* BIM Layer Toggles & Interior Teleport Hotspots */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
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
              style={{ fontSize: 11, minHeight: 26, padding: "0 9px", opacity: layers[ly.id] ? 1 : 0.65 }}
              onClick={() => setLayers((prev) => ({ ...prev, [ly.id]: !prev[ly.id] }))}
            >
              {layers[ly.id] ? "●" : "○"} {ly.label}
            </button>
          ))}
        </div>

        {insideMode && (
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
            {INTERIOR_SPOTS.map((sp) => (
              <button
                key={sp.id}
                type="button"
                className={`brix-btn brix-btn--sm ${insideSpotId === sp.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
                style={{ fontSize: 11, minHeight: 26, padding: "0 9px" }}
                onClick={() => enterInteriorSpot(sp)}
              >
                {sp.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3D WebGL Canvas Stage */}
      <div className={`brix-3d-stage ${compact ? "is-compact" : ""}`}>
        <div ref={mountRef} className="brix-3d-canvas" />
        <div className="brix-3d-hint">
          {insideMode
            ? "Inside Hall · Drag to look 360° · WASD / Scroll to walk · Click any rack, UPS, or busway"
            : "Drag to orbit · Scroll to zoom · Drag Explode slider to separate all parts · Click any component"}
        </div>
      </div>

      {/* Selected Component Telemetry Inspector */}
      {selectedPart && (
        <div className="brix-inner-row" style={{ flexWrap: "wrap", gap: 12 }}>
          <div style={{ flex: "1 1 260px" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
              <strong style={{ fontSize: 14 }}>{selectedPart.name}</strong>
              <span className="brix-prov brix-prov--observed">{selectedPart.code}</span>
              <span className="brix-prov tabular">{selectedPart.mw}</span>
              <span className="brix-prov tabular">{selectedPart.readiness}% ready</span>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>{selectedPart.detail}</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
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
  );
}
