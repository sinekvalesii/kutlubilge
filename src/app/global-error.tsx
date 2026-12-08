"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="tr">
      <body style={{ fontFamily: "Georgia, serif", background: "#f5f0e6", color: "#14120f", padding: "4rem 1.5rem" }}>
        <main style={{ maxWidth: 560, margin: "0 auto" }}>
          <p style={{ letterSpacing: "0.18em", textTransform: "uppercase", fontSize: 12, color: "#9a6b2f" }}>Kutlu Bilge</p>
          <h1 style={{ fontSize: 40, lineHeight: 1.1 }}>Bir şeyler ters gitti</h1>
          <p>Sayfa yüklenemedi. Lütfen yeniden deneyin.</p>
          <button onClick={reset} style={{ marginTop: 16, padding: "10px 18px", background: "#14120f", color: "#f5f0e6", border: 0, cursor: "pointer" }}>
            Yeniden dene
          </button>
        </main>
      </body>
    </html>
  );
}
