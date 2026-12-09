import { ImageResponse } from "next/og";

export const alt = "We hustle HR — A Global HR Community";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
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
          position: "relative",
          background:
            "linear-gradient(135deg, #1C1C2A 0%, #4A3D7A 45%, #9B6BFF 100%)",
          overflow: "hidden",
        }}
      >
        {/* Decorative accents */}
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -120,
            width: 420,
            height: 420,
            borderRadius: 999,
            background: "rgba(255, 216, 77, 0.18)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -160,
            left: -100,
            width: 380,
            height: 380,
            borderRadius: 999,
            background: "rgba(253, 250, 240, 0.08)",
          }}
        />

        {/* Wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 44,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#FFD84D",
            }}
          />
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 6,
              color: "#FDFAF0",
              textTransform: "uppercase",
            }}
          >
            We hustle HR
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 800,
            color: "#FAF9F7",
            letterSpacing: -2,
            lineHeight: 1.05,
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
            fontSize: 28,
            fontWeight: 500,
            color: "rgba(253, 250, 240, 0.78)",
            maxWidth: 840,
            textAlign: "center",
            justifyContent: "center",
            lineHeight: 1.4,
          }}
        >
          A global community for HR people who want to learn faster, connect
          deeper, and grow together.
        </div>

        {/* URL pill */}
        <div
          style={{
            display: "flex",
            marginTop: 52,
            padding: "14px 36px",
            borderRadius: 999,
            background: "rgba(253, 250, 240, 0.1)",
            border: "1px solid rgba(253, 250, 240, 0.25)",
            color: "#FAF9F7",
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          wehustlehr.com
        </div>
      </div>
    ),
    { ...size }
  );
}
