import { ImageResponse } from "next/og";
import { site, projects } from "@/content";

export const runtime = "edge";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070809",
          color: "#F5F5F0",
          padding: "72px",
          border: "4px solid #22262E",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 60,
                height: 60,
                background: "#C6FF00",
                color: "#070809",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 28,
              }}
            >
              {site.initials}
            </div>
            <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: 2 }}>{site.name.toUpperCase()}</span>
          </div>
          <div
            style={{
              border: "1px solid #C6FF00",
              color: "#C6FF00",
              padding: "8px 16px",
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            {projects.length} VERIFIED SYSTEMS · 9.54 CGPA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            FULL-STACK &amp; AI SYSTEMS ENGINEER
          </div>
          <div style={{ fontSize: 26, color: "#92959E" }}>
            Co-Founder @ YOTAVIX · MEDNEXUS · AURA · TRUCKLOGIC · ATLAS AI
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #22262E", paddingTop: 24, fontSize: 18, color: "#92959E" }}>
          <span>github.com/Yogesh5201</span>
          <span style={{ color: "#C6FF00" }}>yogeshkhatri697@gmail.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
