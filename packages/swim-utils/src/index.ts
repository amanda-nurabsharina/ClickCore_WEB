export function parseTimeToMS(raw: string): number | null {
  const s = raw.trim().toUpperCase();
  if (!s || s === "NT" || s === "DQ" || s === "DNS" || s === "DNF" || s === "99.99.99") {
    return null;
  }
  const parts = s.replaceAll(":", ".").split(".");
  if (parts.length === 2) {
    const sec = Number(parts[0]);
    const centi = Number(parts[1].padEnd(2, "0").slice(0, 2));
    if (Number.isNaN(sec) || Number.isNaN(centi) || sec < 0 || centi < 0) return null;
    return sec * 1000 + centi * 10;
  }
  if (parts.length === 3) {
    const min = Number(parts[0]);
    const sec = Number(parts[1]);
    const centi = Number(parts[2].padEnd(2, "0").slice(0, 2));
    if (Number.isNaN(min) || Number.isNaN(sec) || Number.isNaN(centi)) return null;
    return (min * 60 + sec) * 1000 + centi * 10;
  }
  return null;
}

export function formatMSToTime(ms: number | null | undefined): string {
  if (!ms || ms <= 0) return "NT";
  const totalCenti = Math.floor(ms / 10);
  const centi = totalCenti % 100;
  const totalSec = Math.floor(totalCenti / 100);
  const sec = totalSec % 60;
  const min = Math.floor(totalSec / 60);
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(centi).padStart(2, "0")}`;
}

export function calcWorldAquaticsPoints(baseTimeMS: number, swimTimeMS: number): number {
  if (baseTimeMS <= 0 || swimTimeMS <= 0) return 0;
  return Math.floor(1000 * Math.pow(baseTimeMS / swimTimeMS, 3));
}
