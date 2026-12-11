import { describe, expect, it } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import { INITIAL_PD_ITEMS, PROJECTS } from "../data/brixData.js";

// Provide minimal browser globals for SSR smoke rendering
if (typeof globalThis.localStorage === "undefined") {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear()
  };
}
if (typeof globalThis.window === "undefined") {
  globalThis.window = {
    innerWidth: 1440,
    innerHeight: 900,
    matchMedia: () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }),
    addEventListener: () => {},
    removeEventListener: () => {},
    location: { href: "https://ragazabrian.github.io/Brix/", search: "", pathname: "/Brix/" }
  };
}

const noop = () => {};

const COMPONENT_CASES = [
  ["AgentsWorkspace", () => import("../components/AgentsWorkspace.jsx"), { onAskAi: noop, onNavigate: noop, onNotify: noop, pdItems: INITIAL_PD_ITEMS, theme: "dark", active3dCampusId: "dfw-11", onCampusChange: noop }],
  ["AppleSettingsModal", () => import("../components/AppleSettingsModal.jsx"), { onClose: noop, theme: "dark", toggleTheme: noop, higPrefs: { largeText: false, highContrast: false, reduceMotion: false, largeTargets: false }, setHigPrefs: noop, workspacePlan: "Enterprise", setWorkspacePlan: noop, resetDemoData: noop, authSession: { name: "Brian", email: "b@brix.build", role: "Lead" }, onSignOut: noop, elevenKeyDraft: "", setElevenKeyDraft: noop, securityPosture: { xssGuard: "Active", csp: "Strict", storage: "Local" }, onNotify: noop }],
  ["BrixCashFlowHub", () => import("../components/BrixCashFlowHub.jsx"), { onNotify: noop, onAskAi: noop, onNavigate: noop }],
  ["BrixCommunicationsHub", () => import("../components/BrixCommunicationsHub.jsx"), { onNotify: noop, onAskAi: noop, onNavigate: noop }],
  ["BrixLiveIsland", () => import("../components/BrixLiveIsland.jsx"), { onNavigate: noop, onNotify: noop }],
  ["BrixLogin", () => import("../components/BrixLogin.jsx"), { theme: "dark", onToggleTheme: noop, onSignIn: noop }],
  ["BrixStudioDocs", () => import("../components/BrixStudioDocs.jsx"), { onNotify: noop, onDownload: noop, onAskAi: noop }],
  ["BuildingTwin3D", () => import("../components/BuildingTwin3D.jsx"), { theme: "dark", campusId: "dfw-11", onCampusChange: noop, onInspectZone: noop, onAskAi: noop }],
  ["CircleFlag", () => import("../components/CircleFlag.jsx"), { country: "PH", size: 20 }],
  ["ConnectorLogo", () => import("../components/ConnectorLogo.jsx"), { id: "conn-1", name: "Brix ERP", size: 28 }],
  ["DashboardBuilder", () => import("../components/DashboardBuilder.jsx"), { pdItems: INITIAL_PD_ITEMS, onNotify: noop, onAskAi: noop }],
  ["DesignSystemsCatalog", () => import("../components/DesignSystemsCatalog.jsx"), { onNotify: noop }],
  ["EditableDatabase", () => import("../components/EditableDatabase.jsx"), { items: INITIAL_PD_ITEMS, onUpdateItem: noop, onCreateItem: noop, onDeleteItem: noop, onNotify: noop, onAskAi: noop }],
  ["EngineeringStudio", () => import("../components/EngineeringStudio.jsx"), { onNotify: noop, onAskAi: noop }],
  ["ExecutiveAnalytics", () => import("../components/ExecutiveAnalytics.jsx"), { pdItems: INITIAL_PD_ITEMS, projects: PROJECTS, onNotify: noop, onAskAi: noop }],
  ["FileTypeLogo", () => import("../components/FileTypeLogo.jsx"), { filename: "DFW_Hall4_MEP.rvt", size: 36 }],
  ["IndustryCommandSuite", () => import("../components/IndustryCommandSuite.jsx"), { onNotify: noop, onAskAi: noop, onNavigate: noop }],
  ["InteractiveInfographics", () => import("../components/InteractiveInfographics.jsx"), { pdItems: INITIAL_PD_ITEMS, onNavigate: noop, onAskAi: noop }],
  ["IosWeatherIcon", () => import("../components/IosWeatherIcon.jsx"), { kind: "sun", size: 32 }],
  ["IssueTracker", () => import("../components/IssueTracker.jsx"), { onNotify: noop, onAskAi: noop }],
  ["ObsidianGraph", () => import("../components/ObsidianGraph.jsx"), { pdItems: INITIAL_PD_ITEMS, onSelectNode: noop, onAskAi: noop }],
  ["ProjectManagementHub", () => import("../components/ProjectManagementHub.jsx"), { onNotify: noop, onAskAi: noop }],
  ["RealQrCode", () => import("../components/RealQrCode.jsx"), { value: "https://ragazabrian.github.io/Brix/", size: 84 }],
  ["SqlDatabaseStudio", () => import("../components/SqlDatabaseStudio.jsx"), { onNotify: noop, onDownload: noop }],
  ["WeatherCalendarHub", () => import("../components/WeatherCalendarHub.jsx"), { onNotify: noop }],
  ["WeatherSkyBackdrop", () => import("../components/WeatherSkyBackdrop.jsx"), { sky: "sun" }],
  ["WhatsNewModal", () => import("../components/WhatsNewModal.jsx"), { open: true, onClose: noop, onNavigate: noop, onNotify: noop }],
  ["App", () => import("../App.jsx"), {}]
];

describe("Brix Full Component SSR Runtime Render Smoke Suite", () => {
  for (const [name, loader, props] of COMPONENT_CASES) {
    it(`renders <${name} /> with zero runtime exceptions`, async () => {
      const mod = await loader();
      const Comp = mod.default;
      expect(typeof Comp).toBe("function");
      const html = renderToString(React.createElement(Comp, props));
      expect(typeof html).toBe("string");
      expect(html.length).toBeGreaterThan(0);
    });
  }
});
