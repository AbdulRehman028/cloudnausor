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
        background:
          "linear-gradient(100deg, #ffffff 0%, #d6eef9 45%, #6eb5dc 72%, #172445 100%)",
        color: "#172445",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 38 }}>CloudNausor</div>
      <div
        style={{
          maxWidth: 780,
          fontSize: 68,
          letterSpacing: -2,
          lineHeight: 1.1,
        }}
      >
        Build what’s next. With the right people.
      </div>
      <div style={{ fontSize: 24, color: "#0f5f8f" }}>
        India · Global delivery
      </div>
    </div>,
    size,
  );
}
