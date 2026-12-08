import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#d2a866"><polygon points="32,5 39.92,12.88 51.09,12.91 51.12,24.08 59,32 51.12,39.92 51.09,51.09 39.92,51.12 32,59 24.08,51.12 12.91,51.09 12.88,39.92 5,32 12.88,24.08 12.91,12.91 24.08,12.88" stroke-width="2.4"/><circle cx="32" cy="32" r="9" stroke-width="2.2"/><circle cx="32" cy="32" r="2.8" fill="#d2a866"/></g></svg>`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#16264a" }}>
        <img src={`data:image/svg+xml;utf8,${encodeURIComponent(SVG)}`} width={132} height={132} alt="" />
      </div>
    ),
    size,
  );
}
