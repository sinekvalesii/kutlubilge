const TZ = "Europe/Istanbul";

const dateLong = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: TZ });
const dateShort = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", timeZone: TZ });
const dateFull = new Intl.DateTimeFormat("tr-TR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: TZ,
});
const monthYear = new Intl.DateTimeFormat("tr-TR", { month: "long", year: "numeric", timeZone: TZ });
const dayNum = new Intl.DateTimeFormat("tr-TR", { day: "2-digit", timeZone: TZ });
const monthShort = new Intl.DateTimeFormat("tr-TR", { month: "short", timeZone: TZ });
const dateTime = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TZ,
});
const numberFmt = new Intl.NumberFormat("tr-TR");
const compactFmt = new Intl.NumberFormat("tr-TR", { notation: "compact", maximumFractionDigits: 1 });
const relFmt = new Intl.RelativeTimeFormat("tr", { numeric: "auto" });

function toDate(value: string | Date | null | undefined) {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatDate(value: string | Date | null | undefined) {
  const d = toDate(value);
  return d ? dateLong.format(d) : "";
}
export function formatDateShort(value: string | Date | null | undefined) {
  const d = toDate(value);
  return d ? dateShort.format(d) : "";
}
export function formatDateFull(value: string | Date | null | undefined) {
  const d = toDate(value);
  return d ? dateFull.format(d) : "";
}
export function formatMonthYear(value: string | Date | null | undefined) {
  const d = toDate(value);
  return d ? monthYear.format(d) : "";
}
export function formatDateTime(value: string | Date | null | undefined) {
  const d = toDate(value);
  return d ? dateTime.format(d) : "";
}
export function dateParts(value: string | Date | null | undefined) {
  const d = toDate(value);
  if (!d) return { day: "", month: "" };
  return { day: dayNum.format(d), month: monthShort.format(d).replace(".", "") };
}

export function formatNumber(n: number | null | undefined) {
  return numberFmt.format(n ?? 0);
}
export function formatCompact(n: number | null | undefined) {
  return compactFmt.format(n ?? 0);
}

export function formatRelative(value: string | Date | null | undefined, now = new Date()) {
  const d = toDate(value);
  if (!d) return "";
  const diff = (d.getTime() - now.getTime()) / 1000;
  const abs = Math.abs(diff);
  if (abs < 45) return "az önce";
  if (abs < 3600) return relFmt.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return relFmt.format(Math.round(diff / 3600), "hour");
  if (abs < 86400 * 7) return relFmt.format(Math.round(diff / 86400), "day");
  if (abs < 86400 * 30) return relFmt.format(Math.round(diff / (86400 * 7)), "week");
  return formatDate(d);
}

export function readingLabel(minutes: number | null | undefined) {
  return `${Math.max(1, minutes ?? 1)} dk okuma`;
}

/** İstanbul saatine göre "yılın kaçıncı günü" — günlük düşünce/bilgi seçimi için. */
export function dayOfYear(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const y = Number(parts.find((p) => p.type === "year")?.value);
  const m = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  const start = Date.UTC(y, 0, 1);
  const current = Date.UTC(y, m - 1, day);
  return Math.floor((current - start) / 86400000) + 1 + y * 1000;
}

export function greeting(date = new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: TZ }).format(date),
  );
  if (hour < 5) return "İyi geceler";
  if (hour < 11) return "Günaydın";
  if (hour < 17) return "İyi günler";
  if (hour < 22) return "İyi akşamlar";
  return "İyi geceler";
}
