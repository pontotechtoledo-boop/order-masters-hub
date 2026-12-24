import { ArrowRight, Check, ClipboardList, ShieldCheck, Smartphone, Users, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPlanPrice, isDecemberOffer, lifetimeDecemberSaving, lifetimeNormalPrice, lifetimePlan } from "@/lib/subscriptions";
import { LifetimeOfferReference } from '@/components/lifetime-offer-reference';
import screenNovaOs from "@/assets/screen-nova-os.webp";
import screenBanc from "@/assets/screen-03-bancada.webp";
import screenCli from "@/assets/screen-05-clientes.webp";

export function LandingPage() {
  const goToSignup = () => { window.location.href = "/comprar"; };
  const goToLogin = (source: "header" | "rodape" = "header") => {
    window.__lovableEvents?.track?.("project.landing_login_clicked", { source });
    window.location.href = "/";
  };

  const features = [
    { icon: ClipboardList, title: "Abra a OS sem complicação", description: "Selecione o cliente, registre o aparelho, o defeito e os valores do serviço em etapas claras." },
    { icon: Check, title: "Registre como o aparelho chegou", description: "Guarde checklist, fotos e senha do aparelho na ordem de serviço." },
    { icon: Wrench, title: "Sua OS pronta para entregar", description: "Gere o PDF com os dados e o logo da sua assistência. Imprima em A4 ou em formato térmico." },
    { icon: Smartphone, title: "Compartilhe pelo seu WhatsApp", description: "Prepare o aviso, baixe o PDF da OS e compartilhe com o cliente. Você confirma o envio e anexa o arquivo." },
    { icon: ClipboardList, title: "Acompanhe sua bancada", description: "Consulte as ordens abertas, em processo e finalizadas, sem perder o histórico do atendimento." },
    { icon: Users, title: "Encontre a OS quando precisar", description: "Pesquise por número da ordem, nome ou documento do cliente e consulte o registro do aparelho." },
  ];

  const included = [
    "Abertura de OS em etapas",
    "Cliente, aparelho, defeito e valores do serviço",
    "Checklist, fotos e senha do aparelho",
    "OS em PDF com a identidade da assistência",
    "Impressão A4 ou térmica",
    "Aviso e documento para compartilhar pelo WhatsApp",
    "Bancada com status do atendimento",
    "Busca e histórico das ordens de serviço",
  ];

  const plans = [
    { id: lifetimePlan.id, name: lifetimePlan.name, price: formatPlanPrice(lifetimePlan.amount), period: " pagamento único", detail: "Pague uma vez. Organize sua assistência todos os dias.", equivalent: "Sem mensalidade · Sem renovação automática", featured: true },
  ];

  return <main className="min-h-screen overflow-x-clip bg-background text-foreground">
    <div className="sales-strip px-4 py-2 text-center text-xs font-bold sm:text-sm">{isDecemberOffer() ? `Dezembro · Acesso vitalício por ${formatPlanPrice(lifetimePlan.amount)} · Sem mensalidades` : 'Acesso vitalício · Pagamento único · 7 dias de garantia'}</div>
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="/planos" className="flex items-center gap-3" aria-label="Service Pro OS - início">
          <span className="grid size-10 place-items-center rounded-md bg-primary text-primary-foreground"><Wrench className="size-5" /></span>
          <span><span className="block font-display text-lg font-extrabold leading-tight">Service Pro OS</span><span className="block text-xs text-muted-foreground">Emissão de ordens de serviço</span></span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          <a href="#recursos" className="text-muted-foreground transition hover:text-foreground">Recursos</a>
          <a href="#como-funciona" className="text-muted-foreground transition hover:text-foreground">Como funciona</a>
          <a href="#por-dentro" className="text-muted-foreground transition hover:text-foreground">Por dentro</a>
          <a href="#planos" className="text-muted-foreground transition hover:text-foreground">Vitalício</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" className="hidden sm:inline-flex" onClick={() => goToLogin("header")}>Entrar</Button>
          <Button onClick={goToSignup} className="sales-cta gap-2">Comprar <ArrowRight className="size-4" /></Button>
        </div>
      </div>
    </header>

    <section className="sales-hero relative overflow-hidden">
      <img src={screenNovaOs} fetchPriority="high" alt="Visão geral do Service Pro OS" className="absolute hidden md:block inset-0 h-full w-full object-cover object-top" />
      <div className="sales-hero-shade absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="sales-badge mb-4 inline-block rounded-full px-3 py-1 text-xs font-bold sm:text-sm">NÃO DEIXE MAIS UM ATENDIMENTO SEM REGISTRO.</p>
        <h1 className="max-w-3xl font-display text-3xl font-extrabold leading-tight text-brand-ink-foreground sm:text-5xl">Emita suas ordens de serviço sem complicação.</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-brand-ink-muted">Cliente, aparelho, fotos e valores em uma OS pronta para imprimir ou compartilhar. No celular ou computador.</p>
        <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-1">
          {isDecemberOffer() && <span className="text-lg font-semibold text-brand-ink-muted line-through">{formatPlanPrice(lifetimeNormalPrice)}</span>}
          <span className="font-display text-5xl font-extrabold leading-none sales-price">{formatPlanPrice(lifetimePlan.amount)}</span>
          <span className="pb-1 text-sm font-semibold text-brand-ink-foreground">pagamento único · acesso vitalício</span>
        </div>
        {isDecemberOffer() && <p className="mt-2 text-sm font-semibold text-brand-ink-foreground">Preço normal previsto {formatPlanPrice(lifetimeNormalPrice)} · economize {formatPlanPrice(lifetimeDecemberSaving)} em dezembro</p>}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg" className="sales-cta h-12"><a href="/comprar">Garantir acesso vitalício <ArrowRight className="size-4" /></a></Button><Button asChild size="lg" variant="outline" className="h-12 bg-card"><a href="/conhecer">Acesse e conheça o sistema <ArrowRight className="size-4" /></a></Button></div>
        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-brand-ink-foreground"><span className="inline-flex items-center gap-2"><Users className="size-4 text-brand-highlight"/>+300 usuários ativos</span><span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-brand-highlight"/>7 dias de garantia</span></p>
      </div>
    </section>

    <section aria-labelledby="vitalicio-vs-mensal" className="sales-violet-band py-12 sm:py-16"><div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
      <div className="min-w-0"><p className="text-sm font-bold uppercase tracking-widest opacity-80">Chega de mensalidade</p><h2 id="vitalicio-vs-mensal" className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Pague uma vez. Use todos os dias.</h2><p className="mt-4 max-w-xl leading-7 opacity-90">Enquanto outros sistemas cobram todo mês, no Service Pro OS você paga {formatPlanPrice(lifetimePlan.amount)} uma única vez e o sistema é seu.</p><Button asChild size="lg" className="sales-cta mt-7 h-12"><a href="/comprar">Quero o sistema vitalício <ArrowRight className="size-4" /></a></Button></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-current/20 p-5 opacity-80"><p className="text-sm font-bold uppercase">Mensalidade de R$ 29,90</p><p className="mt-3 font-display text-3xl font-extrabold line-through">R$ 358,80</p><p className="mt-2 text-sm">em 12 meses — e continua cobrando.</p></div>
        <div className="rounded-lg bg-card p-5 text-card-foreground shadow-xl"><p className="sales-violet-text text-sm font-bold uppercase">Service Pro OS vitalício</p><p className="mt-3 font-display text-3xl font-extrabold">{formatPlanPrice(lifetimePlan.amount)}</p><p className="mt-2 text-sm text-muted-foreground">uma única vez, sem renovação automática.</p></div>
        <ul className="grid gap-2 text-sm sm:col-span-2">{["Sem boleto todo mês","Acesso pelo celular e computador","7 dias de garantia ou seu dinheiro de volta"].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0" />{t}</li>)}</ul>
      </div>
    </div></section>

    <section id="acesse-e-conheca" className="border-y bg-accent py-10 sm:py-14"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between"><div><p className="text-xs font-bold uppercase text-primary">Antes de comprar</p><h2 className="mt-2 font-display text-3xl font-bold">Acesse e conheça</h2><p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">Veja a visão geral e as áreas do sistema. Sem e-mail, sem cadastro. Quando decidir começar, garanta sua licença vitalícia.</p></div><Button asChild size="lg" className="shrink-0"><a href="/conhecer">Conhecer o sistema <ArrowRight className="size-4"/></a></Button></div></section>

    <section id="por-dentro" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-widest text-primary">Por dentro do sistema</p><h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Veja como é trabalhar com o Service Pro OS</h2><p className="mt-4 leading-7 text-muted-foreground">Conheça as telas que ajudam a registrar e acompanhar suas ordens de serviço.</p></div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            { src: screenNovaOs, alt: "Lista de ordens de serviço com cliente, aparelho, status e valores", title: "Ordens de serviço com valores", desc: "Cliente, aparelho, fotos e valores em um registro organizado." },
            { src: screenBanc, alt: "Bancada com aparelhos em atendimento por etapa", title: "Bancada organizada", desc: "Veja as ordens abertas, em processo e finalizadas." },
            { src: screenCli, alt: "Cadastro e busca de clientes", title: "Cliente ligado ao atendimento", desc: "Encontre o cliente e consulte o histórico de suas ordens." },
          ].map((shot) => <figure key={shot.title} className="overflow-hidden rounded-lg border bg-card shadow-lg">
            <img src={shot.src} alt={shot.alt} loading="lazy" className="aspect-[8/5] w-full object-cover object-top" />
            <figcaption className="p-5"><h3 className="font-display text-lg font-bold">{shot.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{shot.desc}</p></figcaption>
          </figure>)}
        </div>
      </div>
    </section>

    <section id="problema" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-widest text-primary">O problema de verdade</p><h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Você conserta bem. O que cansa é o resto.</h2><p className="mt-4 leading-7 text-muted-foreground">OS em papel, fotos espalhadas e dificuldade para encontrar um atendimento. Centralize o registro do aparelho no Service Pro OS.</p></div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { title: "O caderno que se perde", problem: "Papel rasga, molha e leva junto o histórico do serviço.", solution: "Cada OS fica salva, com número, cliente, aparelho e etapa — encontre por nome, CPF ou número." },
            { title: "“Isso não estava assim”", problem: "Sem registro da entrada, é sua palavra contra a do cliente.", solution: "Checklist e até 6 fotos na abertura da OS, impressos no documento que o cliente recebe." },
            { title: "Qual aparelho está em atendimento?", problem: "Sem uma OS organizada, fica difícil saber em que etapa cada aparelho está.", solution: "Consulte a bancada e acompanhe as ordens abertas, em processo e finalizadas." },
          ].map((item) => <article key={item.title} className="rounded-lg border bg-card p-6"><h3 className="font-display text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.problem}</p><p className="mt-4 flex gap-2 text-sm font-medium leading-6"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{item.solution}</p></article>)}
        </div>
      </div>
    </section>



    <section id="recursos" className="scroll-mt-24 border-y bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-widest text-primary">Recursos</p><h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">O essencial para emitir sua OS</h2><p className="mt-4 leading-7 text-muted-foreground">Um sistema simples para registrar o atendimento, preparar o documento e acompanhar a bancada.</p></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => <article key={feature.title} className="rounded-lg border bg-card p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg"><span className="grid size-11 place-items-center rounded-md bg-primary/10 text-primary"><feature.icon className="size-5" /></span><h3 className="mt-5 font-display text-lg font-bold">{feature.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p></article>)}
        </div>
      </div>
    </section>

    <section id="como-funciona" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div><p className="text-sm font-bold uppercase tracking-widest text-primary">Comece sem complicação</p><h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Da compra à sua primeira OS</h2><p className="mt-4 leading-7 text-muted-foreground">Compre o acesso vitalício com pagamento seguro. Depois da confirmação, crie a senha pelo link recebido no e-mail. Sem mensalidades e sem novas cobranças para usar os recursos incluídos.</p><Button className="mt-7 gap-2" size="lg" onClick={goToSignup}>Comprar sistema vitalício <ArrowRight className="size-4" /></Button></div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[{n:"01",title:"Garanta seu acesso",desc:"Informe seus dados e faça o pagamento único."},{n:"02",title:"Crie sua senha",desc:"Após o pagamento confirmado, conclua o cadastro pelo link enviado ao e-mail."},{n:"03",title:"Organize a rotina",desc:"Use o sistema com nossa garantia de reembolso de 7 dias."}].map((step) => <div key={step.n} className="rounded-lg border bg-card p-5"><p className="font-display text-3xl font-extrabold text-primary">{step.n}</p><h3 className="mt-4 font-bold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{step.desc}</p></div>)}
          </div>
        </div>
      </div>
    </section>


    <section className="py-12"><div className="mx-auto max-w-5xl px-5 sm:px-8"><div className="sales-violet-card grid gap-5 rounded-lg border-2 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"><div className="min-w-0"><p className="sales-violet-text text-sm font-bold uppercase">Cada OS sem registro é um risco</p><h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">Comece o próximo atendimento já organizado.</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Fotos na entrada, senha do aparelho, OS em PDF e aviso para compartilhar pelo WhatsApp.</p></div><Button asChild size="lg" className="sales-violet-band h-12 shrink-0"><a href="/comprar">Comprar agora <ArrowRight className="size-4" /></a></Button></div></div></section>

    <section id="planos" className="scroll-mt-24 border-y bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-widest text-primary">Vitalício</p><h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Seu emissor de OS. Um único pagamento.</h2><p className="mt-4 text-muted-foreground">Sistema de emissão de ordens de serviço por R$ 37,00 por empresa, em pagamento único. Acesso vitalício, sem mensalidade e com 7 dias de garantia.</p></div>
        <div className="mx-auto mt-10 grid max-w-xl gap-5">
          {plans.map((plan) => <article key={plan.name} className={`relative flex flex-col rounded-lg border bg-card p-6 ${plan.featured ? "border-primary shadow-xl ring-1 ring-primary/20" : ""}`}>
            {plan.featured && <span className="sales-badge absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-bold">{isDecemberOffer() ? 'Condição especial de dezembro' : 'Acesso vitalício'}</span>}
            <h3 className="font-display text-xl font-bold">{plan.name}</h3><p className="mt-2 text-sm text-muted-foreground">{plan.detail}</p>
            <p className="mt-6"><span className="font-display text-3xl font-extrabold">{plan.price}</span><span className="text-sm text-muted-foreground">{plan.period}</span></p>
            <LifetimeOfferReference />
            <p className="mt-3 text-xs leading-5 text-muted-foreground">{plan.equivalent}</p><p className="mt-6 font-semibold">Incluído na licença</p><ul className="mt-4 grid gap-3 text-sm text-muted-foreground">{included.map((benefit) => <li key={benefit} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" /><span>{benefit}</span></li>)}</ul><div className="h-7" />
            <Button asChild variant={plan.featured ? "default" : "outline"} className="sales-cta mt-auto w-full gap-2 self-end"><a href={`/comprar?plano=${plan.id}`}>Comprar sistema vitalício <ArrowRight className="size-4" /></a></Button>
            
          </article>)}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">Licença de emissão de OS por empresa. Funções adicionais não fazem parte da promessa desta oferta. Recursos já incluídos nas licenças dos clientes atuais são preservados.</p>
        <div className="mx-auto mt-8 max-w-3xl border-y py-6 text-center"><ShieldCheck className="mx-auto size-7 text-primary" /><h3 className="mt-3 font-display text-xl font-bold">Nossa garantia: 7 dias ou seu dinheiro de volta</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">O Service Pro OS oferece reembolso integral em até 7 dias corridos após a compra. Se não for para você, devolvemos seu dinheiro conforme nossa política.</p><a href="/reembolso" className="mt-3 inline-block text-sm font-semibold text-primary underline">Consultar política de reembolso</a></div>
      </div>
    </section>

    <section className="py-16 sm:py-20"><div className="mx-auto max-w-3xl px-5 sm:px-8"><h2 className="font-display text-3xl font-extrabold">Antes de começar</h2><div className="mt-8 divide-y border-y">{[
      { question: "Como recebo meu acesso?", answer: "Você pode pagar primeiro e criar sua senha pelo link enviado após a confirmação. Também pode criar uma conta antes de comprar. O acesso é liberado após o pagamento confirmado." },
      { question: "Funciona em computadores e celulares?", answer: "Sim. Acesse o Service Pro OS pelo navegador do computador ou do smartphone, sem instalar. Use a mesma conta nos dois dispositivos." },
      { question: "O que acontece se eu criar a conta sem comprar?", answer: "Você pode abrir a prévia sem informar e-mail. As abas permanecem bloqueadas; quando quiser usar, garanta sua licença vitalícia." },
      { question: "Preciso pagar de novo para continuar usando?", answer: "Não. A licença vitalícia mantém o acesso aos recursos incluídos sem mensalidade e sem renovação." },
      { question: "O que está incluído no vitalício?", answer: "Emissão de ordens de serviço com cliente, aparelho, checklist, fotos e valores; PDF, impressão, histórico e acompanhamento na bancada. A oferta é focada em OS, sem prometer funções extras." },
      { question: "O sistema envia mensagens automaticamente no WhatsApp?", answer: "Não. Ele prepara o aviso e o PDF da OS. Você abre seu WhatsApp, confirma o destinatário e compartilha ou anexa o documento." },
      { question: "E se eu não gostar do sistema?", answer: "Você tem 7 dias corridos após a compra para solicitar reembolso integral. A licença não possui renovação automática." },
    ].map((item) => <details key={item.question} className="py-5"><summary className="cursor-pointer font-semibold">{item.question}</summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.answer}</p></details>)}</div></div></section>

    <section className="py-16 sm:py-20"><div className="mx-auto max-w-4xl px-5 text-center sm:px-8"><span className="mx-auto grid size-14 place-items-center rounded-lg bg-primary/10 text-primary"><Wrench className="size-7" /></span><h2 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">Pronto para organizar sua assistência?</h2><p className="mx-auto mt-4 max-w-xl leading-7 text-muted-foreground">Emita suas ordens de serviço por R$ 37,00 em pagamento único, sem mensalidades. Você tem 7 dias de garantia.</p><Button size="lg" className="mt-7 gap-2" onClick={goToSignup}>Garantir acesso vitalício <ArrowRight className="size-4" /></Button><p className="mt-3 text-xs text-muted-foreground">Já tem conta? <a className="font-semibold text-primary underline-offset-4 hover:underline" href="/" onClick={(e) => { e.preventDefault(); goToLogin("rodape"); }}>Entre aqui</a></p></div></section>

    <footer className="border-t"><div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8"><div><span className="font-display font-bold text-foreground">Service Pro OS</span><span className="ml-2">Emissão de ordens de serviço</span></div><p className="flex flex-wrap gap-3"><a href="/termos" className="underline">Termos</a><a href="/privacidade" className="underline">Privacidade</a><a href="/reembolso" className="underline">Reembolso</a><span>© {new Date().getFullYear()} Service Pro OS</span></p></div></footer>
  </main>;
}

