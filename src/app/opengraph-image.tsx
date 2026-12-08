import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Kutlu Bilge — Bilim, felsefe, tarih ve düşünce";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ kicker: "Dijital yayın", title: "Bilim, felsefe, tarih ve düşünce üzerine derinlikli yazılar", footer: "Kaynaklı · Özenli · Türkçe" });
}
