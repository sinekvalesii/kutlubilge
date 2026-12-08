"use client";

import { m } from "framer-motion";

/**
 * Sayfa geçişi: kısa ve dikkat dağıtmayan bir solma. Bilinçli olarak transform
 * kullanılmaz; böylece sabit konumlu öğeler (okuma çubuğu, diyaloglar) etkilenmez.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </m.div>
  );
}
