/**
 * Kutlu Bilge — özgün kapak levhaları üreticisi (`npm run art`)
 *
 * Her makale ve kategori için, markanın paletiyle (fildişi, mürekkep, lacivert, bronz)
 * gravür ve bilimsel levha üslubunda SVG illüstrasyonlar üretir. Rastlantısal öğeler
 * sabit tohumlu bir üreteçle çizilir; komut her çalıştırıldığında aynı sonucu verir.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_ART = join(ROOT, "public", "art");
const OUT_FIG = join(ROOT, "public", "figures");
const OUT_BRAND = join(ROOT, "public", "brand");
for (const d of [OUT_ART, OUT_FIG, OUT_BRAND]) mkdirSync(d, { recursive: true });

/* ───────────── yardımcılar ───────────── */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => (Math.round(n * 10) / 10).toString();
const P = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${f(x)} ${f(y)}`).join("");
const TAU = Math.PI * 2;

const NIGHT = { bg: "#0f1b36", bg2: "#16264a", deep: "#0a1226", line: "#ece4d3", soft: "#c9bfa9", bronze: "#cfa265", bronze2: "#a97c42" };
const PAPER = { bg: "#efe7d8", bg2: "#e6dcc8", line: "#1d1b17", soft: "#5d574c", navy: "#16264a", bronze: "#9a6b2f", bronze2: "#b88b4e" };

function plateFrame(w, h, color, opacity = 0.35) {
  const m = 26;
  const t = 14;
  let s = `<rect x="${m}" y="${m}" width="${w - 2 * m}" height="${h - 2 * m}" fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="1"/>`;
  s += `<rect x="${m + 6}" y="${m + 6}" width="${w - 2 * m - 12}" height="${h - 2 * m - 12}" fill="none" stroke="${color}" stroke-opacity="${opacity * 0.6}" stroke-width="0.6"/>`;
  for (const [x, y, dx, dy] of [
    [m, m, 1, 1],
    [w - m, m, -1, 1],
    [m, h - m, 1, -1],
    [w - m, h - m, -1, -1],
  ]) {
    s += `<path d="M${x - dx * t} ${y}h${dx * t * 2}M${x} ${y - dy * t}v${dy * t * 2}" stroke="${color}" stroke-opacity="${opacity + 0.2}" stroke-width="1"/>`;
  }
  return s;
}

function grain(id, opacity, w, h) {
  return `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${opacity} 0"/></filter><rect width="${w}" height="${h}" filter="url(#${id})"/>`;
}

function doc(w, h, bg, body, defs = "", opts = {}) {
  const g = opts.grain === false ? "" : grain("g", opts.grainOpacity ?? 0.22, w, h);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${defs}</defs><rect width="${w}" height="${h}" fill="${bg}"/>${body}${g}</svg>\n`;
}

function stars(r, n, w, h, color, opts = {}) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = r() * w;
    const y = r() * h;
    const rad = 0.35 + Math.pow(r(), 3) * (opts.max ?? 1.8);
    const o = 0.25 + r() * 0.7;
    const c = opts.bronze && r() < 0.08 ? opts.bronze : color;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="${c}" fill-opacity="${f(o)}"/>`;
  }
  return s;
}

function star8(cx, cy, R, fill) {
  const pts = [];
  for (let k = 0; k < 16; k++) {
    const a = ((k * 22.5 - 90) * Math.PI) / 180;
    const rr = k % 2 === 0 ? R : R * 0.77;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return `<path d="${P(pts)}Z" fill="${fill}"/>`;
}

function gearPath(cx, cy, r, teeth, depth) {
  const pts = [];
  const step = TAU / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const rIn = r - depth;
    const seq = [
      [a, rIn],
      [a + step * 0.18, rIn],
      [a + step * 0.3, r],
      [a + step * 0.62, r],
      [a + step * 0.74, rIn],
    ];
    for (const [ang, rad] of seq) pts.push([cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)]);
  }
  return `${P(pts)}Z`;
}

const files = [];
function save(dir, name, content) {
  writeFileSync(join(dir, name), content);
  files.push(`${name} (${(content.length / 1024).toFixed(1)} KB)`);
}

const W = 1600;
const H = 1000;

/* ═════════════════════ MAKALE KAPAKLARI ═════════════════════ */

// 1 · Evrenin başlangıcından önce
(() => {
  const r = rng(11);
  const C = NIGHT;
  let b = `<rect width="${W}" height="${H}" fill="url(#bgr)"/>`;
  b += stars(r, 420, W, H, C.line, { bronze: C.bronze });
  const ox = 230;
  const oy = 520;
  // genişleyen halkalar
  for (let i = 1; i <= 34; i++) {
    const t = i / 34;
    const cx = ox + Math.pow(t, 1.15) * 1260;
    const ry = 6 + Math.pow(t, 1.55) * 390;
    const rx = 4 + t * 70;
    const o = 0.85 - t * 0.55;
    b += `<ellipse cx="${f(cx)}" cy="${oy}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="${i % 6 === 0 ? C.bronze : C.line}" stroke-opacity="${f(o)}" stroke-width="${i % 6 === 0 ? 1.6 : 0.9}"/>`;
  }
  // zarf eğrileri
  const env = (s) => {
    const pts = [];
    for (let k = 0; k <= 60; k++) {
      const t = k / 60;
      pts.push([ox + Math.pow(t, 1.15) * 1260, oy + s * (6 + Math.pow(t, 1.55) * 390)]);
    }
    return P(pts);
  };
  b += `<path d="${env(-1)}" fill="none" stroke="${C.line}" stroke-opacity=".7" stroke-width="1.4"/><path d="${env(1)}" fill="none" stroke="${C.line}" stroke-opacity=".7" stroke-width="1.4"/>`;
  // galaksi kırıntıları
  for (let i = 0; i < 90; i++) {
    const t = 0.45 + r() * 0.55;
    const cx = ox + Math.pow(t, 1.15) * 1260 + (r() - 0.5) * 30;
    const ry = (6 + Math.pow(t, 1.55) * 390) * (r() * 2 - 1) * 0.85;
    b += `<ellipse cx="${f(cx)}" cy="${f(oy + ry)}" rx="${f(2 + r() * 5)}" ry="${f(1 + r() * 2)}" fill="${C.line}" fill-opacity="${f(0.25 + r() * 0.4)}" transform="rotate(${f(r() * 180)} ${f(cx)} ${f(oy + ry)})"/>`;
  }
  // köken
  b += `<circle cx="${ox}" cy="${oy}" r="150" fill="url(#glow)"/><circle cx="${ox}" cy="${oy}" r="7" fill="${C.line}"/><circle cx="${ox}" cy="${oy}" r="16" fill="none" stroke="${C.bronze}" stroke-width="1.2"/>`;
  // zaman ekseni
  b += `<path d="M${ox} 905H1500" stroke="${C.line}" stroke-opacity=".35"/>`;
  for (let i = 0; i <= 26; i++) {
    const x = ox + i * ((1500 - ox) / 26);
    b += `<path d="M${f(x)} 905v${i % 5 === 0 ? -12 : -6}" stroke="${C.line}" stroke-opacity=".45"/>`;
  }
  b += plateFrame(W, H, C.line);
  const defs = `<radialGradient id="bgr" cx="15%" cy="52%" r="95%"><stop offset="0" stop-color="#1e3160"/><stop offset=".55" stop-color="${C.bg}"/><stop offset="1" stop-color="${C.deep}"/></radialGradient><radialGradient id="glow"><stop offset="0" stop-color="${C.bronze}" stop-opacity=".75"/><stop offset=".35" stop-color="${C.bronze}" stop-opacity=".18"/><stop offset="1" stop-color="${C.bronze}" stop-opacity="0"/></radialGradient>`;
  save(OUT_ART, "kapak-evren-oncesi.svg", doc(W, H, C.bg, b, defs, { grainOpacity: 0.16 }));
})();

// 2 · Bilinç — iris
(() => {
  const r = rng(22);
  const C = PAPER;
  const cx = 800;
  const cy = 500;
  let b = "";
  // göz kapağı gravür çizgileri
  for (let i = 0; i < 16; i++) {
    const off = i * 14;
    b += `<path d="M${200 - i * 6} ${500} Q800 ${110 - off} ${1400 + i * 6} 500" fill="none" stroke="${C.line}" stroke-opacity="${f(0.5 - i * 0.026)}" stroke-width="0.8"/>`;
    b += `<path d="M${200 - i * 6} ${500} Q800 ${890 + off} ${1400 + i * 6} 500" fill="none" stroke="${C.line}" stroke-opacity="${f(0.32 - i * 0.018)}" stroke-width="0.7"/>`;
  }
  b += `<path d="M200 500Q800 110 1400 500Q800 890 200 500Z" fill="${C.bg}" stroke="${C.line}" stroke-width="2.2"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="300" fill="${C.bg2}" stroke="${C.line}" stroke-width="2.4"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="312" fill="none" stroke="${C.line}" stroke-opacity=".5" stroke-width=".7"/>`;
  // ışınsal lifler
  for (let i = 0; i < 420; i++) {
    const a = (i / 420) * TAU + (r() - 0.5) * 0.01;
    const r0 = 98 + r() * 10;
    const r1 = 210 + r() * 85;
    const bend = (r() - 0.5) * 0.06;
    const mx = cx + ((r0 + r1) / 2) * Math.cos(a + bend);
    const my = cy + ((r0 + r1) / 2) * Math.sin(a + bend);
    b += `<path d="M${f(cx + r0 * Math.cos(a))} ${f(cy + r0 * Math.sin(a))}Q${f(mx)} ${f(my)} ${f(cx + r1 * Math.cos(a))} ${f(cy + r1 * Math.sin(a))}" fill="none" stroke="${i % 9 === 0 ? C.bronze : C.line}" stroke-opacity="${f(0.25 + r() * 0.4)}" stroke-width="${f(0.5 + r() * 0.7)}"/>`;
  }
  // yaka halkası
  const col = [];
  for (let k = 0; k <= 90; k++) {
    const a = (k / 90) * TAU;
    const rad = 168 + Math.sin(a * 9) * 8 + (r() - 0.5) * 6;
    col.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
  }
  b += `<path d="${P(col)}Z" fill="none" stroke="${C.line}" stroke-width="1.6" stroke-opacity=".75"/>`;
  // göz bebeği ve içindeki yıldızlar
  b += `<circle cx="${cx}" cy="${cy}" r="94" fill="${C.navy}"/>`;
  for (let i = 0; i < 60; i++) {
    const a = r() * TAU;
    const rad = Math.sqrt(r()) * 84;
    b += `<circle cx="${f(cx + rad * Math.cos(a))}" cy="${f(cy + rad * Math.sin(a))}" r="${f(0.5 + r() * 1.3)}" fill="#efe7d8" fill-opacity="${f(0.3 + r() * 0.6)}"/>`;
  }
  b += star8(cx, cy, 9, C.bronze2);
  b += `<ellipse cx="${cx + 44}" cy="${cy - 46}" rx="22" ry="14" fill="#f7f1e6" fill-opacity=".85" transform="rotate(-30 ${cx + 44} ${cy - 46})"/>`;
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-bilinc.svg", doc(W, H, C.bg, b));
})();

// 3 · Zaman — ışık konileri
(() => {
  const C = PAPER;
  const cx = 800;
  const cy = 500;
  let b = "";
  // eksenler
  b += `<path d="M${cx} 60V940M120 ${cy}H1480" stroke="${C.line}" stroke-opacity=".35" stroke-width="1"/>`;
  b += `<path d="M${cx - 9} 76L${cx} 58L${cx + 9} 76M1462 ${cy - 9}L1480 ${cy}L1462 ${cy + 9}" fill="none" stroke="${C.line}" stroke-opacity=".5"/>`;
  // şimdiki an düzlemi
  for (let i = 0; i < 7; i++) {
    b += `<ellipse cx="${cx}" cy="${cy}" rx="${640 - i * 70}" ry="${112 - i * 12}" fill="none" stroke="${C.navy}" stroke-opacity="${f(0.3 - i * 0.03)}" stroke-dasharray="${i === 0 ? "6 6" : "2 6"}"/>`;
  }
  const cone = (dir) => {
    const ey = cy - dir * 330;
    let s = "";
    for (let k = 1; k <= 14; k++) {
      const t = k / 14;
      s += `<ellipse cx="${cx}" cy="${f(cy - dir * 330 * t)}" rx="${f(330 * t)}" ry="${f(58 * t)}" fill="none" stroke="${C.line}" stroke-opacity="${f(0.12 + t * 0.2)}" stroke-width=".8"/>`;
    }
    // gölgeleme çizgileri
    for (let k = -10; k <= 10; k++) {
      const x = cx + k * 31;
      s += `<path d="M${cx} ${cy}L${f(x)} ${ey}" stroke="${C.line}" stroke-opacity=".14" stroke-width=".7"/>`;
    }
    s += `<path d="M${cx - 330} ${ey}L${cx} ${cy}L${cx + 330} ${ey}" fill="none" stroke="${C.line}" stroke-width="2"/>`;
    s += `<ellipse cx="${cx}" cy="${ey}" rx="330" ry="58" fill="${dir > 0 ? C.bg2 : "none"}" fill-opacity=".5" stroke="${C.line}" stroke-width="2"/>`;
    return s;
  };
  b += cone(1) + cone(-1);
  // dünya çizgisi
  const wl = [];
  for (let k = 0; k <= 80; k++) {
    const t = k / 80;
    const y = 960 - t * 920;
    const x = cx + Math.sin((t - 0.5) * 3.6) * 70 * (1 - Math.abs(t - 0.5) * 0.6) - 10 * Math.sin(t * 9);
    wl.push([x, y]);
  }
  b += `<path d="${P(wl)}" fill="none" stroke="${C.bronze}" stroke-width="3.2"/>`;
  for (let k = 1; k < 9; k++) {
    const [x, y] = wl[k * 9];
    b += `<circle cx="${f(x)}" cy="${f(y)}" r="3.4" fill="${C.bronze}"/>`;
  }
  b += `<circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="${C.bronze}" stroke-width="1.6"/><circle cx="${cx}" cy="${cy}" r="7" fill="${C.bronze}"/>`;
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-zaman.svg", doc(W, H, C.bg, b));
})();

// 4 · Mağara
(() => {
  const r = rng(44);
  const C = NIGHT;
  let b = `<rect width="${W}" height="${H}" fill="url(#cave)"/>`;
  // ateşin duvardaki ışığı
  b += `<ellipse cx="1150" cy="520" rx="620" ry="420" fill="url(#wallglow)"/>`;
  // duvardaki gölgeler (büyütülmüş)
  const amphora = (x, y, s) =>
    `M${x} ${y}c${-8 * s} ${-6 * s} ${-10 * s} ${-18 * s} ${-6 * s} ${-26 * s}c${4 * s} ${-6 * s} ${-14 * s} ${-12 * s} ${-14 * s} ${-28 * s}c0 ${-14 * s} ${10 * s} ${-26 * s} ${12 * s} ${-36 * s}h${-4 * s}v${-6 * s}h${24 * s}v${6 * s}h${-4 * s}c${2 * s} ${10 * s} ${12 * s} ${22 * s} ${12 * s} ${36 * s}c0 ${16 * s} ${-18 * s} ${22 * s} ${-14 * s} ${28 * s}c${4 * s} ${8 * s} ${2 * s} ${20 * s} ${-6 * s} ${26 * s}z`;
  const beast = (x, y, s) =>
    `M${x} ${y}l${10 * s} ${-30 * s}l${30 * s} ${-12 * s}l${50 * s} ${4 * s}l${18 * s} ${-18 * s}l${8 * s} ${-2 * s}l${-4 * s} ${14 * s}l${10 * s} ${4 * s}l${-14 * s} ${8 * s}l${-6 * s} ${18 * s}l${4 * s} ${30 * s}h${-8 * s}l${-6 * s} ${-26 * s}l${-46 * s} ${2 * s}l${-8 * s} ${24 * s}h${-8 * s}l${2 * s} ${-26 * s}z`;
  b += `<path d="${amphora(1010, 610, 3.1)}" fill="${C.deep}" fill-opacity=".78"/>`;
  b += `<path d="${beast(1150, 600, 2.7)}" fill="${C.deep}" fill-opacity=".72"/>`;
  b += `<path d="M1395 610c-6-40 10-70 40-80c-18-8-22-30-6-42c18-12 40 0 40 20c0 12-8 20-18 22c30 8 44 40 36 80z" fill="${C.deep}" fill-opacity=".7"/>`;
  // tavan kayası
  const ceil = [[0, 0]];
  for (let x = 0; x <= W; x += 40) ceil.push([x, 150 + Math.sin(x / 140) * 40 + r() * 50 + (x < 300 ? 90 : 0)]);
  ceil.push([W, 0]);
  b += `<path d="${P(ceil)}Z" fill="#070c1a"/>`;
  for (let i = 0; i < 70; i++) {
    const x = r() * W;
    const y = r() * 140;
    b += `<path d="M${f(x)} ${f(y)}l${f(20 + r() * 40)} ${f(4 + r() * 10)}" stroke="${C.line}" stroke-opacity=".08"/>`;
  }
  // çıkıştaki gün ışığı
  b += `<circle cx="110" cy="70" r="240" fill="url(#sun)"/>`;
  for (let i = 0; i < 9; i++) {
    const a = 0.25 + i * 0.07;
    b += `<path d="M110 70L${f(110 + Math.cos(a) * 520)} ${f(70 + Math.sin(a) * 520)}" stroke="${C.line}" stroke-opacity=".07" stroke-width="10"/>`;
  }
  // ateş
  b += `<circle cx="430" cy="640" r="260" fill="url(#fire)"/>`;
  const flame = (x, y, w, h, c, o) => `<path d="M${x} ${y}c${-w} ${-h * 0.35} ${-w * 0.6} ${-h * 0.75} 0 ${-h}c${w * 0.6} ${h * 0.25} ${w} ${h * 0.65} 0 ${h}z" fill="${c}" fill-opacity="${o}"/>`;
  b += flame(430, 690, 46, 150, C.bronze2, 0.9) + flame(420, 690, 30, 110, C.bronze, 1) + flame(440, 690, 16, 70, C.line, 0.9);
  b += `<path d="M380 700h110l-14 16h-82z" fill="#2a2016"/>`;
  // alçak duvar ve taşınan nesneler
  b += `<rect x="520" y="705" width="430" height="34" fill="#0b1224" stroke="${C.line}" stroke-opacity=".25"/>`;
  b += `<path d="${amphora(640, 700, 1.05)}" fill="${C.line}" fill-opacity=".55"/>`;
  b += `<path d="${beast(740, 696, 0.9)}" fill="${C.line}" fill-opacity=".5"/>`;
  // mahkûmlar
  for (let i = 0; i < 6; i++) {
    const x = 620 + i * 150;
    const y = 930;
    b += `<path d="M${x - 46} ${y + 70}c0-40 18-62 46-66c-22-6-30-24-28-40c2-22 18-34 34-34s32 12 32 34c0 18-10 32-30 40c30 6 44 28 44 66z" fill="#050912" stroke="${C.line}" stroke-opacity=".18"/>`;
  }
  b += plateFrame(W, H, C.line, 0.28);
  const defs = `<linearGradient id="cave" x1="0" x2="1"><stop offset="0" stop-color="#0d1730"/><stop offset="1" stop-color="#0a1226"/></linearGradient><radialGradient id="wallglow"><stop offset="0" stop-color="${C.bronze}" stop-opacity=".34"/><stop offset=".6" stop-color="${C.bronze}" stop-opacity=".1"/><stop offset="1" stop-color="${C.bronze}" stop-opacity="0"/></radialGradient><radialGradient id="fire"><stop offset="0" stop-color="${C.bronze}" stop-opacity=".55"/><stop offset=".45" stop-color="${C.bronze}" stop-opacity=".12"/><stop offset="1" stop-color="${C.bronze}" stop-opacity="0"/></radialGradient><radialGradient id="sun"><stop offset="0" stop-color="#f3ead6" stop-opacity=".55"/><stop offset="1" stop-color="#f3ead6" stop-opacity="0"/></radialGradient>`;
  save(OUT_ART, "kapak-magara.svg", doc(W, H, C.bg, b, defs, { grainOpacity: 0.2 }));
})();

// 5 · Antik bilim — dişliler
(() => {
  const C = PAPER;
  let b = "";
  // takvim kadranı (365 çentik)
  const gx = 610;
  const gy = 520;
  b += `<circle cx="${gx}" cy="${gy}" r="330" fill="none" stroke="${C.line}" stroke-width="1.4"/><circle cx="${gx}" cy="${gy}" r="300" fill="none" stroke="${C.line}" stroke-width=".8"/>`;
  for (let i = 0; i < 365; i++) {
    const a = (i / 365) * TAU;
    const l = i % 30 === 0 ? 22 : i % 5 === 0 ? 14 : 8;
    b += `<path d="M${f(gx + 330 * Math.cos(a))} ${f(gy + 330 * Math.sin(a))}L${f(gx + (330 - l) * Math.cos(a))} ${f(gy + (330 - l) * Math.sin(a))}" stroke="${C.line}" stroke-opacity=".6" stroke-width=".7"/>`;
  }
  const gear = (x, y, rad, teeth, fill, spokes) => {
    let s = `<path d="${gearPath(x, y, rad, teeth, Math.max(10, rad * 0.07))}" fill="${fill}" fill-opacity=".9" stroke="${C.line}" stroke-width="1.4"/>`;
    s += `<circle cx="${x}" cy="${y}" r="${f(rad * 0.78)}" fill="none" stroke="${C.line}" stroke-opacity=".55"/>`;
    for (let k = 0; k < spokes; k++) {
      const a = (k / spokes) * TAU + 0.3;
      s += `<path d="M${f(x + rad * 0.16 * Math.cos(a))} ${f(y + rad * 0.16 * Math.sin(a))}L${f(x + rad * 0.78 * Math.cos(a))} ${f(y + rad * 0.78 * Math.sin(a))}" stroke="${C.line}" stroke-width="${f(Math.max(2, rad * 0.05))}" stroke-opacity=".75"/>`;
    }
    s += `<circle cx="${x}" cy="${y}" r="${f(rad * 0.16)}" fill="${C.bg}" stroke="${C.line}" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="${f(rad * 0.05)}" fill="${C.line}"/>`;
    return s;
  };
  b += gear(gx, gy, 250, 64, C.bronze2, 4);
  b += gear(gx + 250 + 140, gy - 120, 150, 38, "#cfa874", 3);
  b += gear(gx + 250 + 140 + 150 + 70, gy - 120 + 150, 86, 22, C.bronze2, 3);
  b += gear(gx - 60, gy + 290, 96, 26, "#cfa874", 3);
  // armiller küre
  const ax = 1240;
  const ay = 360;
  for (const [rx, ry, rot] of [
    [210, 210, 0],
    [210, 64, -23],
    [210, 82, 40],
    [64, 210, 0],
    [210, 40, 90],
  ]) {
    b += `<ellipse cx="${ax}" cy="${ay}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.line}" stroke-width="1.3" stroke-opacity=".8" transform="rotate(${rot} ${ax} ${ay})"/>`;
  }
  b += `<circle cx="${ax}" cy="${ay}" r="22" fill="${C.navy}"/>`;
  b += `<path d="M${ax} ${ay - 250}V${ay + 250}" stroke="${C.line}" stroke-opacity=".5"/>`;
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-antik-bilim.svg", doc(W, H, C.bg, b));
})();

// 6 · Kuantum — çift yarık
(() => {
  const r = rng(66);
  const C = NIGHT;
  const bx = 540;
  const s1 = 425;
  const s2 = 575;
  const sx = 1450;
  let b = `<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
  b += `<clipPath id="left"><rect x="0" y="0" width="${bx}" height="${H}"/></clipPath><clipPath id="right"><rect x="${bx}" y="0" width="${sx - bx}" height="${H}"/></clipPath>`;
  let left = "";
  for (let rad = 30; rad < 520; rad += 26) {
    left += `<path d="M${f(110 + rad * Math.cos(-1.2))} ${f(500 + rad * Math.sin(-1.2))}A${rad} ${rad} 0 0 1 ${f(110 + rad * Math.cos(1.2))} ${f(500 + rad * Math.sin(1.2))}" fill="none" stroke="${C.line}" stroke-opacity="${f(0.55 - rad / 1200)}" stroke-width="1"/>`;
  }
  b += `<g clip-path="url(#left)">${left}</g>`;
  b += `<circle cx="110" cy="500" r="9" fill="${C.bronze}"/><circle cx="110" cy="500" r="60" fill="url(#src)"/>`;
  let right = "";
  for (const sy of [s1, s2]) {
    for (let rad = 20; rad < 1100; rad += 22) {
      right += `<path d="M${f(bx + rad * Math.cos(-1.45))} ${f(sy + rad * Math.sin(-1.45))}A${rad} ${rad} 0 0 1 ${f(bx + rad * Math.cos(1.45))} ${f(sy + rad * Math.sin(1.45))}" fill="none" stroke="${C.line}" stroke-opacity="${f(Math.max(0.05, 0.42 - rad / 2400))}" stroke-width=".9"/>`;
    }
  }
  b += `<g clip-path="url(#right)">${right}</g>`;
  // engel
  b += `<rect x="${bx - 9}" y="40" width="18" height="${s1 - 12 - 40}" fill="${C.line}" fill-opacity=".85"/><rect x="${bx - 9}" y="${s1 + 12}" width="18" height="${s2 - s1 - 24}" fill="${C.line}" fill-opacity=".85"/><rect x="${bx - 9}" y="${s2 + 12}" width="18" height="${H - 40 - s2 - 12}" fill="${C.line}" fill-opacity=".85"/>`;
  // ekran ve girişim şeritleri
  b += `<rect x="${sx}" y="40" width="70" height="${H - 80}" fill="${C.deep}" stroke="${C.line}" stroke-opacity=".4"/>`;
  for (let y = 40; y < H - 40; y += 4) {
    const d = (y - 500) / 1000;
    const I = Math.pow(Math.cos(d * 38), 2) * Math.exp(-Math.pow(d * 3.2, 2));
    if (I > 0.02) b += `<rect x="${sx}" y="${y}" width="70" height="4" fill="${C.bronze}" fill-opacity="${f(I * 0.95)}"/>`;
  }
  // tek tek düşen parçacıklar
  let hits = 0;
  while (hits < 520) {
    const y = 40 + r() * (H - 80);
    const d = (y - 500) / 1000;
    const I = Math.pow(Math.cos(d * 38), 2) * Math.exp(-Math.pow(d * 3.2, 2));
    if (r() < I) {
      b += `<circle cx="${f(sx - 26 - r() * 60)}" cy="${f(y)}" r="1.3" fill="${C.line}" fill-opacity="${f(0.35 + r() * 0.5)}"/>`;
      hits++;
    }
  }
  b += plateFrame(W, H, C.line, 0.3);
  const defs = `<linearGradient id="bg" x1="0" x2="1"><stop offset="0" stop-color="#132247"/><stop offset="1" stop-color="${C.deep}"/></linearGradient><radialGradient id="src"><stop offset="0" stop-color="${C.bronze}" stop-opacity=".6"/><stop offset="1" stop-color="${C.bronze}" stop-opacity="0"/></radialGradient>`;
  save(OUT_ART, "kapak-kuantum.svg", doc(W, H, C.bg, b, defs, { grainOpacity: 0.16 }));
})();

// 7 · Mitler — Babil dünya haritası şeması
(() => {
  const r = rng(77);
  const C = PAPER;
  const cx = 800;
  const cy = 520;
  let b = `<circle cx="${cx}" cy="${cy}" r="430" fill="${C.bg2}" fill-opacity=".5"/>`;
  // dış üçgenler (uzak ülkeler)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU - Math.PI / 2 + 0.18;
    const half = 0.2;
    const p1 = [cx + 318 * Math.cos(a - half), cy + 318 * Math.sin(a - half)];
    const p2 = [cx + 318 * Math.cos(a + half), cy + 318 * Math.sin(a + half)];
    const p3 = [cx + 470 * Math.cos(a), cy + 470 * Math.sin(a)];
    b += `<path d="${P([p1, p3, p2])}Z" fill="${C.bg}" stroke="${C.line}" stroke-width="1.6"/>`;
    for (let k = 1; k < 7; k++) {
      const t = k / 7;
      const q1 = [p1[0] + (p3[0] - p1[0]) * t, p1[1] + (p3[1] - p1[1]) * t];
      const q2 = [p2[0] + (p3[0] - p2[0]) * t, p2[1] + (p3[1] - p2[1]) * t];
      b += `<path d="${P([q1, q2])}" stroke="${C.line}" stroke-opacity=".28" stroke-width=".7"/>`;
    }
  }
  // okyanus halkası
  b += `<circle cx="${cx}" cy="${cy}" r="320" fill="${C.bg}" stroke="${C.line}" stroke-width="2.2"/>`;
  for (let k = 0; k < 6; k++) {
    const rad = 270 + k * 8.5;
    const pts = [];
    for (let s = 0; s <= 240; s++) {
      const a = (s / 240) * TAU;
      const rr = rad + Math.sin(a * 48 + k) * 2.4;
      pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
    }
    b += `<path d="${P(pts)}Z" fill="none" stroke="${C.navy}" stroke-opacity=".38" stroke-width=".8"/>`;
  }
  b += `<circle cx="${cx}" cy="${cy}" r="262" fill="${C.bg}" stroke="${C.line}" stroke-width="2"/>`;
  // ırmak
  b += `<path d="M${cx - 40} ${cy - 262}C${cx - 10} ${cy - 120} ${cx - 60} ${cy + 20} ${cx - 10} ${cy + 140}S${cx + 20} ${cy + 230} ${cx + 10} ${cy + 262}" fill="none" stroke="${C.navy}" stroke-width="10" stroke-opacity=".6"/>`;
  b += `<path d="M${cx - 40} ${cy - 262}C${cx - 10} ${cy - 120} ${cx - 60} ${cy + 20} ${cx - 10} ${cy + 140}S${cx + 20} ${cy + 230} ${cx + 10} ${cy + 262}" fill="none" stroke="${C.bg}" stroke-width="2"/>`;
  // kent (dikdörtgen) ve yerleşimler
  b += `<rect x="${cx - 130}" y="${cy - 70}" width="150" height="84" fill="${C.bg2}" stroke="${C.line}" stroke-width="1.6"/>`;
  for (let i = 0; i < 9; i++) {
    const a = r() * TAU;
    const rad = 80 + r() * 150;
    b += `<circle cx="${f(cx + rad * Math.cos(a))}" cy="${f(cy + rad * Math.sin(a))}" r="${f(9 + r() * 7)}" fill="${C.bg}" stroke="${C.line}" stroke-width="1.3"/>`;
  }
  // dağlar (kuzeyde)
  b += `<path d="M${cx - 150} ${cy - 170}q40-60 80 0q40-60 80 0q40-60 80 0" fill="none" stroke="${C.line}" stroke-width="1.4"/>`;
  // pergel deliği
  b += `<circle cx="${cx}" cy="${cy}" r="6" fill="${C.line}"/><circle cx="${cx}" cy="${cy}" r="14" fill="none" stroke="${C.bronze}" stroke-width="1.4"/>`;
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-mitler.svg", doc(W, H, C.bg, b));
})();

// 8 · Kara delik
(() => {
  const r = rng(88);
  const C = NIGHT;
  const cx = 800;
  const cy = 500;
  let b = `<rect width="${W}" height="${H}" fill="#070b16"/>`;
  // kütleçekimsel merceklenmiş yıldızlar
  for (let i = 0; i < 520; i++) {
    let x = r() * W;
    let y = r() * H;
    const dx = x - cx;
    const dy = y - cy;
    const d = Math.hypot(dx, dy);
    if (d < 200) continue;
    const push = 9000 / d;
    x += (dx / d) * push;
    y += (dy / d) * push;
    b += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.35 + Math.pow(r(), 3) * 1.6)}" fill="${C.line}" fill-opacity="${f(0.2 + r() * 0.7)}"/>`;
  }
  // arka disk
  for (let k = 0; k < 40; k++) {
    const t = k / 40;
    b += `<ellipse cx="${cx}" cy="${cy}" rx="${f(230 + t * 330)}" ry="${f(40 + t * 62)}" fill="none" stroke="url(#disk)" stroke-opacity="${f(0.75 - t * 0.6)}" stroke-width="${f(1.5 + (1 - t) * 2)}" transform="rotate(-8 ${cx} ${cy})"/>`;
  }
  // ışıma halesi ve gölge
  b += `<circle cx="${cx}" cy="${cy}" r="260" fill="url(#halo)"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="158" fill="#020409"/>`;
  // merceklenmiş üst yay
  for (let k = 0; k < 16; k++) {
    const rad = 172 + k * 6;
    b += `<path d="M${cx - rad} ${cy}A${rad} ${rad} 0 0 1 ${cx + rad} ${cy}" fill="none" stroke="url(#disk)" stroke-opacity="${f(0.85 - k * 0.05)}" stroke-width="${f(3 - k * 0.15)}" transform="rotate(-8 ${cx} ${cy})"/>`;
  }
  // foton halkası
  b += `<circle cx="${cx}" cy="${cy}" r="166" fill="none" stroke="${C.bronze}" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="166" fill="none" stroke="#f6e2bb" stroke-width="1.4"/>`;
  // ön disk (alt yarı)
  for (let k = 0; k < 40; k++) {
    const t = k / 40;
    const rx = 230 + t * 330;
    const ry = 40 + t * 62;
    b += `<path d="M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}" fill="none" stroke="url(#disk)" stroke-opacity="${f(0.85 - t * 0.65)}" stroke-width="${f(1.6 + (1 - t) * 2.4)}" transform="rotate(-8 ${cx} ${cy})"/>`;
  }
  b += plateFrame(W, H, C.line, 0.26);
  const defs = `<linearGradient id="disk" x1="0" x2="1"><stop offset="0" stop-color="#fff1d6"/><stop offset=".35" stop-color="${C.bronze}"/><stop offset="1" stop-color="${C.bronze2}" stop-opacity=".45"/></linearGradient><radialGradient id="halo"><stop offset=".55" stop-color="${C.bronze}" stop-opacity=".0"/><stop offset=".64" stop-color="${C.bronze}" stop-opacity=".45"/><stop offset="1" stop-color="${C.bronze}" stop-opacity="0"/></radialGradient>`;
  save(OUT_ART, "kapak-kara-delik.svg", doc(W, H, "#070b16", b, defs, { grainOpacity: 0.14 }));
})();

// 9 · Özgür irade — ayrılan yollar
(() => {
  const r = rng(99);
  const C = PAPER;
  let b = "";
  for (let i = 1; i < 9; i++) {
    b += `<path d="M${800 - i * 110} 960A${i * 110} ${i * 110} 0 0 1 ${800 + i * 110} 960" fill="none" stroke="${C.line}" stroke-opacity="${f(0.12 - i * 0.008)}" stroke-width=".8"/>`;
  }
  const segs = [];
  const leaves = [];
  const grow = (x, y, ang, len, depth, path) => {
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;
    segs.push({ x, y, x2, y2, depth, path });
    if (depth === 0) {
      leaves.push([x2, y2, path]);
      return;
    }
    const spread = 0.32 + r() * 0.22;
    grow(x2, y2, ang - spread, len * (0.72 + r() * 0.08), depth - 1, path + "L");
    grow(x2, y2, ang + spread, len * (0.72 + r() * 0.08), depth - 1, path + "R");
  };
  grow(800, 960, -Math.PI / 2, 190, 9, "");
  // vurgulanacak yol
  let chosen = "";
  const rr = rng(5);
  for (let i = 0; i < 10; i++) chosen += rr() < 0.5 ? "L" : "R";
  for (const s of segs) {
    const on = chosen.startsWith(s.path);
    b += `<path d="M${f(s.x)} ${f(s.y)}L${f(s.x2)} ${f(s.y2)}" stroke="${on ? C.bronze : C.line}" stroke-opacity="${on ? 1 : f(0.25 + s.depth * 0.06)}" stroke-width="${f(on ? 2.2 + s.depth * 0.5 : 0.6 + s.depth * 0.32)}" stroke-linecap="round"/>`;
  }
  for (const [x, y, path] of leaves) {
    const on = chosen.startsWith(path);
    b += `<circle cx="${f(x)}" cy="${f(y)}" r="${on ? 7 : 2.2}" fill="${on ? C.bronze : C.line}" fill-opacity="${on ? 1 : 0.45}"/>`;
  }
  b += `<circle cx="800" cy="960" r="9" fill="${C.line}"/>`;
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-ozgur-irade.svg", doc(W, H, C.bg, b));
})();

// 10 · Matematik — Fibonacci kareleri ve altın sarmal
(() => {
  const C = PAPER;
  const u = 37;
  const x0 = (W - 34 * u) / 2;
  const y0 = (H - 21 * u) / 2;
  let b = "";
  const fib = [21, 13, 8, 5, 3, 2, 1, 1];
  let rect = { x: x0, y: y0, w: 34 * u, h: 21 * u };
  const squares = [];
  const dirs = ["left", "top", "right", "bottom"];
  fib.forEach((n, i) => {
    const s = n * u;
    const d = dirs[i % 4];
    let sq;
    if (d === "left") {
      sq = { x: rect.x, y: rect.y, s };
      rect = { x: rect.x + s, y: rect.y, w: rect.w - s, h: rect.h };
    } else if (d === "top") {
      sq = { x: rect.x, y: rect.y, s };
      rect = { x: rect.x, y: rect.y + s, w: rect.w, h: rect.h - s };
    } else if (d === "right") {
      sq = { x: rect.x + rect.w - s, y: rect.y, s };
      rect = { x: rect.x, y: rect.y, w: rect.w - s, h: rect.h };
    } else {
      sq = { x: rect.x, y: rect.y + rect.h - s, s };
      rect = { x: rect.x, y: rect.y, w: rect.w, h: rect.h - s };
    }
    squares.push({ ...sq, d });
  });
  // pergel çemberleri
  for (const q of squares.slice(0, 5)) {
    b += `<circle cx="${f(q.x)}" cy="${f(q.y + q.s)}" r="${f(q.s)}" fill="none" stroke="${C.navy}" stroke-opacity=".12"/>`;
  }
  squares.forEach((q, i) => {
    b += `<rect x="${f(q.x)}" y="${f(q.y)}" width="${f(q.s)}" height="${f(q.s)}" fill="${i % 2 ? C.bg2 : "none"}" fill-opacity=".55" stroke="${C.line}" stroke-width="1.4"/>`;
  });
  // sarmal: her karede çeyrek yay
  let d = "";
  squares.forEach((q, i) => {
    const { x, y, s } = q;
    let sx, sy, ex, ey;
    if (q.d === "left") { sx = x; sy = y + s; ex = x + s; ey = y; }
    else if (q.d === "top") { sx = x; sy = y; ex = x + s; ey = y + s; }
    else if (q.d === "right") { sx = x + s; sy = y; ex = x; ey = y + s; }
    else { sx = x + s; sy = y + s; ex = x; ey = y; }
    d += `${i === 0 ? `M${f(sx)} ${f(sy)}` : ""}A${f(s)} ${f(s)} 0 0 1 ${f(ex)} ${f(ey)}`;
  });
  b += `<path d="${d}" fill="none" stroke="${C.bronze}" stroke-width="3.4"/>`;
  // beşgen ve yıldız
  const pcx = x0 + 34 * u - 120;
  const pcy = y0 + 21 * u + 40;
  const pent = Array.from({ length: 5 }, (_, k) => [pcx + 0 * k, pcy]).map((_, k) => {
    const a = -Math.PI / 2 + (k * TAU) / 5;
    return [1350 + 60 * Math.cos(a), 125 + 60 * Math.sin(a)];
  });
  b += `<path d="${P(pent)}Z" fill="none" stroke="${C.line}" stroke-width="1.2"/><path d="${P([pent[0], pent[2], pent[4], pent[1], pent[3]])}Z" fill="none" stroke="${C.bronze}" stroke-width="1"/>`;
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-matematik.svg", doc(W, H, C.bg, b));
})();

// 11 · Göbeklitepe — arkeolojik levha
(() => {
  const r = rng(111);
  const C = { ...PAPER, bg: "#ece2cd", bg2: "#ddd0b6" };
  let b = "";
  // ızgara
  for (let x = 120; x <= 900; x += 60) b += `<path d="M${x} 150V890" stroke="${C.line}" stroke-opacity=".09"/>`;
  for (let y = 150; y <= 890; y += 60) b += `<path d="M120 ${y}H900" stroke="${C.line}" stroke-opacity=".09"/>`;
  const cx = 510;
  const cy = 520;
  // duvar halkaları
  const ring = (rad, wob) => {
    const pts = [];
    for (let k = 0; k <= 120; k++) {
      const a = (k / 120) * TAU;
      const rr = rad + Math.sin(a * 3 + 1) * wob + (r() - 0.5) * 4;
      pts.push([cx + rr * Math.cos(a) * 1.08, cy + rr * Math.sin(a)]);
    }
    return P(pts) + "Z";
  };
  b += `<path d="${ring(300, 9)}" fill="${C.bg2}" stroke="${C.line}" stroke-width="2"/>`;
  b += `<path d="${ring(246, 7)}" fill="${C.bg}" stroke="${C.line}" stroke-width="2"/>`;
  // taş dokusu
  for (let i = 0; i < 260; i++) {
    const a = r() * TAU;
    const rad = 252 + r() * 44;
    const x = cx + rad * Math.cos(a) * 1.08;
    const y = cy + rad * Math.sin(a);
    b += `<rect x="${f(x - 6)}" y="${f(y - 3)}" width="${f(8 + r() * 8)}" height="${f(4 + r() * 4)}" fill="none" stroke="${C.line}" stroke-opacity=".35" stroke-width=".6" transform="rotate(${f((a * 180) / Math.PI + 90)} ${f(x)} ${f(y)})"/>`;
  }
  // çevre dikilitaşları
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + 0.12;
    const x = cx + 262 * Math.cos(a) * 1.08;
    const y = cy + 262 * Math.sin(a);
    b += `<rect x="${f(x - 26)}" y="${f(y - 9)}" width="52" height="18" fill="${C.bronze2}" stroke="${C.line}" stroke-width="1.3" transform="rotate(${f((a * 180) / Math.PI + 90)} ${f(x)} ${f(y)})"/>`;
  }
  // merkezi iki dikilitaş
  b += `<rect x="${cx - 60}" y="${cy - 52}" width="22" height="104" fill="${C.bronze}" stroke="${C.line}" stroke-width="1.6"/><rect x="${cx + 38}" y="${cy - 52}" width="22" height="104" fill="${C.bronze}" stroke="${C.line}" stroke-width="1.6"/>`;
  // kuzey oku ve ölçek
  b += `<path d="M860 210l-14 40h28z" fill="${C.line}"/><path d="M860 210v70" stroke="${C.line}" stroke-width="1.2"/>`;
  for (let i = 0; i < 5; i++) b += `<rect x="${150 + i * 40}" y="860" width="40" height="9" fill="${i % 2 ? C.bg : C.line}" stroke="${C.line}"/>`;
  // sağda: T biçimli dikilitaş önden
  const px = 1215;
  b += `<path d="M960 880H1490" stroke="${C.line}" stroke-width="1.4"/>`;
  for (let x = 965; x < 1490; x += 14) b += `<path d="M${x} 880l-10 14" stroke="${C.line}" stroke-opacity=".4"/>`;
  b += `<path d="M${px - 165} 170H${px + 165}V290H${px + 80}V880H${px - 80}V290H${px - 165}Z" fill="${C.bg2}" stroke="${C.line}" stroke-width="2.4"/>`;
  for (let y = 300; y < 870; y += 9) b += `<path d="M${px + 46} ${y}H${px + 78}" stroke="${C.line}" stroke-opacity=".22"/>`;
  for (let y = 180; y < 288; y += 9) b += `<path d="M${px + 110} ${y}H${px + 163}" stroke="${C.line}" stroke-opacity=".22"/>`;
  // kollar ve eller: dikilitaşın yan yüzlerinden inip önde birleşen kabartma
  for (const sgn of [-1, 1]) {
    b += `<path d="M${px + sgn * 70} 300V548Q${px + sgn * 70} 600 ${px + sgn * 14} 604" fill="none" stroke="${C.line}" stroke-width="6" stroke-linecap="round"/>`;
    b += `<path d="M${px + sgn * 58} 300V540Q${px + sgn * 58} 588 ${px + sgn * 14} 592" fill="none" stroke="${C.line}" stroke-opacity=".35" stroke-width="1.2"/>`;
    for (let k = 0; k < 5; k++) b += `<path d="M${px + sgn * (14 + k * 7)} 600v18" stroke="${C.line}" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  // kemer ve post
  b += `<rect x="${px - 80}" y="640" width="160" height="22" fill="${C.bronze2}" stroke="${C.line}" stroke-width="1.6"/>`;
  b += `<path d="M${px - 20} 662c-6 60 4 120 20 170c16-50 26-110 20-170z" fill="${C.bg}" stroke="${C.line}" stroke-width="1.6"/>`;
  for (let y = 680; y < 820; y += 12) b += `<path d="M${px - 14} ${y}q14 6 28 0" fill="none" stroke="${C.line}" stroke-opacity=".5"/>`;
  // boyun bölgesinde hilal ve disk, gövdede "H" biçimli simge
  b += `<circle cx="${px}" cy="226" r="11" fill="none" stroke="${C.line}" stroke-width="2"/><path d="M${px - 22} 244a24 24 0 0 0 44 0a20 20 0 0 1 -44 0z" fill="${C.line}"/>`;
  b += `<path d="M${px - 16} 330v34M${px + 16} 330v34M${px - 16} 347h32" stroke="${C.line}" stroke-width="3"/>`;
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-gobeklitepe.svg", doc(W, H, C.bg, b));
})();

// 12 · Yapay zekâ — katmanlı ağ
(() => {
  const r = rng(121);
  const C = NIGHT;
  const layers = [5, 9, 13, 13, 9, 4];
  const xs = layers.map((_, i) => 210 + i * 236);
  const nodes = layers.map((n, i) => {
    const spread = 180 + Math.sin((i / (layers.length - 1)) * Math.PI) * 220;
    return Array.from({ length: n }, (_, k) => [xs[i], 500 + (n === 1 ? 0 : (k / (n - 1) - 0.5) * 2 * spread)]);
  });
  let b = `<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
  for (let x = 60; x < W; x += 40) for (let y = 60; y < H; y += 40) b += `<circle cx="${x}" cy="${y}" r=".8" fill="${C.line}" fill-opacity=".12"/>`;
  for (let i = 0; i < nodes.length - 1; i++) {
    for (const a of nodes[i]) for (const c of nodes[i + 1]) {
      b += `<path d="M${f(a[0])} ${f(a[1])}L${f(c[0])} ${f(c[1])}" stroke="${C.line}" stroke-opacity="${f(0.05 + r() * 0.12)}" stroke-width=".7"/>`;
    }
  }
  const hot = new Set();
  for (let p = 0; p < 3; p++) {
    let idx = Math.floor(r() * layers[0]);
    let prev = nodes[0][idx];
    hot.add(`0-${idx}`);
    for (let i = 1; i < nodes.length; i++) {
      idx = Math.floor(r() * layers[i]);
      const cur = nodes[i][idx];
      hot.add(`${i}-${idx}`);
      b += `<path d="M${f(prev[0])} ${f(prev[1])}L${f(cur[0])} ${f(cur[1])}" stroke="${C.bronze}" stroke-opacity=".95" stroke-width="2.2"/>`;
      prev = cur;
    }
  }
  nodes.forEach((layer, i) =>
    layer.forEach(([x, y], k) => {
      const on = hot.has(`${i}-${k}`);
      b += `<circle cx="${f(x)}" cy="${f(y)}" r="${on ? 10 : 7}" fill="${on ? C.bronze : C.bg}" stroke="${on ? "#f6e2bb" : C.line}" stroke-opacity="${on ? 1 : 0.7}" stroke-width="1.3"/>`;
    }),
  );
  b += plateFrame(W, H, C.line, 0.28);
  const defs = `<radialGradient id="bg" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#1b2d58"/><stop offset="1" stop-color="${C.deep}"/></radialGradient>`;
  save(OUT_ART, "kapak-yapay-zeka.svg", doc(W, H, C.bg, b, defs, { grainOpacity: 0.15 }));
})();

// 13 · Algı — Kanizsa üçgeni
(() => {
  const C = PAPER;
  const cx = 740;
  const cy = 545;
  const R = 300;
  let b = "";
  for (let i = 1; i <= 10; i++) b += `<circle cx="240" cy="820" r="${i * 26}" fill="none" stroke="${C.line}" stroke-opacity=".12"/>`;
  const verts = [0, 1, 2].map((k) => {
    const a = -Math.PI / 2 + (k * TAU) / 3;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  });
  const inv = [0, 1, 2].map((k) => {
    const a = Math.PI / 2 + (k * TAU) / 3;
    return [cx + R * 0.92 * Math.cos(a), cy + R * 0.92 * Math.sin(a)];
  });
  // ters üçgenin köşe açıları (kısmen örtülü)
  for (let k = 0; k < 3; k++) {
    const v = inv[k];
    const n1 = inv[(k + 1) % 3];
    const n2 = inv[(k + 2) % 3];
    const seg = (p, q) => [p[0] + (q[0] - p[0]) * 0.3, p[1] + (q[1] - p[1]) * 0.3];
    b += `<path d="${P([seg(v, n1), v, seg(v, n2)])}" fill="none" stroke="${C.line}" stroke-width="7"/>`;
  }
  // pakmanlar
  for (const [x, y] of verts) {
    const toC = Math.atan2(cy - y, cx - x);
    const rad = 105;
    const a1 = toC - Math.PI / 6;
    const a2 = toC + Math.PI / 6;
    b += `<path d="M${f(x)} ${f(y)}L${f(x + rad * Math.cos(a2))} ${f(y + rad * Math.sin(a2))}A${rad} ${rad} 0 1 1 ${f(x + rad * Math.cos(a1))} ${f(y + rad * Math.sin(a1))}Z" fill="${C.navy}"/>`;
  }
  // Necker küpü
  const nx = 1270;
  const ny = 240;
  const s = 140;
  const o = 62;
  b += `<path d="M${nx} ${ny}h${s}v${s}h${-s}zM${nx + o} ${ny - o}h${s}v${s}h${-s}zM${nx} ${ny}l${o} ${-o}M${nx + s} ${ny}l${o} ${-o}M${nx + s} ${ny + s}l${o} ${-o}M${nx} ${ny + s}l${o} ${-o}" fill="none" stroke="${C.line}" stroke-width="1.8"/>`;
  b += star8(cx, cy, 7, C.bronze);
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-algi.svg", doc(W, H, C.bg, b));
})();

// 14 · Nietzsche — iki zirve arasında ip
(() => {
  const r = rng(141);
  const C = PAPER;
  let b = "";
  // güneş
  b += `<circle cx="800" cy="210" r="74" fill="${C.bronze2}" fill-opacity=".85"/>`;
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU;
    const l = i % 2 ? 40 : 70;
    b += `<path d="M${f(800 + 90 * Math.cos(a))} ${f(210 + 90 * Math.sin(a))}L${f(800 + (90 + l) * Math.cos(a))} ${f(210 + (90 + l) * Math.sin(a))}" stroke="${C.bronze}" stroke-opacity=".7" stroke-width="1"/>`;
  }
  const mountain = (apexX, apexY, baseL, baseR, seed) => {
    const rr = rng(seed);
    const pts = [[baseL, H]];
    for (let x = baseL; x <= apexX; x += 22) {
      const t = (x - baseL) / (apexX - baseL);
      pts.push([x, H - t * (H - apexY) + (rr() - 0.5) * 26 * (1 - t)]);
    }
    for (let x = apexX; x <= baseR; x += 22) {
      const t = (baseR - x) / (baseR - apexX);
      pts.push([x, H - t * (H - apexY) + (rr() - 0.5) * 26 * (1 - t)]);
    }
    pts.push([baseR, H]);
    return P(pts) + "Z";
  };
  const left = mountain(330, 330, -120, 700, 3);
  const right = mountain(1270, 290, 860, 1720, 4);
  b += `<clipPath id="ml"><path d="${left}"/></clipPath><clipPath id="mr"><path d="${right}"/></clipPath>`;
  let hatch = "";
  for (let k = -40; k < 80; k++) hatch += `<path d="M${k * 22} 0l600 1000" stroke="${C.line}" stroke-opacity=".38" stroke-width=".8"/>`;
  b += `<path d="${left}" fill="${C.bg2}"/><g clip-path="url(#ml)">${hatch}</g><path d="${left}" fill="none" stroke="${C.line}" stroke-width="2"/>`;
  let hatch2 = "";
  for (let k = -40; k < 100; k++) hatch2 += `<path d="M${k * 20} 0l-500 1000" stroke="${C.line}" stroke-opacity=".34" stroke-width=".8"/>`;
  b += `<path d="${right}" fill="${C.bg2}"/><g clip-path="url(#mr)">${hatch2}</g><path d="${right}" fill="none" stroke="${C.line}" stroke-width="2"/>`;
  // uçurum
  for (let i = 0; i < 26; i++) b += `<path d="M${640 + i * 9} ${1000 - i * 4}L${700 + i * 9} 1000" stroke="${C.line}" stroke-opacity=".15"/>`;
  // ip (katener)
  const x1 = 352;
  const y1 = 350;
  const x2 = 1250;
  const y2 = 312;
  const rope = [];
  for (let k = 0; k <= 60; k++) {
    const t = k / 60;
    rope.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 64]);
  }
  b += `<path d="${P(rope)}" fill="none" stroke="${C.line}" stroke-width="2"/>`;
  // ip cambazı
  const [wx, wy] = rope[30];
  b += `<g stroke="${C.line}" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M${f(wx)} ${f(wy)}l-8 -30M${f(wx)} ${f(wy)}l8 -30M${f(wx)} ${f(wy - 30)}v-34"/><path d="M${f(wx - 120)} ${f(wy - 46)}L${f(wx + 120)} ${f(wy - 62)}" stroke-width="2"/></g><circle cx="${f(wx)}" cy="${f(wy - 72)}" r="8" fill="${C.line}"/>`;
  // kuşlar
  for (let i = 0; i < 5; i++) {
    const bx = 520 + r() * 560;
    const by = 380 + r() * 200;
    b += `<path d="M${f(bx)} ${f(by)}q8-8 16 0q8-8 16 0" fill="none" stroke="${C.line}" stroke-width="1.3"/>`;
  }
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-nietzsche.svg", doc(W, H, C.bg, b));
})();

// 15 · Uygarlıklar — silüetler ve yükseliş/düşüş eğrisi
(() => {
  const C = NIGHT;
  const gy = 735;
  let b = `<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
  // ay evreleri
  for (let i = 0; i < 9; i++) {
    const x = 240 + i * 140;
    const ph = (i / 8) * 2 - 1;
    b += `<circle cx="${x}" cy="130" r="22" fill="${C.deep}" stroke="${C.line}" stroke-opacity=".5"/>`;
    b += `<path d="M${x} 108A22 22 0 0 1 ${x} 152A${f(Math.abs(ph) * 22)} 22 0 0 ${ph > 0 ? 0 : 1} ${x} 108Z" fill="${C.line}" fill-opacity=".75"/>`;
  }
  // yükseliş ve düşüş eğrisi
  const curve = [];
  for (let x = 80; x <= 1520; x += 10) curve.push([x, 420 - Math.sin(((x - 80) / 1440) * TAU * 1.5 - 0.6) * 130]);
  b += `<path d="${P(curve)}" fill="none" stroke="${C.bronze}" stroke-width="2.6"/>`;
  b += `<path d="${P(curve.map(([x, y]) => [x, y + 16]))}" fill="none" stroke="${C.bronze}" stroke-opacity=".3" stroke-width="1"/>`;
  const sil = C.deep;
  const st = `stroke="${C.line}" stroke-opacity=".55" stroke-width="1.2"`;
  // zigurat
  b += `<path d="M120 ${gy}h260v-40h-30v-40h-40v-40h-50v-30h-30v30h-40v40h-40v40h-30z" fill="${sil}" ${st}/>`;
  // piramit
  b += `<path d="M380 ${gy}L520 ${gy - 210}L660 ${gy}Z" fill="${sil}" ${st}/>`;
  // tapınak
  b += `<path d="M680 ${gy}h260v-16h-260zM690 ${gy - 16}h240v-12h-240zM700 ${gy - 140}h220l-110 -60z" fill="${sil}" ${st}/>`;
  for (let i = 0; i < 7; i++) b += `<rect x="${708 + i * 31}" y="${gy - 140}" width="14" height="112" fill="${sil}" ${st}/>`;
  b += `<rect x="700" y="${gy - 150}" width="220" height="12" fill="${sil}" ${st}/>`;
  // kemerler (su kemeri)
  let aq = `M960 ${gy}V${gy - 150}H1140V${gy}`;
  for (let i = 0; i < 4; i++) aq += `M${972 + i * 42} ${gy}V${gy - 70}a15 15 0 0 1 30 0V${gy}`;
  b += `<path d="${aq}" fill="${sil}" ${st}/>`;
  // kubbe ve kuleler
  b += `<path d="M1160 ${gy}V${gy - 110}h160V${gy}z" fill="${sil}" ${st}/><path d="M1180 ${gy - 110}a60 60 0 0 1 120 0z" fill="${sil}" ${st}/><path d="M1234 ${gy - 170}v-20" stroke="${C.line}" stroke-opacity=".55"/>`;
  b += `<path d="M1145 ${gy}V${gy - 230}l7 -22l7 22V${gy}zM1328 ${gy}V${gy - 230}l7 -22l7 22V${gy}z" fill="${sil}" ${st}/>`;
  // kule
  b += `<path d="M1380 ${gy}V${gy - 300}h70V${gy}zM1410 ${gy - 300}v-60" fill="${sil}" ${st}/>`;
  for (let y = gy - 290; y < gy - 10; y += 18) b += `<path d="M1388 ${y}h54" stroke="${C.line}" stroke-opacity=".25"/>`;
  // zemin
  b += `<rect x="0" y="${gy}" width="${W}" height="${H - gy}" fill="${C.deep}"/><path d="M0 ${gy}H${W}" stroke="${C.line}" stroke-opacity=".6"/>`;
  // kırık sütunlar
  b += `<path d="M150 900V820l14 -10l10 12l8 -8V900zM1420 905V790l12 8l10 -14l10 10V905z" fill="${C.bg2}" ${st}/>`;
  b += plateFrame(W, H, C.line, 0.28);
  const defs = `<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1a37"/><stop offset=".7" stop-color="#1c2f5b"/><stop offset="1" stop-color="${C.deep}"/></linearGradient>`;
  save(OUT_ART, "kapak-uygarliklar.svg", doc(W, H, C.bg, b, defs, { grainOpacity: 0.16 }));
})();

// 16 · DNA — çift sarmal
(() => {
  const C = NIGHT;
  const cy = 500;
  const A = 190;
  const k = TAU / 560;
  let b = `<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
  // kırınım deseni
  for (let i = 1; i < 9; i++) b += `<ellipse cx="800" cy="500" rx="${i * 60}" ry="${i * 48}" fill="none" stroke="${C.line}" stroke-opacity="${f(0.07 - i * 0.005)}"/>`;
  for (let i = 1; i <= 12; i++) {
    for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const d = i * 30;
      b += `<rect x="${f(800 + sx * d * 0.75 - 6)}" y="${f(500 + sy * d - 2)}" width="12" height="4" fill="${C.line}" fill-opacity="${f(0.22 - i * 0.012)}"/>`;
    }
  }
  const strand = (phase) => {
    const pts = [];
    for (let x = 100; x <= 1500; x += 6) pts.push([x, cy + A * Math.sin(k * x + phase), Math.cos(k * x + phase)]);
    return pts;
  };
  const s1 = strand(0);
  const s2 = strand(Math.PI * 0.72);
  const draw = (pts, front, color) => {
    let out = "";
    for (let i = 1; i < pts.length; i++) {
      const isFront = pts[i][2] > 0;
      if (isFront !== front) continue;
      out += `<path d="M${f(pts[i - 1][0])} ${f(pts[i - 1][1])}L${f(pts[i][0])} ${f(pts[i][1])}" stroke="${color}" stroke-opacity="${front ? 0.95 : 0.42}" stroke-width="${front ? 7 : 4}" stroke-linecap="round"/>`;
    }
    return out;
  };
  b += draw(s1, false, C.soft) + draw(s2, false, C.bronze2);
  for (let i = 0; i < s1.length; i += 5) {
    const [x, y1, z1] = s1[i];
    const y2 = s2[i][1];
    const depth = (z1 + s2[i][2]) / 2;
    b += `<path d="M${f(x)} ${f(y1)}L${f(x)} ${f(y2)}" stroke="${i % 10 === 0 ? C.bronze : C.line}" stroke-opacity="${f(0.25 + (depth + 1) * 0.3)}" stroke-width="2.4"/>`;
  }
  b += draw(s1, true, C.line) + draw(s2, true, C.bronze);
  b += plateFrame(W, H, C.line, 0.28);
  const defs = `<radialGradient id="bg" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#1a2c56"/><stop offset="1" stop-color="${C.deep}"/></radialGradient>`;
  save(OUT_ART, "kapak-dna.svg", doc(W, H, C.bg, b, defs, { grainOpacity: 0.15 }));
})();

// 17 · Perspektif — tek kaçış noktası
function perspectiveScene(C, opts = {}) {
  const hz = opts.horizon ?? 430;
  const vx = 800;
  const near = 1000;
  let b = "";
  const depthY = (d) => hz + (near - hz) / d;
  const xAt = (x0, y) => vx + (x0 - vx) * ((y - hz) / (near - hz));
  // dama zemin
  for (let d = 1; d < 14; d++) {
    const ya = depthY(d);
    const yb = depthY(d + 1);
    for (let j = -6; j < 6; j++) {
      const xa = vx + j * 200;
      const xb = vx + (j + 1) * 200;
      if ((d + j) % 2 === 0) {
        b += `<path d="${P([[xAt(xa, ya), ya], [xAt(xb, ya), ya], [xAt(xb, yb), yb], [xAt(xa, yb), yb]])}Z" fill="${C.navy ?? C.line}" fill-opacity="${opts.floorOpacity ?? 0.82}"/>`;
      }
    }
  }
  for (let j = -6; j <= 6; j++) b += `<path d="M${vx + j * 200} ${near}L${vx} ${hz}" stroke="${C.line}" stroke-opacity=".5" stroke-width=".8"/>`;
  // revaklar
  for (const side of [-1, 1]) {
    let prev = null;
    for (let d = 1.15; d < 9; d *= 1.32) {
      const yBase = depthY(d);
      const x = xAt(vx + side * 760, yBase);
      const h = (yBase - hz) * 1.85;
      const w = Math.max(3, 22 / d);
      b += `<rect x="${f(x - w / 2)}" y="${f(yBase - h)}" width="${f(w)}" height="${f(h)}" fill="${C.bg2}" stroke="${C.line}" stroke-width="1"/>`;
      if (prev) b += `<path d="M${f(prev.x)} ${f(prev.top)}Q${f((prev.x + x) / 2)} ${f(Math.min(prev.top, yBase - h) - (prev.top - (yBase - h)) * 0.2 - 40 / d)} ${f(x)} ${f(yBase - h)}" fill="none" stroke="${C.line}" stroke-width="1.2"/>`;
      prev = { x, top: yBase - h };
    }
  }
  b += `<path d="M0 ${hz}H${W}" stroke="${C.line}" stroke-opacity=".6" stroke-dasharray="8 6"/>`;
  b += `<rect x="${vx - 34}" y="${hz - 90}" width="68" height="90" fill="${C.bg}" stroke="${C.line}" stroke-width="1.2"/>`;
  for (const [x, y] of [[0, 0], [W, 0], [0, H], [W, H]]) b += `<path d="M${x} ${y}L${vx} ${hz}" stroke="${C.bronze}" stroke-opacity=".35" stroke-dasharray="3 7"/>`;
  b += `<circle cx="${vx}" cy="${hz}" r="16" fill="none" stroke="${C.bronze}" stroke-width="1.6"/><circle cx="${vx}" cy="${hz}" r="6" fill="${C.bronze}"/>`;
  return b;
}
(() => {
  const C = PAPER;
  let b = perspectiveScene(C);
  b += plateFrame(W, H, C.line);
  save(OUT_ART, "kapak-perspektif.svg", doc(W, H, C.bg, b));
})();

// 18 · İbnü'l-Heysem — karanlık oda
function cameraObscura(C, night) {
  // Geometri tutarlı: oda derinliği = mumun deliğe uzaklığı → görüntü 1:1 ölçekte ve ters.
  const hx = 760;
  const hy = 500;
  const wallX = 1330;
  const top = 230;
  const bottom = 770;
  const cx = 190;
  const bodyTop = 470;
  const base = 720;
  const tip = 380;
  const sc = (wallX - hx) / (hx - cx);
  const img = (y) => hy + (hy - y) * sc;
  let b = "";
  b += `<rect x="${hx}" y="${top}" width="${wallX - hx}" height="${bottom - top}" fill="${night ? "#081022" : C.bg2}" stroke="${C.line}" stroke-width="2.4"/>`;
  b += `<rect x="${hx - 14}" y="${top}" width="14" height="${hy - 5 - top}" fill="${C.line}"/><rect x="${hx - 14}" y="${hy + 5}" width="14" height="${bottom - hy - 5}" fill="${C.line}"/>`;
  b += `<rect x="${wallX - 4}" y="${top}" width="8" height="${bottom - top}" fill="${C.line}" fill-opacity=".85"/>`;
  // mum
  b += `<circle cx="${cx}" cy="${tip + 40}" r="210" fill="url(#candle)"/>`;
  b += `<rect x="${cx - 24}" y="${bodyTop}" width="48" height="${base - bodyTop}" fill="${night ? C.line : "#fbf8f1"}" fill-opacity="${night ? 0.92 : 1}" stroke="${C.line}" stroke-width="1.4"/>`;
  b += `<path d="M${cx} ${bodyTop - 4}c-24 -24 -18 -62 0 -${bodyTop - 4 - tip}c18 ${bodyTop - 4 - tip - 40} 24 ${bodyTop - 4 - tip - 4} 0 ${bodyTop - 4 - tip}z" fill="${C.bronze}"/>`;
  b += `<path d="M${cx} ${bodyTop - 8}c-10 -14 -8 -36 0 -54c8 18 10 40 0 54z" fill="#fff1d6"/>`;
  // ışınlar: mumun noktalarından delikten geçip arka duvara
  for (const y of [tip, bodyTop - 30, bodyTop, (bodyTop + base) / 2, base]) {
    const strong = y < bodyTop;
    b += `<path d="M${cx + 6} ${f(y)}L${hx} ${hy}L${wallX - 6} ${f(img(y))}" fill="none" stroke="${C.bronze}" stroke-opacity="${strong ? 0.9 : 0.45}" stroke-width="${strong ? 1.8 : 1.1}"/>`;
  }
  // arka duvarda ters görüntü
  const iw = 16;
  b += `<rect x="${wallX - 8 - iw}" y="${f(img(base))}" width="${iw}" height="${f(img(bodyTop) - img(base))}" fill="${C.line}" fill-opacity=".45"/>`;
  const fy0 = img(bodyTop - 4);
  const fy1 = img(tip);
  b += `<path d="M${wallX - 8 - iw / 2} ${f(fy0)}c-${f(iw * 0.7)} ${f((fy1 - fy0) * 0.35)} -${f(iw * 0.4)} ${f((fy1 - fy0) * 0.8)} 0 ${f(fy1 - fy0)}c${f(iw * 0.4)} -${f((fy1 - fy0) * 0.2)} ${f(iw * 0.7)} -${f((fy1 - fy0) * 0.65)} 0 -${f(fy1 - fy0)}z" fill="${C.bronze}" fill-opacity=".9"/>`;
  b += `<circle cx="${hx - 7}" cy="${hy}" r="4" fill="${C.bronze}"/>`;
  // gözlemci
  b += `<circle cx="${(hx + wallX) / 2 - 40}" cy="${bottom - 120}" r="26" fill="none" stroke="${C.line}" stroke-opacity=".55" stroke-width="1.6"/><path d="M${(hx + wallX) / 2 - 86} ${bottom}c4-56 20-80 46-80s42 24 46 80" fill="none" stroke="${C.line}" stroke-opacity=".55" stroke-width="1.6"/>`;
  return b;
}
(() => {
  const C = NIGHT;
  let b = `<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
  b += stars(rng(181), 90, W, 180, C.line, {});
  b += cameraObscura(C, true);
  b += plateFrame(W, H, C.line, 0.28);
  const defs = `<linearGradient id="bg" x1="0" x2="1"><stop offset="0" stop-color="#16264a"/><stop offset="1" stop-color="${C.deep}"/></linearGradient><radialGradient id="candle"><stop offset="0" stop-color="${C.bronze}" stop-opacity=".5"/><stop offset="1" stop-color="${C.bronze}" stop-opacity="0"/></radialGradient>`;
  save(OUT_ART, "kapak-ibnul-heysem.svg", doc(W, H, C.bg, b, defs, { grainOpacity: 0.15 }));
})();

/* ═════════════════════ KATEGORİ LEVHALARI (1600×640) ═════════════════════ */
const CW = 1600;
const CH = 640;

function catDoc(name, night, body, defs = "") {
  const C = night ? NIGHT : PAPER;
  save(OUT_ART, `kategori-${name}.svg`, doc(CW, CH, C.bg, body + plateFrame(CW, CH, C.line, night ? 0.26 : 0.3), defs, { grainOpacity: night ? 0.14 : 0.2 }));
}

// Bilim — atom yörüngeleri
(() => {
  const C = NIGHT;
  let b = stars(rng(1), 160, CW, CH, C.line, {});
  for (const [cx, sc] of [[1120, 1], [380, 0.5]]) {
    for (const rot of [0, 60, 120]) b += `<ellipse cx="${cx}" cy="320" rx="${260 * sc}" ry="${80 * sc}" fill="none" stroke="${C.line}" stroke-opacity=".75" stroke-width="1.4" transform="rotate(${rot} ${cx} 320)"/>`;
    b += `<circle cx="${cx}" cy="320" r="${20 * sc}" fill="${C.bronze}"/>`;
    for (const rot of [0, 60, 120]) {
      const a = ((rot + 30) * Math.PI) / 180;
      b += `<circle cx="${f(cx + 260 * sc * Math.cos(a) * Math.cos((rot * Math.PI) / 180))}" cy="${f(320 + 260 * sc * Math.cos(a) * Math.sin((rot * Math.PI) / 180))}" r="${6 * sc + 2}" fill="${C.line}"/>`;
    }
  }
  catDoc("bilim", true, b);
})();

// Felsefe — beş Platon katısı
(() => {
  const C = PAPER;
  const proj = (p, cx, cy, s) => [cx + (p[0] - p[2] * 0.42) * s, cy + (p[1] - p[2] * 0.26) * s];
  const solid = (verts, edges, cx, cy, s) =>
    edges.map(([i, j]) => { const a = proj(verts[i], cx, cy, s); const c = proj(verts[j], cx, cy, s); return `<path d="M${f(a[0])} ${f(a[1])}L${f(c[0])} ${f(c[1])}" stroke="${C.line}" stroke-width="1.5"/>`; }).join("");
  const cube = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
  const cubeE = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  const tet = [[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]];
  const tetE = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
  const oct = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
  const octE = [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[2,5],[3,4],[3,5]];
  const ph = (1 + Math.sqrt(5)) / 2;
  const ico = [[0,1,ph],[0,-1,ph],[0,1,-ph],[0,-1,-ph],[1,ph,0],[-1,ph,0],[1,-ph,0],[-1,-ph,0],[ph,0,1],[-ph,0,1],[ph,0,-1],[-ph,0,-1]];
  const icoE = [];
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) { const d = Math.hypot(ico[i][0]-ico[j][0], ico[i][1]-ico[j][1], ico[i][2]-ico[j][2]); if (Math.abs(d - 2) < 0.01) icoE.push([i, j]); }
  const dod = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) dod.push([x, y, z]);
  for (const a of [-1, 1]) for (const c of [-1, 1]) { dod.push([0, a / ph, c * ph]); dod.push([a / ph, c * ph, 0]); dod.push([c * ph, 0, a / ph]); }
  const dodE = [];
  for (let i = 0; i < dod.length; i++) for (let j = i + 1; j < dod.length; j++) { const d = Math.hypot(dod[i][0]-dod[j][0], dod[i][1]-dod[j][1], dod[i][2]-dod[j][2]); if (Math.abs(d - 2 / ph) < 0.01) dodE.push([i, j]); }
  let b = `<path d="M90 500H1510" stroke="${C.line}" stroke-opacity=".4"/>`;
  b += solid(tet, tetE, 240, 330, 78) + solid(cube, cubeE, 520, 330, 74) + solid(oct, octE, 800, 330, 112) + solid(dod, dodE, 1080, 330, 70) + solid(ico, icoE, 1360, 330, 66);
  b += star8(800, 560, 8, C.bronze);
  catDoc("felsefe", false, b);
})();

// Tarih — kum saati ve katmanlar
(() => {
  const C = PAPER;
  let b = "";
  for (let i = 0; i < 9; i++) b += `<path d="M0 ${360 + i * 30}C400 ${340 + i * 30} 1200 ${390 + i * 28} 1600 ${350 + i * 30}" fill="none" stroke="${C.line}" stroke-opacity="${f(0.12 + i * 0.03)}"/>`;
  const hx = 800;
  b += `<path d="M${hx - 120} 90H${hx + 120}M${hx - 120} 550H${hx + 120}" stroke="${C.line}" stroke-width="6"/>`;
  b += `<path d="M${hx - 100} 100C${hx - 100} 230 ${hx - 16} 290 ${hx - 10} 320C${hx - 16} 350 ${hx - 100} 410 ${hx - 100} 540H${hx + 100}C${hx + 100} 410 ${hx + 16} 350 ${hx + 10} 320C${hx + 16} 290 ${hx + 100} 230 ${hx + 100} 100Z" fill="${C.bg}" stroke="${C.line}" stroke-width="2"/>`;
  b += `<path d="M${hx - 74} 160C${hx - 60} 230 ${hx - 12} 290 ${hx} 318C${hx + 12} 290 ${hx + 60} 230 ${hx + 74} 160Z" fill="${C.bronze2}"/><path d="M${hx} 318V480" stroke="${C.bronze}" stroke-width="2"/><path d="M${hx - 92} 540C${hx - 60} 470 ${hx + 60} 470 ${hx + 92} 540Z" fill="${C.bronze2}"/>`;
  catDoc("tarih", false, b);
})();

// Astronomi — yıldız haritası
(() => {
  const C = NIGHT;
  const r = rng(4);
  let b = stars(r, 240, CW, CH, C.line, { bronze: C.bronze });
  const cx = 1080;
  const cy = 320;
  for (let i = 1; i <= 4; i++) b += `<circle cx="${cx}" cy="${cy}" r="${i * 70}" fill="none" stroke="${C.line}" stroke-opacity=".25"/>`;
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; b += `<path d="M${cx} ${cy}L${f(cx + 280 * Math.cos(a))} ${f(cy + 280 * Math.sin(a))}" stroke="${C.line}" stroke-opacity=".18"/>`; }
  const cons = [[880, 180], [960, 230], [1050, 210], [1130, 280], [1220, 260], [1290, 330], [1200, 420]];
  b += `<path d="${P(cons)}" fill="none" stroke="${C.bronze}" stroke-width="1.4"/>`;
  for (const [x, y] of cons) b += star8(x, y, 7, C.line);
  b += `<path d="${P([[300, 420], [360, 360], [450, 380], [500, 300], [430, 240]])}" fill="none" stroke="${C.line}" stroke-opacity=".6"/>`;
  catDoc("astronomi", true, b);
})();

// Teknoloji — devre izleri
(() => {
  const C = NIGHT;
  const r = rng(5);
  let b = "";
  for (let i = 0; i < 46; i++) {
    let x = 80 + Math.floor(r() * 36) * 40;
    let y = 80 + Math.floor(r() * 12) * 40;
    const pts = [[x, y]];
    for (let s = 0; s < 5; s++) {
      if (r() < 0.5) x += (r() < 0.5 ? -1 : 1) * 40 * (1 + Math.floor(r() * 4));
      else y += (r() < 0.5 ? -1 : 1) * 40 * (1 + Math.floor(r() * 3));
      x = Math.max(60, Math.min(CW - 60, x));
      y = Math.max(60, Math.min(CH - 60, y));
      pts.push([x, y]);
    }
    const hot = r() < 0.18;
    b += `<path d="${P(pts)}" fill="none" stroke="${hot ? C.bronze : C.line}" stroke-opacity="${hot ? 0.9 : 0.35}" stroke-width="${hot ? 2 : 1.2}"/>`;
    b += `<circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="4" fill="${C.bg}" stroke="${C.line}" stroke-opacity=".7"/><circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="5" fill="${hot ? C.bronze : C.line}" fill-opacity=".8"/>`;
  }
  b += `<rect x="700" y="230" width="200" height="180" fill="${C.deep}" stroke="${C.line}" stroke-width="1.6"/><rect x="740" y="270" width="120" height="100" fill="none" stroke="${C.bronze}"/>`;
  catDoc("teknoloji", true, b);
})();

// Psikoloji — simetrik mürekkep lekesi
(() => {
  const C = PAPER;
  const r = rng(6);
  let half = "";
  for (let i = 0; i < 38; i++) {
    const x = 800 - 30 - Math.pow(r(), 1.4) * 330;
    const y = 320 + (r() - 0.5) * 380 * (1 - (800 - x) / 600);
    const rx = 14 + r() * 70;
    const ry = 10 + r() * 46;
    half += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})"/>`;
  }
  const b = `<g fill="${PAPER.navy}" fill-opacity=".9">${half}<g transform="translate(1600 0) scale(-1 1)">${half}</g></g><path d="M800 70V570" stroke="${C.line}" stroke-opacity=".2" stroke-dasharray="4 6"/>`;
  catDoc("psikoloji", false, b);
})();

// Sosyoloji — ağ
(() => {
  const C = PAPER;
  const r = rng(7);
  const pts = Array.from({ length: 64 }, () => [100 + r() * 1400, 90 + r() * 460]);
  let b = "";
  for (let i = 0; i < pts.length; i++) {
    const near = pts.map((p, j) => [j, Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])]).sort((a, c) => a[1] - c[1]).slice(1, 4);
    for (const [j] of near) b += `<path d="M${f(pts[i][0])} ${f(pts[i][1])}L${f(pts[j][0])} ${f(pts[j][1])}" stroke="${C.line}" stroke-opacity=".35"/>`;
  }
  pts.forEach(([x, y], i) => (b += `<circle cx="${f(x)}" cy="${f(y)}" r="${i % 7 === 0 ? 10 : 5}" fill="${i % 7 === 0 ? C.bronze : C.bg}" stroke="${C.line}" stroke-width="1.3"/>`));
  catDoc("sosyoloji", false, b);
})();

// Arkeoloji — stratigrafi
(() => {
  const C = PAPER;
  const r = rng(8);
  let b = "";
  const tones = ["#e2d6be", "#d8c9ab", "#cdbb98", "#c3ae88", "#b8a079"];
  for (let i = 0; i < 5; i++) {
    const y0 = 110 + i * 96;
    const pts = [[0, CH]];
    for (let x = 0; x <= CW; x += 40) pts.push([x, y0 + Math.sin(x / 210 + i) * 14 + (r() - 0.5) * 6]);
    pts.push([CW, CH]);
    b += `<path d="${P(pts)}Z" fill="${tones[i]}" stroke="${C.line}" stroke-opacity=".55"/>`;
  }
  for (let i = 0; i < 140; i++) b += `<ellipse cx="${f(r() * CW)}" cy="${f(140 + r() * 470)}" rx="${f(2 + r() * 7)}" ry="${f(2 + r() * 4)}" fill="${C.line}" fill-opacity="${f(0.15 + r() * 0.3)}"/>`;
  b += `<path d="M420 330c-30 0-40 30-34 52c4 16 18 26 34 26s30-10 34-26c6-22-4-52-34-52z" fill="${C.bg}" stroke="${C.line}" stroke-width="1.6"/><path d="M1080 420l90-18l14 22l-92 20z" fill="${C.bronze2}" stroke="${C.line}"/>`;
  b += `<path d="M1300 110v380" stroke="${C.line}" stroke-width="1.2"/>`;
  for (let i = 0; i < 8; i++) b += `<rect x="1294" y="${110 + i * 47}" width="12" height="47" fill="${i % 2 ? C.bg : C.line}"/>`;
  catDoc("arkeoloji", false, b);
})();

// Biyoloji — radyolarya
(() => {
  const C = NIGHT;
  const cx = 800;
  const cy = 320;
  let b = stars(rng(9), 110, CW, CH, C.line, {});
  for (let k = 0; k < 5; k++) b += `<circle cx="${cx}" cy="${cy}" r="${60 + k * 48}" fill="none" stroke="${C.line}" stroke-opacity="${f(0.7 - k * 0.1)}" stroke-width="${f(1.6 - k * 0.2)}"/>`;
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * TAU;
    b += `<path d="M${f(cx + 60 * Math.cos(a))} ${f(cy + 60 * Math.sin(a))}L${f(cx + (i % 3 ? 252 : 290) * Math.cos(a))} ${f(cy + (i % 3 ? 252 : 290) * Math.sin(a))}" stroke="${i % 3 ? C.line : C.bronze}" stroke-opacity=".7" stroke-width="${i % 3 ? 1 : 1.8}"/>`;
  }
  for (let ring = 1; ring < 5; ring++) for (let i = 0; i < 36; i++) {
    const a = ((i + 0.5) / 36) * TAU;
    const rr = 60 + ring * 48 - 24;
    b += `<circle cx="${f(cx + rr * Math.cos(a))}" cy="${f(cy + rr * Math.sin(a))}" r="${f(2 + ring * 0.6)}" fill="none" stroke="${C.line}" stroke-opacity=".5"/>`;
  }
  b += `<circle cx="${cx}" cy="${cy}" r="22" fill="${C.bronze}"/>`;
  catDoc("biyoloji", true, b);
})();

// Fizik — dipol alan çizgileri
(() => {
  const C = NIGHT;
  const p1 = [600, 320];
  const p2 = [1000, 320];
  let b = "";
  for (let i = 0; i < 24; i++) {
    const a0 = (i / 24) * TAU;
    let x = p1[0] + 12 * Math.cos(a0);
    let y = p1[1] + 12 * Math.sin(a0);
    const pts = [[x, y]];
    for (let s = 0; s < 900; s++) {
      const d1 = Math.hypot(x - p1[0], y - p1[1]);
      const d2 = Math.hypot(x - p2[0], y - p2[1]);
      const ex = (x - p1[0]) / d1 ** 3 - (x - p2[0]) / d2 ** 3;
      const ey = (y - p1[1]) / d1 ** 3 - (y - p2[1]) / d2 ** 3;
      const m = Math.hypot(ex, ey);
      x += (ex / m) * 4;
      y += (ey / m) * 4;
      pts.push([x, y]);
      if (d2 < 12 || x < 30 || x > CW - 30 || y < 30 || y > CH - 30) break;
    }
    b += `<path d="${P(pts)}" fill="none" stroke="${C.line}" stroke-opacity=".55" stroke-width="1.1"/>`;
  }
  b += `<circle cx="${p1[0]}" cy="${p1[1]}" r="16" fill="${C.bronze}"/><circle cx="${p2[0]}" cy="${p2[1]}" r="16" fill="${C.bg}" stroke="${C.line}" stroke-width="2"/><path d="M${p1[0] - 7} ${p1[1]}h14M${p1[0]} ${p1[1] - 7}v14M${p2[0] - 7} ${p2[1]}h14" stroke="${C.deep}" stroke-width="2.4"/>`;
  b += `<path d="M${p2[0] - 7} ${p2[1]}h14" stroke="${C.line}" stroke-width="2.4"/>`;
  catDoc("fizik", true, b);
})();

// Matematik — çember üzerinde çarpım tablosu (kardiyoit)
(() => {
  const C = PAPER;
  const cx = 800;
  const cy = 320;
  const R = 250;
  const N = 200;
  let b = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.line}" stroke-width="1.4"/>`;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU + Math.PI;
    const c = ((i * 2) % N) / N * TAU + Math.PI;
    b += `<path d="M${f(cx + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}L${f(cx + R * Math.cos(c))} ${f(cy + R * Math.sin(c))}" stroke="${i % 10 === 0 ? C.bronze : C.line}" stroke-opacity="${i % 10 === 0 ? 0.8 : 0.3}" stroke-width=".8"/>`;
  }
  b += `<circle cx="330" cy="320" r="120" fill="none" stroke="${C.line}" stroke-opacity=".3"/><circle cx="1270" cy="320" r="120" fill="none" stroke="${C.line}" stroke-opacity=".3"/>`;
  catDoc("matematik", false, b);
})();

// Sanat ve kültür — sekiz köşeli yıldız örüntüsü
(() => {
  const C = PAPER;
  let b = "";
  const s = 120;
  for (let y = -s; y < CH + s; y += s) {
    for (let x = -s; x < CW + s; x += s) {
      const cx = x + s / 2;
      const cy = y + s / 2;
      const pts = [];
      for (let k = 0; k < 16; k++) {
        const a = ((k * 22.5 - 90) * Math.PI) / 180;
        const rr = k % 2 === 0 ? s * 0.5 : s * 0.36;
        pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
      }
      const mid = Math.abs(cx - 800) < 70 && Math.abs(cy - 320) < 70;
      b += `<path d="${P(pts)}Z" fill="${mid ? C.bronze2 : "none"}" stroke="${C.line}" stroke-opacity=".7" stroke-width="1.2"/>`;
      b += `<rect x="${f(cx - s * 0.16)}" y="${f(cy - s * 0.16)}" width="${f(s * 0.32)}" height="${f(s * 0.32)}" fill="none" stroke="${C.bronze}" stroke-opacity=".6" transform="rotate(45 ${f(cx)} ${f(cy)})"/>`;
    }
  }
  catDoc("sanat-ve-kultur", false, b);
})();

/* ═════════════════════ MAKALE İÇİ ŞEKİLLER ═════════════════════ */

(() => {
  const w = 1200;
  const h = 340;
  const body = `<rect width="${w}" height="${h}" fill="#fbf8f1"/><path d="M250 140v60M220 170h60" stroke="#1d1b17" stroke-width="8"/><circle cx="900" cy="170" r="38" fill="#16264a"/>`;
  save(OUT_FIG, "kor-nokta.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`);
})();

(() => {
  const C = { ...PAPER, bg: "#fbf8f1" };
  const b = perspectiveScene(C, { floorOpacity: 0.18 });
  save(OUT_FIG, "perspektif-insasi.svg", doc(W, H, C.bg, b, "", { grain: false }));
})();

(() => {
  const C = { ...PAPER, bg: "#fbf8f1" };
  const defs = `<radialGradient id="candle"><stop offset="0" stop-color="${PAPER.bronze}" stop-opacity=".35"/><stop offset="1" stop-color="${PAPER.bronze}" stop-opacity="0"/></radialGradient>`;
  save(OUT_FIG, "karanlik-oda.svg", doc(W, H, C.bg, cameraObscura(C, false), defs, { grain: false }));
})();

/* ═════════════════════ MARKA ═════════════════════ */
function emblemSvg(color, ring = 9) {
  const pts = Array.from({ length: 16 }, (_, k) => {
    const a = ((k * 22.5 - 90) * Math.PI) / 180;
    const r = k % 2 === 0 ? 27 : 20.7;
    return `${(32 + r * Math.cos(a)).toFixed(2)},${(32 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  return `<g fill="none" stroke="${color}"><polygon points="${pts}" stroke-width="2.2"/><rect x="18.5" y="18.5" width="27" height="27" stroke-width="1" opacity=".55"/><rect x="18.5" y="18.5" width="27" height="27" stroke-width="1" opacity=".55" transform="rotate(45 32 32)"/><circle cx="32" cy="32" r="${ring}" stroke-width="2"/><circle cx="32" cy="32" r="2.6" fill="${color}" stroke="none"/></g>`;
}
save(OUT_BRAND, "yayin-kurulu.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#16264a"/><g transform="translate(9.6 9.6) scale(.7)">${emblemSvg("#d2a866")}</g></svg>\n`);
save(OUT_BRAND, "amblem.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${emblemSvg("#9a6b2f")}</svg>\n`);
writeFileSync(
  join(ROOT, "src", "app", "icon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#16264a"/><g transform="translate(6.4 6.4) scale(.8)">${emblemSvg("#d2a866")}</g></svg>\n`,
);

console.log(`✓ ${files.length} görsel üretildi:`);
for (const fl of files) console.log(`  · ${fl}`);
