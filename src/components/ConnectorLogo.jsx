/* Brix Platform · Crisp Custom Geometric SVG Brand Logos for Enterprise Connectors
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React from "react";

export default function ConnectorLogo({ id, size = 40 }) {
  const s = size;

  if (id === "bc") {
    // BidPulse + ModelSync: Interlocking cyan/blue pulse hexagon
    return (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M20 3L34 11V29L20 37L6 29V11L20 3Z" fill="#0EA5E9" fillOpacity="0.16" stroke="#0EA5E9" strokeWidth="2.2" />
        <path d="M11 21H15.5L18.2 14.5L22.2 25.5L24.8 20H29" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === "procore") {
    // FieldCore Submittals: Bold amber/orange structural arch emblem
    return (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M8 31V14C8 9.6 11.6 6 16 6H32V13H16.5C15.1 13 14 14.1 14 15.5V31H8Z" fill="#F97316" />
        <path d="M18 19H31V25H24V34H18V19Z" fill="#FB923C" />
      </svg>
    );
  }

  if (id === "p6") {
    // Chronos Schedule: Emerald timeline dial & critical-path bar
    return (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="15" stroke="#10B981" strokeWidth="2.6" fill="#10B981" fillOpacity="0.12" />
        <path d="M20 11V20L27 24" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="2.4" fill="#059669" />
      </svg>
    );
  }

  if (id === "outlook") {
    // Brix Mail Connect: Sovereign Blue geometric envelope fold
    return (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="4" y="9" width="32" height="22" rx="6" fill="#296EF1" />
        <path d="M6.5 12L20 22L33.5 12" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === "slack") {
    // Brix Channels Workspace: Four-color woven hash mark
    return (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="13" y="5" width="5" height="16" rx="2.5" fill="#38BDF8" />
        <rect x="22" y="19" width="5" height="16" rx="2.5" fill="#22C55E" />
        <rect x="5" y="22" width="16" height="5" rx="2.5" fill="#F43F5E" />
        <rect x="19" y="13" width="16" height="5" rx="2.5" fill="#F59E0B" />
      </svg>
    );
  }

  if (id === "bim") {
    // ModelSync BIM: Isometric 3D cube wireframe
    return (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M20 4L34 12V28L20 36L6 28V12L20 4Z" fill="#6366F1" fillOpacity="0.16" stroke="#6366F1" strokeWidth="2.2" />
        <path d="M20 4V20M20 20L34 12M20 20L6 12M20 20V36" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "cx") {
    // Brix Commissioning: Crisp verification shield & checkmark
    return (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M20 4L33 9.5V19.5C33 27.6 27.4 33.8 20 36C12.6 33.8 7 27.6 7 19.5V9.5L20 4Z" fill="#14B8A6" fillOpacity="0.16" stroke="#14B8A6" strokeWidth="2.2" />
        <path d="M14.5 20.5L18.3 24.3L26 16" stroke="#0D9488" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // LedgerFlow ERP: Violet capital bars
  return (
    <svg width={s} height={s} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="6" y="21" width="6.5" height="13" rx="3.2" fill="#A855F7" />
      <rect x="16.8" y="13" width="6.5" height="21" rx="3.2" fill="#8B5CF6" />
      <rect x="27.5" y="6" width="6.5" height="28" rx="3.2" fill="#6D28D9" />
    </svg>
  );
}
