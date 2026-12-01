import { useRef, useState } from "react";
import { Eye, EyeOff, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { deviceLockLabels, parsePattern, type DeviceLockType } from "@/lib/device-lock";

const types: DeviceLockType[] = ["pattern", "pin", "text", "none", "no_power"];

export function DeviceLockField({ defaultType = "none", defaultValue = "" }: { defaultType?: DeviceLockType; defaultValue?: string }) {
  const [type, setType] = useState<DeviceLockType>(defaultType);
  const [pattern, setPattern] = useState<number[]>(defaultType === "pattern" ? parsePattern(defaultValue) : []);
  const [secret, setSecret] = useState(defaultType === "pin" || defaultType === "text" ? defaultValue : "");
  const [show, setShow] = useState(false);
  const drawing = useRef(false);
  const value = type === "pattern" ? pattern.join("-") : type === "pin" || type === "text" ? secret : "";
  const add = (n: number) => setPattern((p) => (p.includes(n) ? p : [...p, n]));
  const pos = (n: number) => ({ x: 16 + ((n - 1) % 3) * 32, y: 16 + Math.floor((n - 1) / 3) * 32 });
  const pointAt = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 96, y = ((e.clientY - r.top) / r.height) * 96;
    for (let n = 1; n <= 9; n++) { const p = pos(n); if (Math.hypot(p.x - x, p.y - y) < 12) return n; }
    return null;
  };
  return <fieldset className="grid gap-3 rounded-lg border p-4">
    <legend className="px-1 text-sm font-semibold">Senha do aparelho</legend>
    <input type="hidden" name="lockType" value={type} />
    <input type="hidden" name="lockValue" value={value} />
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Tipo de senha do aparelho">
      {types.map((t) => <Button key={t} type="button" size="sm" role="radio" aria-checked={type === t} variant={type === t ? "default" : "outline"} onClick={() => setType(t)}>{deviceLockLabels[t]}</Button>)}
    </div>
    {type === "pattern" && <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
      <svg viewBox="0 0 96 96" aria-label="Grade para desenhar o padrão de desbloqueio" className="size-44 touch-none select-none rounded-lg border bg-muted/40"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drawing.current = true; const n = pointAt(e); if (n) add(n); }}
        onPointerMove={(e) => { if (!drawing.current) return; const n = pointAt(e); if (n) add(n); }}
        onPointerUp={() => { drawing.current = false; }} onPointerCancel={() => { drawing.current = false; }}>
        <polyline points={pattern.map(pos).map((p) => `${p.x},${p.y}`).join(" ")} fill="none" className="stroke-primary" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 9 }, (_, i) => { const n = i + 1, p = pos(n), on = pattern.includes(n); return <g key={n}><circle cx={p.x} cy={p.y} r={on ? 6 : 4} className={on ? "fill-primary" : "fill-muted-foreground/40"} />{on && pattern[0] === n && <circle cx={p.x} cy={p.y} r={10} fill="none" className="stroke-primary" strokeWidth={2} />}</g>; })}
      </svg>
      <div className="grid gap-2 text-sm">
        <p className="text-muted-foreground">Toque ou arraste pelos pontos na ordem do desbloqueio. O círculo marca o início.</p>
        <p className="font-semibold" aria-live="polite">{pattern.length ? `Sequência: ${pattern.join(" → ")}` : "Nenhum ponto marcado"}</p>
        <Button type="button" size="sm" variant="outline" className="w-fit" onClick={() => setPattern([])}><RotateCcw className="size-4" />Limpar desenho</Button>
      </div>
    </div>}
    {(type === "pin" || type === "text") && <div className="flex gap-2">
      <Input aria-label={type === "pin" ? "PIN do aparelho" : "Senha do aparelho"} value={secret} onChange={(e) => setSecret(type === "pin" ? e.target.value.replace(/\D/g, "") : e.target.value)} inputMode={type === "pin" ? "numeric" : "text"} type={show ? "text" : "password"} autoComplete="off" maxLength={type === "pin" ? 16 : 64} placeholder={type === "pin" ? "Ex.: 1234" : "Letras e números"} className="min-w-0 flex-1" />
      <Button type="button" variant="outline" size="icon" aria-label={show ? "Ocultar senha" : "Mostrar senha"} onClick={() => setShow((v) => !v)}>{show ? <EyeOff /> : <Eye />}</Button>
    </div>}
    {type === "no_power" && <p className="text-sm text-muted-foreground">Registre a senha depois, editando a OS, quando o aparelho voltar a ligar.</p>}
  </fieldset>;
}
