/* Brix Platform · Live Campus Weather (Open-Meteo Free API), Global/US/PH Holidays & Master Ops Calendar
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  CloudIcon,
  Tick02Icon
} from "@hugeicons/core-free-icons";

const CAL_KEY = "brix_ops_calendar_v1";

const CAMPUSES = [
  { id: "dfw-11", code: "DFW 11.034", city: "Irving, TX", lat: 32.8998, lon: -97.0403, fallback: { tempF: 64, windMph: 11, precip: 10, cond: "Partly Cloudy" } },
  { id: "iad-08", code: "IAD 08.112", city: "Ashburn, VA", lat: 39.0438, lon: -77.4874, fallback: { tempF: 48, windMph: 14, precip: 20, cond: "Clear Crisp" } },
  { id: "cmh-05", code: "CMH 05.019", city: "New Albany, OH", lat: 40.0812, lon: -82.8088, fallback: { tempF: 39, windMph: 22, precip: 35, cond: "Gusty Overcast" } },
  { id: "phx-03", code: "PHX 03.008", city: "Mesa, AZ", lat: 33.3652, lon: -111.6713, fallback: { tempF: 72, windMph: 6, precip: 0, cond: "Sunny Dry" } },
  { id: "pdx-02", code: "PDX 02.041", city: "Hillsboro, OR", lat: 45.5428, lon: -122.9195, fallback: { tempF: 46, windMph: 12, precip: 55, cond: "Light Rain" } },
  { id: "slc-04", code: "SLC 04.012", city: "West Jordan, UT", lat: 40.6097, lon: -111.9391, fallback: { tempF: 41, windMph: 15, precip: 15, cond: "Clear Cold" } }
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
  { id: "ev-1", date: "2026-12-11", title: "Gate B 60t Crane Lift & Concrete Reroute", campus: "DFW 11.034", cat: "Logistics" },
  { id: "ev-2", date: "2026-12-14", title: "Vertiv PKG-204 RTA Executive Sign-Off", campus: "IAD 08.112", cat: "Procurement" },
  { id: "ev-3", date: "2026-12-17", title: "Hall 3-4 GB200 Liquid Cooling L3 FPT", campus: "DFW 11.034", cat: "Commissioning" },
  { id: "ev-4", date: "2026-12-21", title: "Eaton Log v14 Irving Hub Busbar Arrival", campus: "DFW 11.034", cat: "OFCI Delivery" },
  { id: "ev-5", date: "2026-12-28", title: "Q4 Hyperscale Board Energization Review", campus: "All Campuses", cat: "Milestone" }
];

function wmoLabel(code) {
  if (code === 0) return "Clear Sky";
  if (code <= 3) return "Partly Cloudy";
  if (code <= 48) return "Fog / Haze";
  if (code <= 67) return "Rain / Drizzle";
  if (code <= 77) return "Snow / Sleet";
  return "Storm Advisory";
}

export default function WeatherCalendarHub({ onNotify }) {
  const [weatherMap, setWeatherMap] = useState(() => {
    const init = {};
    CAMPUSES.forEach((c) => {
      init[c.id] = { ...c.fallback, live: false };
    });
    return init;
  });
  const [holidayRegion, setHolidayRegion] = useState("All");
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // 0-indexed: 11 = December 2026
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
  const [newCampus, setNewCampus] = useState("DFW 11.034");
  const [newCat, setNewCat] = useState("Logistics");

  useEffect(() => {
    try {
      localStorage.setItem(CAL_KEY, JSON.stringify(events));
    } catch { }
  }, [events]);

  // Fetch live free Open-Meteo weather for all 6 campuses (Zero API Key)
  useEffect(() => {
    let mounted = true;
    Promise.all(
      CAMPUSES.map(async (c) => {
        try {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,wind_speed_10m,weather_code&hourly=precipitation_probability&temperature_unit=fahrenheit&wind_speed_unit=mph&forecast_days=1`;
          const res = await fetch(url);
          const data = await res.json();
          if (data?.current) {
            return [
              c.id,
              {
                tempF: Math.round(data.current.temperature_2m),
                windMph: Math.round(data.current.wind_speed_10m),
                precip: data.hourly?.precipitation_probability?.[0] ?? c.fallback.precip,
                cond: wmoLabel(data.current.weather_code),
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
      entries.forEach(([id, val]) => {
        next[id] = val;
      });
      setWeatherMap(next);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredHolidays = useMemo(
    () => HOLIDAYS.filter((h) => holidayRegion === "All" || h.region === holidayRegion),
    [holidayRegion]
  );

  // Build Month Calendar Grid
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

  function handleAddEvent(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const ev = { id: `ev-${Date.now()}`, date: selectedDate, title: newTitle.trim(), campus: newCampus, cat: newCat };
    setEvents((prev) => [...prev, ev]);
    setNewTitle("");
    onNotify?.(`Scheduled "${ev.title}" on ${selectedDate}`);
  }

  function exportIcs() {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Brix OS//Hyperscale Operations Calendar//EN",
      ...events.map((ev) => {
        const d = ev.date.replace(/-/g, "");
        return `BEGIN:VEVENT\nUID:${ev.id}@brix.build\nDTSTART;VALUE=DATE:${d}\nSUMMARY:[${ev.campus}] ${ev.title}\nDESCRIPTION:${ev.cat}\nEND:VEVENT`;
      }),
      "END:VCALENDAR"
    ];
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "brix-operations-calendar.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onNotify?.("Exported Apple / Google / Outlook calendar (.ics)");
  }

  const dayEvents = events.filter((ev) => ev.date === selectedDate);
  const dayHolidays = HOLIDAYS.filter((h) => h.date === selectedDate);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* 1. LIVE CAMPUS WEATHER, CRANE WIND & CONCRETE POUR SAFETY MATRIX */}
      <section className="brix-card">
        <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 10 }}>
          <div>
            <h2 className="brix-card__title">Live Campus Weather · Crane &amp; Concrete Safety</h2>
            <p className="brix-card__sub">
              Real-time Open-Meteo telemetry across all 6 US hyperscale campuses with automated OSHA crane wind limits and pour windows.
            </p>
          </div>
          <span className="brix-prov brix-prov--confirmed">Open-Meteo Live · Free API</span>
        </div>

        <div className="brix-grid-3">
          {CAMPUSES.map((c) => {
            const w = weatherMap[c.id] || c.fallback;
            const craneStatus = w.windMph >= 25 ? "Lockout" : w.windMph >= 18 ? "Caution" : "Crane Go";
            const craneCls = w.windMph >= 25 ? "critical" : w.windMph >= 18 ? "at-risk" : "on-track";
            const pourClear = w.tempF >= 40 && w.precip < 40;
            return (
              <article key={c.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <div>
                    <strong style={{ fontSize: 14 }}>{c.code}</strong>
                    <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{c.city}</div>
                  </div>
                  <span className={`brix-status brix-status--${craneCls}`}>{craneStatus}</span>
                </div>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                  <strong className="tabular" style={{ fontSize: 28 }}>{w.tempF}°F</strong>
                  <span style={{ fontSize: 12.5, color: "var(--brix-muted)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <HugeiconsIcon icon={CloudIcon} size={14} /> {w.cond}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--brix-muted)" }}>
                  <span className="tabular">Wind: <strong>{w.windMph} mph</strong></span>
                  <span className="tabular">Precip: <strong>{w.precip}%</strong></span>
                  <span style={{ color: pourClear ? "#4ade80" : "#f59e0b", fontWeight: 600 }}>
                    {pourClear ? "Pour Clear" : "Pour Hold"}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. INTERACTIVE MASTER OPERATIONS CALENDAR + GLOBAL / US / PH HOLIDAYS */}
      <div className="brix-grid-2" style={{ alignItems: "start" }}>
        {/* Monthly Calendar Grid */}
        <section className="brix-card">
          <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => shiftMonth(-1)} aria-label="Previous month">
                <HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
              </button>
              <h3 className="brix-card__title" style={{ minWidth: 160, textAlign: "center" }}>{monthLabel}</h3>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => shiftMonth(1)} aria-label="Next month">
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
              </button>
            </div>
            <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={exportIcs}>
              Export .ICS ↓
            </button>
          </div>

          <div className="brix-cal-grid">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((dow) => (
              <div key={dow} className="brix-cal-dow">{dow}</div>
            ))}
            {calendarCells.map((cell, idx) => {
              if (!cell) return <div key={`empty-${idx}`} className="brix-cal-cell is-empty" />;
              const hasEvent = events.some((ev) => ev.date === cell.iso);
              const hasHoliday = HOLIDAYS.some((h) => h.date === cell.iso);
              const isSelected = selectedDate === cell.iso;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  className={`brix-cal-cell ${isSelected ? "is-selected" : ""}`}
                  onClick={() => setSelectedDate(cell.iso)}
                >
                  <span className="tabular">{cell.day}</span>
                  <span className="brix-cal-dots">
                    {hasEvent && <span className="c-ev" />}
                    {hasHoliday && <span className="c-hol" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Date Agenda & Quick Add */}
          <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            <strong style={{ fontSize: 13.5 }}>Agenda for {selectedDate}</strong>
            {dayHolidays.map((h) => (
              <div key={h.name} className="brix-inner-row" style={{ padding: "8px 12px", borderColor: "rgba(245,158,11,0.4)" }}>
                <span><strong>{h.name}</strong> ({h.region}) · {h.impact}</span>
              </div>
            ))}
            {dayEvents.map((ev) => (
              <div key={ev.id} className="brix-inner-row" style={{ padding: "8px 12px" }}>
                <div>
                  <strong style={{ fontSize: 13 }}>{ev.title}</strong>
                  <div style={{ fontSize: 12, color: "var(--brix-muted)" }}>{ev.campus} · {ev.cat}</div>
                </div>
                <span className="brix-prov brix-prov--confirmed">{ev.cat}</span>
              </div>
            ))}
            {dayEvents.length === 0 && dayHolidays.length === 0 && (
              <div style={{ fontSize: 12.5, color: "var(--brix-muted)" }}>No scheduled pours, deliveries, or holidays on this date.</div>
            )}

            <form onSubmit={handleAddEvent} style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
              <input
                type="text"
                placeholder={`Add event on ${selectedDate}...`}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                style={{ flex: "1 1 180px", minHeight: 36, padding: "0 11px", borderRadius: 9, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 13 }}
              />
              <select
                className="brix-project-select"
                value={newCampus}
                onChange={(e) => setNewCampus(e.target.value)}
                style={{ minHeight: 36, paddingLeft: 10, paddingRight: 28, fontSize: 12.5 }}
              >
                {CAMPUSES.map((c) => (
                  <option key={c.id} value={c.code}>{c.code}</option>
                ))}
              </select>
              <button type="submit" className="brix-btn brix-btn--primary brix-btn--sm">
                <HugeiconsIcon icon={Add01Icon} size={13} /> Add
              </button>
            </form>
          </div>
        </section>

        {/* Global / US / PH Holiday & Factory Blackout Schedule */}
        <section className="brix-card">
          <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 8 }}>
            <div>
              <h3 className="brix-card__title">Holidays &amp; Factory Blackout Dates</h3>
              <p className="brix-card__sub">Track US, Philippines, and Global OEM shutdowns affecting freight &amp; customs.</p>
            </div>
            <div className="brix-seg">
              {["All", "US", "PH", "Global"].map((reg) => (
                <button
                  key={reg}
                  type="button"
                  className={`brix-seg__btn ${holidayRegion === reg ? "is-active" : ""}`}
                  onClick={() => setHolidayRegion(reg)}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {filteredHolidays.map((h) => (
              <button
                key={`${h.date}-${h.name}`}
                type="button"
                className="brix-inner-row"
                style={{ padding: "10px 13px", cursor: "pointer", textAlign: "left", font: "inherit", color: "inherit" }}
                onClick={() => {
                  const [y, m] = h.date.split("-").map(Number);
                  setViewYear(y);
                  setViewMonth(m - 1);
                  setSelectedDate(h.date);
                }}
              >
                <div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                    <strong style={{ fontSize: 13.5 }}>{h.name}</strong>
                    <span className="brix-prov">{h.region}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--brix-muted)", marginTop: 2 }}>{h.impact}</div>
                </div>
                <span className="brix-prov brix-prov--observed tabular" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <HugeiconsIcon icon={Tick02Icon} size={11} /> {h.date}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
