import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertCircle, CheckCircle2, Mail, RefreshCw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { listPurchaseReminders, sendPurchaseReminders, type ReminderResult } from "@/utils/purchase-reminders.functions";
import { REMINDER_SUBJECT, reminderPlainText } from "@/lib/purchase-reminders";

export function PurchaseRemindersPanel() {
  const list = useServerFn(listPurchaseReminders);
  const sendFn = useServerFn(sendPurchaseReminders);
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["purchase-reminders"], queryFn: () => list(), staleTime: 30000 });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirming, setConfirming] = useState(false);
  const [results, setResults] = useState<ReminderResult[]>([]);
  const mutation = useMutation({
    mutationFn: sendFn,
    onSuccess: async (data) => {
      setResults(data.results);
      setConfirming(false);
      setSelected(new Set());
      await queryClient.invalidateQueries({ queryKey: ["purchase-reminders"] });
    },
  });
  if (query.isPending) return <p className="text-sm text-muted-foreground">Carregando lembretes de compra…</p>;
  if (query.isError) return <p role="alert" className="text-sm text-destructive">Não foi possível carregar os lembretes. <button onClick={() => void query.refetch()}>Tentar novamente</button></p>;
  if (!query.data.allowed) return null;
  const candidates = query.data.candidates;
  const selectedIds = candidates.filter((c) => selected.has(c.id)).map((c) => c.id);
  const toggle = (id: string) => {
    setConfirming(false);
    setSelected((current) => { const next = new Set(current); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  };
  return (
    <section className="rounded-xl border bg-card p-5 shadow-card">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 font-bold"><Mail className="size-4 shrink-0 text-primary" />Lembretes de compra</h2>
          <p className="mt-1 text-xs text-muted-foreground">Compras oficiais não concluídas há pelo menos duas horas, sem lembrete anterior.</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void query.refetch()} disabled={query.isFetching || mutation.isPending} aria-label="Atualizar lista"><RefreshCw className="size-4" /><span className="hidden sm:inline">Atualizar lista</span></Button>
      </div>
      <div className="mt-4 rounded-lg border bg-muted/30 p-4 text-sm">
        <p className="font-semibold">{query.data.gmailConnected ? "Gmail conectado" : "Gmail ainda não conectado"}</p>
        <p className="mt-1 text-muted-foreground">Automação preparada: um lembrete por pessoa, após duas horas. Envio automático desligado até sua confirmação e publicação.</p>
        <p className="mt-2 text-xs text-muted-foreground">Pagantes e contatos descadastrados ficam de fora. O e-mail oferece um link para não receber lembretes. Tentativas antigas não serão disparadas automaticamente.</p>
      </div>
      {candidates.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">Nenhuma compra elegível no momento.</p> : <>
        <div className="mt-4 divide-y rounded-lg border">
          {candidates.map((candidate) => <label key={candidate.id} className="flex cursor-pointer items-start gap-3 p-3 text-sm">
            <Checkbox checked={selected.has(candidate.id)} disabled={mutation.isPending} onCheckedChange={() => toggle(candidate.id)} aria-label={`Selecionar ${candidate.fullName}`} />
            <span className="min-w-0 flex-1"><span className="block break-words font-semibold">{candidate.fullName || "Sem nome"}</span><span className="block break-words text-muted-foreground">{candidate.company || "Sem empresa"}</span><span className="block break-words text-xs text-muted-foreground">{candidate.email}</span><span className="mt-1 block text-xs text-muted-foreground">Iniciada em {new Date(candidate.createdAt).toLocaleString("pt-BR")}</span></span>
          </label>)}
        </div>
        <div className="mt-4 rounded-lg border bg-muted/30 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Mensagem que será enviada</p>
          <p className="mt-2 text-sm font-bold">{REMINDER_SUBJECT}</p>
          <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-muted-foreground">{reminderPlainText("Nome do cliente", "Link individual de descadastro incluído no e-mail")}</pre>
        </div>
        {confirming ? <div role="alert" className="mt-4 rounded-lg border p-4 text-sm">
          <p>Confirma enviar agora pelo seu Gmail para {selectedIds.length} {selectedIds.length === 1 ? "pessoa" : "pessoas"}? Isso não ativa os envios automáticos.</p>
          <div className="mt-3 flex flex-wrap gap-2"><Button onClick={() => mutation.mutate({ data: { purchaseIds: selectedIds, confirmed: true } })} disabled={mutation.isPending}>{mutation.isPending ? "Enviando…" : "Confirmar envio agora"}</Button><Button variant="outline" onClick={() => setConfirming(false)} disabled={mutation.isPending}>Cancelar</Button></div>
        </div> : <Button className="mt-4" onClick={() => setConfirming(true)} disabled={!query.data.gmailConnected || selectedIds.length === 0 || mutation.isPending}><Send className="mr-2 size-4" />Revisar envio para {selectedIds.length} {selectedIds.length === 1 ? "pessoa" : "pessoas"}</Button>}
      </>}
      {mutation.isError && <p role="alert" className="mt-4 text-sm text-destructive">Não foi possível concluir o envio. Confira o Gmail antes de tentar novamente.</p>}
      {results.length > 0 && <ul className="mt-4 space-y-2 text-sm">{results.map((result) => <li key={result.id} className="flex items-start gap-2">{result.ok ? <CheckCircle2 className="size-4 shrink-0 text-primary" /> : <AlertCircle className="size-4 shrink-0 text-destructive" />}<span>{result.message}</span></li>)}</ul>}
    </section>
  );
}
