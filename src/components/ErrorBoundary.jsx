/* Brix Platform · Production Error Boundary for Client-Safe Recovery
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Unexpected workspace error" };
  }

  componentDidCatch() {
    // Handled gracefully in UI
  }

  handleResetCache = () => {
    try {
      [
        "brix_workspace_v1",
        "brix_notion_modules_v1",
        "brix_studio_vault_v1",
        "brix_comms_hub_v1",
        "brix_custom_dashboards_v1",
        "brix_ops_calendar_v1",
        "brix_col_widths_v1"
      ].forEach((k) => localStorage.removeItem(k));
    } catch { }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#090a0d",
            color: "#f4f4f6",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            padding: 24
          }}
        >
          <div
            style={{
              maxWidth: 460,
              width: "100%",
              padding: 28,
              borderRadius: 18,
              background: "#111318",
              border: "1px solid rgba(255,255,255,0.12)",
              display: "flex",
              flexDirection: "column",
              gap: 14
            }}
          >
            <strong style={{ fontSize: 20, letterSpacing: "-0.02em" }}>Brix Workspace Recovery</strong>
            <p style={{ margin: 0, fontSize: 13.5, color: "#adb5c4", lineHeight: 1.5 }}>
              A temporary display issue was safely isolated ({this.state.message}). Reload to resume where you left off.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={{ padding: "10px 16px", borderRadius: 10, border: 0, background: "#296ef1", color: "#fff", fontWeight: 600, cursor: "pointer" }}
              >
                Reload Workspace
              </button>
              <button
                type="button"
                onClick={this.handleResetCache}
                style={{ padding: "10px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.18)", background: "transparent", color: "#f4f4f6", fontWeight: 500, cursor: "pointer" }}
              >
                Reset Local Cache
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
