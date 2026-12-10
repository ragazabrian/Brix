/* Brix Platform · Crisp Multi-Color iOS-Style Vector Weather Icons (Zero Emojis)
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React from "react";

export default function IosWeatherIcon({ kind = "sun", size = 24 }) {
  const s = size;
  if (kind === "night") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="iosMoon" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF7D6" />
            <stop offset="1" stopColor="#FACC15" />
          </linearGradient>
        </defs>
        <path
          d="M23.5 19.6A9.5 9.5 0 0 1 12.4 8.5a9.6 9.6 0 0 1 .7-3.6A10 10 0 1 0 27.1 18.9a9.6 9.6 0 0 1-3.6.7Z"
          fill="url(#iosMoon)"
        />
        <circle cx="24" cy="7" r="1.4" fill="#FEF08A" />
        <circle cx="27" cy="11.5" r="0.9" fill="#FEF9C3" />
      </svg>
    );
  }

  if (kind === "partly-cloudy") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="iosSunGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(11 11) rotate(45) scale(10)">
            <stop stopColor="#FDE047" />
            <stop offset="1" stopColor="#F59E0B" />
          </radialGradient>
          <linearGradient id="iosCloud" x1="8" y1="13" x2="24" y2="27" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#DBEAFE" stopOpacity="0.92" />
          </linearGradient>
        </defs>
        <circle cx="11.5" cy="11.5" r="5.5" fill="url(#iosSunGlow)" />
        <path
          d="M11 25h12.2a4.8 4.8 0 0 0 .8-9.54A6.5 6.5 0 0 0 11.4 14a5.2 5.2 0 0 0-.4 11Z"
          fill="url(#iosCloud)"
        />
      </svg>
    );
  }

  if (kind === "rain") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="iosRainCloud" x1="6" y1="6" x2="26" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F8FAFC" />
            <stop offset="1" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>
        <path
          d="M9.5 20.5h13a4.6 4.6 0 0 0 .8-9.13A6.6 6.6 0 0 0 10.4 9.8a5.3 5.3 0 0 0-.9 10.7Z"
          fill="url(#iosRainCloud)"
        />
        <path d="M11.5 23.5 10 27.5M16.5 23.5 15 28.5M21.5 23.5 20 27.5" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "snow") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4v24M5.6 10l20.8 12M26.4 10 5.6 22" stroke="#E0F2FE" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="16" cy="16" r="3" fill="#FFFFFF" />
      </svg>
    );
  }

  if (kind === "storm") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M9.5 19.5h13a4.5 4.5 0 0 0 .8-8.93A6.5 6.5 0 0 0 10.4 9a5.2 5.2 0 0 0-.9 10.5Z"
          fill="#E2E8F0"
        />
        <path d="M17.2 19.5 13.5 25h3.3l-1.3 4.5 5.3-6.4h-3.4l1.5-3.6Z" fill="#FACC15" />
      </svg>
    );
  }

  if (kind === "fog") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M6 12h20M4 17h24M8 22h16" stroke="#E2E8F0" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: radiant iOS Sun
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="iosPureSun" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(14 14) rotate(45) scale(12)">
          <stop stopColor="#FEF08A" />
          <stop offset="0.55" stopColor="#FACC15" />
          <stop offset="1" stopColor="#F59E0B" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="6.8" fill="url(#iosPureSun)" />
      <path
        d="M16 3.5v2.6M16 25.9v2.6M3.5 16h2.6M25.9 16h2.6M7.2 7.2l1.8 1.8M23 23l1.8 1.8M24.8 7.2 23 9M9 23l-1.8 1.8"
        stroke="#FDE047"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
