import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Evision brand: deep blue ground, white ink, cyan accent.
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0a1665",
          color: "#ffffff",
          padding: 72,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3 }}>
          SAHAN SACHINTHA
        </div>
        <div style={{ marginTop: 28, fontSize: 40, color: "#c9d3f5" }}>
          Full-stack software engineer · Web and mobile
        </div>
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#25bbe8",
          }}
        >
          <span>sahansachintha.vercel.app</span>
          <span>{siteConfig.domain}/developer</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
