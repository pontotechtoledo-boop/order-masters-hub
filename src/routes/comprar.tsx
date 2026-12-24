import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { ArrowLeft, CheckCircle2, ShieldCheck, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getStripe, getStripeEnvironment } from '@/lib/stripe';
import { formatPlanPrice, isDecemberOffer, lifetimePlan, selectedPlan, type PlanId } from '@/lib/subscriptions';
import { purchaseInput } from '@/lib/public-purchase';
import { publicPurchaseStatus, startPublicPurchase } from '@/utils/public-purchase.functions';
import { reportPaidPurchase } from '@/lib/ads-measurement-browser';
import { PurchasePasswordForm } from '@/components/purchase-password-form';
import { LifetimeOfferReference } from '@/components/lifetime-offer-reference';

export const Route=createFileRoute('/comprar')({staticData:{sitemap:false},validateSearch:(search:Record<string,unknown>)=>({plano:selectedPlan(search['plano']),purchase:typeof search['purchase']==='string'&&/^[0-9a-f-]{36}$/.test(search['purchase'])?search['purchase']:undefined}),head:()=>({meta:[{name:'robots',content:'noindex'},{title:'Comprar acesso vitalício | Service Pro OS'},{name:'description',content:'Compre o Service Pro OS vitalício por R$ 37,00. Pagamento único e garantia de 7 dias.'},{property:'og:title',content:'Service Pro OS Vitalício'},{property:'og:description',content:'R$ 37,00 em pagamento único, sem mensalidades e com garantia de 7 dias.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:Purchase});
function Purchase(){
  const {purchase}=Route.useSearch();
  const plans=[lifetimePlan];
  const start=useServerFn(startPublicPurchase),getStatus=useServerFn(publicPurchaseStatus);
  const [plan,setPlan]=useState<PlanId>(lifetimePlan.id),[name,setName]=useState(''),[company,setCompany]=useState(''),[email,setEmail]=useState(''),[document,setDocument]=useState(''),[accepted,setAccepted]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[existing,setExisting]=useState(false),[secret,setSecret]=useState(''),[confirmed,setConfirmed]=useState<'paid'|'activated'|null>(null),[missingPurchase,setMissingPurchase]=useState(false);
  const [pending,setPending]=useState<{purchaseId:string;browserToken:string}|null>(null);
  useEffect(()=>{if(purchase){const saved=sessionStorage.getItem(`purchase-${purchase}`);if(saved)setPending({purchaseId:purchase,browserToken:saved});else setMissingPurchase(true);}},[purchase]);
  useEffect(()=>{
    if(!pending)return;
    let cancelled=false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const check=async()=>{
      try {
        const result=await getStatus({data:pending});
        if(cancelled)return;
        if(result.status==='activated'||result.canActivate){
          setConfirmed(result.status==='activated'?'activated':'paid');setSecret('');
          if(result.receipt)void reportPaidPurchase(result.receipt);
          return;
        }
        if(['revoked','unavailable'].includes(result.status)){
          setSecret('');setMissingPurchase(true);return;
        }
      }catch{if(cancelled)return;}
      timer=setTimeout(check,3000);
    };
    void check();
    return()=>{cancelled=true;if(timer)clearTimeout(timer);};
  },[pending,getStatus]);
  const submit=async(event:React.FormEvent)=>{event.preventDefault();setError('');setExisting(false);const data=purchaseInput.safeParse({name,company,email,document,priceId:plan,environment:getStripeEnvironment(),acceptedTerms:accepted});if(!data.success){setError(data.error.issues[0]?.message??'Confira os dados.');return;}setBusy(true);try{const result=await start({data:data.data});if('error'in result){setError(result.error);setExisting(Boolean('existingAccount'in result&&result.existingAccount));return;}if(!result.clientSecret)return;sessionStorage.setItem(`purchase-${result.purchaseId}`,result.browserToken);setPending({purchaseId:result.purchaseId,browserToken:result.browserToken});setSecret(result.clientSecret);}catch{setError('Não foi possível abrir o pagamento. Tente novamente.');}finally{setBusy(false);}};
  return <main className="min-h-screen bg-background px-4 py-8 sm:px-8"><div className="mx-auto max-w-4xl"><a href="/landingpage" className="flex items-center gap-2 font-display font-bold"><Wrench className="size-6 text-primary"/>Service Pro OS</a><Button asChild variant="link" className="mt-4 px-0"><a href="/conhecer"><ArrowLeft className="size-4"/>Voltar à prévia</a></Button><h1 className="mt-4 font-display text-3xl font-bold">Seu emissor de OS. Acesso vitalício.</h1><p className="mt-3 text-sm text-muted-foreground">R$ 37,00 em pagamento único. Sem mensalidade. Garantia de 7 dias.</p>
    {isDecemberOffer()&&<p className="sales-badge mt-4 inline-block rounded-md px-3 py-2 text-sm font-semibold">Dezembro · {formatPlanPrice(lifetimePlan.amount)} · Acesso vitalício</p>}
    <LifetimeOfferReference />
    {getStripeEnvironment()==='sandbox'&&<p className="mt-4 border-y bg-accent p-3 text-sm">Ambiente de teste — nenhuma cobrança real será realizada.</p>}
    {confirmed?<section className="mt-8 space-y-4 border-y py-8"><CheckCircle2 className="size-10 text-success"/><h2 className="font-display text-xl font-bold">Pagamento confirmado</h2><p>{confirmed==='activated'?'Seu cadastro já foi concluído. Entre com seu e-mail e a senha cadastrada.':'Crie sua senha de acesso agora.'}</p>{confirmed==='paid'&&pending?<PurchasePasswordForm credential={pending} onComplete={()=>sessionStorage.removeItem(`purchase-${pending.purchaseId}`)}/>:<Button asChild><a href="/auth">Entrar no sistema</a></Button>}</section>:missingPurchase?<section className="mt-8 space-y-4 border-y py-8"><h2 className="font-display text-xl font-bold">Retome seu acesso</h2><p>Para sua segurança, retome a compra no navegador em que pagou ou use o link recebido por e-mail. Se já pagou, não compre novamente.</p><Button asChild><a href="/auth">Entrar ou recuperar minha senha</a></Button></section>:secret?<div className="mt-8"><EmbeddedCheckoutProvider stripe={getStripe()} options={{clientSecret:secret,onComplete:()=>setSecret('')}}><EmbeddedCheckout/></EmbeddedCheckoutProvider></div>:pending?<p role="status" className="mt-8 border-y p-6">Conferindo seu pagamento. O acesso será preparado após a confirmação do pagamento.</p>:<form onSubmit={submit} className="mt-8 space-y-6"><fieldset className="grid gap-3"><legend className="sr-only">Licença vitalícia</legend>{plans.map(item=><label key={item.id} className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 ${plan===item.id?'border-primary bg-accent':''}`}><input type="radio" name="plan" value={item.id} checked={plan===item.id} onChange={()=>setPlan(item.id)} className="mt-1"/><span><strong className="block">{item.name}</strong><span className="mt-1 block text-sm">{(item.amount/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})} · pagamento único</span></span></label>)}</fieldset><div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-sm">Seu nome<Input required value={name} onChange={event=>setName(event.target.value)} maxLength={200} autoComplete="name"/></label><label className="grid gap-2 text-sm">Nome da assistência<Input required value={company} onChange={event=>setCompany(event.target.value)} maxLength={200} autoComplete="organization"/></label><label className="grid gap-2 text-sm">E-mail<Input required type="email" value={email} onChange={event=>setEmail(event.target.value)} maxLength={254} autoComplete="email"/></label><label className="grid gap-2 text-sm">CPF ou CNPJ<Input required value={document} onChange={event=>setDocument(event.target.value)} maxLength={18} inputMode="numeric"/></label></div><label className="flex gap-2 text-xs text-muted-foreground"><input required type="checkbox" checked={accepted} onChange={event=>setAccepted(event.target.checked)}/><span>Concordo com os <a href="/termos" className="underline">Termos</a> e a <a href="/privacidade" className="underline">Privacidade</a>, para a compra única da licença vitalícia.</span></label><Button disabled={busy} className="w-full sm:w-auto">{busy?'Preparando…':'Finalizar compra vitalícia'}<ShieldCheck className="size-4"/></Button><p className="text-xs text-muted-foreground">Você cria sua senha após o pagamento confirmado. Já tem conta? <a href="/auth" className="underline">Entre aqui.</a></p></form>}
    {error&&<div role="alert" className="mt-5 border-l-4 border-destructive bg-card p-4 text-sm">{error}{existing&&<Button asChild variant="link"><a href={`/auth?plano=${plan}`}>Entrar na minha conta</a></Button>}</div>}
  </div></main>;
}