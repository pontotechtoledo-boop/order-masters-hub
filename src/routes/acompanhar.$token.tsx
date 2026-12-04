import { createFileRoute } from '@tanstack/react-router';
import { CheckCircle2, CircleDot, Loader2, Wrench, XCircle } from 'lucide-react';
import { publicTracking } from '@/utils/tracking.functions';

const steps = [
  { key: 'open', label: 'Aberta', text: 'Recebemos seu aparelho.' },
  { key: 'progress', label: 'Em andamento', text: 'Seu aparelho está em análise ou conserto.' },
  { key: 'done', label: 'Finalizada', text: 'Serviço concluído. Pode combinar a retirada.' },
] as const;
const statusLabel: Record<string, string> = { received: 'Recebido', triage: 'Triagem', diagnosis: 'Em diagnóstico', quote: 'Preparando orçamento', awaiting_approval: 'Aguardando sua aprovação', approved: 'Orçamento aprovado', waiting_parts: 'Aguardando peça', repair: 'Em conserto', in_progress: 'Em conserto', testing: 'Em testes', ready: 'Pronto para retirada', completed: 'Finalizado', delivered: 'Entregue', cancelled: 'Cancelada', no_repair: 'Sem conserto', warranty_return: 'Retorno de garantia' };

export const Route = createFileRoute('/acompanhar/$token')({
  staticData: { sitemap: false },
  loader: ({ params }) => publicTracking({ data: { token: params.token } }),
  head: () => ({ meta: [
    { title: 'Acompanhe seu aparelho | Service Pro OS' },
    { name: 'description', content: 'Veja a situação do conserto do seu aparelho.' },
    { property: 'og:title', content: 'Acompanhe seu aparelho' },
    { property: 'og:description', content: 'Veja a situação do conserto do seu aparelho.' },
    { name: 'robots', content: 'noindex, nofollow' },
  ] }),
  component: TrackingPage,
  errorComponent: () => <main className="mx-auto max-w-xl p-6"><h1 className="text-xl font-bold">Acompanhamento indisponível</h1><p className="mt-3 text-muted-foreground">Confira o link ou peça um novo à assistência.</p></main>,
  notFoundComponent: () => <main className="mx-auto max-w-xl p-6"><h1 className="text-xl font-bold">Link não encontrado</h1></main>,
});

function TrackingPage() {
  const t = Route.useLoaderData();
  const current = steps.findIndex(s => s.key === t.stage);
  const date = (v: string | null) => v ? new Date(v).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '';
  return <main className="mx-auto max-w-xl space-y-6 px-5 py-10">
    <div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><Wrench className="size-5" /></span><div className="min-w-0"><p className="text-sm text-muted-foreground">Acompanhamento</p><h1 className="break-words font-display text-xl font-bold">{t.company}</h1></div></div>
    <section className="rounded-lg border bg-card p-5">
      <p className="text-sm text-muted-foreground">OS #{t.number}</p>
      <p className="mt-1 text-lg font-bold">{t.device || 'Aparelho'}</p>
      <p className="mt-3 inline-block rounded-full bg-accent px-3 py-1 text-sm font-semibold">{statusLabel[t.status] ?? t.status}</p>
      <p className="mt-3 text-xs text-muted-foreground">Aberta em {date(t.createdAt)} · Atualizada em {date(t.updatedAt)}</p>
    </section>
    {t.stage === 'closed'
      ? <p role="status" className="flex items-center gap-2 font-semibold"><XCircle className="size-5 text-destructive" />Atendimento encerrado. Fale com a assistência para mais detalhes.</p>
      : <ol className="space-y-4">{steps.map((s, i) => { const done = i < current || (i === current && s.key === 'done'); const active = i === current; return <li key={s.key} className="flex gap-3"><span className={done ? 'text-primary' : active ? 'text-primary' : 'text-muted-foreground'}>{done ? <CheckCircle2 className="size-6" /> : active ? <Loader2 className="size-6" /> : <CircleDot className="size-6" />}</span><div><p className={active ? 'font-bold' : 'font-semibold text-muted-foreground'}>{s.label}</p>{active && <p className="text-sm text-muted-foreground">{s.text}</p>}</div></li>; })}</ol>}
    {t.completedAt && <p className="text-sm text-muted-foreground">Finalizada em {date(t.completedAt)}</p>}
    <p className="text-xs text-muted-foreground">Esta página mostra a situação mais recente. Atualize para ver mudanças.</p>
  </main>;
}
