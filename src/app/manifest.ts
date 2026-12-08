import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kutlu Bilge",
    short_name: "Kutlu Bilge",
    description: "Bilginin izinde, düşüncenin ötesinde. Bilim, felsefe, tarih ve düşünce üzerine Türkçe dijital yayın.",
    lang: "tr",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f0e6",
    theme_color: "#16264a",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
