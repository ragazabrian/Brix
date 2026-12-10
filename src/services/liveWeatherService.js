/* Brix Platform · Real-Time Live Weather Service (Open-Meteo Zero-Key Live Telemetry + Auto-Refresh)
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import { useCallback, useEffect, useState } from "react";

export const WEATHER_CAMPUSES = [
  { id: "dfw-11", code: "DFW 11.034", city: "Irving, TX", lat: 32.8998, lon: -97.0403, sky: "dusk", fallback: { tempF: 68, highF: 74, lowF: 52, windMph: 11, precip: 10, humidity: 44, dewF: 45, cond: "Mostly Clear", icon: "sun", isDay: 1 } },
  { id: "iad-08", code: "IAD 08.112", city: "Ashburn, VA", lat: 39.0438, lon: -77.4874, sky: "night", fallback: { tempF: 48, highF: 54, lowF: 36, windMph: 14, precip: 20, humidity: 58, dewF: 34, cond: "Clear Crisp", icon: "night", isDay: 0 } },
  { id: "cmh-05", code: "CMH 05.019", city: "New Albany, OH", lat: 40.0812, lon: -82.8088, sky: "storm", fallback: { tempF: 39, highF: 44, lowF: 31, windMph: 22, precip: 35, humidity: 72, dewF: 31, cond: "Gusty Overcast", icon: "partly-cloudy", isDay: 1 } },
  { id: "phx-03", code: "PHX 03.008", city: "Mesa, AZ", lat: 33.3652, lon: -111.6713, sky: "sun", fallback: { tempF: 76, highF: 82, lowF: 55, windMph: 6, precip: 0, humidity: 18, dewF: 29, cond: "Sunny Dry", icon: "sun", isDay: 1 } },
  { id: "pdx-02", code: "PDX 02.041", city: "Hillsboro, OR", lat: 45.5428, lon: -122.9195, sky: "rain", fallback: { tempF: 46, highF: 51, lowF: 39, windMph: 12, precip: 60, humidity: 84, dewF: 41, cond: "Light Rain", icon: "rain", isDay: 1 } },
  { id: "slc-04", code: "SLC 04.012", city: "West Jordan, UT", lat: 40.6097, lon: -111.9391, sky: "alpine", fallback: { tempF: 41, highF: 47, lowF: 28, windMph: 15, precip: 15, humidity: 36, dewF: 17, cond: "Alpine Clear", icon: "snow", isDay: 1 } }
];

export function wmoToWeather(code, isDay = 1) {
  if (code === 0) return { label: isDay ? "Clear Sky" : "Clear Night", icon: isDay ? "sun" : "night", sky: isDay ? "sun" : "night" };
  if (code <= 3) return { label: isDay ? "Partly Cloudy" : "Cloudy Night", icon: isDay ? "partly-cloudy" : "night", sky: isDay ? "partly-cloudy" : "night" };
  if (code <= 48) return { label: "Fog / Haze", icon: "fog", sky: "partly-cloudy" };
  if (code <= 67) return { label: "Rain / Showers", icon: "rain", sky: "rain" };
  if (code <= 77) return { label: "Snow / Sleet", icon: "snow", sky: "snow" };
  if (code <= 82) return { label: "Rain Showers", icon: "rain", sky: "rain" };
  return { label: "Storm Advisory", icon: "storm", sky: "storm" };
}

function buildFallbackHourly(fb) {
  const nowHr = new Date().getHours();
  return Array.from({ length: 8 }, (_, idx) => {
    const hr = (nowHr + idx) % 24;
    const label = idx === 0 ? "Now" : `${hr % 12 || 12}${hr >= 12 ? "PM" : "AM"}`;
    const delta = Math.round(Math.sin((idx / 7) * Math.PI) * 4);
    return { label, temp: fb.tempF + delta, icon: fb.icon };
  });
}

function buildFallbackDaily(fb) {
  return Array.from({ length: 5 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() + idx);
    const day = idx === 0 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" });
    return {
      day,
      low: fb.lowF - (idx % 2),
      high: fb.highF + ((idx + 1) % 3),
      icon: fb.icon,
      precip: fb.precip
    };
  });
}

function initialMap() {
  const init = {};
  WEATHER_CAMPUSES.forEach((c) => {
    init[c.id] = {
      ...c.fallback,
      sky: c.sky,
      hourly: buildFallbackHourly(c.fallback),
      daily: buildFallbackDaily(c.fallback),
      live: false,
      updatedAt: null
    };
  });
  return init;
}

export async function fetchCampusWeather(campus) {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${campus.lat}&longitude=${campus.lon}` +
      `&current=temperature_2m,relative_humidity_2m,dew_point_2m,wind_speed_10m,weather_code,is_day` +
      `&hourly=temperature_2m,precipitation_probability,weather_code,is_day` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
      `&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto&forecast_days=5`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather HTTP error");
    const data = await res.json();
    const cur = data?.current;
    if (!cur) throw new Error("Missing current block");

    const isDay = cur.is_day ?? 1;
    const info = wmoToWeather(cur.weather_code ?? 0, isDay);

    // Slice real next 8 hours starting from current local hour
    const nowTime = Date.now();
    const hTimes = data.hourly?.time || [];
    let startIdx = hTimes.findIndex((t) => new Date(t).getTime() >= nowTime - 3600000);
    if (startIdx < 0) startIdx = 0;

    const hourly = Array.from({ length: 8 }, (_, offset) => {
      const i = Math.min(hTimes.length - 1, startIdx + offset);
      const dt = hTimes[i] ? new Date(hTimes[i]) : new Date(nowTime + offset * 3600000);
      const hr = dt.getHours();
      const label = offset === 0 ? "Now" : `${hr % 12 || 12}${hr >= 12 ? "PM" : "AM"}`;
      const hInfo = wmoToWeather(data.hourly?.weather_code?.[i] ?? cur.weather_code ?? 0, data.hourly?.is_day?.[i] ?? isDay);
      return {
        label,
        temp: Math.round(data.hourly?.temperature_2m?.[i] ?? cur.temperature_2m),
        icon: hInfo.icon
      };
    });

    const dTimes = data.daily?.time || [];
    const daily = Array.from({ length: Math.min(5, dTimes.length || 5) }, (_, i) => {
      const dt = dTimes[i] ? new Date(`${dTimes[i]}T12:00:00`) : new Date(nowTime + i * 86400000);
      const day = i === 0 ? "Today" : dt.toLocaleDateString("en-US", { weekday: "short" });
      const dInfo = wmoToWeather(data.daily?.weather_code?.[i] ?? cur.weather_code ?? 0, 1);
      return {
        day,
        low: Math.round(data.daily?.temperature_2m_min?.[i] ?? campus.fallback.lowF),
        high: Math.round(data.daily?.temperature_2m_max?.[i] ?? campus.fallback.highF),
        icon: dInfo.icon,
        precip: Math.round(data.daily?.precipitation_probability_max?.[i] ?? 0)
      };
    });

    return {
      tempF: Math.round(cur.temperature_2m),
      highF: daily[0]?.high ?? campus.fallback.highF,
      lowF: daily[0]?.low ?? campus.fallback.lowF,
      windMph: Math.round(cur.wind_speed_10m ?? campus.fallback.windMph),
      humidity: Math.round(cur.relative_humidity_2m ?? campus.fallback.humidity),
      dewF: Math.round(cur.dew_point_2m ?? campus.fallback.dewF),
      precip: Math.round(data.hourly?.precipitation_probability?.[startIdx] ?? daily[0]?.precip ?? 0),
      cond: info.label,
      icon: info.icon,
      sky: info.sky,
      isDay,
      hourly,
      daily,
      live: true,
      updatedAt: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" })
    };
  } catch {
    return {
      ...campus.fallback,
      sky: campus.sky,
      hourly: buildFallbackHourly(campus.fallback),
      daily: buildFallbackDaily(campus.fallback),
      live: false,
      updatedAt: null
    };
  }
}

export function useLiveCampusWeather(refreshMs = 300000) {
  const [weatherMap, setWeatherMap] = useState(initialMap);
  const [syncing, setSyncing] = useState(false);

  const refreshAll = useCallback(async () => {
    setSyncing(true);
    const entries = await Promise.all(
      WEATHER_CAMPUSES.map(async (c) => [c.id, await fetchCampusWeather(c)])
    );
    const next = {};
    entries.forEach(([id, val]) => { next[id] = val; });
    setWeatherMap(next);
    setSyncing(false);
  }, []);

  useEffect(() => {
    refreshAll();
    const timer = setInterval(refreshAll, refreshMs);
    return () => clearInterval(timer);
  }, [refreshAll, refreshMs]);

  return { weatherMap, syncing, refreshAll };
}
