import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { projects } from "@/lib/data/projects";

// 1200×630 OG image: Hyro monochrome hero composition with Clash Display,
// Geist, and JetBrains Mono typography.

export const alt = "Hyro — Frontend-first full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = path.join(process.cwd(), "src/lib/og-fonts");
const clashDisplayData = readFileSync(path.join(fontDir, "clash-display-500.ttf"));
const geistData = readFileSync(path.join(fontDir, "geist-400.ttf"));
const jetbrainsData = readFileSync(path.join(fontDir, "jetbrains-mono-400.ttf"));

export default function OpenGraphImage() {
  const projectLine = projects.map((p) => p.name).join(" · ");

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0b",
          color: "#ededef",
          padding: "52px 64px",
          fontFamily: "Geist",
          overflow: "hidden",
        }}
      >
        {/* subtle architectural dot matrix */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            opacity: 0.45,
          }}
        >
          <defs>
            <pattern
              id="og-dots"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.14)" />
            </pattern>
            <radialGradient id="og-fade" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="og-mask">
              <rect width="1200" height="630" fill="url(#og-fade)" />
            </mask>
          </defs>
          <rect
            width="1200"
            height="630"
            fill="url(#og-dots)"
            mask="url(#og-mask)"
          />
        </svg>

        {/* monumental H matching the site hero */}
        <div
          style={{
            position: "absolute",
            right: -92,
            top: 120,
            display: "flex",
            fontFamily: "Clash Display",
            fontSize: 520,
            lineHeight: 0.82,
            color: "rgba(255,255,255,0.045)",
          }}
        >
          H
        </div>

        {/* top bar */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 24,
            borderBottom: "1px solid rgba(255,255,255,0.10)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: -1,
              width: 380,
              height: 1,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.42), rgba(255,255,255,0.08) 65%, transparent)",
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.22)",
                background: "#101012",
                fontFamily: "Clash Display",
                fontSize: 22,
                color: "#fcfcfc",
              }}
            >
              H
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "JetBrains Mono",
                fontSize: 15,
                color: "#ededef",
              }}
            >
              hyro-six.vercel.app
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 13,
              letterSpacing: "0.06em",
              color: "#9b9ba3",
            }}
          >
            Next.js · React · TypeScript
          </div>
        </div>

        {/* main hero identity */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            maxWidth: 780,
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 16,
              letterSpacing: "0.02em",
              color: "#9b9ba3",
              marginBottom: 16,
            }}
          >
            Frontend-first full-stack developer
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Clash Display",
              fontSize: 148,
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              color: "#fcfcfc",
            }}
          >
            Hyro
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Geist",
              fontSize: 26,
              lineHeight: 1.42,
              color: "#a1a1aa",
              marginTop: 24,
            }}
          >
            Polished products, developer tools, and local-first web applications.
          </div>
        </div>

        {/* bottom strip */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 22,
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 13,
              color: "#9b9ba3",
            }}
          >
            {projectLine}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 13,
              color: "#ededef",
            }}
          >
            github.com/muhammadsaid16
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Clash Display",
          data: clashDisplayData,
          style: "normal",
          weight: 500,
        },
        {
          name: "Geist",
          data: geistData,
          style: "normal",
          weight: 400,
        },
        {
          name: "JetBrains Mono",
          data: jetbrainsData,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}
