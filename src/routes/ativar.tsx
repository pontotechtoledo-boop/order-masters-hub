import { createFileRoute } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { PurchasePasswordForm } from '@/components/purchase-password-form';

export const Route=createFileRoute('/ativar')({staticData:{sitemap:false},validateSearch:(search:Record<string,unknown>)=>({purchase:typeof search['purchase']==='string'?search['purchase']:undefined,token:typeof search['token']==='string'?search['token']:undefined}),head:()=>({meta:[{name:'robots',content:'noindex'},{title:'Concluir cadastro | Service Pro OS'},{name:'description',content:'Crie sua senha e conclua o acesso à assinatura Service Pro OS.'},{property:'og:title',content:'Concluir cadastro Service Pro OS'},{property:'og:description',content:'Ativação segura da conta após confirmação do pagamento.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'referrer',content:'no-referrer'}]}),component:Activation});
function Activation(){
  const {purchase,token}=Route.useSearch();
  return <main className="min-h-screen bg-background px-5 py-12"><section className="mx-auto max-w-md">
    <p className="font-display font-bold text-primary">Service Pro OS</p>
    <h1 className="mt-6 font-display text-3xl font-bold">Crie sua senha</h1>
    <div className="mt-6">{purchase&&token?<PurchasePasswordForm credential={{purchaseId:purchase,token}} onComplete={()=>history.replaceState(null,'','/ativar')}/>:<p>Use o link enviado ao seu e-mail ou recupere o acesso na tela de login.</p>}</div>
    <Button asChild variant="link" className="mt-5 px-0"><a href="/auth">Entrar ou recuperar minha senha</a></Button>
  </section></main>;
}
