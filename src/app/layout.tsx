import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, isSupabaseConfigured } from "@/lib/env";
import { THEME_SCRIPT } from "@/lib/theme-script";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kutlu Bilge — Bilim, felsefe, tarih ve düşünce",
    template: "%s — Kutlu Bilge",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Kutlu Bilge Yayın Kurulu" }],
  creator: "selcukyus",
  keywords: ["bilim", "felsefe", "tarih", "astronomi", "psikoloji", "arkeoloji", "düşünce", "makale", "Kutlu Bilge"],
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "tr_TR",
    title: "Kutlu Bilge — Bilim, felsefe, tarih ve düşünce",
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: SITE_NAME, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1422" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preload" href="/fonts/newsreader-latin-opsz-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <Providers>
          {!isSupabaseConfigured && (
            <div className="bg-navy-2 px-4 py-2 text-center text-[0.75rem] leading-snug text-navy-ink" data-print="hide">
              <strong className="font-semibold tracking-wide text-bronze-bright">Önizleme modu.</strong> Veritabanı bağlantısı
              henüz yapılandırılmadı; makaleler yerel örnek veriden gösteriliyor. Üyelik, yorum ve beğeni gibi özellikler
              Supabase bağlandığında etkinleşir.
            </div>
          )}
          {children}
        </Providers>
      </body>
    </html>
  );
}
