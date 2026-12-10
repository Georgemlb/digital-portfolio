import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0e0d0c",
          color: "#f7f4ef",
          padding: "64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          borderTop: "8px solid #f97316",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="52"
              height="52"
              viewBox="0 0 64 64"
              fill="none"
            >
              <path
                fill="#f7f4ef"
                d="M 31.14 21.29 A 16 16 0 1 0 34.51 36.80 L 27.79 36.80 A 9.8 9.8 0 1 1 26.53 25.44 Z"
              />
              <path
                fill="#f97316"
                d="M 19.25 28.4 L 34.84 28.4 A 16 16 0 0 1 35.04 34.6 L 19.25 34.6 Z"
              />
              <path
                fill="#f7f4ef"
                fillRule="evenodd"
                d="M 36.75 16 L 50.25 16 A 9.3 9.3 0 0 1 57.60 31.00 A 9.8 9.8 0 0 1 50.95 48 L 36.75 48 Z M 42.95 22.2 L 50.25 22.2 A 3.1 3.1 0 0 1 50.25 28.4 L 42.95 28.4 Z M 42.95 34.6 L 50.95 34.6 A 3.6 3.6 0 0 1 50.95 41.8 L 42.95 41.8 Z"
              />
            </svg>
            <div style={{ fontSize: "26px", fontWeight: 600, color: "#f7f4ef" }}>
              {profile.name}
            </div>
          </div>

          <div
            style={{
              fontSize: "20px",
              color: "#fb923c",
              border: "1px solid rgba(251, 146, 60, 0.35)",
              borderRadius: "999px",
              padding: "8px 20px",
            }}
          >
            {profile.availability.label}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "22px",
              color: "#fb923c",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {profile.role}
          </div>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: "980px",
            }}
          >
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(247, 244, 239, 0.14)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#a39b91",
          }}
        >
          <div>{profile.location}</div>
          <div>{profile.email}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
