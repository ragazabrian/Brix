/* Brix Platform · Brix Atmospheric Liquid Glass Weather (Live Brix Weather Telemetry API) & Brix Atmospheric Calendar
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon
} from "@hugeicons/core-free-icons";
import { BRIX_SPRING } from "../utils/brixMotion.js";
import IosWeatherIcon from "./IosWeatherIcon.jsx";
import WeatherSkyBackdrop from "./WeatherSkyBackdrop.jsx";

const CAL_KEY = "brix_ops_calendar_v1";

const CAMPUSES = [
  { id: "dfw-11", code: "DFW 11.034", city: "Irving, TX", lat: 32.8998, lon: -97.0403, sky: "dusk", fallback: { tempF: 68, highF: 74, lowF: 52, windMph: 11, precip: 10, humidity: 44, cond: "Mostly Clear", icon: "sun" } },
  { id: "iad-08", code: "IAD 08.112", city: "Ashburn, VA", lat: 39.0438, lon: -77.4874, sky: "night", fallback: { tempF: 48, highF: 54, lowF: 36, windMph: 14, precip: 20, humidity: 58, cond: "Clear Crisp", icon: "night" } },
  { id: "cmh-05", code: "CMH 05.019", city: "New Albany, OH", lat: 40.0812, lon: -82.8088, sky: "storm", fallback: { tempF: 39, highF: 44, lowF: 31, windMph: 22, precip: 35, humidity: 72, cond: "Gusty Overcast", icon: "partly-cloudy" } },
  { id: "phx-03", code: "PHX 03.008", city: "Mesa, AZ", lat: 33.3652, lon: -111.6713, sky: "sun", fallback: { tempF: 76, highF: 82, lowF: 55, windMph: 6, precip: 0, humidity: 18, cond: "Sunny Dry", icon: "sun" } },
  { id: "pdx-02", code: "PDX 02.041", city: "Hillsboro, OR", lat: 45.5428, lon: -122.9195, sky: "rain", fallback: { tempF: 46, highF: 51, lowF: 39, windMph: 12, precip: 60, humidity: 84, cond: "Light Rain", icon: "rain" } },
  { id: "slc-04", code: "SLC 04.012", city: "West Jordan, UT", lat: 40.6097, lon: -111.9391, sky: "alpine", fallback: { tempF: 41, highF: 47, lowF: 28, windMph: 15, precip: 15, humidity: 36, cond: "Alpine Clear", icon: "snow" } }
];

const HOLIDAYS = [
  { date: "2026-11-26", name: "Thanksgiving Day", region: "US", impact: "Freight & Site Blackout" },
  { date: "2026-11-30", name: "Bonifacio Day", region: "PH", impact: "PH Engineering Office Closed" },
  { date: "2026-12-08", name: "Feast of the Immaculate Conception", region: "PH", impact: "Special Non-Working Holiday" },
  { date: "2026-12-24", name: "Christmas Eve (Factory Shutdown)", region: "Global", impact: "OEM Shipping Pause" },
  { date: "2026-12-25", name: "Christmas Day", region: "Global", impact: "Full Site & Freight Blackout" },
  { date: "2026-12-30", name: "Rizal Day", region: "PH", impact: "PH Public Holiday" },
  { date: "2026-12-31", name: "New Year's Eve", region: "Global", impact: "Half-Day Gate Operations" },
  { date: "2027-01-01", name: "New Year's Day", region: "Global", impact: "Full Site & Customs Closed" },
  { date: "2027-01-18", name: "Martin Luther King Jr. Day", region: "US", impact: "US Federal / Customs Pause" },
  { date: "2027-02-06", name: "Lunar New Year (APAC OEMs)", region: "Global", impact: "Asia Supply Tier Lead Buffer" }
];

const INITIAL_EVENTS = [
  { id: "ev-1", date: "2026-12-11", time: "09:30", title: "Gate B 60t Crane Lift & Concrete Reroute", campus: "DFW 11.034", cat: "Logistics", color: "#ff3b30" },
  { id: "ev-2", date: "2026-12-14", time: "14:00", title: "CryoCore PKG-204 RTA Executive Sign-Off", campus: "IAD 08.112", cat: "Procurement", color: "#296ef1" },
  { id: "ev-3", date: "2026-12-17", time: "10:00", title: "Hall 3-4 BX-200 Liquid Cooling L3 FPT", campus: "DFW 11.034", cat: "Commissioning", color: "#34c759" },
  { id: "ev-4", date: "2026-12-21", time: "08:00", title: "VoltaGrid Log v14 Irving Hub Busbar Arrival", campus: "DFW 11.034", cat: "OFCI Delivery", color: "#ff9500" },
  { id: "ev-5", date: "2026-12-28", time: "16:00", title: "Q4 Hyperscale Board Energization Review", campus: "All Campuses", cat: "Milestone", color: "#af52de" }
];

function wmoInfo(code) {
  if (code === 0) return { label: "Clear Sky", icon: "sun" };
  if (code <= 3) return { label: "Partly Cloudy", icon: "partly-cloudy" };
  if (code <= 48) return { label: "Fog / Haze", icon: "fog" };
  if (code <= 67) return { label: "Rain / Drizzle", icon: "rain" };
  if (code <= 77) return { label: "Snow / Sleet", icon: "snow" };
  return { label: "Storm Advisory", icon: "storm" };
}

export default function WeatherCalendarHub({ onNotify }) {
  const [selectedCampusId, setSelectedCampusId] = useState("dfw-11");
  const [weatherMap, setWeatherMap] = useState(() => {
    const init = {};
    CAMPUSES.forEach((c) => {
      init[c.id] = { ...c.fallback, live: false };
    });
    return init;
  });
  const [holidayRegion, setHolidayRegion] = useState("All");
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // December 2026
  const [selectedDate, setSelectedDate] = useState("2026-12-11");
  const [events, setEvents] = useState(() => {
    try {
      const raw = localStorage.getItem(CAL_KEY);
      return raw ? JSON.parse(raw) : INITIAL_EVENTS;
    } catch {
      return INITIAL_EVENTS;
    }
  });
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("10:00");
  const [newCampus, setNewCampus] = useState("DFW 11.034");
  const [newCat, setNewCat] = useState("Logistics");

  useEffect(() => {
    try { localStorage.setItem(CAL_KEY, JSON.stringify(events)); } catch { }
  }, [events]);

  // Live Brix Weather Telemetry Free API (Zero Key)
  useEffect(() => {
    let mounted = true;
    Promise.all(
      CAMPUSES.map(async (c) => {
        try {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&hourly=precipitation_probability&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&wind_speed_unit=mph&forecast_days=5`;
          const res = await fetch(url);
          const data = await res.json();
          if (data?.current) {
            const info = wmoInfo(data.current.weather_code);
            return [
              c.id,
              {
                tempF: Math.round(data.current.temperature_2m),
                highF: Math.round(data.daily?.temperature_2m_max?.[0] ?? c.fallback.highF),
                lowF: Math.round(data.daily?.temperature_2m_min?.[0] ?? c.fallback.lowF),
                windMph: Math.round(data.current.wind_speed_10m),
                humidity: Math.round(data.current.relative_humidity_2m ?? c.fallback.humidity),
                precip: data.hourly?.precipitation_probability?.[0] ?? c.fallback.precip,
                cond: info.label,
                icon: info.icon,
                live: true
              }
            ];
          }
        } catch { }
        return [c.id, { ...c.fallback, live: false }];
      })
    ).then((entries) => {
      if (!mounted) return;
      const next = {};
      entries.forEach(([id, val]) => { next[id] = val; });
      setWeatherMap(next);
    });
    return () => { mounted = false; };
  }, []);

  const activeCampus = CAMPUSES.find((c) => c.id === selectedCampusId) || CAMPUSES[0];
  const activeW = weatherMap[activeCampus.id] || activeCampus.fallback;
  const craneSafe = activeW.windMph < 20;
  const pourSafe = activeW.tempF >= 40 && activeW.precip < 45;

  const hourlyForecast = useMemo(() => {
    const offsets = [0, 1, 2, 3, 4, 5, 6, 7];
    const baseHour = 9;
    return offsets.map((o) => {
      const hr = (baseHour + o) % 24;
      const label = o === 0 ? "Now" : `${hr > 12 ? hr - 12 : hr || 12}${hr >= 12 ? "PM" : "AM"}`;
      const delta = Math.round(Math.sin((o / 7) * Math.PI) * 5) - 1;
      return { label, temp: activeW.tempF + delta, icon: activeW.icon };
    });
  }, [activeW]);

  const fiveDay = useMemo(() => {
    const days = ["Today", "Sat", "Sun", "Mon", "Tue"];
    return days.map((d, i) => ({
      day: d,
      low: activeW.lowF - (i % 2) * 2,
      high: activeW.highF + ((i + 1) % 3) * 2,
      icon: i === 2 && activeW.precip > 30 ? "rain" : activeW.icon,
      precip: Math.max(0, activeW.precip + (i === 2 ? 15 : -5 * i))
    }));
  }, [activeW]);

  const filteredHolidays = useMemo(
    () => HOLIDAYS.filter((h) => holidayRegion === "All" || h.region === holidayRegion),
    [holidayRegion]
  );

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleString("en-US", { month: "long", year: "numeric" });
  const firstDow = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const calendarCells = [];
  for (let i = 0; i < firstDow; i += 1) calendarCells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    calendarCells.push({ day: d, iso });
  }

  function shiftMonth(delta) {
    const dt = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(dt.getFullYear());
    setViewMonth(dt.getMonth());
  }

  function addEvent(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const catColors = { Logistics: "#ff3b30", Procurement: "#296ef1", Commissioning: "#34c759", "OFCI Delivery": "#ff9500", Milestone: "#af52de" };
    const created = {
      id: `ev-${Date.now()}`,
      date: selectedDate,
      time: newTime || "10:00",
      title: newTitle.trim(),
      campus: newCampus,
      cat: newCat,
      color: catColors[newCat] || "#296ef1"
    };
    setEvents((prev) => [created, ...prev]);
    setNewTitle("");
    onNotify?.(`Scheduled "${created.title}" on ${selectedDate}`);
  }

  function exportIcs() {
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Brix OS//Brix Atmospheric Calendar//EN"];
    events.forEach((ev) => {
      const dt = ev.date.replace(/-/g, "");
      lines.push("BEGIN:VEVENT", `UID:${ev.id}@brix.build`, `DTSTART;VALUE=DATE:${dt}`, `SUMMARY:[${ev.campus}] ${ev.title}`, "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "brix-ios27-calendar.ics";
    a.click();
    URL.revokeObjectURL(url);
    onNotify?.("Exported Brix Calendar (.ics) for Brix Calendar & Brix Mail");
  }

  const dayEvents = events.filter((e) => e.date === selectedDate);
  const dayHolidays = filteredHolidays.filter((h) => h.date === selectedDate);

  const liveSky = activeW.live
    ? activeW.icon === "rain"
      ? "rain"
      : activeW.icon === "storm"
        ? "storm"
        : activeW.icon === "snow"
          ? "snow"
          : activeW.icon === "partly-cloudy" || activeW.icon === "fog"
            ? "partly-cloudy"
            : activeCampus.sky
    : activeCampus.sky;

  return (
    <section className="brix-section-stack">
      {/* ===================== 1. Brix Atmospheric LIQUID GLASS WEATHER ===================== */}
      <div className={`brix-ios27-weather brix-ios27-weather--${liveSky}`}>
        <WeatherSkyBackdrop sky={liveSky} />
        {/* Campus Selector Glass Pills */}
        <div className="brix-ios27-weather__pills">
          {CAMPUSES.map((c) => {
            const w = weatherMap[c.id] || c.fallback;
            const active = c.id === selectedCampusId;
            return (
              <motion.button
                key={c.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                className={`brix-ios27-pill ${active ? "is-active" : ""}`}
                onClick={() => setSelectedCampusId(c.id)}
              >
                <span>{c.code.split(" ")[0]}</span>
                <span className="tabular">{w.tempF}°</span>
              </motion.button>
            );
          })}
        </div>

        {/* Hero Temp & Location */}
        <div className="brix-ios27-weather__hero">
          <div className="brix-ios27-weather__loc">{activeCampus.city} · {activeCampus.code}</div>
          <div className="brix-ios27-weather__temp tabular">{activeW.tempF}°</div>
          <div className="brix-ios27-weather__cond">{activeW.cond}</div>
          <div className="brix-ios27-weather__hl tabular">
            H:{activeW.highF}° &nbsp; L:{activeW.lowF}° · {activeW.live ? "Live Brix Weather Telemetry" : "Cached"}
          </div>
        </div>

        {/* Hourly Liquid Glass Strip */}
        <div className="brix-ios27-glass-card">
          <div className="brix-ios27-glass-card__label">HOURLY SITE FORECAST</div>
          <div className="brix-ios27-hourly">
            {hourlyForecast.map((h) => (
              <div key={h.label} className="brix-ios27-hourly__item">
                <span>{h.label}</span>
                <IosWeatherIcon kind={h.icon} size={24} />
                <span className="tabular">{h.temp}°</span>
              </div>
            ))}
          </div>
        </div>

        {/* 5-Day Range Bars + OSHA Site Bento Tiles */}
        <div className="brix-ios27-weather__grid">
          <div className="brix-ios27-glass-card">
            <div className="brix-ios27-glass-card__label">5-DAY FORECAST</div>
            <div className="brix-ios27-daily">
              {fiveDay.map((d) => (
                <div key={d.day} className="brix-ios27-daily__row">
                  <span style={{ width: 46 }}>{d.day}</span>
                  <IosWeatherIcon kind={d.icon} size={22} />
                  <span className="tabular" style={{ opacity: 0.72, width: 32, textAlign: "right" }}>{d.low}°</span>
                  <div className="brix-ios27-temp-bar">
                    <div className="brix-ios27-temp-bar__fill" />
                  </div>
                  <span className="tabular" style={{ width: 32 }}>{d.high}°</span>
                </div>
              ))}
            </div>
          </div>

          <div className="brix-ios27-bento">
            <div className="brix-ios27-glass-card">
              <div className="brix-ios27-glass-card__label">WIND &amp; CRANE OPS</div>
              <div className="brix-ios27-metric tabular">{activeW.windMph} mph</div>
              <div className="brix-ios27-sub">{craneSafe ? "OSHA Crane Lift Clear" : "High Wind Hold"}</div>
            </div>
            <div className="brix-ios27-glass-card">
              <div className="brix-ios27-glass-card__label">CONCRETE POUR</div>
              <div className="brix-ios27-metric">{pourSafe ? "Clear" : "Hold"}</div>
              <div className="brix-ios27-sub">Precip {activeW.precip}% · {activeW.tempF}°F</div>
            </div>
            <div className="brix-ios27-glass-card">
              <div className="brix-ios27-glass-card__label">HUMIDITY</div>
              <div className="brix-ios27-metric tabular">{activeW.humidity}%</div>
              <div className="brix-ios27-sub">Adiabatic cooling index</div>
            </div>
            <div className="brix-ios27-glass-card">
              <div className="brix-ios27-glass-card__label">PRECIPITATION</div>
              <div className="brix-ios27-metric tabular">{activeW.precip}%</div>
              <div className="brix-ios27-sub">Gate B laydown visibility</div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== 2. Brix Atmospheric CALENDAR & HOLIDAYS ===================== */}
      <div className="brix-ios27-cal-grid">
        <div className="brix-card brix-ios27-cal">
          <div className="brix-ios27-cal__head">
            <div>
              <h2 className="brix-card__title" style={{ fontSize: 22 }}>{monthLabel}</h2>
              <p className="brix-card__sub">Brix Atmospheric Ops Calendar · Milestones, Gate Windows &amp; Holidays</p>
            </div>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => { setViewYear(2026); setViewMonth(11); setSelectedDate("2026-12-11"); }}>
                Today
              </button>
              <button type="button" className="brix-hscroll-btn" onClick={() => shiftMonth(-1)} aria-label="Previous month">
                <HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={2} />
              </button>
              <button type="button" className="brix-hscroll-btn" onClick={() => shiftMonth(1)} aria-label="Next month">
                <HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={2} />
              </button>
              <button type="button" className="brix-btn brix-btn--primary brix-btn--sm" onClick={exportIcs}>
                Export .ics
              </button>
            </div>
          </div>

          <div className="brix-ios27-dow">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>

          <div className="brix-ios27-days">
            {calendarCells.map((cell, idx) => {
              if (!cell) return <div key={`empty-${idx}`} />;
              const isSelected = cell.iso === selectedDate;
              const isToday = cell.iso === "2026-12-11";
              const cellEvents = events.filter((e) => e.date === cell.iso);
              const cellHoliday = filteredHolidays.find((h) => h.date === cell.iso);
              return (
                <motion.button
                  key={cell.iso}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  className={`brix-ios27-day ${isSelected ? "is-selected" : ""} ${isToday ? "is-today" : ""}`}
                  onClick={() => setSelectedDate(cell.iso)}
                >
                  <span className="brix-ios27-day__num tabular">{cell.day}</span>
                  <span className="brix-ios27-day__dots">
                    {cellHoliday && <span className="brix-ios27-dot" style={{ background: "#ff3b30" }} />}
                    {cellEvents.slice(0, 3).map((ev) => (
                      <span key={ev.id} className="brix-ios27-dot" style={{ background: ev.color || "#296ef1" }} />
                    ))}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Agenda + Holidays Sheet */}
        <div className="brix-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="brix-card__head">
            <div>
              <h3 className="brix-card__title">Agenda · {selectedDate}</h3>
              <p className="brix-card__sub">{dayEvents.length} event(s) · {dayHolidays.length} holiday notice(s)</p>
            </div>
          </div>

          {dayHolidays.map((h) => (
            <div key={h.name} className="brix-inner-row" style={{ borderLeft: "3px solid #ff3b30", flexDirection: "column", alignItems: "flex-start", gap: 2 }}>
              <span style={{ fontSize: 13 }}>{h.name} ({h.region})</span>
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>{h.impact}</span>
            </div>
          ))}

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {dayEvents.length === 0 ? (
              <div className="brix-inner-row" style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>
                No scheduled ops events on {selectedDate}. Add one below.
              </div>
            ) : (
              dayEvents.map((ev) => (
                <div key={ev.id} className="brix-inner-row" style={{ borderLeft: `3px solid ${ev.color || "#296ef1"}`, justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 13 }}>{ev.title}</div>
                    <div style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{ev.time || "10:00"} · {ev.campus} · {ev.cat}</div>
                  </div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={addEvent} style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 10, borderTop: "1px solid var(--brix-border)" }}>
            <input
              type="text"
              placeholder="New event title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{ minHeight: 38, padding: "0 12px", borderRadius: 12, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
            />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                style={{ minHeight: 34, padding: "0 10px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12 }}
              />
              <select
                value={newCampus}
                onChange={(e) => setNewCampus(e.target.value)}
                style={{ flex: 1, minHeight: 34, padding: "0 10px", borderRadius: 10, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12 }}
              >
                {CAMPUSES.map((c) => <option key={c.id} value={c.code}>{c.code}</option>)}
              </select>
              <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">
                <HugeiconsIcon icon={Add01Icon} size={14} /> Add
              </button>
            </div>
          </form>

          <div style={{ paddingTop: 8, borderTop: "1px solid var(--brix-border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: "var(--brix-muted)" }}>Upcoming Holidays</span>
              <div style={{ display: "flex", gap: 4 }}>
                {["All", "US", "PH", "Global"].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`bg-chip ${holidayRegion === r ? "is-active" : ""}`}
                    style={{ fontSize: 11, padding: "3px 8px" }}
                    onClick={() => setHolidayRegion(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 160, overflowY: "auto" }}>
              {filteredHolidays.slice(0, 6).map((h) => (
                <button
                  key={`${h.date}-${h.name}`}
                  type="button"
                  className="brix-inner-row"
                  style={{ width: "100%", justifyContent: "space-between", cursor: "pointer", padding: "8px 10px" }}
                  onClick={() => setSelectedDate(h.date)}
                >
                  <span style={{ fontSize: 12 }}>{h.name}</span>
                  <span className="tabular" style={{ fontSize: 11.5, color: "var(--brix-muted)" }}>{h.date}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
