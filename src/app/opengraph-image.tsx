import { ImageResponse } from "next/og";

export const alt = "AL-Fursan — Automations that run your healthcare practice";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 30, fontWeight: 700, color: "#fff" }}>
          <span>AL-Fursan</span>
          <span style={{ color: "#22c55e" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 15, letterSpacing: 6, color: "#6e6e6e", marginBottom: 24 }}>
            01. HEALTHCARE AUTOMATION
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#fff", lineHeight: 1.05, maxWidth: 900 }}>
            Software &amp; automations that run your practice.
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#b4b4b4" }}>
          Book a free workflow audit → alfursantechnologies.com
        </div>
      </div>
    ),
    size
  );
}
