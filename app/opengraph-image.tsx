import { ImageResponse } from "next/og";
import { personalInfo } from "@/app/data/portfolio";

export const alt = `${personalInfo.name}, ${personalInfo.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Generated at build time, so there is no OG image asset to keep in sync with
 * the site. Shows up on LinkedIn, WhatsApp, X and Slack link previews.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0A0A0A",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Red trapezoid, the signature P5 shape */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "46%",
            height: "100%",
            backgroundColor: "#FF0000",
            clipPath: "polygon(22% 0, 100% 0, 100% 100%, 0 100%)",
          }}
        />
        {/* Diagonal slashes */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: i * 120 - 60,
              left: -200,
              width: 1800,
              height: 2,
              backgroundColor: "rgba(255,255,255,0.06)",
              transform: "rotate(-18deg)",
            }}
          />
        ))}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 70px",
            width: "68%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              color: "#FF0000",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 44, height: 5, backgroundColor: "#FF0000" }} />
            Portfolio
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 72,
              lineHeight: 1,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: -1,
              whiteSpace: "nowrap",
            }}
          >
            ADJI DHARMAWAN
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 72,
              lineHeight: 1,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: -1,
              whiteSpace: "nowrap",
            }}
          >
            INDRIANTO
          </div>
          <div
            style={{
              marginTop: 26,
              display: "flex",
              alignSelf: "flex-start",
              backgroundColor: "#FF0000",
              color: "#FFFFFF",
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 8,
              textTransform: "uppercase",
              padding: "10px 24px",
            }}
          >
            AI Engineer
          </div>
          <div
            style={{
              marginTop: 30,
              fontSize: 25,
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.35,
            }}
          >
            Generative AI · Computer Vision · Predictive Modeling
          </div>
        </div>
      </div>
    ),
    size,
  );
}
