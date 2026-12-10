/* Brix Platform · Live Animated Atmospheric Weather Sky Backdrop
 * Renders GPU-accelerated sunbeams, drifting clouds, rain streaks, lightning, starfields & snow
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React from "react";

const RAIN_DROPS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7 + (i % 3) * 1.4) % 100}%`,
  delay: `${((i * 0.19) % 1.4).toFixed(2)}s`,
  dur: `${(0.65 + (i % 5) * 0.11).toFixed(2)}s`,
  opacity: 0.25 + (i % 4) * 0.14,
  height: 18 + (i % 4) * 8
}));

const SNOW_FLAKES = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  left: `${(i * 4.1 + (i % 5) * 1.8) % 100}%`,
  delay: `${((i * 0.37) % 4.5).toFixed(2)}s`,
  dur: `${(4.2 + (i % 5) * 0.9).toFixed(2)}s`,
  size: 3 + (i % 4) * 1.8,
  opacity: 0.35 + (i % 4) * 0.16
}));

const STARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 7.3 + (i % 4) * 3.1) % 98}%`,
  top: `${(i * 5.9 + (i % 3) * 4.2) % 62}%`,
  size: i % 5 === 0 ? 3 : 2,
  delay: `${((i * 0.41) % 3.2).toFixed(2)}s`
}));

export default function WeatherSkyBackdrop({ sky = "sun", compact = false }) {
  const mode = String(sky || "sun").toLowerCase();
  const isSun = mode === "sun" || mode === "dusk";
  const isNight = mode === "night";
  const isRain = mode === "rain" || mode === "storm";
  const isStorm = mode === "storm";
  const isSnow = mode === "snow" || mode === "alpine";
  const hasClouds = mode !== "night" || !compact;

  return (
    <div className={`brix-sky-bg brix-sky-bg--${mode} ${compact ? "is-compact" : ""}`} aria-hidden="true">
      {/* Solar Corona & Volumetric Sunbeams */}
      {isSun && (
        <>
          <div className="brix-sky-sun-glow" />
          <div className="brix-sky-sun-rays" />
          <div className="brix-sky-sun-orb" />
        </>
      )}

      {/* Night Starfield & Lunar Halo */}
      {isNight && (
        <>
          <div className="brix-sky-moon-glow" />
          <div className="brix-sky-stars">
            {STARS.slice(0, compact ? 14 : 28).map((st) => (
              <span
                key={st.id}
                className="brix-sky-star"
                style={{
                  left: st.left,
                  top: st.top,
                  width: st.size,
                  height: st.size,
                  animationDelay: st.delay
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Soft Layered Parallax Clouds */}
      {hasClouds && (
        <div className="brix-sky-clouds">
          <div className="brix-sky-cloud brix-sky-cloud--1" />
          <div className="brix-sky-cloud brix-sky-cloud--2" />
          {!compact && <div className="brix-sky-cloud brix-sky-cloud--3" />}
        </div>
      )}

      {/* Rain & Storm Streaks */}
      {isRain && (
        <div className="brix-sky-rain">
          {RAIN_DROPS.slice(0, compact ? 14 : 28).map((d) => (
            <span
              key={d.id}
              className="brix-sky-raindrop"
              style={{
                left: d.left,
                height: compact ? Math.round(d.height * 0.7) : d.height,
                opacity: d.opacity,
                animationDelay: d.delay,
                animationDuration: d.dur
              }}
            />
          ))}
        </div>
      )}

      {/* Periodic Thunderhead Lightning Flash */}
      {isStorm && <div className="brix-sky-lightning" />}

      {/* Snowflakes & Alpine Mist */}
      {isSnow && (
        <div className="brix-sky-snow">
          {SNOW_FLAKES.slice(0, compact ? 14 : 26).map((f) => (
            <span
              key={f.id}
              className="brix-sky-flake"
              style={{
                left: f.left,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                animationDelay: f.delay,
                animationDuration: f.dur
              }}
            />
          ))}
        </div>
      )}

      {/* Atmospheric Horizon Depth Vignette */}
      <div className="brix-sky-horizon" />
    </div>
  );
}
