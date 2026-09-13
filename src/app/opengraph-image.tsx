import { ImageResponse } from "next/og";

// 1200×630 OG image: the H mark + wordmark on the brand black.

export const alt = "Hyro — frontend-first full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "#0a0a0b",
          padding: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 20,
            border: "2px solid rgba(255,255,255,0.2)",
            background: "#0c0c0c",
            marginBottom: 48,
          }}
        >
          <span
            style={{
              fontSize: 64,
              fontStyle: "italic",
              color: "#fcfcfc",
              fontFamily: "sans-serif",
            }}
          >
            H
          </span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 140,
            fontStyle: "italic",
            color: "#ededef",
            letterSpacing: "-0.02em",
          }}
        >
          Hyro
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#9b9ba3",
            marginTop: 20,
          }}
        >
          Frontend-first full-stack developer
        </div>
      </div>
    ),
    { ...size }
  );
}
