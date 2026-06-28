import { ImageResponse } from "next/og";
import { siteConfig } from "@/constants/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social share card (Open Graph + Twitter). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#050505",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Accent glow */}
        <div
          style={{
            position: "absolute",
            top: -160,
            left: -120,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(46,125,255,0.35), rgba(46,125,255,0))",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(34,211,238,0.28), rgba(34,211,238,0))",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#22d3ee",
            fontWeight: 600,
          }}
        >
          {siteConfig.role}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 104,
            fontWeight: 700,
            color: "#f5f5f5",
            lineHeight: 1.05,
          }}
        >
          {siteConfig.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 38,
            color: "#a1a1aa",
            maxWidth: 900,
          }}
        >
          {siteConfig.tagline}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 56,
            fontSize: 26,
            color: "#71717a",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 9999,
              background: "#22d3ee",
              marginRight: 14,
              display: "flex",
            }}
          />
          {siteConfig.url.replace("https://", "")}
        </div>
      </div>
    ),
    { ...size },
  );
}
