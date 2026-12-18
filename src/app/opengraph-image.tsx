import { ImageResponse } from "next/og";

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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #091429 0%, #163d82 55%, #8a101e 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.28)",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            <span>Medicare &amp; Medicaid Certified · OLTL Authorized</span>
          </div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#93c5fd",
            }}
          >
            NPI #1609011956
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div style={{ fontSize: "28px", fontWeight: 700, color: "#fca5a5", letterSpacing: "0.04em" }}>
            RELIANT HOME HEALTH AGENCY, INC.
          </div>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.08 }}>
            Compassionate Care in the Comfort of Your Home
          </div>
          <div style={{ fontSize: "26px", color: "#dbeafe", lineHeight: 1.4 }}>
            Skilled Nursing · Physical, Occupational &amp; Speech Therapy · Personal Care Across 49 Pennsylvania Counties
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#e2e8f0",
          }}
        >
          <span>1401 East MacDade Boulevard, Folsom, PA 19033</span>
          <span style={{ fontWeight: 800, color: "#ffffff" }}>610-534-1414 · 24/7 Urgent Line</span>
        </div>
      </div>
    ),
    size,
  );
}

