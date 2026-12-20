import { ImageResponse } from "next/og";

export const alt = "Rhyme Rubayet — Full-Stack Product Engineer & Independent SaaS Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101214",
          color: "#eceae3",
          padding: "64px",
          border: "1px solid rgba(236, 234, 227, 0.14)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "999px",
              backgroundColor: "#d7a441",
            }}
          />
          <span style={{ fontSize: 22, letterSpacing: "0.14em", color: "#d7a441", textTransform: "uppercase" }}>
            Rhyme Rubayet · Full-Stack Product Engineer
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08 }}>
            I turn complex ideas into software people can actually use.
          </div>
          <div style={{ fontSize: 28, color: "#a7aaa4", lineHeight: 1.4 }}>
            SaaS & MVP Architecture · AI Workflows · Manifest V3 Chrome Extensions · Production Systems
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a7aaa4" }}>
          <span>rhymerubayet.vercel.app</span>
          <span>ComboKid (Hong Kong Remote) · Axinofy</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
