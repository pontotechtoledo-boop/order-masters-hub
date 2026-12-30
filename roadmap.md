## Acesso do Reinaldo liberado manualmente (24/12/2026)
- [x] Senha definida diretamente na conta reinaldobabr@gmail.com e e-mail confirmado; login testado e aceito.
- [x] Compra vitalícia da Realltec Receptores marcada como ativada e link de convite antigo removido.
- [ ] Conferir com o proprietário que ele entrou no painel com a senha enviada.

## Ajuda discreta no login (24/12/2026)
- [x] Remover aviso fixo e abrir duas opções em “Esqueci minha senha”: recuperação e primeiro acesso com guia.
- [x] Conferir celular e computador, escolha das opções, retorno ao login e envio simulado de recuperação, sem e-mails reais.
- [ ] Publicar — o proprietário fará a publicação.

## Primeiro acesso após compra (24/12/2026)
- [x] Criar senha na própria compra após pagamento verificado, mantendo ativação por e-mail.
- [x] Adicionar entrada automática após salvar senha e orientação de recuperação no login, sem expor contas.
- [x] Testar autorização (comprador correto, outra compra, link inválido, pendente/reembolsada, senha fraca) e conferir formulário no celular/computador com pagamento e autenticação simulados.
- [ ] Publicar o novo primeiro acesso — aguarda publicação; entrada automática com pagamento real não exercitada nesta sessão.

## Oferta de R$ 37 — site, pagamento e Meta (24/12/2026)
- [x] Preço de teste Stripe atualizado para R$ 37 em pagamento único; catálogo e comunicação focados em OS, preservando funções existentes.
- [x] Telas conferidas em 393px e 1280px; pagamento de teste abriu com R$ 37 e cartão, sem telefone. 72 testes passaram, incluindo valores antigos de R$ 127 para liquidação/estorno. Nenhum pagamento completo realizado; Pix não confirmado nesta sessão.
- [x] Arte e texto de R$ 37/OS preparados na Meta e conferidos; anúncio ativo de R$ 127 não substituído, orçamento e situação preservados conforme escolha do proprietário.
- [x] Site publicado com R$ 37 (landing e compra conferidas no endereço oficial), preço real de R$ 37 confirmado e descrição do produto no pagamento ajustada para OS; anúncio ativo trocado pela versão com link de acompanhamento no WhatsApp, autorizado pelo proprietário em 24/12.
- [ ] Veiculação do anúncio — campanha ativa, mas saldo pré-pago da conta Meta está em R$ 0,00; depende de o proprietário adicionar saldo.
- [ ] Compra real completa de R$ 37 (Pix/cartão, e-mail de ativação) — nenhuma cobrança feita; depende de uma compra real.

## Correções após pedido de reembolso (19/12/2026)
- [x] Causa localizada nos dados da conta: 5 OS idênticas gravadas em 6 segundos (botão sem bloqueio) e a primeira OS levou ~50 s por causa das fotos; primeira OS da empresa saiu como nº 5; CPF obrigatório levou a CPF fictício.
- [x] Botões de salvar bloqueiam cliques repetidos; fotos reduzidas e enviadas em paralelo; CPF/CNPJ e e-mail do cliente opcionais; numeração de OS por empresa; Bancada mostra OS em situações intermediárias. Testes das listas passaram e build OK.
- [ ] Conferir gravação de cliente e OS com fotos numa conta real no celular — não foi possível entrar em uma conta nesta sessão.
- [ ] Aplicar oferta de R$ 37 focada só em OS (preço, página de vendas, anúncios) — escopo confirmado: site, pagamento e anúncio; execução acima.

## Pagamento objetivo (05/12/2026)
- [x] Desativar Link e coleta de telefone no pagamento público e autenticado, preservando Pix, cartão e carteiras com cartão.
- [x] 35 testes passaram; pagamento de teste aberto com Pix em reais e cartão, sem Link nem telefone. Conferido no celular e computador, sem cobrança; tentativa encerrada. Publicação ainda necessária.

## Oferta vitalícia — dezembro de 2026
- [x] Tela interna passa a ser “Minha licença”: removidos o título “Assinatura”, a coluna “Plano atual” e os nomes Mensal/Trimestral/Anual; permanecem situação, comprovantes, “Gerenciar cobrança” para períodos já pagos e a oferta vitalícia. Conferido no celular e no computador.
- [x] Implementar compra única de R$ 127, ativação segura, acesso permanente e revogação por reembolso; funções do banco reconhecem o vitalício. Validação completa de pagamento continua separada abaixo.
- [x] Trocar chamadas comerciais e metadados para vitalício; aplicar amarelo com azul e branco. Landing, compra e prévia conferidas em 393px e 1280px, sem erros ou corte horizontal.
- [x] Destacar dezembro sem desconto inventado; remover destaque automaticamente em janeiro, mantendo preço. 31 testes de planos, compra e pagamentos passaram; atualização automática sem erros.
- [x] Registrar roteiro da atualização em .lovable/reviews/lifetime-update.md; módulos mensais, cache, tutoriais e caixa avançado continuam futuros e fora desta retomada.
- [x] Exibir R$ 327 como preço normal previsto e economia de R$ 200 na condição de dezembro, na landing, compra e prévia; preço anterior praticado não confirmado, sem alegar histórico nem mudar cobrança.
- [ ] Liberar Pix — configuração real consultada: pix.available=false; depende de aprovação/disponibilidade da Stripe, não de habilitar texto no site.
- [ ] Publicar oferta e sincronizar preço de R$ 127 para vendas reais — preço one_time de 12700 BRL confirmado nos testes, ainda ausente no catálogo live; depende da publicação pelo proprietário.
- [ ] Validar pagamento completo, ativação por e-mail, acesso e reembolso vitalício — preview usa pagamento live e o preço ainda não foi sincronizado; nenhuma cobrança criada nesta retomada.

# Roadmap PontoTech Toledo

## Validação geral solicitada em 13/11/2026
- [x] Executar os 50 testes existentes e conferir páginas públicas; 9 verificações de cadastro no banco passaram. Testes SQL de assinatura bloqueados por permissão de diagnóstico, sem alterar permissões.
- [x] Conferir sessão real, assinatura e 13 áreas; 11 áreas no celular, PDF baixado e relatórios com vendas existentes. Gravações não repetidas; limitações em validation-report.md.
- [x] Conferir segurança, pagamentos e e-mails sem criar cobranças ou modificar dados: assinatura live ativa, habilitação Stripe completa, envios registrados; renovação e recebimento ainda não comprovados, análises aprofundadas desatualizadas.
- [x] Entregar parecer de prontidão comercial com evidências e pendências em validation-report.md: início acompanhado, não certificação integral.
- [ ] Inserir vídeos tutoriais — aguarda arquivos que o usuário enviará amanhã; não implementar agora.
- [ ] Cache, controle completo de caixa e demais ampliações — adiados pelo usuário; não implementar nesta validação.

## Abertura, suporte e publicação
- [x] Login em /, página comercial em /landingpage e /auth preservado — conferidos computador e celular, sem erros
- [x] Botão flutuante de suporte por e-mail — destino pontotechtoledo@gmail.com conferido
- [ ] Conferir telas e solicitar publicação; campanha aguarda medição publicada verificada

## Campanha Google Search e medição
- [x] Registrar textos, palavras-chave e orçamento de R$ 10/dia aprovados; confirmar que só a ação no Google estava configurada
- [x] Conectar recibos pagos Stripe à medição com bloqueio regional sem aviso e opção de recusa
- [ ] Publicar e conferir versão pública e confirmação de compra antes de criar campanha — 14 testes e build OK; navegador verificou bloqueio regional, deduplicação e recusa com evento simulado; compra e recebimento Google não verificados
- [ ] Criar campanha aprovada após verificações e cartão de criação

## Google Search Console e sitemap
- [x] Conectar a conta Google e conferir sitemap público com oito páginas e indicação em robots.txt
- [x] Publicar confirmação de propriedade, verificar o site e enviar sitemap ao Google — confirmação presente no HTML público, propriedade siteOwner e envio aceito (HTTP 204)

## Compatibilidade e novos testes
- [x] Destacar computadores e celulares na página de vendas — verificado em 393px sem rolagem horizontal; publicação do texto ainda necessária
- [x] Apagar todas as contas, registros e arquivos da aplicação — conferidos zero usuários, zero registros nas 23 tabelas e zero arquivos; estrutura e configuração Stripe preservadas, cobranças externas não canceladas

## Liberação automática Stripe real
- [x] Confirmar webhook live e eventos existentes; corrigir vínculo da primeira fatura com checkout persistido e recuperação de metadados Stripe; painel consulta acesso live a cada 5 segundos. 24 testes, replay assinado 2× HTTP 200 e assinatura sandbox vinculada ao proprietário confirmados
- [ ] Confirmar liberação das abas em produção após pagamento live — depende de publicar esta versão e de uma compra real; nenhuma cobrança real realizada

## Prints para vídeo de divulgação
- [x] Capturar páginas funcionais do sistema sem dados pessoais e entregar imagens organizadas — 16 PNGs e ZIP; assistência demonstrativa vazia, liberação apenas simulada no navegador para captura

## Página de venda e compra antes da senha
- [ ] Criar seção “Acesse e conheça” com prévia pública sem e-mail, abas bloqueadas e botão de assinatura Stripe
- [ ] Reforçar azuis e urgência honesta no início da landing, com identidade própria
- [ ] Adicionar compra Stripe antes da senha com vínculo seguro e conclusão por e-mail
- [ ] Preservar prévia bloqueada e contratação autenticada existentes
- [ ] Auditar publicação, três planos, pagamento, renovação e entrega de e-mail — três preços live confirmados, 34 testes e build OK; envios registrados, sem prova de recebimento; compra pública ainda requer revisão de segurança dos tokens e continuidade, publicação e validação live

## Cadastro e identidade da assistência
- [x] Remover nome de empresa imposto por e-mail e conferir cadastro atual
- [x] Exigir CPF/CNPJ válido e guardar no cadastro da assistência
- [x] Confirmar e-mail único e mostrar retorno claro para cadastro repetido
- [x] Tornar orientação de senha intuitiva, mantendo proteção contra vazamentos
- [x] Validar regras e telas — 30 testes, 9 regras no banco, cadastro repetido bloqueado e nome PontoTech confirmado no painel

## Prévia antes da assinatura e textos de acesso
- [x] Simplificar e-mail no login e textos de cadastro/confirmação, mantendo requisitos de senha e proteção contra senhas vazadas
- [x] Mostrar o menu e visão prévia sem permitir operações para contas sem assinatura, com contratação Stripe em janela
- [x] Oferecer conhecer o sistema e escolher plano na landing, mantendo compra vinculada à conta confirmada
- [x] Conferir três preços live e eventos de reembolso, testar telas e fluxo de contratação

## Revisão de acesso e garantia Stripe
- [x] Destacar garantia própria de reembolso de 7 dias, sem atribuí-la ao Stripe
- [x] Impedir uso sem assinatura paga e remover fallback de trial antigo no banco e na consulta de assinatura
- [x] Corrigir confirmação paga entregue fora de ordem; preservar renovação durante/depois da tolerância e validar preço/ciclo na troca agendada
- [x] Validar 18 testes, 7 regras de banco e páginas em computador/celular sem erros
- [ ] Validar troca trimestral/anual efetiva e primeira renovação live — depende da publicação e de pagamento/renovação real; aplicativo instalado, chaves e três planos live confirmados; troca de ciclo continua agendada para próxima renovação

## Retorno ao Stripe
- [x] Restaurar contratação embutida, cadastro sem teste grátis e gestão da assinatura
- [x] Remover integração ativa Hotmart preservando registros e períodos pagos
- [x] Processar confirmação, renovação, falha e reembolso Stripe com segurança e e-mail
- [x] Validar compra mensal de teste aprovada, período até 05/12/2026 e replay seguro do evento invoice.paid
- [x] Confirmar domínio de envio verificado e telas no computador/celular sem erros
- [ ] Liberar produção — depende somente da publicação; aplicativo e chaves live confirmados, três preços ativos e eventos de reembolso/contestação adicionados
- [ ] Confirmar entrega na caixa de entrada e primeira cobrança live — depende da publicação e da liberação Stripe

## E-mails de compra e renovação Hotmart
- [x] Preparar envio de e-mail com link https://serviceproos.app/auth após confirmação de compra ou renovação
- [x] Preservar convite para criar senha no primeiro acesso e senha existente nas renovações
- [x] Validar confirmação e proteção contra duplicação — seis testes aprovados
- [ ] Confirmar entrega real — depende da verificação DNS de notify.serviceproos.app e publicação

## Renovação real Hotmart não reconhecida
- [x] Confirmar recebimento de compra aprovada e diagnóstico `unknown_plan`
- [x] Corrigir identificação por oferta Hotmart e validar os três planos; 20 testes aprovados e build automático OK
- [x] Liberar reenvio somente do evento aprovado que falhou, sem alterar a validade manualmente
- [ ] Reprocessar compra real — depende de publicação e reenvio pela Hotmart; payload original não disponível para replay seguro
- [x] Corrigir bloqueio pelo trial expirado: escrita passa a consultar a assinatura live e respeitar os sete dias de tolerância
- [x] Validar na sessão de Cristiano acesso de escrita autorizado, painel disponível e seis testes determinísticos no banco; aviso persiste porque a compra real ainda não atualizou a validade

## Login por e-mail e assinatura Hotmart
- [x] Alterar login para e-mail e manter recuperação de senha
- [x] Mostrar os três links Hotmart na assinatura interna com situação e vencimento
- [x] Validar formato do e-mail, recuperação sem e-mail, assinatura autenticada e tela de contratação no painel; 14 testes aprovados e build automático OK

## Informações comerciais e identidade do site
- [x] Detalhar benefícios reais e recursos incluídos nos três planos sem mudar o design
- [x] Renomear o título interno de Plataforma para Assinaturas/Administração
- [x] Substituir o favicon por uma chave técnica e validar páginas e navegação

## Avisos e documentos pelo WhatsApp
- [x] Gerar PDF da OS e da garantia para baixar e compartilhar com aviso pelo WhatsApp pessoal
- [x] Oferecer envio opcional de recebimento e finalização, preservando os status e aprovação de orçamento
- [x] Validar geração, download e seleção do telefone em sessão autenticada; confirmação do envio e compartilhamento nativo dependem do WhatsApp/dispositivo do usuário

## Fotos, orçamento e ajustes atuais
- [x] Seleção de garantia com cinco OS recentes e busca por número, nome e CPF
- [x] Persistir fotos privadas e incluí-las nas miniaturas da impressão
- [x] Oferecer formatos A4, térmica 80 mm e 58 mm para OS e garantia
- [x] Implementar orçamento por link com aprovação/recusa registrada
- [x] Fechar menu no celular ao navegar, corrigir margens e simplificar Administração
- [x] Validar gravação de foto, recarga, aprovação pública, leitura no painel e impressão com imagem carregada; impressora física depende do equipamento do cliente

## Listas, numeração e revisão de edição
- [x] Limitar garantias, histórico de vendas e aparelhos em loja a cinco sem filtros
- [x] Pesquisar garantias e aparelhos por número da OS, nome e CPF; vendas por datas
- [x] Vincular automaticamente o número da garantia à OS no banco e na emissão
- [x] Revisar edição de OS, garantias e clientes e validar gravação e recarga autenticadas

## Ajustes de navegação e garantia
- [x] Remover cabeçalhos repetidos e manter boas-vindas somente na Visão geral
- [x] Corrigir corte horizontal da janela de garantia e manter um botão de emissão na aba
- [x] Expandir o menu e voltar ao topo ao selecionar abas ou cartões
- [x] Validar os ajustes no computador e celular

- [x] Ativar dados e acesso seguro
- [x] Criar estrutura visual e navegação responsiva
- [x] Implementar painel operacional
- [x] Implementar ordens, clientes, garantias, estoque e financeiro
- [x] Implementar administração SaaS
- [x] Validar desktop e celular
- [x] Aplicar identidade visual PontoTech Toledo em azul técnico, com Sora e Manrope

## Controles operacionais reais

- [x] Separar cadastros de clientes, estoque, ordens e garantias
- [x] Permitir pesquisar e selecionar clientes por nome ou documento nas ordens
- [x] Implementar movimentações e baixa automática de peças pelo consumo da ordem
- [x] Implementar geração de PDF e impressão para ordens e garantias

## Próximas integrações

- [ ] Configurar entrega de garantias por e-mail
- [ ] Entrega de garantias por e-mail — fora do escopo desta entrega

## Assinaturas (entrega atual)
- [x] Criar página de contratação com os três planos e checkout seguro vinculado à empresa
- [x] Conectar a página de contratação à opção Minha assinatura do painel
- [ ] Retomar validação autenticada do checkout e conferir regras já instaladas
- [ ] Cadastro público na tela inicial e teste único de 3 dias no primeiro acesso
- [ ] Atualizar anual para R$ 299,90 e validar contratação dos três ciclos
- [ ] Configurar três preços e validar periodicidade e tributos
- [ ] Implementar contratação, consulta, portal e troca de ciclo
- [ ] Aplicar confirmação de pagamento, tolerância e proteção de escrita
- [ ] Validar testes, isolamento e telas em computador/celular
- [ ] Validar pagamento completo — depende do checkout externo
- [ ] Habilitar pagamentos reais — depende da ativação da conta no novo provedor

## Fluxo da OS e vitrine na landing (entrega atual)
- [x] Transformar "Nova ordem" em fluxo de 3 passos: Cliente → Aparelho e defeito → Peças, valores e conclusão
- [x] Capturar telas reais (visão geral, nova OS, garantia) e criar seção "Por dentro do sistema" na landing
- [x] Validar build, testes e navegação no computador e celular

## Migração Paddle → Stripe (entrega atual)
- [x] Criar produto Service Pro OS com preços mensal (R$ 29,90), trimestral (R$ 69,90 a cada 3 meses) e anual (R$ 299,90) em BRL
- [x] Migrar checkout, portal de cobrança e troca de plano do Paddle para Stripe (checkout embutido)
- [x] Reescrever webhook /api/public/payments/webhook para eventos Stripe mantendo process_subscription_payment
- [x] Remover código Paddle (paddle.ts, paddle.server.ts, use-paddle-checkout) e validar build/testes
- [x] Testar compra aprovada em sandbox (cartão 4242): assinatura ativada, período correto, painel liberado, troca de plano mensal→trimestral confirmada
- [ ] Usuário concluir formulário de ativação no Stripe; depois instalar o aplicativo Lovable na conta real e concluir a conferência de pagamentos

## Landing de conversão e correções (entrega atual)
- [x] Nova chamada, seção de problemas reais e preços sem recursos bloqueados
- [x] Botão único para enviar PDF e aviso no WhatsApp
- [x] Corrigir lista de clientes cortada e etapa que pulava na nova OS
- [x] Menu mostra Assinaturas/Administração

## Separar Assinatura e Administração
- [x] Abas separadas no grupo Plataforma

## Ajustes operacionais solicitados em 07/11/2026
- [x] Conferir implementação externa e completar apenas os ajustes faltantes (08/11/2026)
- [x] Atalho para nova OS no topo e aviso de dados da empresa — atalho existente conferido; aviso permanece até dados completos
- [x] Identificar produtos por SKU e assistência por OS nos relatórios — SKU na tela e impressão, OS em lançamentos vinculados
- [x] Limitar listas iniciais a cinco e adicionar busca de clientes no PDV — corrigidos OS/clientes, buscas no estoque, CPF sem pontuação e filtros de garantias sem corte
- [x] Unificar cadastro de itens e remover campos redundantes — removida ação “Nova peça” duplicada; formulário existente preservado
- [x] Validar testes e telas autenticadas em computador e celular — 10 testes aprovados; nova OS, cadastro de item, buscas e coluna SKU conferidos sem gravação de dados
- [ ] Conferir relatório com vendas reais — conta atual sem vendas no período; nenhuma venda ou cobrança criada para o teste

## Verificação das alterações da Hotmart
- [x] Executar os testes existentes de planos, acesso e integração Hotmart
- [x] Usar os tipos gerados na chamada de processamento de eventos Hotmart
- [x] Confirmar build automático aprovado, páginas sem erros e webhook com GET 200 / POST sem chave 401
- [ ] Confirmar relatório separado da verificação completa de tipos — não disponibilizado pela verificação automática
- [ ] Confirmar compra aprovada e recebimento do primeiro acesso — depende de compra de teste na Hotmart
- [x] Verificar endereço publicado da Hotmart — GET 200 e resposta de saúde correta
- [ ] Realizar teste originado na Hotmart e conferir processamento — depende de envio pelo painel Hotmart e e-mail de teste acessível ao usuário; nenhum evento Hotmart registrado na consulta atual

## Emissão de OS e garantia (04/12/2026)
- [x] Bloquear pesquisa e troca de OS na emissão contextual; seleção livre na aba Garantias. Testados OS, documento e bancada com OS real no celular e computador; 12 testes passaram, sem emitir novo certificado.
- [x] Adicionar retorno visível ao sistema na tela de impressão/PDF, inclusive no celular
- [x] Permitir abrir a emissão de garantia da OS dentro da janela do documento
- [x] Validar o fluxo autenticado no computador e no celular

## Lembretes automáticos de compra (29/12/2026)
- [x] Confirmar Gmail e prazo de duas horas; conectar Gmail sem enviar mensagens.
- [ ] Preparar automação, exclusão de pagantes, prevenção de repetição e descadastro.
- [ ] Adaptar Administração e validar com envios simulados.
- [ ] Publicar e ativar envio real — aguarda confirmação do proprietário; não disparar para contatos antigos automaticamente.
