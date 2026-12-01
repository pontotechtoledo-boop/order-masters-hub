export type DeviceLockType = "none" | "pattern" | "pin" | "text" | "no_power";

export const deviceLockLabels: Record<DeviceLockType, string> = {
  none: "Sem senha",
  pattern: "Desenho (padrão)",
  pin: "PIN numérico",
  text: "Senha com letras e números",
  no_power: "Aparelho não liga",
};

export function parseLockType(value: unknown): DeviceLockType {
  return value === "pattern" || value === "pin" || value === "text" || value === "no_power" ? value : "none";
}

/** Pattern is stored as the point numbers 1-9 joined by "-" (grid read left to right, top to bottom). */
export function parsePattern(value: string | null | undefined): number[] {
  if (!value) return [];
  return value.split("-").map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 9);
}

export function validateDeviceLock(type: DeviceLockType, value: string): string | null {
  const v = value.trim();
  if (type === "none" || type === "no_power") return null;
  if (type === "pattern") {
    const points = parsePattern(v);
    if (points.length < 4) return "Desenhe o padrão ligando pelo menos 4 pontos.";
    if (new Set(points).size !== points.length) return "Cada ponto do desenho só pode ser usado uma vez.";
    return null;
  }
  if (type === "pin") return /^\d{4,16}$/.test(v) ? null : "O PIN deve ter de 4 a 16 números.";
  return v.length >= 1 && v.length <= 64 ? null : "Informe a senha do aparelho.";
}

export function describeDeviceLock(type: DeviceLockType, value: string | null | undefined): string {
  if (type === "none" || type === "no_power") return deviceLockLabels[type];
  if (type === "pattern") return `${deviceLockLabels.pattern}: ${parsePattern(value).join(" → ")}`;
  return `${deviceLockLabels[type]}: ${value ?? ""}`;
}

/** Self-contained SVG of the 3x3 pattern for printed documents. */
export function patternSvg(value: string | null | undefined, size = 96): string {
  const points = parsePattern(value);
  const pos = (n: number) => ({ x: 16 + ((n - 1) % 3) * 32, y: 16 + Math.floor((n - 1) / 3) * 32 });
  const dots = Array.from({ length: 9 }, (_, i) => {
    const p = pos(i + 1);
    const used = points.includes(i + 1);
    return `<circle cx="${p.x}" cy="${p.y}" r="${used ? 6 : 4}" fill="${used ? "#1479C9" : "#b8c2d1"}"/>`;
  }).join("");
  const line = points.map(pos).map((p) => `${p.x},${p.y}`).join(" ");
  const first = points[0] ? pos(points[0]) : null;
  const start = first ? `<circle cx="${first.x}" cy="${first.y}" r="10" fill="none" stroke="#1479C9" stroke-width="2"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 96 96"><polyline points="${line}" fill="none" stroke="#1479C9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${dots}${start}</svg>`;
}
