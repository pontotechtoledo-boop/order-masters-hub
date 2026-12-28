import { useCallback, useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, RefreshCw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  listPurchaseReminders,
  sendPurchaseReminders,
  type ReminderCandidate,
  type ReminderResult,
} from "@/utils/purchase-reminders.functions";
import { REMINDER_SUBJECT, reminderPlainText } from "@/lib/purchase-reminders";

const dayLabel = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
};

export function PurchaseRemindersPanel() {
  const [allowed, setAllowed] = useState(false);
  const [candidates, setCandidates] = useState<ReminderCandidate[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [results, setResults] = useState<ReminderResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listPurchaseReminders();
      setAllowed(data.allowed);
      setCandidates(data.candidates);
      setSelected(new Set(data.candidates.map((candidate) => candidate.id)));
    } catch {
      setError("Não foi possível carregar a lista de compras pendentes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (!allowed) return null;

  const toggle = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const send = async () => {
    const ids = [...selected];
    if (!ids.length || sending) return;
    setSending(true);
    setResults([]);
    setError(null);
    try {
      const data = await sendPurchaseReminders({ data: { purchaseIds: ids } });
      if (!data.allowed) {
        setError("Somente o proprietário da plataforma pode enviar lembretes.");
        return;
      }
      setResults(data.results);
      await load();
    } catch {
      setError("Não foi possível enviar agora. Tente novamente em instantes.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="rounded-xl border bg-card p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 font-bold">
            <Mail className="size-4 text-primary" />
            Lembretes de compra
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Pessoas que iniciaram a compra no site oficial, ainda não pagaram e nunca receberam o lembrete.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading || sending}>
          <RefreshCw className="mr-2 size-4" />
          Atualizar lista
        </Button>
      </div>

      {error && (
        <div role="alert" className="mt-4 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {loading ? (
        <p className="mt-4 text-sm text-muted-foreground">Carregando compras pendentes…</p>
      ) : candidates.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">Nenhuma compra pendente para lembrar no momento.</p>
      ) : (
        <>
          <div className="mt-4 divide-y rounded-lg border">
            {candidates.map((candidate) => (
              <label key={candidate.id} className="flex cursor-pointer items-start gap-3 p-3 text-sm">
                <Checkbox
                  checked={selected.has(candidate.id)}
                  onCheckedChange={() => toggle(candidate.id)}
                  aria-label={`Selecionar ${candidate.fullName}`}
                />
                <span className="min-w-0 flex-1">
                  <span className="block break-words font-semibold">{candidate.fullName || "Sem nome"}</span>
                  <span className="block break-words text-muted-foreground">{candidate.company || "Sem empresa"}</span>
                  <span className="block break-words text-xs text-muted-foreground">{candidate.email}</span>
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">{dayLabel(candidate.createdAt)}</span>
              </label>
            ))}
          </div>

          <div className="mt-4 rounded-lg border bg-muted/30 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Mensagem que será enviada</p>
            <p className="mt-2 text-sm font-bold">{REMINDER_SUBJECT}</p>
            <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-muted-foreground">
              {reminderPlainText("Nome do cliente")}
            </pre>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button onClick={() => void send()} disabled={sending || selected.size === 0}>
              <Send className="mr-2 size-4" />
              {sending ? "Enviando…" : `Enviar para ${selected.size} ${selected.size === 1 ? "pessoa" : "pessoas"}`}
            </Button>
            <span className="text-xs text-muted-foreground">Cada pessoa recebe o lembrete uma única vez.</span>
          </div>

          {results.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm">
              {results.map((result) => (
                <li key={result.id} className="flex items-start gap-2">
                  {result.ok ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  ) : (
                    <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                  )}
                  <span className="min-w-0 break-words">{result.message}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
