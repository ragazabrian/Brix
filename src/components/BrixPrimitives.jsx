/* Brix Platform · App UI Extension Component Primitives
 * ContextView, Banner, PropertyList, Accordion, Switch, ChipList, Sparkline, Inline Status
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  Copy01Icon,
  Tick02Icon
} from "@hugeicons/core-free-icons";

export function BrixBanner({ type = "info", title, description, actionLabel, onAction, onDismiss }) {
  return (
    <div className={`brix-banner brix-banner--${type}`} role={type === "critical" ? "alert" : "status"}>
      <div className="brix-banner__icon">
        <HugeiconsIcon icon={Alert02Icon} size={15} strokeWidth={2} />
      </div>
      <div className="brix-banner__body">
        {title && <div className="brix-banner__title">{title}</div>}
        {description && <div className="brix-banner__desc">{description}</div>}
      </div>
      <div className="brix-banner__actions">
        {actionLabel && onAction && (
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={onAction}>
            {actionLabel}
          </button>
        )}
        {onDismiss && (
          <button type="button" className="brix-btn brix-btn--ghost brix-btn--sm" onClick={onDismiss} aria-label="Dismiss banner" style={{ padding: "0 6px" }}>
            <HugeiconsIcon icon={Cancel01Icon} size={13} strokeWidth={2} />
          </button>
        )}
      </div>
    </div>
  );
}

export function PropertyList({ items = [], orientation = "horizontal", onCopy }) {
  const [copiedKey, setCopiedKey] = useState("");
  return (
    <dl className={`brix-proplist brix-proplist--${orientation}`}>
      {items.map((item) => (
        <div key={item.label} className="brix-proplist__row">
          <dt className="brix-proplist__label">{item.label}</dt>
          <dd className="brix-proplist__val">
            <span className={item.mono ? "tabular" : undefined}>{item.value}</span>
            {item.copyable && (
              <button
                type="button"
                className="brix-proplist__copy"
                aria-label={`Copy ${item.label}`}
                onClick={() => {
                  try {
                    navigator.clipboard?.writeText(String(item.value));
                  } catch { }
                  setCopiedKey(item.label);
                  onCopy?.(`Copied ${item.label}: ${item.value}`);
                  setTimeout(() => setCopiedKey(""), 1600);
                }}
              >
                <HugeiconsIcon icon={copiedKey === item.label ? Tick02Icon : Copy01Icon} size={12} strokeWidth={2} />
              </button>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function BrixSwitch({ label, description, checked, onChange }) {
  return (
    <div className="brix-switch-row">
      <div className="brix-switch-row__meta">
        <div className="brix-switch-row__label">{label}</div>
        {description && <div className="brix-switch-row__desc">{description}</div>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={`brix-switch ${checked ? "is-on" : ""}`}
        onClick={() => onChange(!checked)}
      >
        <span className="brix-switch__thumb" />
      </button>
    </div>
  );
}

export function BrixAccordion({ items = [] }) {
  const [openId, setOpenId] = useState(items[0]?.id || "");
  return (
    <div className="brix-accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className={`brix-accordion__item ${isOpen ? "is-open" : ""}`}>
            <button
              type="button"
              className="brix-accordion__trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? "" : item.id)}
            >
              <span className="brix-accordion__title">{item.title}</span>
              <span className="brix-accordion__right">
                {item.badge && <span className="brix-prov">{item.badge}</span>}
                <HugeiconsIcon icon={isOpen ? ArrowDown01Icon : ArrowRight01Icon} size={13} strokeWidth={2} />
              </span>
            </button>
            {isOpen && <div className="brix-accordion__panel">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}

export function BrixChipList({ chips = [], onRemove }) {
  if (!chips.length) return null;
  return (
    <div className="brix-chiplist">
      {chips.map((c) => (
        <span key={c.id} className="brix-chip-pill">
          <span>{c.label}</span>
          {onRemove && (
            <button type="button" className="brix-chip-pill__x" onClick={() => onRemove(c.id)} aria-label={`Remove ${c.label}`}>
              <HugeiconsIcon icon={Cancel01Icon} size={11} strokeWidth={2.2} />
            </button>
          )}
        </span>
      ))}
    </div>
  );
}

export function BrixSparkline({ data = [18, 22, 20, 29, 34, 31, 42, 48], color = "#296ef1", width = 104, height = 28 }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const span = max - min || 1;
  const pts = data
    .map((v, i) => {
      const x = (i / Math.max(data.length - 1, 1)) * (width - 4) + 2;
      const y = height - 3 - ((v - min) / span) * (height - 6);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="brix-sparkline" aria-hidden="true">
      <polyline fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" points={pts} />
    </svg>
  );
}
