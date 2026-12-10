/* Brix Platform · Crisp Custom SVG File-Format Brand Icons for Uploads, Vault & Transfers
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React from "react";

function getFileVisual(filename = "") {
  const ext = (String(filename).split(".").pop() || "FILE").toUpperCase().slice(0, 4);
  if (["RVT", "IFC", "NWD", "SKP", "GLB", "GLTF"].includes(ext)) {
    return { ext, color: "#6366F1", bg: "rgba(99, 102, 241, 0.14)" }; // BIM / 3D Indigo
  }
  if (["DWG", "DXF", "ETAB", "SAP", "RISA"].includes(ext)) {
    return { ext, color: "#0EA5E9", bg: "rgba(14, 165, 233, 0.14)" }; // CAD / Structural Cyan
  }
  if (["PDF"].includes(ext)) {
    return { ext, color: "#EF4444", bg: "rgba(239, 68, 68, 0.14)" }; // PDF Red
  }
  if (["XLSX", "XLS", "CSV"].includes(ext)) {
    return { ext, color: "#22C55E", bg: "rgba(34, 197, 94, 0.14)" }; // Sheet Emerald
  }
  if (["XER", "MPP", "XML"].includes(ext)) {
    return { ext, color: "#10B981", bg: "rgba(16, 185, 129, 0.14)" }; // Schedule Teal
  }
  if (["ZIP", "RAR", "7Z", "TAR"].includes(ext)) {
    return { ext, color: "#F59E0B", bg: "rgba(245, 158, 11, 0.14)" }; // Archive Amber
  }
  if (["E57", "LAS", "LAZ", "OBJ", "FBX"].includes(ext)) {
    return { ext, color: "#EC4899", bg: "rgba(236, 72, 153, 0.14)" }; // Point Cloud / Scan Pink
  }
  if (["MP4", "MOV", "PNG", "JPG", "JPEG", "SVG", "FIG"].includes(ext)) {
    return { ext, color: "#A855F7", bg: "rgba(168, 85, 247, 0.14)" }; // Media / Design Violet
  }
  if (["PPTX", "KEY"].includes(ext)) {
    return { ext, color: "#F97316", bg: "rgba(249, 115, 22, 0.14)" }; // Slides Orange
  }
  return { ext, color: "#296EF1", bg: "rgba(41, 110, 241, 0.14)" }; // Docs / SQL / Default Blue
}

export default function FileTypeLogo({ filename, size = 38 }) {
  const { ext, color, bg } = getFileVisual(filename);
  const w = size;
  const h = size;
  return (
    <svg width={w} height={h} viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path
        d="M8 6.5C8 4.84 9.34 3.5 11 3.5H23.5L32 12V33.5C32 35.16 30.66 36.5 29 36.5H11C9.34 36.5 8 35.16 8 33.5V6.5Z"
        fill={bg}
        stroke={color}
        strokeWidth="1.8"
      />
      <path
        d="M23.5 3.5V10C23.5 11.1 24.4 12 25.5 12H32"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect x="6" y="19" width="28" height="12" rx="4" fill={color} />
      <text
        x="20"
        y="27.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize={ext.length > 3 ? "7.2" : "8.5"}
        fontWeight="600"
        fontFamily="Inter, -apple-system, BlinkMacSystemFont, sans-serif"
      >
        {ext}
      </text>
    </svg>
  );
}
