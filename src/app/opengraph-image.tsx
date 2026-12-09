import { ImageResponse } from "next/og";

export const alt = "We hustle HR — A Global HR Community";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const HEADLINE = "Better HR. Together.";
const SUBTITLE =
  "Connect with HR professionals from around the world, exchange practical know-how, learn from real experiences, and become part of a community that helps you grow faster.";
const CTA = "Join the community";
const FOOTER = "Superpowered by sloneek.com";

async function loadGoogleFont(weight: number, text: string) {
  const css = await (
    await fetch(
      `https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&text=${encodeURIComponent(
        text
      )}`
    )
  ).text();
  const match = css.match(/src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/);
  if (match) {
    const res = await fetch(match[1]);
    if (res.ok) return res.arrayBuffer();
  }
  throw new Error("failed to load font data");
}

export default async function Image() {
  const [interExtraBold, interSemiBold] = await Promise.all([
    loadGoogleFont(800, HEADLINE),
    loadGoogleFont(600, SUBTITLE + CTA + FOOTER),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #1C1C2A 0%, #4A3D7A 40%, #9B6BFF 100%)",
          padding: "0 90px",
        }}
      >
        {/* Headline */}
        <div
          style={{
            display: "flex",
            fontSize: 80,
            fontWeight: 800,
            fontFamily: "Inter",
            color: "#FAF9F7",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            textAlign: "center",
          }}
        >
          Better HR.&nbsp;
          <span style={{ color: "#FFD84D" }}>Together.</span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 26,
            fontWeight: 600,
            fontFamily: "Inter",
            color: "#FDFAF0",
            maxWidth: 860,
            textAlign: "center",
            justifyContent: "center",
            lineHeight: 1.5,
          }}
        >
          {SUBTITLE}
        </div>

        {/* CTA */}
        <div
          style={{
            display: "flex",
            marginTop: 44,
            padding: "20px 48px",
            borderRadius: 999,
            background: "#FFD84D",
            color: "#1C1C2A",
            fontSize: 22,
            fontWeight: 600,
            fontFamily: "Inter",
          }}
        >
          {CTA}
        </div>

        {/* Superpowered by */}
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 18,
            fontWeight: 600,
            fontFamily: "Inter",
            color: "rgba(253, 250, 240, 0.6)",
          }}
        >
          {FOOTER}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: interExtraBold, weight: 800, style: "normal" },
        { name: "Inter", data: interSemiBold, weight: 600, style: "normal" },
      ],
    }
  );
}
