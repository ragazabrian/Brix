/* Brix Real Interactive US Hyperscale Campus Map (Leaflet + Satellite / Dark Matter / Positron)
 * Real GPS Coordinates · Fly-To Campus Animation · Live Satellite Toggle · Interactive Status Markers
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const CAMPUS_PINS = [
  { id: "dfw-11", name: "DFW 11.034 · Dallas Hyperscale", city: "Irving, TX", coords: [32.8998, -97.0403], mw: "148 MW", spend: "$940M", pct: 94, status: "on-track", note: "Phase 1 ready · 6 deliveries today" },
  { id: "iad-08", name: "IAD 08.112 · Ashburn Critical Core", city: "Ashburn, VA", coords: [39.0438, -77.4874], mw: "210 MW", spend: "$1.12B", pct: 62, status: "at-risk", note: "Data Center Alley · 2 active phases" },
  { id: "cmh-05", name: "CMH 05.019 · Columbus AI Cluster", city: "New Albany, OH", coords: [40.0812, -82.8088], mw: "330 MW", spend: "$1.38B", pct: 38, status: "critical", note: "Steel delayed · Crane Gate 1 active" },
  { id: "phx-03", name: "PHX 03.008 · Mesa Edge Facility", city: "Mesa, AZ", coords: [33.3652, -111.6713], mw: "120 MW", spend: "$620M", pct: 86, status: "on-track", note: "Mechanical fit-out · 97% OTD" },
  { id: "pdx-02", name: "PDX 02.041 · Hillsboro Compute", city: "Hillsboro, OR", coords: [45.5428, -122.9195], mw: "180 MW", spend: "$510M", pct: 79, status: "on-track", note: "Substation energized · 2 deliveries" },
  { id: "slc-04", name: "SLC 04.012 · Salt Lake Mega-Site", city: "West Jordan, UT", coords: [40.6097, -111.9391], mw: "280 MW", spend: "$780M", pct: 54, status: "at-risk", note: "CUP generator pad curing" }
];

const TILE_LAYERS = {
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attr: "&copy; OpenStreetMap &copy; CARTO"
  },
  light: {
    url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    attr: "&copy; OpenStreetMap &copy; CARTO"
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attr: "Tiles &copy; Esri World Imagery"
  },
  streets: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attr: "&copy; OpenStreetMap contributors"
  }
};

export default function CampusMap({ theme = "dark", onSelectCampus }) {
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const tileRef = useRef(null);
  const [mapStyle, setMapStyle] = useState("auto"); // auto | satellite | streets
  const [activePin, setActivePin] = useState(CAMPUS_PINS[0]);

  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return undefined;

    const map = L.map(mapElRef.current, {
      center: [38.2, -97.5],
      zoom: 4,
      zoomControl: true,
      scrollWheelZoom: true
    });

    mapRef.current = map;

    // Add glowing custom HTML markers for all 6 hyperscale campuses
    CAMPUS_PINS.forEach((pin) => {
      const color = pin.status === "critical" ? "#ef4444" : pin.status === "at-risk" ? "#f59e0b" : "#22c55e";
      const icon = L.divIcon({
        className: "brix-map-pin-wrap",
        html: `<div class="brix-map-pin" style="--pin-color:${color}"><span class="brix-map-pin__pulse"></span><span class="brix-map-pin__core"></span></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      });

      const marker = L.marker(pin.coords, { icon }).addTo(map);
      marker.bindPopup(
        `<div style="font-family:inherit;min-width:190px">
          <div style="font-weight:700;font-size:13px;margin-bottom:2px">${pin.name}</div>
          <div style="font-size:11.5px;opacity:0.75;margin-bottom:6px">${pin.city} · ${pin.mw} · ${pin.spend}</div>
          <div style="font-size:12px"><strong>${pin.pct}% ready</strong> · ${pin.note}</div>
        </div>`
      );
      marker.on("click", () => {
        setActivePin(pin);
      });
    });

    // Draw subtle supply corridor arcs connecting primary hubs
    L.polyline(
      [
        CAMPUS_PINS[3].coords,
        CAMPUS_PINS[0].coords,
        CAMPUS_PINS[2].coords,
        CAMPUS_PINS[1].coords
      ],
      { color: "#296ef1", weight: 2, opacity: 0.55, dashArray: "6 6" }
    ).addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
    };
  }, []);

  // Swap tile layer cleanly when theme or mapStyle changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileRef.current) {
      map.removeLayer(tileRef.current);
    }
    const key = mapStyle === "auto" ? (theme === "light" ? "light" : "dark") : mapStyle;
    const cfg = TILE_LAYERS[key];
    tileRef.current = L.tileLayer(cfg.url, { attribution: cfg.attr, maxZoom: 18 }).addTo(map);
  }, [theme, mapStyle]);

  const flyToCampus = (pin) => {
    setActivePin(pin);
    mapRef.current?.flyTo(pin.coords, 13, { duration: 1.1 });
  };

  const resetUsView = () => {
    mapRef.current?.flyTo([38.2, -97.5], 4, { duration: 0.9 });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="brix-3d-toolbar">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[
            { id: "auto", label: "Executive Map" },
            { id: "satellite", label: "Satellite Imagery" },
            { id: "streets", label: "Street Map" }
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              className={`brix-btn brix-btn--sm ${mapStyle === s.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
              onClick={() => setMapStyle(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={resetUsView}>
          Reset US View
        </button>
      </div>

      {/* Quick Fly-To Campus Pills */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {CAMPUS_PINS.map((pin) => (
          <button
            key={pin.id}
            type="button"
            className={`brix-btn brix-btn--sm ${activePin?.id === pin.id ? "brix-btn--primary" : "brix-btn--ghost"}`}
            style={{ fontSize: 11.5, minHeight: 28, padding: "0 10px" }}
            onClick={() => flyToCampus(pin)}
          >
            <span
              className="brix-legend-dot"
              style={{ background: pin.status === "critical" ? "#ef4444" : pin.status === "at-risk" ? "#f59e0b" : "#22c55e" }}
            />
            {pin.city.split(",")[0]} ({pin.mw})
          </button>
        ))}
      </div>

      <div ref={mapElRef} className="brix-leaflet-map" aria-label="Interactive US hyperscale campus map" />

      {activePin && (
        <div className="brix-inner-row" style={{ flexWrap: "wrap", gap: 10 }}>
          <div style={{ flex: "1 1 220px" }}>
            <strong style={{ fontSize: 13.5 }}>{activePin.name}</strong>
            <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>
              {activePin.city} · {activePin.mw} · {activePin.spend} · {activePin.pct}% ready · {activePin.note}
            </div>
          </div>
          {onSelectCampus && (
            <button
              type="button"
              className="brix-btn brix-btn--primary brix-btn--sm"
              onClick={() => onSelectCampus(activePin.id)}
            >
              Open Campus Packages →
            </button>
          )}
        </div>
      )}
    </div>
  );
}
