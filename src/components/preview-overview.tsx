import { LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { isDecemberOffer, formatPlanPrice, lifetimePlan } from '@/lib/subscriptions';
import { systemNavigation } from './system-sidebar';
import { LifetimeOfferReference } from './lifetime-offer-reference';

export function PreviewOverview({onSubscribe}:{onSubscribe:()=>void}) {
  return <div className="space-y-6">
    {isDecemberOffer()&&<p className="sales-strip px-4 py-3 text-sm font-bold">Dezembro · Vitalício por {formatPlanPrice(lifetimePlan.amount)} · Pagamento único</p>}
    <LifetimeOfferReference />
    <section className="border-y border-primary/20 bg-accent px-4 py-5 sm:px-6"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="flex items-center gap-2 font-semibold"><LockKeyhole className="size-4 text-primary"/>Sua próxima OS pode começar aqui.</p><p className="mt-2 text-sm text-muted-foreground">Para utilizar o sistema, garanta sua licença vitalícia por R$ 37,00.</p></div><Button onClick={onSubscribe}>Comprar sistema vitalício</Button></div></section>
    <section className="bg-primary p-6 text-primary-foreground"><p className="text-sm font-semibold">Emissão de ordens de serviço</p><h2 className="mt-3 font-display text-2xl font-bold">Cliente, aparelho e atendimento no mesmo registro.</h2><div className="mt-6 grid gap-4 sm:grid-cols-3">{['Registre a entrada e as fotos','Prepare o PDF da OS','Acompanhe o status na bancada'].map(label=><div key={label} className="border-t border-primary-foreground/30 pt-4"><p className="text-sm font-semibold">{label}</p></div>)}</div><p className="mt-4 text-xs opacity-80">Prévia demonstrativa. A oferta é focada em ordens de serviço.</p></section>
    <section><h2 className="font-display text-lg font-bold">Áreas do sistema</h2><div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-3">{systemNavigation.filter(item=>!['Visão geral','Minha licença','Administração'].includes(item.label)).map(item=><Button key={item.label} variant="outline" onClick={onSubscribe} className="h-28 flex-col items-start justify-between whitespace-normal p-4 text-left"><span className="flex w-full justify-between"><item.icon className="size-5 text-primary"/><LockKeyhole className="size-3 text-muted-foreground"/></span><span className="text-xs font-semibold">{item.label}</span></Button>)}</div></section>
  </div>;
}