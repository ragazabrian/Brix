/* Brix Platform · Real ISO/IEC 18004 Scannable QR Code Generator
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import React, { useEffect, useState } from "react";
import QRCode from "qrcode";

export default function RealQrCode({ value, size = 84, label = "Gate Pass QR Code", onInspect }) {
  const [dataUrl, setDataUrl] = useState("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(String(value || "https://ragazabrian.github.io/Brix/"), {
      width: size * 2,
      margin: 1,
      errorCorrectionLevel: "M",
      color: {
        dark: "#0d0d10",
        light: "#ffffff"
      }
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => { });
    return () => {
      active = false;
    };
  }, [value, size]);

  const handleDownload = (e) => {
    e.stopPropagation();
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    a.click();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <button
        type="button"
        onClick={() => (onInspect ? onInspect(dataUrl) : handleDownload({ stopPropagation: () => {} }))}
        title="Click to download scannable QR PNG"
        aria-label={label}
        style={{
          border: "1px solid rgba(255,255,255,0.14)",
          background: "#ffffff",
          padding: 4,
          borderRadius: 8,
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: size,
          height: size
        }}
      >
        {dataUrl ? (
          <img
            src={dataUrl}
            alt={label}
            width={size - 8}
            height={size - 8}
            style={{ display: "block", imageRendering: "pixelated" }}
          />
        ) : (
          <span style={{ fontSize: 10, color: "#111" }}>QR...</span>
        )}
      </button>
    </div>
  );
}
