import { useCallback, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Check, CreditCard, ExternalLink, LoaderCircle, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PaymentTestModeBanner } from '@/components/payment-test-mode-banner';
import { StripeEmbeddedCheckout } from '@/components/stripe-embedded-checkout';
import { getStripeEnvironment } from '@/lib/stripe';
import { formatPlanPrice, hasPaidAccess, isInRenewalGrace, RENEWAL_GRACE_MS, subscriptionPlans, allPlans, lifetimePlan, isLifetimePlan, type PlanId } from '@/lib/subscriptions';
import { changeSubscriptionPlan, createBillingPortal, getBillingOverview, getCheckoutPurchaseReceipt } from '@/utils/subscriptions.functions';
import { reportPaidPurchase } from '@/lib/ads-measurement-browser';

// Operational access remains live even while preview checkout uses test prices.
export const billingQueryOptions = (organizationId?: string) => ({ queryKey: ['subscription', organizationId, 'live'], queryFn: () => getBillingOverview({ data: { organizationId, environment: 'live' as const } }) });
const date = (value: string | null | undefined) => value ? new Date(value).toLocaleDateString('pt-BR') : '—';
export function SubscriptionPage({ organizationId, embedded = false, initialPlan }: { organizationId?: string; embedded?: boolean; initialPlan?: PlanId }) {
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('session_id');
    if (!id || !/^cs_[a-zA-Z0-9_]+$/.test(id)) return;
    let attempts = 0;
    const timer = window.setInterval(async () => {
      try { const result = await getCheckoutPurchaseReceipt({ data: { sessionId: id } }); if (result.receipt) { window.clearInterval(timer); void reportPaidPurchase(result.receipt); } } catch { window.clearInterval(timer); }
      if (++attempts >= 10) window.clearInterval(timer);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);
  const { data, error, isPending, refetch, isFetching } = useQuery({ ...billingQueryOptions(organizationId), refetchInterval: 5000 });
  const { data: testBilling } = useQuery({ queryKey: ['subscription', organizationId, 'sandbox'], queryFn: () => getBillingOverview({ data: { organizationId, environment: 'sandbox' } }), enabled: import.meta.env['VITE_PAYMENTS_CLIENT_TOKEN']?.startsWith('pk_test_'), refetchInterval: 5000 });
  const [selected, setSelected] = useState<PlanId | null>(initialPlan === lifetimePlan.id ? initialPlan : null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const onCheckoutError = useCallback((message: string) => { setNotice(message); setSelected(null); }, []);
  const sub = data?.subscription;
  const paidAccess = hasPaidAccess(sub ?? null);
  const grace = isInRenewalGrace(sub ?? null);
  const lifetime = isLifetimePlan(sub?.price_id);
  const currentPlan = allPlans.find(plan => plan.id === sub?.price_id);
  const stripeSubscription = sub?.gateway_subscription_id?.startsWith('sub_');
  const graceEnd = grace && sub?.current_period_end ? new Date(Date.parse(sub.current_period_end) + RENEWAL_GRACE_MS).toISOString() : sub?.status === 'past_due' && sub.first_failed_at ? new Date(Date.parse(sub.first_failed_at) + RENEWAL_GRACE_MS).toISOString() : null;
  const status = lifetime && paidAccess ? 'Licença vitalícia ativa' : !sub ? 'Nenhuma assinatura confirmada' : !paidAccess ? 'Renovação necessária' : grace ? 'Plano vencido · prazo de tolerância' : ({ active: 'Assinatura ativa', trialing: 'Assinatura ativa', past_due: 'Pagamento pendente', paused: 'Assinatura pausada', canceled: 'Cancelamento agendado', pending: 'Aguardando confirmação' }[sub.status] ?? 'Aguardando confirmação');
  const manage = async () => {
    if (!data) return;
    setBusy(true); setNotice('');
    try {
      const result = await createBillingPortal({ data: { organizationId: data.organization.id, environment: getStripeEnvironment(), returnUrl: `${window.location.origin}/assinatura` } });
      if ('error' in result) throw new Error(result.error);
      window.open(result.url, '_blank', 'noopener,noreferrer');
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Não foi possível abrir a gestão.'); }
    finally { setBusy(false); }
  };
  const choose = async (priceId: PlanId) => {
    if (!data) return;
    setNotice('');
    try {
      getStripeEnvironment();
      if (lifetime && paidAccess) return;
      setSelected(priceId);
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Não foi possível selecionar o plano.'); }
    finally { setBusy(false); }
  };
  return <div className="space-y-6">
    <PaymentTestModeBanner />
    {testBilling?.subscription?.status === 'active' && <p role="status" className="border-l-4 border-success bg-success/5 p-4 text-sm">Pagamento de teste confirmado · {allPlans.find(plan => plan.id === testBilling.subscription?.price_id)?.name} · {isLifetimePlan(testBilling.subscription.price_id) ? 'Acesso vitalício' : date(testBilling.subscription.current_period_end)}. O período real permanece inalterado.</p>}
    <header className="flex flex-wrap items-start justify-between gap-3"><div><p className="mb-2 text-xs font-semibold text-primary">Service Pro OS · {data?.organization.name ?? 'Sua empresa'}</p>{!embedded && <h1 className="font-display text-2xl font-bold">Minha licença</h1>}<p className="mt-2 text-sm text-muted-foreground">Seu acesso e comprovantes de pagamento.</p></div><div className="flex gap-2">{data?.canManage && stripeSubscription && <Button variant="outline" onClick={manage} disabled={busy}><CreditCard />Gerenciar cobrança<ExternalLink className="size-3" /></Button>}<Button variant="ghost" size="icon" aria-label="Atualizar assinatura" title="Atualizar assinatura" onClick={() => refetch()} disabled={isFetching}><RefreshCw className={isFetching ? 'animate-spin' : ''} /></Button></div></header>
    {notice && <p role="alert" className="border-l-4 border-primary bg-accent p-4 text-sm">{notice}</p>}
    {isPending ? <p className="flex items-center gap-2 py-10 text-muted-foreground"><LoaderCircle className="size-4 animate-spin" />Consultando assinatura…</p> : error ? <p role="alert" className="text-destructive">{error.message}</p> : <>
      <section className="grid gap-5 border-y py-5 sm:grid-cols-3"><div><p className="text-xs text-muted-foreground">Situação</p><p className="mt-2 flex items-center gap-2 font-semibold"><ShieldCheck className="size-4 shrink-0 text-primary" />{status}</p></div><div><p className="text-xs text-muted-foreground">Plano atual</p><p className="mt-2 font-semibold">{currentPlan?.name ?? '—'}</p></div><div><p className="text-xs text-muted-foreground">Acesso pago até</p><p className="mt-2 font-semibold">{lifetime && paidAccess ? 'Vitalício · sem vencimento' : date(sub?.current_period_end)}</p></div></section>
      {graceEnd && paidAccess && <p role="status" className="border-l-4 border-warning bg-warning-soft p-4 text-sm text-warning">Pagamento pendente. Você pode continuar usando até {date(graceEnd)}. Regularize sua assinatura para evitar o modo somente consulta.</p>}
      {!paidAccess && <p role="alert" className="border-l-4 border-warning bg-warning-soft p-4 text-sm text-warning">{sub ? 'Seus dados continuam disponíveis para consulta e exportação. Regularize a assinatura para voltar a utilizar todas as funções.' : 'Escolha um plano. O acesso será liberado após a confirmação do pagamento.'}</p>}
      {sub?.cancel_at_period_end && paidAccess && <p role="status" className="border-l-4 border-primary bg-accent p-4 text-sm">Cancelamento agendado. Seu acesso permanece até {date(sub.current_period_end)}; não haverá renovação automática.</p>}
      {sub && !stripeSubscription && !lifetime && <p className="border-l-4 border-primary bg-accent p-4 text-sm">Seu período já pago está preservado. A nova oferta é vitalícia. Cancele a cobrança no provedor anterior para evitar duas assinaturas.</p>}
      {lifetime && paidAccess ? <section className="border-y py-6"><h2 className="font-display text-xl font-bold">O sistema é seu para continuar usando</h2><p className="mt-3 text-sm text-muted-foreground">Todos os recursos incluídos na sua licença, sem mensalidade e sem renovação automática.</p></section> : selected && data ? <section aria-label="Pagamento da licença" className="border-t pt-5"><div className="mb-4 flex items-center justify-between"><h2 className="font-display text-lg font-semibold">Comprar acesso vitalício</h2><Button variant="ghost" size="icon" title="Fechar pagamento" aria-label="Fechar pagamento" onClick={() => setSelected(null)}><X /></Button></div><StripeEmbeddedCheckout key={selected} organizationId={data.organization.id} priceId={selected} onError={onCheckoutError} /></section> : <section className="border-t pt-6"><h2 className="font-display text-xl font-bold">Acesso vitalício. Um único pagamento.</h2><p className="mt-4 text-3xl font-bold">{formatPlanPrice(lifetimePlan.amount)}</p><p className="mt-2 text-sm text-muted-foreground">Sem mensalidade · Uma licença por empresa</p><ul className="my-6 grid gap-3 text-sm sm:grid-cols-2">{['Ordens de serviço e garantias', 'Clientes e equipamentos', 'Estoque, vendas e financeiro', 'Relatórios e documentos em PDF'].map(item => <li key={item} className="flex items-center gap-2"><Check className="size-4 text-success"/>{item}</li>)}</ul>{stripeSubscription && <p className="mb-4 text-sm text-muted-foreground">Seu período atual permanece válido. Ao confirmar a compra vitalícia, a renovação da assinatura anterior será encerrada.</p>}{data?.canManage && <Button disabled={busy} onClick={() => choose(lifetimePlan.id)}><CreditCard/>Comprar sistema vitalício</Button>}</section>}
      {!data?.canManage && <p className="text-sm text-muted-foreground">A contratação e a gestão ficam disponíveis para o proprietário ou administrador da empresa.</p>}
      <footer className="flex gap-2 border-t pt-5 text-xs leading-5 text-muted-foreground"><ShieldCheck className="mt-0.5 size-4 shrink-0" /><p>Pagamento seguro. Licença vitalícia sem renovação automática.<br />Gerencie cancelamento, cartão e comprovantes em Gerenciar cobrança. Acesso liberado após pagamento confirmado.<br /><a className="underline" href="/termos">Termos</a> · <a className="underline" href="/privacidade">Privacidade</a> · <a className="underline" href="/reembolso">Reembolso</a></p></footer>
    </>}
  </div>;
}
