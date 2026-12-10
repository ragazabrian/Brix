/* Brix Real Interactive Global & US Hyperscale Campus Map (100% Free · Zero API Key Required)
 * Free Google Maps Tiles (Streets + Hybrid) · OpenStreetMap · Carto Executive · Esri Satellite
 * Live Free Nominatim Place Search · Free OSRM Highway Routing & ETA · One-Click Google Maps Deep Link
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const CAMPUS_PINS = [
  { id: "dfw-11", name: "DFW 11.034 · Dallas Hyperscale", city: "Irving, TX", coords: [32.8998, -97.0403], mw: "148 MW", spend: "$940M", pct: 94, status: "on-track", note: "Phase 1 ready · 6 deliveries today", image: "./campuses/dallas-campus.jpg" },
  { id: "iad-08", name: "IAD 08.112 · Ashburn Critical Core", city: "Ashburn, VA", coords: [39.0438, -77.4874], mw: "210 MW", spend: "$1.12B", pct: 62, status: "at-risk", note: "Data Center Alley · 2 active phases", image: "./campuses/ashburn-campus.jpg" },
  { id: "cmh-05", name: "CMH 05.019 · Columbus AI Cluster", city: "New Albany, OH", coords: [40.0812, -82.8088], mw: "330 MW", spend: "$1.38B", pct: 38, status: "critical", note: "Steel delayed · Crane Gate 1 active", image: "./campuses/columbus-campus.jpg" },
  { id: "phx-03", name: "PHX 03.008 · Mesa Edge Facility", city: "Mesa, AZ", coords: [33.3652, -111.6713], mw: "120 MW", spend: "$620M", pct: 86, status: "on-track", note: "Mechanical fit-out · 97% OTD", image: "./campuses/mesa-campus.jpg" },
  { id: "pdx-02", name: "PDX 02.041 · Hillsboro Compute", city: "Hillsboro, OR", coords: [45.5428, -122.9195], mw: "180 MW", spend: "$510M", pct: 79, status: "on-track", note: "Substation energized · 2 deliveries", image: "./campuses/ashburn-campus.jpg" },
  { id: "slc-04", name: "SLC 04.012 · Salt Lake Mega-Site", city: "West Jordan, UT", coords: [40.6097, -111.9391], mw: "280 MW", spend: "$780M", pct: 54, status: "at-risk", note: "CUP generator pad curing", image: "./campuses/mesa-campus.jpg" }
];

const TILE_LAYERS = {
  "google-streets": {
    url: "https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
    subdomains: ["0", "1", "2", "3"],
    attr: "Map data &copy; Google (Free Tile Layer)"
  },
  "google-hybrid": {
    url: "https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",
    subdomains: ["0", "1", "2", "3"],
    attr: "Imagery &copy; Google Hybrid (Free Tile Layer)"
  },
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    subdomains: ["a", "b", "c", "d"],
    attr: "&copy; OpenStreetMap &copy; CARTO"
  },
  light: {
    url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    subdomains: ["a", "b", "c", "d"],
    attr: "&copy; OpenStreetMap &copy; CARTO"
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    subdomains: [],
    attr: "Tiles &copy; Esri World Imagery"
  },
  streets: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    subdomains: ["a", "b", "c"],
    attr: "&copy; OpenStreetMap contributors"
  }
};

export default function CampusMap({ theme = "dark", onSelectCampus }) {
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const tileRef = useRef(null);
  const routeLayerRef = useRef(null);
  const searchMarkerRef = useRef(null);

  const [mapStyle, setMapStyle] = useState("google-streets"); // google-streets | google-hybrid | auto | satellite | streets
  const [activePin, setActivePin] = useState(CAMPUS_PINS[0]);
  const [placeQuery, setPlaceQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [routeInfo, setRouteInfo] = useState("");

  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return undefined;

    const map = L.map(mapElRef.current, {
      center: [38.2, -97.5],
      zoom: 4,
      zoomControl: true,
      scrollWheelZoom: true
    });

    mapRef.current = map;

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
        `<div style="font-family:inherit;min-width:210px">
          <img src="${pin.image}" alt="${pin.name}" style="width:100%;height:96px;object-fit:cover;border-radius:8px;margin-bottom:8px;display:block" />
          <div style="font-weight:700;font-size:13px;margin-bottom:2px">${pin.name}</div>
          <div style="font-size:11.5px;opacity:0.75;margin-bottom:6px">${pin.city} · ${pin.mw} · ${pin.spend}</div>
          <div style="font-size:12px"><strong>${pin.pct}% ready</strong> · ${pin.note}</div>
        </div>`
      );
      marker.on("click", () => {
        setActivePin(pin);
      });
    });

    // Subtle freight corridor arc connecting primary hubs
    L.polyline(
      [
        CAMPUS_PINS[3].coords,
        CAMPUS_PINS[0].coords,
        CAMPUS_PINS[2].coords,
        CAMPUS_PINS[1].coords
      ],
      { color: "#296ef1", weight: 2, opacity: 0.5, dashArray: "6 6" }
    ).addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
      routeLayerRef.current = null;
      searchMarkerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileRef.current) {
      map.removeLayer(tileRef.current);
    }
    const key = mapStyle === "auto" ? (theme === "light" ? "light" : "dark") : mapStyle;
    const cfg = TILE_LAYERS[key] || TILE_LAYERS["google-streets"];
    const opts = { attribution: cfg.attr, maxZoom: 20 };
    if (cfg.subdomains && cfg.subdomains.length) opts.subdomains = cfg.subdomains;
    tileRef.current = L.tileLayer(cfg.url, opts).addTo(map);
  }, [theme, mapStyle]);

  const flyToCampus = (pin) => {
    setActivePin(pin);
    mapRef.current?.flyTo(pin.coords, 14, { duration: 1.0 });
  };

  const resetUsView = () => {
    if (routeLayerRef.current && mapRef.current) {
      mapRef.current.removeLayer(routeLayerRef.current);
      routeLayerRef.current = null;
    }
    setRouteInfo("");
    mapRef.current?.flyTo([38.2, -97.5], 4, { duration: 0.9 });
  };

  // Free OpenStreetMap Nominatim global geocoding search (Zero API Key)
  const handlePlaceSearch = async (e) => {
    e.preventDefault();
    const q = placeQuery.trim();
    if (!q || !mapRef.current) return;
    setSearching(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const hit = data[0];
        const lat = parseFloat(hit.lat);
        const lon = parseFloat(hit.lon);
        if (searchMarkerRef.current) {
          mapRef.current.removeLayer(searchMarkerRef.current);
        }
        searchMarkerRef.current = L.circleMarker([lat, lon], {
          radius: 9,
          color: "#296ef1",
          fillColor: "#60a5fa",
          fillOpacity: 0.85,
          weight: 2
        })
          .addTo(mapRef.current)
          .bindPopup(`<strong>${hit.display_name}</strong>`)
          .openPopup();
        mapRef.current.flyTo([lat, lon], 13, { duration: 1.1 });
        setActivePin({
          id: "custom-search",
          name: hit.display_name.split(",")[0],
          city: hit.display_name,
          coords: [lat, lon],
          mw: "Custom Site",
          spend: "Scouted",
          pct: 100,
          status: "on-track",
          note: "Live free Nominatim lookup"
        });
      }
    } catch {
      setRouteInfo("Search offline; click any campus pin above.");
    } finally {
      setSearching(false);
    }
  };

  // Free OSRM live highway route & ETA from DFW 11.034 to selected campus (Zero API Key)
  const handleFreightRoute = async () => {
    if (!mapRef.current || !activePin) return;
    const origin = CAMPUS_PINS[0];
    const dest = activePin.id === origin.id ? CAMPUS_PINS[1] : activePin;
    setRouteInfo("Calculating live highway route...");
    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${origin.coords[1]},${origin.coords[0]};${dest.coords[1]},${dest.coords[0]}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();
      const route = data?.routes?.[0];
      if (route?.geometry) {
        if (routeLayerRef.current) {
          mapRef.current.removeLayer(routeLayerRef.current);
        }
        routeLayerRef.current = L.geoJSON(route.geometry, {
          style: { color: "#22c55e", weight: 4, opacity: 0.9 }
        }).addTo(mapRef.current);
        mapRef.current.fitBounds(routeLayerRef.current.getBounds(), { padding: [36, 36] });
        const miles = Math.round(route.distance / 1609.34);
        const hrs = (route.duration / 3600).toFixed(1);
        setRouteInfo(`Live Freight Route: ${origin.city.split(",")[0]} -> ${dest.city.split(",")[0]} · ${miles} mi · ~${hrs}h drive`);
      } else {
        setRouteInfo("Direct air/sea freight corridor only (no road route).");
      }
    } catch {
      setRouteInfo("Routing service busy; retry in a moment.");
    }
  };

  const gmapsUrl = activePin
    ? `https://www.google.com/maps/search/?api=1&query=${activePin.coords[0]},${activePin.coords[1]}`
    : "https://www.google.com/maps";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="brix-3d-toolbar" style={{ flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
          {[
            { id: "google-streets", label: "Google Map" },
            { id: "google-hybrid", label: "Google Satellite" },
            { id: "auto", label: "Executive Dark" },
            { id: "streets", label: "OpenStreetMap" },
            { id: "satellite", label: "Esri Satellite" }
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

        <form onSubmit={handlePlaceSearch} style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          <input
            type="search"
            placeholder="Search any city or site (Free)..."
            value={placeQuery}
            onChange={(e) => setPlaceQuery(e.target.value)}
            style={{ minHeight: 30, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12, width: 200 }}
          />
          <button type="submit" className="brix-btn brix-btn--ghost brix-btn--sm" disabled={searching}>
            {searching ? "Finding..." : "Locate"}
          </button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={handleFreightRoute}>
            Freight Route
          </button>
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={resetUsView}>
            Reset View
          </button>
        </form>
      </div>

      {/* Quick Fly-To Campus Pills */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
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
        <span className="brix-prov brix-prov--confirmed" style={{ marginLeft: "auto" }}>100% Free · No API Key</span>
      </div>

      {routeInfo && (
        <div className="brix-banner brix-banner--info" style={{ padding: "8px 12px" }}>
          <div className="brix-banner__body">
            <strong style={{ fontSize: 12 }}>{routeInfo}</strong>
          </div>
        </div>
      )}

      <div ref={mapElRef} className="brix-leaflet-map" aria-label="Interactive global hyperscale campus map" />

      {activePin && (
        <div className="brix-inner-row" style={{ flexWrap: "wrap", gap: 12 }}>
          {activePin.image && (
            <img
              src={activePin.image}
              alt={activePin.name}
              style={{ width: 92, height: 56, objectFit: "cover", borderRadius: 8, flexShrink: 0, border: "1px solid var(--brix-border)" }}
            />
          )}
          <div style={{ flex: "1 1 220px" }}>
            <strong style={{ fontSize: 13.5 }}>{activePin.name}</strong>
            <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>
              {activePin.city} · {activePin.mw} · {activePin.spend} · {activePin.pct}% ready · {activePin.note}
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <a
              href={gmapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brix-btn brix-btn--ghost brix-btn--sm"
            >
              Open in Google Maps ↗
            </a>
            {onSelectCampus && activePin.id !== "custom-search" && (
              <button
                type="button"
                className="brix-btn brix-btn--primary brix-btn--sm"
                onClick={() => onSelectCampus(activePin.id)}
              >
                Open Campus Packages →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
