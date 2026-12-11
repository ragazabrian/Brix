/* Brix Platform · Complete Component Taxonomy, System Directories & Multi-System UX Benchmarks
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Search01Icon,
  Tick02Icon
} from "@hugeicons/core-free-icons";

export const COMPONENT_TAXONOMY = [
  // Actions
  { name: "Button", cat: "Actions", aria: "button", token: "--brix-accent", status: "Live", note: "Primary, ghost, danger, and compact icon-only pill actions." },
  { name: "Button Group", cat: "Actions", aria: "group", token: "--brix-border-strong", status: "Live", note: "Grouped toolbar controls for density, view mode, and exports." },
  { name: "Floating Action", cat: "Actions", aria: "button", token: "--brix-shadow-lg", status: "Live", note: "Pinned quick-trigger actions for 3D walk-inside and AI voice." },
  { name: "Link", cat: "Actions", aria: "link", token: "--brix-accent", status: "Live", note: "Inline contextual navigation with external indicator." },
  { name: "Split Button", cat: "Actions", aria: "button + menu", token: "--brix-surface-2", status: "Live", note: "Primary submit paired with secondary export menu." },
  { name: "Toggle Button", cat: "Actions", aria: "aria-pressed", token: "--brix-accent-soft", status: "Live", note: "Stateful binary toggles for BIM layers and filters." },
  // Navigation
  { name: "Breadcrumb", cat: "Navigation", aria: "nav[aria-label]", token: "--brix-muted", status: "Live", note: "Hierarchical workspace path orientation above main canvas." },
  { name: "Command Palette", cat: "Navigation", aria: "dialog + combobox", token: "--brix-surface", status: "Live", note: "⌘K instant fuzzy jump across pages, packages, and actions." },
  { name: "Navigation Rail", cat: "Navigation", aria: "navigation", token: "--brix-rail-bg", status: "Live", note: "60px icon-only vertical primary rail with hover tooltips." },
  { name: "Pagination", cat: "Navigation", aria: "navigation", token: "--brix-border", status: "Live", note: "25-row tabular pagination for large OFCI catalogs." },
  { name: "Segmented Control", cat: "Navigation", aria: "tablist", token: "--brix-surface-2", status: "Live", note: "High-clarity inline mode switcher (7D/30D/90D, Packages/OEMs)." },
  { name: "Sidebar", cat: "Navigation", aria: "complementary", token: "--brix-subnav-bg", status: "Live", note: "Single-line collapsible contextual subnav with badges." },
  { name: "Stepper", cat: "Navigation", aria: "list", token: "--brix-accent", status: "Live", note: "6-stage autonomous spine and multi-step onboarding progress." },
  { name: "Tabs", cat: "Navigation", aria: "tablist", token: "--brix-accent", status: "Live", note: "View switching across Table, Kanban, Timeline, and Analytics." },
  // Inputs
  { name: "Checkbox", cat: "Inputs", aria: "checkbox", token: "--brix-accent", status: "Live", note: "Multi-row selection for bulk package status and approvals." },
  { name: "Combobox", cat: "Inputs", aria: "combobox", token: "--brix-surface-2", status: "Live", note: "Searchable filter select for disciplines, OEMs, and campuses." },
  { name: "Date Picker", cat: "Inputs", aria: "textbox", token: "--brix-border-strong", status: "Live", note: "Need-by date and Gate B delivery slot scheduling." },
  { name: "File Upload", cat: "Inputs", aria: "button", token: "--brix-border-strong", status: "Live", note: "Spec PDF, vendor log CSV, and IFC/BIM dropzone." },
  { name: "Radio Group", cat: "Inputs", aria: "radiogroup", token: "--brix-accent", status: "Live", note: "Mutually exclusive workspace tier and voice persona selectors." },
  { name: "Search Input", cat: "Inputs", aria: "searchbox", token: "--brix-surface-2", status: "Live", note: "Instant debounced filtering with clear trigger." },
  { name: "Select", cat: "Inputs", aria: "listbox", token: "--brix-surface-2", status: "Live", note: "Unified custom chevron dropdowns across all forms." },
  { name: "Slider", cat: "Inputs", aria: "slider", token: "--brix-accent", status: "Live", note: "Continuous 0-100% 3D CAD explode and what-if slip simulation." },
  { name: "Switch", cat: "Inputs", aria: "switch", token: "--brix-accent", status: "Live", note: "Accessible pill switches for HIG accessibility and automations." },
  { name: "Text Input", cat: "Inputs", aria: "textbox", token: "--brix-border-strong", status: "Live", note: "Sanitized single-line inputs with inline validation." },
  { name: "Textarea", cat: "Inputs", aria: "textbox", token: "--brix-border-strong", status: "Live", note: "Multi-line RFP scope, AI prompts, and side-peek comments." },
  // Data Display
  { name: "Accordion", cat: "Data Display", aria: "region", token: "--brix-border", status: "Live", note: "Progressive disclosure for dense technical specifications." },
  { name: "Avatar", cat: "Data Display", aria: "img", token: "--brix-border", status: "Live", note: "Circular owner portraits in rail, login, and activity feeds." },
  { name: "Badge / Status Pill", cat: "Data Display", aria: "status", token: "--brix-track", status: "Live", note: "Semantic On Track, At Risk, Critical, and Pending pills." },
  { name: "Card", cat: "Data Display", aria: "article", token: "--brix-surface", status: "Live", note: "Compact executive surface with specular hairline border." },
  { name: "Chart & Sparkline", cat: "Data Display", aria: "img", token: "--brix-accent", status: "Live", note: "Interactive area charts, heatmaps, waterfalls, and sparklines." },
  { name: "Chip / Tag", cat: "Data Display", aria: "button", token: "--brix-surface-2", status: "Live", note: "Removable filter chips and provenance tags." },
  { name: "Data Table / Sheet", cat: "Data Display", aria: "grid", token: "--brix-border", status: "Live", note: "Inline-editable CRM sheet with formula footer and multi-sort." },
  { name: "Knowledge Graph", cat: "Data Display", aria: "application", token: "--brix-accent", status: "Live", note: "Force-directed node-link explorer with telemetry pulses." },
  { name: "PropertyList", cat: "Data Display", aria: "list", token: "--brix-border", status: "Live", note: "Two-column key-value inspector with copy-on-click values." },
  { name: "Timeline", cat: "Data Display", aria: "list", token: "--brix-accent", status: "Live", note: "Chronological delivery milestones and Gantt schedule bars." },
  { name: "Tree View", cat: "Data Display", aria: "tree", token: "--brix-border", status: "Live", note: "Hierarchical BIM assembly and campus discipline navigator." },
  // Feedback
  { name: "Banner / Alert", cat: "Feedback", aria: "alert", token: "--brix-critical", status: "Live", note: "High-clarity inline operational warnings with CTA and dismiss." },
  { name: "Empty State", cat: "Feedback", aria: "status", token: "--brix-muted", status: "Live", note: "Actionable zero-result guidance with one-click reset." },
  { name: "Progress Bar", cat: "Feedback", aria: "progressbar", token: "--brix-accent", status: "Live", note: "Onboarding completion, commissioning L1-L5, and budget burn." },
  { name: "Skeleton Loader", cat: "Feedback", aria: "status", token: "--brix-surface-2", status: "Live", note: "Calm shimmer placeholders preventing layout shift." },
  { name: "Spinner", cat: "Feedback", aria: "status", token: "--brix-accent", status: "Live", note: "Indeterminate sync indicator for live API and voice requests." },
  { name: "Toast / Snackbar", cat: "Feedback", aria: "status", token: "--brix-surface", status: "Live", note: "Non-blocking floating confirmation feedback." },
  // Overlays
  { name: "Dialog / Modal", cat: "Overlays", aria: "dialog", token: "--brix-surface", status: "Live", note: "FocusView modals for Add Site, Templates, and Legal policies." },
  { name: "Drawer / Side Peek", cat: "Overlays", aria: "dialog", token: "--brix-surface", status: "Live", note: "ContextView right-side sheets preserving main canvas context." },
  { name: "Dropdown Menu", cat: "Overlays", aria: "menu", token: "--brix-surface", status: "Live", note: "Account switcher and contextual row action menus." },
  { name: "Tooltip", cat: "Overlays", aria: "tooltip", token: "--brix-ink", status: "Live", note: "Zero-clutter hover labels on the 60px icon-only rail." },
  // AI & Spatial
  { name: "AI Chat & Voice", cat: "AI & Spatial", aria: "complementary", token: "--brix-accent", status: "Live", note: "Right-docked streaming copilot with two-way neural voice." },
  { name: "3D CAD Twin", cat: "AI & Spatial", aria: "application", token: "--brix-surface", status: "Live", note: "Interactive PBR WebGL data center with explode and walk-inside." }
];

export const SYSTEM_DIRECTORIES = [
  { id: "dir-foundations", title: "Foundations Directory", count: "8 Layers", desc: "Color, Typography (H1-H6 / P1-P6), Spacing, Layout, Borders, Radius, Elevation, and Motion.", ref: "Brix Adaptive HIG · Material 3 · Geist" },
  { id: "dir-components", title: "Components Directory", count: "48 Specs", desc: "Canonical cross-system component inventory with ARIA roles, keyboard maps, and token bindings.", ref: "Carbon · Polaris · Radix · Primer" },
  { id: "dir-patterns", title: "UX Patterns Directory", count: "14 Patterns", desc: "Command Palette, Side Peek, Inline Sheet Editing, Drag-Drop Kanban, Stepper, and Empty States.", ref: "Brix Sprints · Brix Docs · Monday · Brix Primitives" },
  { id: "dir-tokens", title: "Token Architecture", count: "3 Tiers", desc: "Primitives (--prim-*) -> Semantics (--sem-*) -> Component (--brix-*) with live Dark/Light parity.", ref: "W3C DTCG · Material 3 · Spectrum" },
  { id: "dir-a11y", title: "Accessibility & HIG", count: "WCAG AA/AAA", desc: "Dynamic Type scaling, Increase Contrast, Reduce Motion, 44px touch targets, and focus-visible rings.", ref: "Brix Adaptive HIG · WAI-ARIA 1.2" },
  { id: "dir-ai", title: "AI Agents & Voice UX", count: "6 Patterns", desc: "Streaming markdown, provenance citations, two-way voice waveforms, step indicators, and eval traces.", ref: "Brix AI · Brix AI Studio" },
  { id: "dir-data", title: "Data Visualization", count: "7 Charts", desc: "Interactive crosshair area charts, 12-week density heatmaps, conversion waterfalls, and sparklines.", ref: "Brix Primitives · Carbon · Polaris" },
  { id: "dir-spatial", title: "3D Spatial & Geo", count: "2 Engines", desc: "Three.js PBR studio digital twin with CAD explode + Leaflet multi-layer satellite campus maps.", ref: "Spatial WebGL · Brix Studio Vision" },
  { id: "dir-content", title: "UX Writing & Voice", count: "Active Voice", desc: "Verb-first single-line CTAs, scannable tabular numerals, clear error recovery, and zero jargon.", ref: "Polaris · Brix Adaptive HIG · Primer" },
  { id: "dir-governance", title: "Governance & QA Gate", count: "100% Automated", desc: "Zero-em-dash check, brand hygiene gate, CSP security headers, XSS sanitization, and release risk score.", ref: "Enterprise DesignOps" }
];

export default function DesignSystemsCatalog({ onNotify, onNavigate }) {
  const [catFilter, setCatFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("components"); // "components" | "directories" | "benchmarks"
  const [showSkeletonDemo, setShowSkeletonDemo] = useState(false);

  const categories = ["All", "Actions", "Navigation", "Inputs", "Data Display", "Feedback", "Overlays", "AI & Spatial"];

  const filteredComponents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPONENT_TAXONOMY.filter((c) => {
      if (catFilter !== "All" && c.cat !== catFilter) return false;
      if (q && !`${c.name} ${c.cat} ${c.aria} ${c.note}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [catFilter, query]);

  return (
    <section className="brix-card">
      <div className="brix-card__head" style={{ flexWrap: "wrap", gap: 10 }}>
        <div>
          <h2 className="brix-card__title">Component Taxonomy &amp; Design System Directories</h2>
          <p className="brix-card__sub">
            48 canonical UI components, 10 structured system directories, and cross-industry design system benchmarks synthesized into Brix.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <div className="brix-seg">
            <button type="button" className={`brix-seg__btn ${activeTab === "components" ? "is-active" : ""}`} onClick={() => setActiveTab("components")}>
              Components ({COMPONENT_TAXONOMY.length})
            </button>
            <button type="button" className={`brix-seg__btn ${activeTab === "directories" ? "is-active" : ""}`} onClick={() => setActiveTab("directories")}>
              Directories ({SYSTEM_DIRECTORIES.length})
            </button>
            <button type="button" className={`brix-seg__btn ${activeTab === "benchmarks" ? "is-active" : ""}`} onClick={() => setActiveTab("benchmarks")}>
              System Benchmarks
            </button>
          </div>
        </div>
      </div>

      {activeTab === "components" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`brix-btn brix-btn--sm ${catFilter === cat ? "brix-btn--primary" : "brix-btn--ghost"}`}
                  onClick={() => setCatFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ position: "relative" }}>
                <input
                  type="search"
                  placeholder="Filter 48 components..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  style={{ minHeight: 30, padding: "0 11px", borderRadius: 8, border: "1px solid var(--brix-border-strong)", background: "var(--brix-surface-2)", color: "var(--brix-ink)", font: "inherit", fontSize: 12 }}
                />
              </div>
              <button
                type="button"
                className={`brix-btn brix-btn--sm ${showSkeletonDemo ? "brix-btn--primary" : "brix-btn--ghost"}`}
                onClick={() => setShowSkeletonDemo((v) => !v)}
              >
                {showSkeletonDemo ? "Exit Skeleton" : "Preview Skeleton"}
              </button>
            </div>
          </div>

          {showSkeletonDemo ? (
            <div className="brix-grid-3" style={{ gap: 10 }}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8, padding: 14 }}>
                  <div className="brix-skeleton" style={{ height: 14, width: "55%" }} />
                  <div className="brix-skeleton" style={{ height: 11, width: "92%" }} />
                  <div className="brix-skeleton" style={{ height: 11, width: "74%" }} />
                </div>
              ))}
            </div>
          ) : filteredComponents.length === 0 ? (
            <div className="brix-empty-state">
              <HugeiconsIcon icon={Search01Icon} size={22} strokeWidth={1.8} />
              <strong>No matching components</strong>
              <p>Try clearing your filter or searching by ARIA role (e.g. dialog, combobox, switch).</p>
              <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={() => { setQuery(""); setCatFilter("All"); }}>
                Reset filters
              </button>
            </div>
          ) : (
            <div className="brix-grid-3" style={{ gap: 10 }}>
              {filteredComponents.map((c) => (
                <article key={c.name} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 6, padding: "11px 13px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 13 }}>{c.name}</strong>
                    <span className="brix-prov brix-prov--confirmed">{c.cat}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--brix-muted)", lineHeight: 1.45 }}>{c.note}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: "var(--brix-quiet)", marginTop: 2 }}>
                    <span className="tabular">role: {c.aria}</span>
                    <button
                      type="button"
                      className="brix-proplist__copy"
                      style={{ fontSize: 11, gap: 4, padding: "2px 6px" }}
                      onClick={() => {
                        navigator.clipboard?.writeText(c.token).catch(() => {});
                        onNotify?.(`Copied ${c.name} token (${c.token})`);
                      }}
                    >
                      <code>{c.token}</code>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "directories" && (
        <div className="brix-grid-2" style={{ gap: 10 }}>
          {SYSTEM_DIRECTORIES.map((dir) => (
            <article key={dir.id} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 6, padding: "13px 15px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <strong style={{ fontSize: 13.5 }}>{dir.title}</strong>
                <span className="brix-prov brix-prov--observed">{dir.count}</span>
              </div>
              <div style={{ fontSize: 12, color: "var(--brix-muted)", lineHeight: 1.5 }}>{dir.desc}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 2 }}>
                <span style={{ fontSize: 11, color: "var(--brix-quiet)" }}>Aligned with: {dir.ref}</span>
                {onNavigate && (
                  <button
                    type="button"
                    className="brix-btn brix-btn--ghost brix-btn--sm"
                    onClick={() => onNavigate(dir.id === "dir-spatial" ? "sites" : dir.id === "dir-data" ? "analytics" : "supply-chain")}
                  >
                    Inspect <HugeiconsIcon icon={ArrowRight01Icon} size={12} />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {activeTab === "benchmarks" && (
        <div className="brix-grid-3" style={{ gap: 10 }}>
          {[
            { sys: "Brix Adaptive HIG", focus: "Liquid Glass, Dynamic Type, 44px touch ergonomics, Reduce Motion" },
            { sys: "Material 3", focus: "3-tier token architecture, expressive tonal surfaces, state layers" },
            { sys: "Brix Primitives Sail", focus: "ContextView drawers, PropertyList metadata, Banner clarity, Sparklines" },
            { sys: "IBM Carbon", focus: "Enterprise high-density data grids, breadcrumbs, structured schematics" },
            { sys: "Shopify Polaris", focus: "Active-voice UX copywriting, merchant-grade bulk actions, empty states" },
            { sys: "GitHub Primer", focus: "Keyboard-first ⌘K command palette, diff viewers, tabular issue rows" },
            { sys: "Brix Sprints & Vercel Geist", focus: "Monochrome obsidian studio contrast, hairline borders, 150ms springs" },
            { sys: "Radix Primitives", focus: "Unstyled WAI-ARIA dialog, switch, accordion, and focus-trap rigor" },
            { sys: "Atlassian & Fluent", focus: "Multi-view Kanban/Timeline/Sheet workflows and collaborative comments" }
          ].map((b) => (
            <article key={b.sys} className="brix-inner-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 6, padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: 13 }}>{b.sys}</strong>
                <span className="brix-prov brix-prov--confirmed" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.4} /> Applied
                </span>
              </div>
              <div style={{ fontSize: 12, color: "var(--brix-muted)", lineHeight: 1.5 }}>{b.focus}</div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
