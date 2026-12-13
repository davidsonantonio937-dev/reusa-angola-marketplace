PROMPT MESTRE DE DESENVOLVIMENTO
REUSA AO - Compra e venda de produtos em segunda mão em Angola
Compra melhor. Vende melhor. Confia mais.
 
ÍNDICE
 0. Instruções à IA
 1. Visão do projeto
 2. Utilizadores, acessos e permissões
 3. Percursos de cada utilizador
 4. Verificação, Passaporte, reputação e riscos
 5. Compra protegida: Cofre e Ponto Seguro
 6. Documentos, localização e notificações
 7. Disputas, devoluções, denúncias e avaliações
 8. Administrador
 9. Telas e navegação
10. Design, idiomas e temas
11. Validações, dados e segurança
12. Protótipo e integrações
13. Fases de desenvolvimento
14. Testes e critérios de aceitação
 
======================================================================
0. INSTRUÇÕES À IA
======================================================================
Desenvolve uma plataforma web completa, moderna, profissional, responsiva e
funcional chamada REUSA AO. Não quero apenas páginas bonitas: quero navegação,
autenticação, permissões, base de dados, funcionalidades reais e fluxos
completos.
 
- Lê todo o documento antes de programar e apresenta a arquitetura.
- Desenvolve por fases (secção 13) e testa cada uma antes de avançar.
- Não elimines nem simplifiques requisitos sem avisar.
- Não cries botões decorativos: cada botão tem de funcionar de ponta a ponta.
  Um botão que não possa funcionar fica oculto, ou desativado com explicação;
  nunca fica clicável sem efeito.
- Aspeto profissional e realista: usa textos e dados verosímeis (nunca "lorem
  ipsum"), e dá a todos os ecrãs estados de carregamento, vazio e erro.
- Não apresentes simulações como operações reais.
- Se duas regras parecerem contraditórias, pergunta antes de decidir.
 
======================================================================
1. VISÃO DO PROJETO
======================================================================
Nome: REUSA AO
Mercado: Angola
Tipo: marketplace de produtos em segunda mão
Moeda: Kwanza (Kz)
Idiomas: Português de Angola (principal) e Inglês
 
Problemas a resolver:
1. Anúncios dispersos por Facebook, WhatsApp e outras plataformas.
2. Falta de confiança: burlas, pagamentos falsos, anúncios fraudulentos,
   produtos diferentes do anunciado e roubos no momento da entrega.
 
Objetivos:
- Centralizar anúncios e facilitar a pesquisa e a comparação.
- Permitir conversa e negociação.
- Verificar a identidade de compradores e vendedores.
- Identificar e acompanhar produtos através do Passaporte.
- Alertar para sinais de risco.
- Proteger o pagamento no Cofre e a entrega no Ponto Seguro.
- Proteger igualmente o comprador e o vendedor.
- Gerir denúncias, avaliações e disputas.
 
A plataforma reduz os riscos de burla, mas não afirma que os elimina.
 
Os três pilares: CENTRALIZAÇÃO, CONFIANÇA e PROTEÇÃO.
 
======================================================================
2. UTILIZADORES, ACESSOS E PERMISSÕES
======================================================================
Há cinco perfis: Visitante, Comprador, Vendedor, Agente e Administrador.
 
Primeira entrada: "Como queres entrar na REUSA AO?"
- Entrar como Comprador
- Entrar como Vendedor
- Continuar como Visitante
Entradas separadas e discretas: "Área do Agente" e "ADMIN".
 
Regras gerais:
- Registo e login são processos diferentes. Primeiro cria-se a conta, depois
  inicia-se a sessão.
- Ninguém compra, vende, negoceia ou envia mensagens sem conta e sessão.
- Sem identidade verificada (4.1), ninguém compra, reserva, vende, cria
  anúncios nem revende.
- Comprador e Vendedor registam-se livremente.
- Agente NÃO tem registo público: só o Administrador cria a conta.
- Administradores só são criados ou autorizados pelo Administrador Principal.
- Ninguém pode comprar o seu próprio anúncio.
- Todos os perfis com conta podem editar o perfil, recuperar a palavra-passe
  (quando integrado) e terminar sessão.
- Todas as permissões são verificadas no servidor.
 
2.1. Visitante
Pode: ver a página inicial, pesquisar, filtrar, ver fotografias e vídeos,
detalhes, perfis públicos, Passaportes (só o número de proprietários e de
denúncias), avaliações e alertas de risco.
Não pode: comprar, negociar, conversar, publicar, adicionar favoritos,
denunciar, avaliar, usar a carteira ou participar em transações.
Ao tentar, mostrar: "Para comprar na REUSA AO, precisas de criar uma conta e
iniciar sessão." (adaptar a frase à ação) com os botões "Criar Conta" e
"Já tenho conta - Entrar". Depois do login, voltar ao mesmo produto.
 
2.2. Comprador
Pesquisar, favoritos, conversar, negociar, comprar, pagar, carregar
comprovativos, acompanhar a compra, levantar o produto, aceitar ou registar
problema, usar o Cofre, ver histórico, denunciar, avaliar e receber
notificações.
 
2.3. Vendedor
Publicar, editar, pausar, reativar e eliminar anúncios; conversar e negociar;
verificar identidade; criar Passaportes; revender produtos com o Passaporte;
depositar produtos no Ponto Seguro;
acompanhar vendas, Cofre e carteira; ver estatísticas, avaliações e reputação.
 
2.4. Agente
Trabalha num único Ponto Seguro. Recebe produtos dos vendedores, inspeciona,
entrega aos compradores e faz devoluções. Não vê o código secreto, não altera
preços, não mexe no dinheiro e não resolve disputas. Só vê as compras do seu
Ponto.
 
2.5. Administrador
Controlo total da gestão da plataforma (secção 8).
 
======================================================================
3. PERCURSOS DE CADA UTILIZADOR
======================================================================
 
3.1. Visitante que quer comprar
 1. Entra como visitante e pesquisa um produto.
 2. Abre o anúncio, o perfil do vendedor, o Passaporte e os alertas.
 3. Clica em "Comprar Agora".
 4. O sistema bloqueia e pede conta e sessão.
 5. Cria a conta, inicia sessão e volta ao produto.
 6. Verifica a identidade antes de comprar.
 
3.2. Comprador
 1. Regista-se e inicia sessão.
 2. Verifica a identidade (telefone, BI da frente, BI de trás e foto com o BI).
 3. Pesquisa, filtra e compara produtos.
 4. Consulta o anúncio, o Passaporte e os alertas.
 5. Conversa com o vendedor e negoceia o preço.
 6. Clica em "Comprar Agora" e vê o resumo, a taxa e o Ponto Seguro (nome,
    endereço e horário) antes de pagar.
 7. Paga à REUSA AO e carrega o comprovativo.
 8. Confirmado o dinheiro, recebe o comprovativo de compra com QR e, em área
    separada, o código secreto de 4 dígitos.
 9. Recebe o aviso de que o produto está no Ponto Seguro.
10. Vai ao Ponto com o BI e o comprovativo de compra.
11. Testa o produto na presença do Agente.
12. Se aceitar, dá o código ao Agente e leva o produto.
13. Se houver problema, não dá o código e o Agente regista a disputa.
14. Avalia o vendedor.
 
3.3. Vendedor
 1. Regista-se e inicia sessão.
 2. Verifica a identidade (telefone, BI da frente, BI de trás e foto com o BI).
 3. Publica o anúncio e, se aplicável, cria o Passaporte.
 4. Conversa com compradores e negoceia.
 5. Recebe o aviso de pagamento protegido no Cofre.
 6. Leva o produto ao Ponto Seguro com o BI e a guia de depósito.
 7. Acompanha a inspeção e confirma o registo na sua própria conta.
 8. Recebe o comprovativo de depósito e vai embora. Não precisa de
    encontrar o comprador.
 9. Quando o comprador aceita, recebe o valor menos a comissão.
10. Avalia o comprador.
 
3.4. Agente
 1. Entra na "Área do Agente" com a conta criada pelo Administrador.
 2. Usa "Receber do vendedor" para registar depósitos.
 3. Usa "Entregar ao comprador" para concluir entregas.
 4. Faz devoluções quando o sistema ou o Administrador o determinar.
 
3.5. Administrador
 1. Entra pela área ADMIN com autenticação própria.
 2. Cria Pontos Seguros e contas de Agente.
 3. Gere utilizadores, anúncios, verificações, pagamentos, Cofre, disputas,
    denúncias, configurações e auditoria.
 
======================================================================
4. VERIFICAÇÃO, PASSAPORTE, REPUTAÇÃO E RISCOS
======================================================================
 
4.1. Verificação de identidade (compradores e vendedores)
Obrigatória, como nas outras plataformas: a conta só fica verificada depois de
aprovada. Sem verificação aprovada, ninguém compra, reserva, vende, cria
anúncios (nem rascunhos) ou revende. Cada etapa é um ecrã próprio:
1. Telefone: usar o número escrito no registo, mostrado parcialmente oculto
   (exemplo: 923 *** 456), sem o pedir de novo. Enviar um código SMS de 6
   dígitos, válido durante 5 minutos, com 3 tentativas e o botão "Reenviar
   código" (disponível após 60 segundos). Se o número estiver errado, "Alterar
   número" corrige-o e envia novo código.
   O ecrã tem o botão "Enviar código", seis caixas para escrever o código
   recebido e o botão "Confirmar". O código nunca é mostrado na página, porque
   deve chegar por SMS ao telemóvel. No protótipo, como o SMS é simulado,
   mostrar o código numa mensagem identificada como "SMS simulado", só para
   testes.
2. BI, parte da frente: fotografia nítida.
3. BI, parte de trás: fotografia nítida. Depois, o sistema lê os dados do BI
   (nome completo, número, data de nascimento, validade e NIF, se constar) e
   mostra-os para o utilizador confirmar ou corrigir. O nome tem de ser
   coerente com o do registo.
4. Foto com o BI: o utilizador tira, na hora e com a câmara, uma fotografia do
   rosto com o BI ao lado, legível.
5. Análise automática por IA (4.9) e, se necessário, revisão do Administrador.
Em vez do BI, aceitar outro documento permitido pelo Administrador (por
exemplo, passaporte ou cartão de residente), com as mesmas etapas.
Estados: Não iniciado, Pendente, Em análise, Em revisão manual, Aprovado,
Rejeitado (com motivo e possibilidade de nova tentativa).
- Antes de começar, pedir consentimento para o tratamento dos dados e para a
  comparação do rosto, explicando para que servem.
- Quando um utilizador não verificado tenta comprar, vender, criar anúncio ou
  revender, levá-lo ao ecrã de verificação e, depois de aprovado, devolvê-lo
  ao que estava a fazer.
- Uma pessoa, uma conta: o mesmo BI não pode estar em duas contas.
- Idade mínima de 18 anos, calculada pela data de nascimento do BI.
- Documentos e selfies são confidenciais e só o pessoal autorizado os vê.
- Um BI, telefone ou conta bancária de um utilizador banido não pode ser
  usado noutra conta.
 
4.2. Passaporte do Produto (o "BI do produto")
Produtos: telemóveis, computadores, PlayStation, televisores, motas e outros
equipamentos duráveis.
Criação:
1. Gerar código único (exemplo: AO-IPHONE-8842).
2. Registar o número de série ou IMEI.
3. Fotografar o produto com o código ao lado.
4. Gravar ou carregar vídeo obrigatório de 10 segundos, com o produto ligado
   e a funcionar.
5. Submeter para validação.
Sem fotografia com código e vídeo, não há Passaporte.
 
Mostra: código, produto, categoria, data de criação, número de vendas,
histórico de proprietários e de anúncios, queixas, denúncias relevantes e
estado de verificação.
 
Regras:
- Os proprietários e as denúncias são mostrados como descrito em 4.7.
- O número de série ou IMEI é único; o mesmo produto usa sempre o mesmo
  Passaporte.
- O anúncio pode desaparecer, mas o histórico permanece.
- Produto reportado como roubado não pode ser vendido.
- Denúncias não comprovadas aparecem como pendentes, nunca como factos.
- Só uma venda concluída na plataforma muda o proprietário e o número de
  vendas.
A verificação da pessoa e a do produto são processos independentes.
 
4.3. Selos de reputação (atribuição automática)
- Bronze: 7 dias ativo e primeira venda bem avaliada.
- Prata: 30 dias, 10 vendas e avaliação superior a 4,5.
- Ouro: 50 vendas, zero reclamações e resposta rápida no chat.
- Diamante: 100 vendas, avaliação de 4,9 e 90 dias sem problemas.
Cada selo tem identidade visual própria, aparece no perfil e nos anúncios e
explica os requisitos. Selo não é o mesmo que identidade verificada.
 
4.4. Análise de risco (informa, não acusa)
- Preço muito inferior ao de referência (ex.: referência 350.000 Kz,
  anunciado 120.000 Kz).
- Fotografia usada noutro anúncio.
- Informações contraditórias (ex.: título iPhone 13, descrição Galaxy S21).
- Histórico do vendedor e do produto: anúncios, denúncias, vendas, Passaporte
  e reputação.
Níveis: Amarelo (atenção) e Vermelho (risco elevado, vários sinais). Cada
alerta explica o motivo, sem conclusões definitivas.
 
4.5. Disponibilidade do produto (reservado e vendido)
Estados do anúncio: Disponível, Em pagamento, Reservado, Vendido, Pausado e
Arquivado.
- Quando o pagamento é confirmado e o dinheiro fica no Cofre, o anúncio passa
  logo a "Reservado". A mudança é feita no servidor, de forma atómica.
- Um anúncio Reservado continua visível, mas com a etiqueta "Reservado", o
  botão "Comprar Agora" desativado (a cinzento) e "Negociar Preço" desativado.
  "Falar com Vendedor" continua ativo. Mensagem: "Este produto já foi
  comprado. Podes continuar a conversar com o vendedor, mas já não é possível
  comprá-lo."
- O servidor recusa qualquer nova compra de um produto Reservado ou Vendido,
  mesmo que o botão seja contornado.
- Se dois compradores pagarem o mesmo produto, vale o primeiro pagamento
  confirmado. O outro é avisado e reembolsado na totalidade.
- O produto volta a "Disponível" se o pagamento for rejeitado, se a compra for
  cancelada, se o prazo de depósito expirar ou se houver reembolso. Se o
  comprador não levantar o produto e este voltar ao vendedor, o vendedor
  escolhe entre reativar e pausar o anúncio.
- O produto passa a "Vendido" quando a transação fica concluída.
 
Reserva temporária durante o pagamento:
- Quando um comprador verificado clica em "Comprar Agora" e inicia o
  pagamento, o produto passa a "Em pagamento" e fica reservado para ele
  durante 30 minutos (valor configurável pelo Administrador). Mostrar-lhe um
  contador.
- Aos outros utilizadores mostrar: "Em pagamento por outro comprador. Volta a
  estar disponível às [hora] se o pagamento não for feito." A compra fica
  desativada e o chat continua ativo.
- Se o pagamento for confirmado, o produto passa a "Reservado". Se o tempo
  acabar sem pagamento, ou o comprador cancelar, volta a "Disponível"
  automaticamente.
- Se o comprovativo já foi enviado e está em análise, a reserva mantém-se até
  haver decisão, com um limite definido pelo Administrador.
- Contra abusos: só compradores com identidade verificada podem reservar;
  cada comprador só tem uma reserva ativa de cada vez; depois de 3 reservas
  expiradas em 24 horas, bloquear novas reservas durante 24 horas e avisar o
  Administrador. O Administrador pode cancelar uma reserva.
 
4.6. Ciclo de vida do anúncio vendido
- Quando o comprador levantar e aceitar o produto e o sistema confirmar que o
  dinheiro foi libertado e transferido para o vendedor, já com a comissão
  descontada (estado "Transferência concluída"), o anúncio aparece como
  "Vendido" durante 3 dias (valor configurável pelo Administrador). Passado
  esse prazo, o sistema retira-o automaticamente da pesquisa e da área
  pública ("Arquivado"). A contagem começa na transferência concluída, e não
  no pagamento nem no levantamento. Se a transferência falhar, não começa.
- Os dados do anúncio arquivado (fotos, vídeos, descrição) ficam guardados em
  privado, só para disputas e auditoria, durante o prazo definido pelo
  Administrador.
- O Passaporte, o histórico de proprietários e as denúncias (incluindo as
  feitas pelos proprietários) nunca são apagados.
- Uma compra cancelada ou reembolsada não arquiva o anúncio.
 
4.7. Ecrã do Passaporte (funcional e completo)
Acesso por nível:
- Visitante: vê o cabeçalho, o número de proprietários e o número de
  denúncias, e um bloco bloqueado: "Cria uma conta e verifica a tua identidade
  para ver o histórico completo", com os botões "Criar conta" e "Entrar".
- Utilizador registado mas não verificado: o mesmo bloco, com o botão
  "Verificar a minha conta", que leva à verificação (4.1) e, depois de
  aprovada, regressa a este Passaporte.
- Utilizador verificado: vê tudo o que está descrito abaixo.
- Administrador: vê também a identidade completa e as transações ligadas.
 
Cabeçalho (cartão no topo): fotografia do produto; código com botão "Copiar
código"; produto, marca e modelo; categoria; número de série ou IMEI
parcialmente oculto (exemplo: ******4821); data de criação; número de
proprietários; número de vendas; estado de verificação do Passaporte; e uma
etiqueta de segurança: "Sem denúncias confirmadas", "Com denúncias pendentes",
"Com denúncias confirmadas" ou "Reportado como roubado".
 
Quatro separadores:
a) Proprietários: linha cronológica vertical, com o mais recente em cima e o
   atual assinalado ("Proprietário atual"). Cada proprietário mostra:
   - ordem (1.º, 2.º...), nome e selo de reputação;
   - período de posse (de... até...; "até hoje" no atual);
   - data da compra e preço pago em Kz;
   - como obteve o produto: compra na REUSA AO com entrega no Ponto Seguro, ou
     "Registo inicial" (primeiro proprietário, sem preço);
   - estado do produto declarado na altura (Novo, Pouco Usado, Usado ou Muito
     Usado);
   - estado da transação (Concluída);
   - queixa do proprietário sobre o produto: "Sem queixa" ou o tipo e o estado
     (Pendente, Em análise, Confirmada ou Rejeitada). Ao clicar, abre o resumo
     (tipo, data, estado e resolução). O texto da queixa nunca aparece.
   Botão para inverter a ordem (mais recente ou mais antigo primeiro).
   - Utilizadores com sessão iniciada e identidade verificada veem o primeiro
     nome e a inicial do apelido (exemplo: "Mário S.").
   - Visitantes e utilizadores ainda não verificados veem só o número de
     proprietários.
   - Nome completo, BI, telefone e contactos nunca aparecem. Só o
     Administrador vê a identidade completa.
   - Aceitar esta apresentação faz parte dos Termos e Condições do registo.
b) Denúncias: lista com data, tipo, resumo, estado, resolução e o período de
   posse a que se refere (exemplo: "Durante a posse do 2.º proprietário"). Filtro
   por estado (Todas, Pendentes, Confirmadas, Rejeitadas). Neste separador a
   identidade de quem denunciou não aparece (a ligação ao proprietário só existe
   no separador Proprietários). As pendentes são marcadas como "Não
   confirmada". Botão "Denunciar este produto", que abre o formulário de
   denúncia já ligado a este Passaporte. Sem denúncias: "Sem denúncias
   registadas."
c) Anúncios anteriores: data, preço pedido, município e desfecho (vendido ou
   retirado). "Ver anúncio" só aparece se o anúncio ainda existir.
d) Resumo de segurança: reportado como roubado (Sim ou Não), número de série ou
   IMEI parcialmente oculto, estado da verificação do Passaporte, data e
   resultado da última verificação por IA (4.9), número de revendas e alertas
   de risco associados.
Botões do ecrã (todos funcionais): Copiar código; Ver anúncio (quando
existir); Denunciar este produto; Revender com Passaporte (só aparece ao
proprietário atual); Voltar ao anúncio; Criar conta, Entrar ou Verificar a
minha conta, conforme o nível.
Estados: carregamento, erro com "Tentar de novo" e vazio, em cada separador.
Todos os separadores usam dados reais da base de dados. Os dados de
demonstração incluem um Passaporte com 3 proprietários (o primeiro com "Registo
inicial"), uma denúncia pendente e uma rejeitada.
 
4.8. Revender com Passaporte
Além de "Publicar Anúncio", existe o botão "Revender com Passaporte" e a área
"Meus Produtos", onde aparecem os produtos que o utilizador comprou na
plataforma, cada um com o botão "Revender".
Regras:
- Só o proprietário atual registado no Passaporte pode revender. O código
  sozinho não chega, porque é público no Passaporte: é preciso ter sessão
  iniciada como proprietário atual.
- Dois caminhos: escolher o produto em "Meus Produtos" ou introduzir o código
  (exemplo: AO-IPHONE-8842).
- Ao introduzir o código, mostrar logo o Passaporte do produto, com os
  proprietários antigos e o próprio utilizador como proprietário atual, para
  confirmar que é o produto certo.
- Código inexistente: mostrar erro. Produto de outra pessoa: "Este produto não
  está registado em teu nome." Produto reportado como roubado: bloquear e
  avisar o Administrador.
- Preencher automaticamente: categoria, produto, marca e modelo, número de
  série ou IMEI, código do Passaporte, histórico e a descrição do anúncio
  anterior. A categoria é automática e não pode ser mudada.
- O utilizador só tem de dar: pelo menos uma fotografia nova e um novo vídeo de
  10 segundos com o produto ligado. Pode ainda alterar o preço, manter ou
  alterar a descrição, atualizar o estado (tempo de uso, defeitos, acessórios)
  e a localização, que vem do perfil.
- Nunca aceitar fotografias nem vídeos de anúncios anteriores, porque o
  produto pode ter mudado (partido, avariado). O sistema compara com os
  ficheiros de todos os anúncios anteriores do mesmo Passaporte e recusa os
  repetidos.
- Cada revenda gera um código de verificação novo e temporário (exemplo:
  R2-4831). Tem de aparecer escrito num papel ao lado do produto na fotografia
  e ser mostrado ou dito no vídeo. Assim, material antigo não serve.
- As fotografias e o vídeo da revenda são captados com a câmara da própria
  plataforma, no momento. Não aceitar ficheiros da galeria.
- O novo anúncio fica ligado ao mesmo Passaporte, que não é recriado, e passa
  pela moderação normal.
- Quando a revenda termina, o comprador passa a ser o proprietário seguinte. A
  lista de proprietários só aumenta: ninguém é removido.
- Não permitir dois anúncios ativos do mesmo produto, nem revender durante uma
  compra em curso.
- No depósito, o Agente confirma que o número de série coincide com o do
  Passaporte.
- "Publicar Anúncio" serve para produtos novos ou comprados fora da
  plataforma. Se o número de série já existir com outro proprietário, o anúncio
  fica bloqueado e segue para análise do Administrador.
- Um comprador pode ativar o perfil de vendedor na mesma conta, sem repetir a
  verificação de identidade, e alternar entre os dois perfis.
 
4.9. Verificação automática por IA (todos os ficheiros enviados)
Todo ficheiro enviado passa por uma análise automática antes de ser aceite:
documentos de identidade e foto com o BI, comprovativos de pagamento,
fotografias e vídeos de anúncios, Passaportes e revendas, fotografias e vídeos
do Agente e provas de denúncias e disputas.
O que a IA verifica:
a) Documentos (BI frente, verso e foto com o BI): legibilidade; tipo de
   documento; coerência entre frente, verso e dados do registo (nome, número
   do BI, NIF, data de nascimento); formato do número; documento fora da
   validade; sinais de edição ou montagem; fotografia de um ecrã ou de uma
   fotocópia; rosto do BI compatível com o rosto da foto com o BI; foto tirada
   na hora e não repetida; BI já usado noutra conta.
b) Comprovativos: valor, referência, número da operação, data, hora e titular
   coincidem com a transação; comprovativo já usado; sinais de edição (fontes,
   alinhamentos, metadados, compressão). Uma imagem continua a não provar o
   pagamento: só a confirmação financeira o prova.
c) Fotografias de produtos: o produto corresponde à categoria, ao título e à
   descrição (exemplo: título iPhone e foto de um Samsung); imagem tirada da
   internet ou usada noutro anúncio; foto de um ecrã; código escrito visível,
   quando exigido; recusar as que já foram usadas em anúncios anteriores do
   mesmo Passaporte.
d) Vídeos: 10 segundos, produto ligado e a funcionar, código visível, mesmo
   produto das fotografias, sem cortes nem montagem, que não seja gravação de
   ecrã nem vídeo antigo.
e) Verificação cruzada (comparar os ficheiros entre si e com os dados):
   - BI da frente, BI de trás, dados do registo (nome, número, data de
     nascimento, validade) e rosto da foto com o BI têm de ser coerentes;
   - fotografias e vídeo do mesmo produto: mesma marca, modelo, cor, riscos ou
     danos visíveis, número de série e código escrito;
   - fotografias e vídeo contra o título, a descrição, a categoria e o
     Passaporte (número de série ou IMEI);
   - revenda: ficheiros novos contra os dos anúncios anteriores (recusar os
     repetidos) e contra o estado declarado;
   - comprovativo contra os dados da transação (valor, referência, data,
     titular) e contra comprovativos anteriores;
   - fotos e vídeos do Agente (depósito e entrega) contra o anúncio e o
     Passaporte (mesmo produto, mesmo número de série);
   - provas de uma disputa contra o registo do Agente.
   Qualquer incompatibilidade gera "Atenção" ou "Suspeito" com o motivo
   claro (exemplo: "O número do BI da frente não coincide com o do verso").
Resultado: Compatível, Atenção, Suspeito ou Inconclusivo, com os motivos e o
grau de confiança, guardados na auditoria com a versão do modelo e a data.
Regras:
- A IA reduz o risco, mas não é infalível. Nunca decide sozinha rejeitar ou
  banir de forma definitiva: "Suspeito" bloqueia o passo seguinte e envia o
  ficheiro para a fila do Administrador, que aprova ou rejeita com motivo.
- O utilizador vê uma mensagem neutra, sem revelar o método: "Não conseguimos
  validar este ficheiro. Envia outro ou aguarda a revisão." Pode reenviar até
  ao limite definido pelo Administrador (exemplo: 3 tentativas).
- Várias análises "Suspeito" seguidas na mesma conta geram alerta ao
  Administrador.
- A análise é feita no servidor, nunca só no telemóvel ou no navegador.
- Ficheiros e resultados são confidenciais, protegidos e acessíveis só a
  pessoal autorizado, e guardados apenas o tempo definido pelo Administrador.
- Ecrã do Administrador "Verificações e análises por IA": fila, ficheiro,
  resultado, motivos, histórico e decisão manual.
- No protótipo, a análise pode ser simulada e identificada como tal, mas a
  arquitetura fica pronta para ligar a um serviço real.
 
4.10. Chat seguro e proteção contra negócios fora da plataforma
Contactos privados:
- O telefone, o email e o BI de um utilizador nunca aparecem a outros
  utilizadores. O perfil mostra apenas o selo "Telefone verificado". Toda a
  comunicação entre comprador e vendedor faz-se no chat da REUSA AO.
Aviso de segurança e responsabilidade (obrigatório, com texto claro):
- Banner fixo no topo de todas as conversas, por baixo do nome do utilizador e
  do produto: "Negocia e paga só pela REUSA AO. Fora da plataforma não há
  proteção e a REUSA AO não se responsabiliza por burlas." Botão "Saber mais"
  abre o texto completo.
- Cartão de sistema no início de cada conversa, com o mesmo aviso.
- Antes da primeira mensagem de uma conta, mostrar o aviso completo e pedir
  "Li e compreendi" (uma vez por conta).
- No ecrã do produto, junto a "Comprar Agora": "Compra protegida REUSA AO: paga
  e recebe só pela plataforma."
- Os Termos e Condições, aceites no registo, repetem estas regras.
Texto completo do aviso:
- Dentro da plataforma (pagamento no Cofre e entrega no Ponto Seguro), aplicam-se
  as regras de proteção, de disputa e de responsabilidade previstas nos Termos
  e na secção 5.12.
- Fora da plataforma (pagamento direto, combinar por WhatsApp ou outra rede,
  entrega sem Ponto Seguro), a REUSA AO não tem proteção a oferecer e não se
  responsabiliza por burlas ou perdas, nem consegue recuperar valores.
- Nunca escrever na interface que a plataforma é "100% segura" ou "sem risco":
  usar "protegida" e "reduz o risco".
Análise automática da conversa por IA:
- Todas as mensagens de texto, e a transcrição das mensagens de voz, são
  analisadas no servidor para detetar tentativas de levar o negócio para fora
  da plataforma.
- Sinais: números de telefone, emails, links, IBAN ou NIB; palavras como
  WhatsApp, "zap", Telegram, Instagram, Messenger; frases como "passa-me o teu
  número", "falamos lá", "paga por fora", "sem passar pela plataforma", "mais
  barato fora", "faz transferência direta" ou "envia o comprovativo no
  WhatsApp"; variações disfarçadas (letras separadas, números por extenso,
  espaços ou símbolos).
- Contactos explícitos (número, email, link, IBAN) são mascarados antes de
  chegarem ao outro utilizador, e o autor vê: "Por segurança, não podes
  partilhar contactos neste chat."
- Frases de intenção (sem contacto explícito) são entregues, mas os dois
  utilizadores veem um cartão de aviso: "Esta conversa parece querer levar o
  negócio para fora da REUSA AO. Fora da plataforma não há proteção."
- Cada ocorrência fica guardada como "conversa sinalizada", com mensagem, data,
  motivo e as mensagens à volta, durante o prazo definido pelo Administrador.
- Três sinais na mesma conta em 7 dias geram um alerta ao Administrador, que
  pode dar uma advertência, limitar o chat durante um tempo ou suspender a conta,
  com motivo registado.
- A IA não decide sozinha punir: apenas assinala. A decisão é do Administrador.
- A IA não apanha tudo e há formas de contornar. Por isso o aviso é sempre
  mostrado e as compras protegidas são a única forma de proteção.
- Privacidade: avisar no chat "Para a tua segurança, as conversas são analisadas
  automaticamente." Só o pessoal autorizado lê mensagens sinalizadas ou ligadas
  a uma disputa. As restantes não são lidas por pessoas. O aviso também consta da
  Política de Privacidade.
Mensagens de voz:
- Botão de microfone ao lado do campo de texto. Tocar (ou manter premido) para
  gravar, com contador de tempo, "Cancelar", pré-ouvir e "Enviar".
- Duração máxima configurável pelo Administrador (exemplo: 2 minutos).
- Pedir permissão ao microfone com uma explicação e, se for recusada, mostrar
  como a ativar.
- Reprodução com play e pausa, barra de progresso, duração e velocidade 1x, 1,5x
  e 2x, e indicação de "ouvida".
- O ficheiro é guardado de forma protegida e transcrito para a análise de
  segurança acima.
Outras funções mínimas do chat:
- Estado das mensagens (enviada, entregue, lida), data e hora, indicador "a
  escrever", lista de conversas com não lidas e pesquisa.
- Bloquear e desbloquear, silenciar notificações, denunciar uma mensagem ou
  conversa. Não é possível bloquear durante uma compra em curso, só denunciar.
- "Apagar conversa" só a oculta para quem apaga: o servidor mantém o registo
  para disputas.
- Fotografias e propostas de preço, como já descrito.
Envio de ficheiros e fotografias no chat:
- Botão de clipe ao lado do campo de texto, com as opções: Fotografia (câmara ou
  galeria), Documento e Proposta de preço.
- Tipos aceites: JPG, PNG, PDF (e DOC, DOCX, XLS, XLSX). Tamanho máximo por
  ficheiro e número máximo por mensagem configuráveis pelo Administrador
  (exemplo: 10 MB e 5 ficheiros). Ficheiros executáveis, comprimidos e de
  tipo desconhecido são recusados, com mensagem clara.
- Antes de enviar: pré-visualização, possibilidade de remover e barra de
  progresso. Se falhar, botão "Tentar de novo".
- Todos os ficheiros passam pela verificação do servidor (vírus) e pela análise
  por IA (secção 4.9): conteúdo impróprio, contactos ou links escritos em
  imagens e documentos (por exemplo, um número de telefone numa fotografia ou
  um IBAN num PDF). Ficheiros suspeitos ficam bloqueados e sinalizados, com o
  mesmo tratamento das mensagens sinalizadas.
- Quem recebe vê miniatura, nome, tamanho e botão "Abrir/Transferir". Imagens
  abrem em ecrã inteiro com ampliação.
- Os ficheiros são guardados de forma protegida, ficam ligados à conversa e
  podem ser usados como prova numa disputa.
- Comprovativos de pagamento enviados no chat não valem como prova de
  pagamento: o pagamento só é válido quando confirmado pelo Cofre.
 
4.11. Perfil e conta
- Foto de perfil: carregar, enquadrar e remover. Passa pela análise por IA
  (conteúdo impróprio e contactos escritos na imagem).
- Dados editáveis: biografia curta (até 200 caracteres, sem contactos),
  província, município e bairro, idioma, tema e preferências de notificações.
- O nome que consta do BI é apresentado como verificado e só pode ser alterado
  com uma nova verificação de identidade.
- Alterar telefone ou email exige código de confirmação e envia aviso para o
  contacto anterior.
- Alterar a palavra-passe pede a atual. Mostrar as sessões ativas e permitir
  terminar sessão em todos os dispositivos.
- Vendedor: alterar a conta ou o meio de recebimento exige código SMS, gera
  notificação e aplica um período de espera antes do primeiro pagamento
  (configurável pelo Administrador).
- "Pré-visualizar o meu perfil público".
Mais opções de perfil e conta:
- Nome de apresentação: nome curto mostrado nos anúncios e no chat (por
  exemplo, "Mário S."), alterável com limite de mudanças (exemplo: 1 vez por
  30 dias) e sem contactos, insultos ou nomes de outras pessoas ou marcas
  (análise por IA). Não substitui o nome do BI.
- Foto de perfil: tirar na hora ou escolher da galeria, recortar, rodar e
  remover (volta ao avatar padrão com iniciais).
- Perfil público: foto, nome de apresentação, selos (Telefone verificado,
  Identidade verificada), data de adesão, localização aproximada (só município),
  avaliações, anúncios ativos e produtos vendidos. Nunca mostra telefone, email,
  BI ou morada exata.
- Privacidade: escolher o que aparece no perfil público (por exemplo, mostrar ou
  ocultar o município e os produtos vendidos), ver a lista de utilizadores
  bloqueados e desbloquear.
- Notificações: escolher por tipo (mensagens, compras, entregas, ofertas) e por
  canal (na aplicação, SMS, email). Notificações de segurança e de dinheiro não
  podem ser desligadas.
- Segurança da conta: alterar palavra-passe, verificação em dois passos por SMS
  (opcional), sessões ativas com dispositivo e data e "Terminar todas", e
  histórico de alterações (quem mudou o quê e quando) visível ao próprio.
- Dados pessoais: "Descarregar os meus dados" e "Eliminar a minha conta", com
  confirmação por código SMS.
- Cada alteração mostra confirmação, e as sensíveis geram notificação ao
  utilizador. Todas ficam registadas na auditoria.
- Eliminar a conta só é possível sem transações ativas. O Passaporte e o seu
  histórico permanecem, com o nome mostrado como "Utilizador removido".
 
4.12. Ajuda e páginas legais
- Centro de ajuda: como funciona a compra protegida, dicas de segurança, o que
  fazer em caso de problema e perguntas frequentes.
- Contactar o apoio: formulário com assunto, descrição, anexos e ligação a uma
  compra, com número de pedido e estado.
- Páginas de Termos e Condições, Política de Privacidade e Política contra
  burlas e negócios fora da plataforma.
- Páginas de erro claras (página não encontrada, sem permissão e sem ligação).
 
======================================================================
5. COMPRA PROTEGIDA: COFRE E PONTO SEGURO
======================================================================
Regra fundamental: o dinheiro entra primeiro na conta financeira oficial da
REUSA AO, através da solução financeira integrada, e nunca vai diretamente
para o vendedor no fluxo protegido.
 
5.1. Formas de entrega
a) PONTO SEGURO: local fixo e parceiro, com Agente, câmaras e condições para
   testar produtos. Obrigatório por padrão (secção 5.13). Comprador e vendedor
   não precisam de se encontrar.
 
REGRA DE ENTREGA (prevalece sobre as anteriores)
- Por padrão, todas as entregas passam pelo Ponto Seguro e pelo Agente.
- Só o Administrador pode ativar a entrega em local aprovado e definir o
  valor máximo. Vem desativada.
- Comprador e vendedor não podem ativar essa exceção.
 
5.2. Pagamento
Resumo: produto, vendedor, preço acordado, taxa de proteção, total a pagar,
forma de entrega, prazos e taxa por não levantar (que o comprador tem de ver e
aceitar, numa caixa obrigatória, antes de pagar) e método de pagamento.
Métodos: Multicaixa Express, transferência bancária, TPA e outros a integrar.
Só aceitar pagamentos de contas em nome do próprio comprador, quando a
integração permitir confirmar.
O comprador carrega o comprovativo. O sistema analisa valor, referência,
número da operação, data e hora, dados do pagamento, reutilização, sinais de
manipulação e a entrada efetiva do dinheiro.
Estados do comprovativo: Recebido, Em análise, Suspeito, Confirmado,
Rejeitado.
Uma imagem não prova o pagamento. Não autorizar a entrega com base num print.
 
5.3. Depois de confirmado o dinheiro
- Bloquear o valor no Cofre, associado à transação.
- Gerar para o COMPRADOR o comprovativo de compra com QR.
- Gerar para o COMPRADOR, em área separada, o código secreto de 4 dígitos.
- Gerar para o VENDEDOR a guia de depósito, com um QR diferente.
- Notificar o vendedor: "Pagamento confirmado! O valor está protegido no
  Cofre REUSA AO. Leva o produto ao Ponto Seguro até [data e hora]."
- Notificar o comprador: "Pagamento confirmado! O teu dinheiro está protegido
  no Cofre. Avisamos quando o produto chegar ao Ponto Seguro."
 
5.4. Agente - ecrã "Receber do vendedor"
O painel do Agente tem os botões "Receber do vendedor" e "Entregar ao
comprador", listas (a aguardar depósito, no Ponto, a aguardar devolução,
concluídas), pesquisa, leitura de QR pela câmara e introdução manual.
1. Ler o QR da guia de depósito.
2. Ver compra, produto anunciado, fotos, número de série declarado, nome e
   foto do vendedor e prazo.
3. Confirmar que o BI corresponde ao vendedor.
4. Inspecionar e registar: número de série ou IMEI lido (quando o produto o
   tiver); se liga e funciona; testes da categoria (computador: ecrã, teclado,
   bateria, portas; telemóvel: ecrã, câmara, som, bateria, rede); estado e
   defeitos; acessórios; pelo menos 3 fotografias e 1 vídeo curto.
5. O vendedor revê o resumo e confirma na sua conta.
Botões:
- "REGISTAR DEPÓSITO": só ativo com tudo preenchido. Guarda Agente, Ponto,
  data e hora, gera o comprovativo de depósito e só então avisa o comprador.
- "RECUSAR PRODUTO": exige motivo e prova. O produto fica com o vendedor, o
  dinheiro continua no Cofre e o Administrador é notificado para decidir.
Número de série diferente do declarado ou produto reportado como roubado
bloqueiam o depósito.
Depois de registado, o depósito não se edita; só se acrescentam notas.
 
5.5. Agente - ecrã "Entregar ao comprador"
1. Ler o QR do comprovativo de compra.
2. Ver compra, comprador (nome e foto), registo do depósito e prazo.
3. Confirmar o BI. Só o próprio comprador pode levantar.
4. O comprador testa o produto. O Agente confirma o mesmo número de série.
5. O comprador aceita ou regista um problema.
Se ACEITAR: dá o código ao Agente (ou digita-o no ecrã) e clica-se em
"CONFIRMAR ENTREGA". O servidor confirma: código certo, desta compra, válido,
não usado, dinheiro no Cofre, produto neste Ponto e sem disputa.
Depois: registar a entrega, separar a comissão, libertar o valor líquido,
atualizar o Passaporte e notificar os dois. A libertação só acontece uma vez,
mesmo com cliques repetidos. O Agente só entrega o produto depois do ecrã de
SUCESSO.
Se HOUVER PROBLEMA: "REGISTAR PROBLEMA" com motivo, descrição, fotos e vídeo.
O código não é usado, o dinheiro fica congelado, o produto fica no Ponto e
abre-se uma disputa.
 
5.6. Entrega num local aprovado (produtos de baixo valor)
- O comprador testa o produto no local.
- Só se aceitar, entrega o código ao vendedor.
- O vendedor introduz o código em quatro caixas na área "RECEBER VALOR", onde
  vê produto, comprador, valor, taxa, valor líquido e estado do Cofre.
- Se houver problema, o comprador abre disputa e não entrega o código.
- Se levar o produto e não entregar o código, o vendedor abre disputa.
 
5.7. Código secreto de libertação
- 4 dígitos, único por transação, gerado após a confirmação do pagamento.
- Visível apenas ao comprador. Nunca aparece em comprovativos, QR,
  notificações, chat, registos ou ecrãs do vendedor, Agente ou Administrador.
- Avisar o comprador: "Entrega este código só depois de testares o produto."
- Validade de 24 horas; o comprador pode renová-lo e o anterior deixa de
  funcionar.
- Não pode ser reutilizado.
- 3 tentativas erradas bloqueiam a operação, mantêm o dinheiro protegido e
  notificam o Administrador, que analisa antes de desbloquear.
- Registar todas as tentativas, sem guardar o código em texto legível.
 
5.8. Comissão e transferência
- Taxa configurável pelo Administrador, nunca fixa no código.
- Exemplo: 250.000 Kz, taxa 5%, comissão 12.500 Kz, vendedor 237.500 Kz.
- Guardar valor total, percentagem, comissão, valor líquido, referência, data
  da autorização e estado da transferência.
- Registar a comissão como receita e transferir o restante para o meio de
  recebimento do vendedor.
 
5.9. Prazos (configuráveis)
- Vendedor: 48 horas para depositar. Sem depósito: reembolsar o comprador.
- Comprador: 48 horas para levantar, a contar do aviso. Sem levantamento:
  devolver o produto ao vendedor e reembolsar, descontando a taxa definida.
- Vendedor: prazo definido pelo Administrador para recolher devoluções.
- Local aprovado: prazo de entrega definido pelo Administrador.
- Nenhum prazo liberta ou reembolsa automaticamente uma compra em disputa.
 
Regras do prazo de levantamento:
- Avisar o comprador quando faltarem 24 horas e 3 horas.
- Permitir uma única prorrogação de 24 horas, pedida antes de o prazo
  terminar. O vendedor é informado.
- Se o prazo terminar com o Ponto Seguro fechado, passa para a próxima hora de
  funcionamento, indicando ao comprador a nova data e hora limite.
- Se o comprador provar um motivo sério, o Administrador pode perdoar a taxa.
 
5.10. Estados da transação
Aguardando pagamento > Comprovativo recebido > Pagamento em verificação >
Pagamento confirmado > Dinheiro no Cofre > Aguardando depósito > No Ponto
Seguro > Entrega confirmada > Libertação autorizada > Transferência em
processamento > Transferência concluída > Transação concluída.
No local aprovado: Dinheiro no Cofre > Aguardando entrega > Entrega
confirmada.
Alternativos: Comprovativo suspeito, Pagamento rejeitado, Produto recusado, Em
disputa, Cofre bloqueado, Código expirado, Código inválido, Prazo expirado, A
aguardar devolução, Devolvido, Transferência falhada, Reembolso em
processamento, Reembolso concluído, Cancelada.
O servidor só permite mudanças válidas e cada mudança atualiza painéis,
notificações e histórico.
 
5.11. Carteira (comprador e vendedor)
Saldo disponível, saldo congelado, total recebido, total gasto, compras,
vendas, transações, comissões, transferências, reembolsos e disputas.
 
5.12. Responsabilidade pela guarda do produto
Cadeia de custódia: desde o registo do depósito até à entrega ao comprador ou à
devolução ao vendedor, o Ponto Seguro é o responsável pelo produto
(depositário). Cada passagem fica registada (quem entregou, quem recebeu, data
e hora, fotos, vídeo, número de série, estado e acessórios) e é confirmada
pelas duas partes.
Quem responde em cada situação:
- Produto desaparece, é roubado ou danificado enquanto está no Ponto: responde
  o Ponto Seguro. O comprador é reembolsado na totalidade (preço e taxa de
  proteção) a partir do Cofre. O vendedor recebe, do seguro ou da caução do
  Ponto, o preço acordado como compensação. A ocorrência fica no Passaporte e
  no registo do Ponto.
- Defeito que surge depois do depósito e não consta do registo: tratado como
  dano no Ponto, com a mesma solução.
- Defeito que já existia no registo de depósito e não estava no anúncio: responde
  o vendedor. O comprador recusa e é reembolsado na totalidade, o produto volta
  ao vendedor e a ocorrência pesa na reputação do vendedor.
- Dano ou avaria depois de o comprador aceitar o produto e o código ser
  usado: responde o comprador, porque a posse já é dele. Só se abre disputa em
  caso de fraude comprovada (por exemplo, produto trocado), com as provas do
  registo do Agente.
- Dúvida ou provas contraditórias: decidem dois Administradores.
- Negligência ou fraude do Agente: responde o Ponto e a conta do Agente é
  suspensa para investigação.
Condições para um Ponto Seguro poder receber compras:
- Acordo escrito de responsabilidade com a REUSA AO.
- Seguro ou caução com valor mínimo definido pelo Administrador. O Ponto só
  recebe produtos de valor até ao valor da sua cobertura, e o comprador só vê os
  Pontos que cobrem o preço do produto.
- Espaço fechado à chave para guardar os produtos e câmaras a funcionar.
- Registo de todas as entradas e saídas no sistema.
Se faltar alguma condição, o Ponto fica suspenso e não recebe novas compras. O
tempo máximo de guarda é o do ponto 5.9, incluindo a prorrogação.
 
5.13. Obrigatoriedade do Ponto Seguro
- Por padrão, todas as entregas passam pelo Ponto Seguro, sem valor mínimo.
- Produtos com Passaporte (telemóveis, computadores, PlayStation, televisores,
  motas e outros equipamentos duráveis) passam sempre pelo Ponto Seguro. A
  exceção do local aprovado nunca lhes é aplicável.
- Quando o Administrador ativar a exceção do local aprovado, ela vale só para
  categorias sem Passaporte (exemplo: Roupa, Casa, Acessórios) e até ao valor
  máximo que ele definir.
- Produtos volumosos (motas, eletrodomésticos grandes): só aparecem Pontos que o
  Administrador marcou como aptos (espaço e acesso). Se não houver nenhum na
  zona, o anúncio avisa e a compra não avança.
- Valor mínimo de anúncio, configurável pelo Administrador (exemplo: 20.000 Kz),
  para que o custo do serviço do Ponto não seja superior ao que a venda rende.
 
5.14. Taxas e pagamento do Ponto Seguro
Todos os valores são configuráveis pelo Administrador, mostrados antes do
pagamento e nunca fixos no código. Os números abaixo são apenas exemplos.
- Comissão do vendedor: percentagem do preço, descontada na libertação
  (exemplo: 5%).
- Taxa de proteção do comprador: valor fixo pequeno (exemplo: 1.000 Kz),
  mostrado no resumo e somado ao total a pagar. Cobre o serviço do Ponto Seguro.
- Pagamento ao Ponto Seguro: valor fixo por serviço concluído (exemplo:
  1.500 Kz), acordado com cada parceiro e pago pela REUSA AO. O Agente é
  funcionário do parceiro. Sem serviço, sem pagamento.
- Taxa por não levantar: percentagem do preço com mínimo e máximo (exemplo: 3%,
  mínimo 1.000 Kz e máximo 10.000 Kz), nunca superior ao valor a reembolsar.
  É repartida entre o Ponto (guarda) e o vendedor (indisponibilidade), por
  exemplo 50% e 50%. Nesse caso a taxa de proteção é devolvida e aplica-se só
  esta taxa.
- Não se cobra taxa por não levantar se: o Ponto estiver fechado ou indisponível
  dentro do prazo; houver força maior aceite pelo Administrador; o problema for
  do vendedor; ou o Agente registar um problema com o produto.
- Se o vendedor não depositar, ou se o Ponto for responsável, o comprador é
  reembolsado na totalidade, incluindo a taxa de proteção.
- Exemplo: venda de 250.000 Kz. O comprador paga 251.000 Kz. O vendedor recebe
  237.500 Kz (descontada a comissão de 12.500 Kz). A REUSA AO fica com 13.500 Kz
  e paga 1.500 Kz ao Ponto.
- A Gestão Financeira (8.6) mostra comissões, taxas de proteção, taxas por não
  levantar, pagamentos aos Pontos e compensações. Cada movimento fica registado
  e não pode ser alterado.
- No protótipo, os valores são de exemplo e simulados.
 
======================================================================
6. DOCUMENTOS, LOCALIZAÇÃO E NOTIFICAÇÕES
======================================================================
 
6.1. Documentos em PDF
- Guia de depósito (vendedor, antes de depositar), comprovativo de depósito
  (vendedor, depois do registo) e comprovativo de compra (comprador).
- Podem ser mostrados no telemóvel ou impressos; o papel não é obrigatório.
- A guia de depósito e o comprovativo de compra têm o QR no fundo e, por
  baixo, o número da compra para introdução manual.
- Incluir produto, data, Ponto Seguro e estado, marcado como "Simulado" no
  protótipo.
- O QR contém só um identificador aleatório.
- Nunca incluir o código secreto nem o número do BI.
- O QR não dispensa a verificação da identidade pelo Agente.
 
6.2. Localização do Ponto Seguro
- Mostrar nome, endereço e horário do Ponto antes do pagamento.
- No aviso de levantamento, incluir nome, endereço, ponto de referência,
  horário, data e hora limite e o que levar (BI e comprovativo de compra).
- Nos detalhes da compra, mostrar estes dados e a localização no mapa.
 
6.3. Notificações
Mensagem, proposta, pagamento confirmado, produto vendido, anúncio aprovado ou
rejeitado, depósito registado, produto pronto para levantar, prazo a terminar,
código disponível (sem mostrar o número), entrega confirmada, disputa,
devolução, reembolso, avaliação, alerta de risco e Cofre atualizado.
Permitir marcar como lidas.
 
======================================================================
7. DISPUTAS, DEVOLUÇÕES, DENÚNCIAS E AVALIAÇÕES
======================================================================
 
7.1. Disputas
- Uma queixa congela o dinheiro. Nunca há reembolso nem libertação automática,
  e a palavra de uma só parte não chega.
- Ambos podem apresentar provas.
- Analisar registo do Agente, fotos, vídeos, número de série, mensagens,
  histórico e participação à polícia, quando exista.
- Libertação ou reembolso em disputa exigem a aprovação de dois
  Administradores diferentes, com motivo registado.
- Fraude comprovada pode levar a banimento.
- Se o produto desaparecer ou se danificar no Ponto Seguro, aplicar a secção
  5.12.
 
7.2. Devoluções
- Estado "A aguardar devolução".
- No ecrã "Receber do vendedor", o Agente lê o QR do vendedor, confirma o BI e
  o número de série e regista a saída com fotos.
- O vendedor confirma na sua conta que recebeu o produto.
 
7.3. Denúncias
Motivos: anúncio falso, vendedor suspeito, comprovativo falso, fotografia
roubada, produto diferente, produto roubado, tentativa de burla, outro.
Campos: motivo, descrição e provas. Chegam ao painel Admin.
 
7.4. Avaliações
Depois de uma transação concluída, comprador e vendedor avaliam-se com
estrelas e comentário. Uma avaliação por pessoa e transação. A reputação é
atualizada automaticamente.
 
======================================================================
8. ADMINISTRADOR
======================================================================
Área ADMIN separada, com login próprio e protegido. O Administrador Principal
tem acesso total à gestão e cria outros administradores com permissões
específicas. Para decidir disputas são necessários pelo menos dois.
 
8.1. Dashboard
Totais de utilizadores, compradores, vendedores, agentes, Pontos Seguros,
anúncios (ativos e pendentes), denúncias, comprovativos suspeitos, transações
em andamento, Cofres bloqueados, disputas pendentes e receitas.
 
8.2. Utilizadores
Consultar, pesquisar, criar, editar, aprovar ou rejeitar verificações e
análises por IA (4.9), suspender, reativar, banir, repor o acesso e abrir a ficha completa de cada utilizador (8.9).
 
8.3. Agentes e Pontos Seguros (exclusivo do Administrador)
Criar, editar, suspender, reativar e desativar contas de Agente; criar e
editar Pontos Seguros (nome, morada, município, ponto de referência, horário,
mapa); associar Agentes; consultar o histórico de cada Agente e Ponto. Gerir
os locais aprovados. Cada Ponto Seguro tem também: valor de cobertura (seguro
ou caução), limite de valor por produto, se aceita produtos volumosos, valor
pago por serviço e estado do acordo com o parceiro.
 
8.4. Anúncios, Passaportes e categorias
Aprovar, rejeitar, editar o estado, remover e repor anúncios; identificar
suspeitos; validar Passaportes; marcar produtos como reportados como roubados;
gerir categorias.
 
8.5. Denúncias e disputas
Ver denúncia, envolvidos, produto, motivo, provas, mensagens relacionadas,
data, estado e valor bloqueado; analisar, decidir e registar a resolução.
 
8.6. Gestão Financeira / Cofre REUSA AO
Total recebido, bloqueado, a confirmar, autorizado, transferido, devolvido,
comissões, problemas, Cofres bloqueados e disputas.
Tabela: código, comprador, vendedor, produto, valor, comissão, líquido,
estados do pagamento, da entrega, do Cofre e da transferência. Cada transação
tem registo individual e histórico completo.
Confirmar ou rejeitar pagamentos, bloquear Cofres, desbloquear após análise,
autorizar libertações e reembolsos conforme as regras e repetir
transferências falhadas.
 
8.7. Configurações
Taxas (comissão, taxa de proteção, taxa por não levantar, pagamento ao Ponto
Seguro), valor mínimo de anúncio, valor máximo da exceção de local aprovado,
prazos, duração da reserva temporária,
dias até arquivar um anúncio vendido, categorias, regras de moderação,
parâmetros de segurança, estados dos anúncios, textos de notificações e
permissões.
 
8.8. Auditoria e limites
- Toda a ação importante regista responsável, data, motivo e histórico.
- Ninguém apaga a auditoria nem altera registos financeiros; as correções
  fazem-se com novos registos.
- O Administrador não vê palavras-passe nem códigos secretos.
 
8.9. Visão total do Administrador (comprador, vendedor e Agente)
O Administrador Principal vê tudo o que os compradores, vendedores e Agentes
fazem na plataforma. Os outros administradores veem as áreas que o
Administrador Principal lhes atribuir.
Ficha do utilizador (para qualquer comprador, vendedor ou Agente), com
separadores:
- Resumo: dados, estado da conta, verificação, selo, avaliações, avisos e
  medidas já aplicadas.
- Atividade: cronologia de tudo o que fez (entradas e saídas, dispositivo e
  endereço de rede, anúncios criados ou editados, propostas, compras,
  pagamentos, levantamentos, depósitos, entregas, avaliações, denúncias feitas
  e recebidas e alterações ao perfil).
- Anúncios, compras e vendas, com estados e valores.
- Ficheiros enviados e resultados da análise por IA (4.9).
- Conversas: lista com o interlocutor, o produto, a data, o número de mensagens
  e os sinais detetados. O conteúdo só abre se a conversa estiver sinalizada,
  ligada a uma denúncia, disputa ou investigação, ou por decisão do
  Administrador Principal, sempre com motivo escrito. Cada acesso fica na
  auditoria.
- Financeiro: pagamentos, Cofre, carteira, comissões e reembolsos.
- Denúncias e disputas em que participou.
- Segurança: sessões, dispositivos, tentativas de código e alertas.
Ficha do Agente, além do anterior: depósitos e entregas registados (com fotos,
vídeos e número de série), tempo médio por serviço, divergências entre o
registo e o anúncio, produtos recusados, disputas em que participou, ocorrências
no Ponto e taxa de problemas, com comparação com os outros Agentes. Alertar para
padrões suspeitos (muitas recusas, muitos erros de código, registos fora do
horário).
Painel "Em curso agora": transações ativas por estado, depósitos e entregas a
decorrer, prazos a terminar, Cofres bloqueados, alertas da IA e conversas
sinalizadas, com atualização em tempo real.
Pesquisa global por nome, código da compra, código do Passaporte, número de
série ou IMEI e telefone.
 
8.10. Medidas que o Administrador pode tomar
Sobre compradores, vendedores e Agentes: advertência formal; limitar o chat;
limitar compras ou vendas; suspender durante um prazo; banir; reativar; exigir
nova verificação; terminar sessões; revogar uma verificação; pausar ou remover
anúncios; congelar uma transação ou o Cofre; cancelar uma reserva; marcar um
produto como reportado como roubado.
Sobre Agentes e Pontos: suspender o Agente e retirar-lhe o acesso; suspender
o Ponto; reatribuir compras a outro Ponto.
Regras:
- Toda a medida exige motivo escrito, regista responsável, data e provas, e
  notifica o utilizador com o motivo e o prazo.
- Medidas graves (banimento definitivo, ação sobre dinheiro em disputa e
  suspensão de um Ponto) exigem a aprovação de dois Administradores.
- O utilizador pode contestar uma medida através do apoio (4.12). A contestação
  é revista por um Administrador diferente do que decidiu.
- Uma medida sobre uma conta com compras em curso nunca deixa dinheiro ou produto
  sem destino: a compra continua protegida e é concluída ou reembolsada.
- Os Administradores também são fiscalizados: o Administrador Principal vê o que
  cada um fez, e nenhum Administrador age sobre a sua própria conta ou compras.
 
======================================================================
9. TELAS E NAVEGAÇÃO
======================================================================
A. ACESSO E CONTA
 1. Escolha do tipo de acesso
 2. Registo de comprador (nome, email, telefone, palavra-passe, província,
    município, termos)
 3. Login de comprador (email ou telefone, palavra-passe, recuperar, criar)
 4. Registo de vendedor (nome, email, telefone, NIF/BI, palavra-passe,
    província, particular ou loja, termos)
 5. Login de vendedor
 6. Recuperar palavra-passe
 7. Perfil e definições (secção 4.11: foto, biografia, dados, segurança, idioma,
    tema, notificações, mudar entre perfil de comprador e de vendedor)
 
B. VERIFICAÇÃO DE IDENTIDADE (obrigatória; fluxo por etapas, secção 4.1)
 8. Início e consentimento (porquê, o que é preciso, consentimento)
 9. Telefone (número do registo, código SMS, reenviar código, alterar número)
10. BI, parte da frente
11. BI, parte de trás e confirmação dos dados lidos do BI
12. Foto com o BI ao lado do rosto (câmara na hora)
13. Resultado e estado da verificação (Em análise, Aprovado, Rejeitado, com
    motivo e nova tentativa)
 
C. MARKETPLACE
14. Página inicial (logótipo, pesquisa, categorias, PT|EN, tema, perfil;
    destaques, perto de ti, com Passaporte, vendedores verificados, recentes)
15. Pesquisa e filtros (nome, categoria, preço mínimo e máximo, província,
    município, estado, verificados, com Passaporte; ordenar por recentes,
    menor ou maior preço; limpar filtros; mensagem sem resultados)
16. Detalhes do produto (galeria, vídeo, preço, descrição, categoria, estado,
    localização, data, vendedor, selo, Passaporte, histórico, alertas, estado
    Disponível, Em pagamento ou Reservado; botões Comprar, Falar, Negociar,
    Denunciar, Favoritos). Nas revendas, mostrar a etiqueta "Revenda" e o
    vendedor como proprietário atual.
17. Perfil do vendedor (foto, nome, tipo, verificação, selo, estrelas, vendas,
    avaliações, tempo na plataforma, produtos; sem dados privados; mostra o selo
    "Telefone verificado", nunca o número)
18. Favoritos
19. Chat e negociação (mensagens, fotos, histórico, produto, perfil,
    propostas, aceitar, rejeitar, contraproposta; ligado ao anúncio e à
    transação; aviso de segurança fixo, mensagens de voz, bloquear e denunciar;
    secção 4.10)
20. Notificações
 
D. PASSAPORTE
21. Ver Passaporte (secção 4.7: Proprietários, Denúncias, Anúncios anteriores
    e Resumo de segurança)
22. Criar Passaporte (secção 4.2: código, número de série, foto com o código,
    vídeo de 10 segundos, validação)
 
E. ÁREA DO VENDEDOR
23. Publicar anúncio por etapas: categoria; título, preço e descrição; fotos
    e vídeo; província, município e bairro; estado (Novo, Pouco Usado, Usado,
    Muito Usado) e número de série quando aplicável; revisão e publicação
24. Painel do vendedor / Meus anúncios (à venda, vendidos, pausados,
    pendentes, visualizações, mensagens, vendas, ganhos, Cofre; editar,
    pausar, reativar, eliminar, estatísticas)
25. Vendas
 
F. MEUS PRODUTOS E REVENDER COM PASSAPORTE (secção 4.8)
O objetivo é revender um produto comprado na plataforma sem criar um anúncio
novo do zero: o utilizador só indica o código e envia material novo e real.
26. Meus Produtos: cartões dos produtos comprados (foto, nome, código do
    Passaporte, preço pago, data) com o botão "Revender com Passaporte".
27. Revender 1/8, Código ou produto: dois caminhos, escolher um produto da
    lista ou escrever o código do Passaporte (exemplo: AO-IPHONE-8842) e
    "Procurar". Erros claros: código inexistente; "Este produto não está
    registado em teu nome."; produto reportado como roubado (bloqueia e avisa o
    Administrador); compra em curso; já existe um anúncio ativo.
28. Revender 2/8, Confirmar produto: mostra o Passaporte com os proprietários
    antigos e o utilizador como proprietário atual, com a pergunta "É este o
    teu produto?". Botões Confirmar e "Não é este".
29. Revender 3/8, Preço e descrição: dados já preenchidos e só de leitura
    (categoria, marca, modelo, número de série ou IMEI, código); campos
    preenchidos e editáveis: descrição (a do anúncio anterior, que pode ficar
    ou ser alterada) e localização; campos a preencher: novo preço (mostrar só
    ao próprio o preço que pagou), estado atual, tempo de uso, defeitos e
    acessórios.
30. Revender 4/8, Fotografias novas: mostra o código de verificação da revenda
    (exemplo: R2-4831) para escrever num papel e pôr ao lado do produto. Pelo
    menos uma fotografia nova, tirada com a câmara da plataforma. Cada ficheiro
    mostra o estado da análise. Fotografias antigas são recusadas.
31. Revender 5/8, Vídeo novo: vídeo de 10 segundos com o produto ligado e o
    código visível, com contador e a opção de gravar de novo.
32. Revender 6/8, Verificação automática (secção 4.9): resultado por ficheiro
    (Compatível, Atenção, Suspeito, Inconclusivo), com os motivos. Se todos
    estiverem Compatíveis, aparece o botão "Continuar". Se algum estiver
    em Atenção ou Inconclusivo, aparece "Rever" com o que corrigir e a opção de
    reenviar ou pedir revisão manual. Se for Suspeito, não deixa avançar e o
    caso segue para o Administrador.
33. Revender 7/8, Revisão e publicação: pré-visualização do anúncio com o
    Passaporte e os proprietários, termos e botão "Publicar revenda".
34. Revender 8/8, Estado da revenda: "A aguardar aprovação" ou "Publicada",
    com ligação ao anúncio. Quando a venda termina, o comprador passa a ser o
    proprietário seguinte e a lista de proprietários só aumenta.
 
G. COMPRA PROTEGIDA
35. Resumo e pagamento (reserva de 30 minutos com contador, taxa, Ponto
    Seguro, prazos)
36. Comprovativo de pagamento (envio e estado da análise)
37. Acompanhamento da compra e Cofre
38. Documentos, QR, código secreto e localização do Ponto
39. Carteira e histórico financeiro
40. Compras (histórico)
41. Receber valor (só quando o Administrador ativar o local aprovado)
42. Disputa (abrir, provas, acompanhar)
43. Denunciar
44. Avaliações
 
H. AGENTE
45. Login e painel do Agente
46. Receber do vendedor
47. Entregar ao comprador
48. Devoluções e histórico
 
I. ADMINISTRADOR
49. Login administrativo
50. Dashboard e painel "Em curso agora" (secção 8.9)
51. Utilizadores e fichas de comprador, vendedor e Agente (secção 8.9)
52. Verificações e análises por IA
53. Agentes e Pontos Seguros (com a ficha e o desempenho de cada Agente)
54. Anúncios e Passaportes
55. Denúncias, conversas sinalizadas e pedidos de apoio
56. Disputas
57. Gestão financeira / Cofre REUSA AO
58. Configurações
59. Auditoria
 
J. AJUDA E PÁGINAS LEGAIS (secção 4.12)
60. Centro de ajuda e dicas de segurança
61. Contactar o apoio
62. Termos e Condições, Privacidade e política contra burlas
 
K. ECRÃS COMPLEMENTARES
63. Lista de conversas (Mensagens): todas as conversas com produto, última
    mensagem, não lidas, pesquisa e filtro (todas, não lidas, compras em curso,
    bloqueadas). Ao tocar, abre o ecrã 19.
64. Páginas de erro e estado do sistema: página não encontrada, sem permissão,
    sem ligação e manutenção, cada uma com botão para voltar ao início.
65. Resumo de uma denúncia (aberto a partir do Passaporte, secção 4.7): tipo,
    data, estado e resolução. O texto da denúncia e a identidade de quem
    denunciou nunca aparecem.
 
Categorias: Telemóveis, Computadores, PlayStation, Motas, Televisores, Roupa,
Casa, Eletrodomésticos, Acessórios, Outros.
Cartão do produto: foto, nome, preço em Kz, localização, estado, selo,
Passaporte e botão de detalhes.
 
Menus:
- Visitante: Início, Explorar, Categorias, Entrar, Criar Conta.
- Comprador: Início, Explorar, Favoritos, Mensagens, Notificações, Compras,
  Meus Produtos, Cofre, Carteira, Verificação, Ajuda, Perfil.
- Vendedor: Início, Meus Anúncios, Publicar, Revender com Passaporte, Meus
  Produtos, Mensagens, Notificações, Vendas, Carteira, Cofre, Verificação,
  Ajuda, Perfil.
- Agente: Painel, Receber do vendedor, Entregar ao comprador, Histórico, Ajuda.
- Admin: Dashboard, Utilizadores, Agentes e Pontos, Anúncios, Denúncias,
  Verificações, Transações, Gestão Financeira, Disputas, Configurações,
  Auditoria.
Cada perfil só vê o que lhe é permitido.
 
======================================================================
10. DESIGN, IDIOMAS E TEMAS
======================================================================
Identidade moderna, elegante e intuitiva. Referência de organização: OLX,
Jumia e Airbnb, sem copiar os seus designs.
Cores (paleta suave e elegante; definir como variáveis centrais, sem cores
soltas no código):
- Azul principal #1F3A5F: botões principais, cabeçalho e títulos, sempre com
  texto branco por cima.
- Azul secundário #2F5D95: ligações e ícones ativos.
- Laranja suave #F9B27C: destaques, etiquetas e selos, sempre com texto azul
  escuro #1F3A5F por cima. O laranja #F28C4B só em ícones e pequenos detalhes,
  nunca com texto branco.
- Fundo #F7F8FA, cartões #FFFFFF, bordas #E5E8EE e azul-gelo #E6EEF7 para zonas
  de destaque suave.
- Texto #1F2937 e texto secundário #5B6575.
- Sucesso: texto #2A7551 sobre #E7F4EC. Atenção: texto #855A00 sobre #FFF4D6.
  Risco e erro: texto #A83A3A sobre #FBEAEA.
- O texto deve ter contraste mínimo de 4,5:1 e os estados nunca dependem só da
  cor: levam também ícone e texto.
Tipografia legível, cartões, cantos arredondados, sombras suaves, ícones,
fotos de qualidade, formulários organizados, estados nos botões, animações
discretas, mensagens claras, carregamento e estados vazios com instruções.
Responsivo: computador, portátil, tablet, Android e iPhone.
Idiomas: PT (Angola) e EN, com seletor em todas as telas, sistema central de
traduções e preferência guardada. Traduzir tudo da interface, incluindo
alertas, notificações, estados, validações, chat e Admin. As mensagens
escritas pelos utilizadores ficam como foram escritas.
Temas: claro (as cores acima) e escuro (fundo #14202F, cartões #1B283B, texto
#E8ECF3, texto secundário #9AA7BA, botões principais #2F5D95 com texto branco e
destaques em #F9B27C com texto escuro), com botão Sol/Lua e preferência
guardada.
 
10.1. Adaptação a qualquer dispositivo
- Desenhar primeiro para telemóvel e depois ampliar para tablet e computador. A
  plataforma tem de funcionar bem desde 320 px de largura até ecrãs grandes, em
  vertical e na horizontal.
- Pontos de quebra de referência: telemóvel (até 600 px), tablet (600 a 1024 px)
  e computador (acima de 1024 px).
- Navegação: no telemóvel, barra inferior com os atalhos principais e menu
  lateral que se abre; no computador, menu lateral ou barra superior fixa.
- Tabelas (por exemplo, no Administrador e na carteira) passam a cartões no
  telemóvel, ou têm deslocamento horizontal dentro da própria tabela. Nunca
  deve haver deslocamento horizontal na página.
- Formulários numa só coluna no telemóvel, com o teclado certo para cada campo
  (número para telefone e código) e sem o teclado tapar o campo em edição.
- Janelas de diálogo ocupam o ecrã todo no telemóvel.
- Alvos de toque com pelo menos 44 px e espaço entre botões, para evitar toques
  errados.
- Respeitar as áreas seguras do iPhone (entalhe e barra inferior).
- Imagens adaptáveis, comprimidas e carregadas só quando aparecem (lazy
  loading), porque muitos utilizadores têm dados móveis lentos. Mostrar
  esqueletos de carregamento e mensagens claras quando a ligação falhar.
- Câmara, microfone e leitura de QR têm de funcionar no navegador do telemóvel,
  com pedido de permissão explicado.
- Texto legível sem ampliar e sem perder a ampliação do utilizador.
 
10.2. Interatividade
- Todos os elementos reagem ao utilizador: estados ao passar o cursor, de foco
  (visível pelo teclado), de premido, desativado e de carregamento.
- Resposta imediata: filtros e pesquisa atualizam os resultados sem recarregar a
  página; favoritos mudam logo; copiar um código mostra "Copiado".
- Atualização em tempo real, sem recarregar: mensagens do chat, notificações,
  estado das transações, contadores (reserva de 30 minutos, prazos de
  levantamento) e o painel "Em curso agora" do Administrador.
- Galerias de fotografias com deslizar e ampliar; vídeos com controlos.
- Ações sensíveis (pagar, libertar dinheiro, banir, eliminar) pedem confirmação
  e mostram o resultado. Nunca marcar como concluído antes de o servidor
  confirmar, sobretudo em pagamentos.
- Mensagens de sucesso, aviso e erro discretas e claras, e barras de progresso
  nos fluxos por etapas.
- Animações suaves e curtas, que respeitam a opção do sistema "reduzir
  movimento".
- Acessível: navegação completa pelo teclado, textos alternativos nas imagens e
  etiquetas nos botões e campos.
- Nenhum elemento interativo pode ficar sem ação (secção 0).
 
======================================================================
11. VALIDAÇÕES, DADOS E SEGURANÇA
======================================================================
Validar no frontend e no backend, com asterisco nos campos obrigatórios e
mensagens claras.
- Registo: nome, email válido, telefone angolano de 9 dígitos, palavra-passe
  com 8 ou mais caracteres, província e termos; vendedor também NIF/BI e tipo.
- Anúncio: categoria, título com 10 ou mais caracteres, preço acima de zero,
  descrição com 20 ou mais, pelo menos uma foto, localização e estado.
- Verificação: telefone confirmado, BI da frente, BI de trás e foto com o BI,
  todos obrigatórios.
- Passaporte: foto com código e vídeo de 10 segundos.
- Pagamento: comprovativo quando exigido, valor correspondente, dados e
  verificação financeira.
- Denúncia e avaliação: motivo ou estrelas e descrição.
Formulários por etapas: barra de progresso, Anterior, Seguinte, validação por
etapa e dados preservados.
 
Base de dados: utilizadores, perfis, compradores, vendedores, agentes,
administradores, Pontos Seguros, locais aprovados, anúncios, categorias, fotos,
vídeos, favoritos, conversas, mensagens (texto, fotos e voz), alertas de conversa,
bloqueios, pedidos de apoio, notificações, avaliações, denúncias,
Passaportes, histórico de propriedade, verificações, sinais de risco,
pagamentos, comprovativos, transações, Cofres, códigos, depósitos, entregas,
devoluções, carteiras, comissões, disputas, reservas de produto, revendas, cadeia de custódia, compensações, pagamentos a
parceiros, configurações e auditoria.
 
Segurança: autenticação segura, autorização por perfil, rotas protegidas,
validação no servidor, proteção de documentos, comprovativos e códigos,
registo de operações e dados persistentes. Nenhum utilizador acede a dados
privados de outro. Guardar o histórico do chat para disputas, respeitando a
privacidade. Cada ação regista quem, quando, em que Ponto e em que compra. Os
erros não revelam dados privados. Sem internet, não confirmar depósitos nem entregas.
 
Integração: anúncio publicado aparece na pesquisa; compra cria transação;
pagamento confirmado atualiza o Cofre e gera código e documentos; depósito
avisa o comprador; código válido liberta o dinheiro; venda concluída atualiza
o Passaporte; avaliação recalcula a reputação; denúncia chega ao Admin;
anúncio removido sai da pesquisa sem apagar o histórico; iniciar o pagamento reserva o produto durante 30 minutos; pagamento
confirmado marca o produto como Reservado; revenda cria um novo anúncio ligado ao mesmo
Passaporte.
 
======================================================================
12. PROTÓTIPO E INTEGRAÇÕES
======================================================================
Pagamentos, verificação de identidade e SMS exigem prestadores adequados. A
retenção e libertação de dinheiro exige uma solução legalmente autorizada em
Angola; a conta da plataforma não é uma conta bancária comum.
No protótipo, simular: SMS, verificação, análise por IA, pagamento, análise,
entrada do
dinheiro, Cofre, Pontos Seguros, Agentes, entrega, código, comissão,
transferência, reembolso e carteira.
Identificar como Simulado, Pendente, Confirmado em demonstração ou Rejeitado em
demonstração. Nunca afirmar que houve dinheiro real. Preparar a arquitetura
para trocar simulações por integrações reais.
 
Dados de demonstração (fictícios e identificados): iPhone 13 350.000 Kz
(Viana); PlayStation 5 450.000 Kz (Talatona); Samsung Galaxy S22 280.000 Kz
(Luanda); Computador HP 220.000 Kz (Benguela); Smart TV 180.000 Kz (Huíla);
Mota usada 650.000 Kz (Luanda). Criar compradores, vendedores, 1 Agente, 1
Ponto Seguro, 2 administradores, categorias, anúncios com e sem Passaporte,
selos, avaliações, conversas, notificações, denúncias, transações,
comprovativos e estados do Cofre. Não usar documentos reais. Os preços são
exemplos.
 
======================================================================
13. FASES DE DESENVOLVIMENTO
======================================================================
1. Estrutura, design, navegação, componentes, responsividade (primeiro para
   telemóvel) e interatividade.
2. Acessos, autenticação (os cinco perfis) e permissões.
3. Home, pesquisa, filtros, anúncios, detalhes, perfis e favoritos (com contas
   de demonstração já verificadas, até à fase 5).
4. Chat (aviso de segurança, voz, bloqueio), negociação, notificações, perfil e
   definições e páginas de ajuda.
5. Verificação de identidade (BI frente, verso e foto), análise por IA (ficheiros e chat),
   Passaporte completo, Meus Produtos, revenda com Passaporte, selos, riscos,
   denúncias e avaliações.
6. Pagamento, comprovativos, reserva do produto, Cofre, código, comissão e
   carteira.
7. Pontos Seguros, Agente, depósito, entrega, devoluções e documentos.
8. Administração completa e disputas.
9. Idiomas, temas, testes e correções.
No fim de cada fase, diz o que funciona, o que falta e o que está simulado. Não
pares na primeira fase.
 
======================================================================
14. TESTES E CRITÉRIOS DE ACEITAÇÃO
======================================================================
Acesso: visitante explora mas não compra nem conversa; login obrigatório;
Agente sem registo público; Admin e Agente com área própria; permissões
respeitadas.
Marketplace: publicar, editar, pausar, reativar, eliminar, pesquisar, filtrar,
favoritos, chat, negociação e notificações.
Confiança: Passaporte único, histórico, alertas, verificação, selos, denúncias
e avaliações.
Administrador:
 1. A ficha de um comprador, de um vendedor e de um Agente mostra resumo,
    atividade, anúncios, compras, ficheiros, conversas, financeiro, disputas e
    segurança.
 2. O conteúdo de uma conversa só abre se estiver sinalizada ou ligada a uma
    denúncia ou disputa, exige motivo e fica na auditoria.
 3. Cada medida (advertência, limitar, suspender, banir) exige motivo, notifica
    o utilizador e fica registada.
 4. Banimento definitivo exige dois Administradores.
 5. Suspender um vendedor com uma compra paga não deixa a compra sem destino.
 6. Um utilizador contesta uma medida e outro Administrador a revê.
 7. Um Administrador sem permissão não vê áreas não atribuídas, e ninguém vê
    palavras-passe nem códigos secretos.
 8. "Em curso agora" mostra transações, depósitos e prazos em tempo real.
Chat e conta:
 1. O aviso fixo aparece no topo de todas as conversas, "Saber mais" funciona e
    o aviso completo é aceite antes da primeira mensagem.
 2. Telefone, email, link ou IBAN enviado no chat é mascarado, com aviso ao
    autor.
 3. Frase a propor o WhatsApp: os dois veem o cartão de aviso e a conversa fica
    sinalizada.
 4. Três sinais em 7 dias geram alerta ao Administrador, que aplica advertência,
    limitação ou suspensão, com motivo.
 5. Gravar, ouvir, cancelar e enviar mensagem de voz, com limite de duração e
    transcrição para análise.
 6. Bloquear, silenciar e denunciar funcionam; não se bloqueia durante uma
    compra em curso.
 7. Foto de perfil imprópria é recusada.
 8. Alterar telefone, email ou conta de recebimento exige código e gera aviso.
 9. O telefone e o email nunca aparecem a outros utilizadores.
10. Eliminar a conta com uma compra ativa é recusado.
Verificação e IA:
 1. Utilizador não verificado tenta comprar, vender, criar anúncio ou
    revender: é levado à verificação e regressa depois.
 2. A verificação exige BI da frente, BI de trás e foto com o BI, cada um no
    seu ecrã; sem um deles não avança.
 3. BI editado, foto de um ecrã ou rosto incompatível: fica "Suspeito", bloqueia
    e vai para a fila do Administrador.
 4. O mesmo BI não pode ser usado em duas contas.
 5. Comprovativo adulterado ou repetido é marcado como "Suspeito".
 6. Fotografia ou vídeo reutilizado é recusado.
 7. O Administrador aprova ou rejeita a partir da fila, com motivo, e fica na
    auditoria.
 8. Utilizador com menos de 18 anos, calculado pelo BI, não é aprovado.
 9. O telefone do registo aparece parcialmente oculto; "Reenviar código" e
    "Alterar número" funcionam.
Produto, Passaporte e revenda:
 1. Produto pago fica Reservado: "Comprar Agora" desativado e chat ativo.
 2. Dois compradores pagam o mesmo produto.
 3. Compra cancelada ou reembolsada: o anúncio volta a Disponível.
 4. Anúncio vendido sai do público 3 dias depois de "Transferência
    concluída"; o Passaporte permanece.
 5. O Passaporte mostra proprietários (nome abreviado, data, preço, queixas),
    denúncias e anúncios anteriores.
 6. Visitante vê o Passaporte sem nomes de proprietários.
 7. Revender com o código: só o proprietário atual consegue; código de outra
    pessoa é recusado; dados preenchidos automaticamente; fotos e vídeo novos
    obrigatórios; fotos antigas não geram alerta.
 8. Produto com o mesmo número de série de outro proprietário fica bloqueado.
 9. Reserva temporária de 30 minutos: contador, expiração e limite de abusos.
10. Fotografia ou vídeo de um anúncio anterior é recusado na revenda.
11. Utilizador não verificado ou visitante vê só o número de proprietários.
12. A lista de proprietários só aumenta após cada venda concluída.
13. O Passaporte mostra níveis diferentes a visitante, utilizador não
    verificado e utilizador verificado; os botões "Criar conta" e "Verificar a
    minha conta" funcionam e regressam ao Passaporte.
14. Cada proprietário mostra período, preço, estado do produto e queixa; ao
    clicar numa queixa abre o resumo.
15. Verificação cruzada: foto e vídeo de produtos diferentes, BI da frente e de
    trás incoerentes e comprovativo que não coincide com a transação são
    marcados.
16. Nenhum botão do Passaporte fica sem ação.
Compra protegida:
 1. Depósito e entrega com sucesso.
 2. Comprador não verificado tenta comprar.
 3. Comprovativo falso ou repetido.
 4. Número de série diferente no depósito.
 5. Produto reportado como roubado.
 6. QR inválido, repetido ou de outro Ponto.
 7. Código errado 3 vezes.
 8. Código expirado e renovado.
 9. Comprador regista problema.
10. Vendedor não deposita no prazo.
11. Comprador não levanta no prazo.
12. Devolução ao vendedor.
13. Duplo clique em "Confirmar entrega".
14. Utilizador sem permissão tenta abrir ecrãs do Agente ou do Admin.
15. Disputa com um só Administrador não liberta nem reembolsa.
16. Entrega num local aprovado: só com a exceção ativada pelo Administrador e
    nunca para produtos com Passaporte.
17. Produto desaparece ou é danificado no Ponto Seguro: comprador reembolsado na
    totalidade e vendedor compensado.
18. Defeito que já existia no registo de depósito: o comprador recusa, é
    reembolsado e o produto volta ao vendedor.
19. Comprador não levanta: aplica-se a taxa por não levantar, a taxa de
    proteção é devolvida e o valor nunca excede o reembolso.
20. Compra de um produto de valor superior à cobertura do Ponto: não avança.
21. Pagamento ao Ponto Seguro e repartição das taxas aparecem na Gestão
    Financeira.
Interface: PT, EN, modo claro, modo escuro e preferências guardadas.
Dispositivos e interatividade:
 1. Testar em larguras de 360, 390, 768, 1024 e 1440 px, na vertical e na
    horizontal, sem deslocamento horizontal na página.
 2. Menus, tabelas, formulários e diálogos adaptam-se em cada largura.
 3. Os botões têm pelo menos 44 px e todos os elementos têm estados de foco,
    premido e carregamento.
 4. Câmara, microfone e leitura de QR funcionam no telemóvel.
 5. Chat, notificações, estados das transações e contadores atualizam sem
    recarregar a página.
 6. Em ligação lenta, aparecem esqueletos de carregamento e mensagens de erro.
 7. Toda a plataforma é utilizável só com o teclado.
 
Corrige os erros encontrados antes de considerar o projeto concluído e indica o
que passou, o que falhou e o que está apenas simulado.
 