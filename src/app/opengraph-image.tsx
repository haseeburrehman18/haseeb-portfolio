import { ImageResponse } from "next/og";
import { siteConfig } from "@/constants/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#0A0A0F",
          backgroundImage:
            "linear-gradient(135deg, #0A0A0F 40%, #1b1440 75%, #2a1a52 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #6C63FF, #A855F7)",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            {">_"}
          </div>
          <div style={{ display: "flex", fontSize: "22px", color: "#8B8B9E" }}>
            {siteConfig.email}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: "26px", color: "#A78BFA" }}>
            {`// ${siteConfig.role.toLowerCase()}`}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "88px",
              fontWeight: 700,
              letterSpacing: "-3px",
              marginTop: "8px",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              color: "#C7C7D1",
              marginTop: "16px",
            }}
          >
            {siteConfig.tagline} · Next.js · NestJS · React · PostgreSQL
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "22px",
            color: "#8B8B9E",
          }}
        >
          <div style={{ display: "flex" }}>{siteConfig.location}</div>
          <div style={{ display: "flex", color: "#6C63FF" }}>
            Available for opportunities
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
