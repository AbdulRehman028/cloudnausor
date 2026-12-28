import { ImageResponse } from "next/og";
export const alt = "CloudNausor — AI and technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#fcfbf8",
        color: "#292d2c",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 38 }}>CloudNausor.</div>
      <div style={{ fontSize: 88, letterSpacing: -5, lineHeight: 1.1 }}>
        Big ideas. The people to build them.
      </div>
      <div style={{ fontSize: 24, color: "#a64928" }}>
        India · Global delivery
      </div>
    </div>,
    size,
  );
}
