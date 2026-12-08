import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

async function fonts() {
  const dir = join(process.cwd(), "assets/fonts");
  const load = (f: string) => readFile(join(dir, f));
  const [s1, s2, n1, n2, i1, i2] = await Promise.all([
    load("schibsted-grotesk-latin-600-normal.woff"),
    load("schibsted-grotesk-latin-ext-600-normal.woff"),
    load("newsreader-latin-500-normal.woff"),
    load("newsreader-latin-ext-500-normal.woff"),
    load("newsreader-latin-500-italic.woff"),
    load("newsreader-latin-ext-500-italic.woff"),
  ]);
  return [
    { name: "Sans", data: s1, weight: 600 as const, style: "normal" as const },
    { name: "SansExt", data: s2, weight: 600 as const, style: "normal" as const },
    { name: "Serif", data: n1, weight: 500 as const, style: "normal" as const },
    { name: "SerifExt", data: n2, weight: 500 as const, style: "normal" as const },
    { name: "Serif", data: i1, weight: 500 as const, style: "italic" as const },
    { name: "SerifExt", data: i2, weight: 500 as const, style: "italic" as const },
  ];
}

const EMBLEM = (color: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="${color}"><polygon points="32,5 39.92,12.88 51.09,12.91 51.12,24.08 59,32 51.12,39.92 51.09,51.09 39.92,51.12 32,59 24.08,51.12 12.91,51.09 12.88,39.92 5,32 12.88,24.08 12.91,12.91 24.08,12.88" stroke-width="2.2"/><circle cx="32" cy="32" r="9" stroke-width="2"/><circle cx="32" cy="32" r="2.6" fill="${color}"/></g></svg>`,
  )}`;

/** Paylaşım kartları (Open Graph) için ortak, markaya uygun görsel. */
export async function renderOg({ kicker, title, footer }: { kicker: string; title: string; footer?: string }) {
  const size = title.length > 90 ? 58 : title.length > 60 ? 68 : 80;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f5f0e6",
          color: "#14120f",
          padding: "64px 72px",
          fontFamily: "Serif, SerifExt",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "2px solid #14120f", paddingBottom: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={EMBLEM("#9a6b2f")} width={46} height={46} alt="" />
            <span style={{ fontSize: 36 }}>Kutlu Bilge</span>
          </div>
          <span style={{ fontFamily: "Sans, SansExt", fontSize: 20, letterSpacing: 4, color: "#9a6b2f" }}>{kicker.toLocaleUpperCase("tr-TR")}</span>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center" }}>
          <span style={{ fontSize: size, lineHeight: 1.06, letterSpacing: -1.5 }}>{title}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Sans, SansExt", fontSize: 20, color: "#5b5448" }}>
          <span>{footer ?? "kutlubilge"}</span>
          <span style={{ fontFamily: "Serif, SerifExt", fontStyle: "italic", fontSize: 24 }}>Bilginin izinde, düşüncenin ötesinde.</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}
