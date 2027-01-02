// Fonte única de conteúdo do site. Textos comerciais e links ficam aqui para
// que marketing/sócios revisem sem mexer em layout.

export const company = {
  name: "Arcanos",
  product: "Arcondo",
  legalName: "ARCANOS SOLUÇÕES INTELIGENTES LTDA",
  siteUrl: "https://arcanossolucoes.com",
  contactEmail: "contato@arcanossolucoes.com",
  title: "Arcondo by Arcanos | Gestão de condomínios: portaria, encomendas e moradores",
  description:
    "Arcondo organiza encomendas, visitantes, reservas e comunicados do condomínio, do prédio pequeno sem porteiro ao de várias torres com portaria 24 horas.",
  brandLogo: "/images/brand/arcanos-logo-horizontal.png",
  ogImage: "/images/hero/og-arcondo-v1.png",
  brandQuote: "Tecnologia só faz sentido quando aproxima pessoas."
};

// Endereços do aplicativo. O app de produção está montado na raiz de
// www.arcanossolucoes.com (alinhado ao start_url "/" do PWA).
// TODO(produto): quando existir um endereço único dedicado (ex: app.arcanossolucoes.com),
// trocar apenas `appBaseUrl`.
const appBaseUrl = "https://www.arcanossolucoes.com";

export const app = {
  baseUrl: appBaseUrl,
  login: `${appBaseUrl}/login`,
  forgotPassword: `${appBaseUrl}/esqueci-senha`,
  invite: `${appBaseUrl}/convite`,
  emergency: `${appBaseUrl}/emergencia`
};

// Como o site mostra o produto:
//  "video"   -> trechos curtos gravados no condomínio DEMO (public/videos/)
//  "desenho" -> telas desenhadas em HTML (components/Devices.astro e AdminPanel.astro)
export const productMedia = "video";

export const navigation = [
  { label: "Funcionalidades", href: "/funcionalidades/" },
  { label: "Assistente IA", href: "/assistente-ia/" },
  { label: "Análises", href: "/analises/" },
  { label: "Segurança e LGPD", href: "/seguranca/" },
  { label: "Planos", href: "/planos/" }
];

// Três jeitos de operar, do menor ao maior. São os modos de operação do produto (SELF_MANAGED,
// HYBRID_SCHEDULED e FULL_CONCIERGE), definidos por condomínio na implantação.
// `torres`: [posição, andares, janelas por andar] do desenho de cada perfil.
export const tamanhos = {
  titulo: "Do prédio sem porteiro ao condomínio de várias torres.",
  intro: "O aplicativo é o mesmo. O que muda é quem recebe as encomendas e quantos módulos fazem sentido.",
  perfis: [
    {
      nome: "Prédio pequeno, sem porteiro",
      torres: [[2, 3, 3]],
      dor: "A encomenda fica no hall, e o síndico resolve tudo pelo WhatsApp.",
      pontos: ["Zelador ou vizinho registra a encomenda, e o morador confirma no app", "Comunicados e cadastro dos moradores fora do grupo de mensagens", "Painel do síndico mais enxuto"],
      comeco: "plano Essencial, ou um Personalizado só com o que vai usar.",
      origem: "sem-porteiro",
      link: "Falar sobre um prédio sem porteiro"
    },
    {
      nome: "Zelador ou porteiro em parte do dia",
      torres: [[2, 6, 4]],
      dor: "Às 17h o turno acaba, mas as entregas continuam.",
      pontos: ["No turno, a entrega é feita por quem está na portaria", "Fora do turno, o morador pega a encomenda e confirma no app", "Cada passagem fica registrada, com data e hora"],
      comeco: "plano Essencial ou Gestão, com reservas se houver área comum.",
      origem: "turno",
      link: "Falar sobre portaria em horário"
    },
    {
      nome: "Portaria 24 horas",
      torres: [[2, 8, 4], [71, 7, 3], [127, 8, 5]],
      dor: "Uma ou várias torres, muito volume e pouca visão do conjunto.",
      pontos: ["Leitura da etiqueta pela câmera e retirada com QR Code", "Visitantes, reservas, vagas e outros módulos, conforme o contrato", "Relatórios gerenciais e o Marquinhos, conforme o plano"],
      comeco: "plano Gestão ou Inteligência. Os módulos podem entrar aos poucos.",
      origem: "portaria-24h",
      link: "Falar sobre portaria 24 horas"
    }
  ],
  nota: "O modo de operação é definido na implantação. Disponibilidade conforme a proposta.",
  semPorteiro: {
    titulo: "Sem porteiro, a encomenda também tem registro.",
    passos: [
      { titulo: "Alguém recebe.", texto: "O zelador ou um vizinho escolhe o apartamento e diz onde a encomenda ficou. Não aparece nenhum dado do morador." },
      { titulo: "O morador é avisado.", texto: "No app, ele vê onde ela está. Se ficou no armário, vê também a senha." },
      { titulo: "Ele pega e confirma.", texto: "Dois toques, e a retirada fica registrada com data e hora." }
    ],
    nota: "Correspondência judicial continua sendo entregue em mãos. O armário não faz parte do Arcondo. Gravado com dados fictícios."
  }
};

// Perfis de comprador. Cada um com a dor que reconhece e o que o Arcondo muda.
export const audiences = [
  {
    id: "sindico",
    name: "Síndico e conselho",
    pain: "Você responde por tudo o que acontece no condomínio, mas a informação está no caderno da portaria, no WhatsApp e na cabeça de quem estava de plantão.",
    gain: "Um painel com o que entrou, quem retirou, o que está atrasado e o que os moradores pediram. Cada ação fica registrada com data, hora e responsável.",
    points: [
      "Relatórios de encomendas, acessos, reservas e equipe da portaria",
      "Comunicados enviados por push e e-mail",
      "Ouvidoria com protocolo, inclusive anônima",
      "Pergunte ao Marquinhos o que está pendente e receba o resumo do mês"
    ]
  },
  {
    id: "administradora",
    name: "Administradora e síndico profissional",
    pain: "Cada condomínio da carteira tem um jeito de trabalhar, e você só descobre o problema quando o morador reclama na assembleia.",
    gain: "Os condomínios da carteira na mesma plataforma, com módulos ligados por contrato e o mesmo padrão de operação em todos.",
    points: [
      "Área da gestora para acompanhar a carteira",
      "Módulos ativados por condomínio, conforme o plano",
      "Trilha de auditoria para prestar contas ao conselho",
      "Em liberação: Análises, que mostram quais prédios precisam de você no mês"
    ]
  },
  {
    id: "portaria",
    name: "Portaria",
    pain: "Fila de entregador, interfone tocando e um pacote sem nome legível na etiqueta.",
    gain: "O porteiro aponta a câmera para a etiqueta, confere a unidade sugerida e o morador é avisado na hora. Na retirada, o morador escaneia o QR Code da portaria e o porteiro confirma.",
    points: [
      "Modo Expresso para registrar várias encomendas em sequência",
      "Visitantes e prestadores com horários permitidos",
      "Chaves, achados e perdidos e ocorrências no mesmo lugar"
    ]
  },
  {
    id: "morador",
    name: "Morador",
    pain: "Descer até a portaria para perguntar se chegou alguma coisa.",
    gain: "O aviso chega no celular, com foto, e a retirada é feita escaneando o QR Code da portaria. Reservas, visitantes e comunicados ficam no mesmo app.",
    points: [
      "Instala como aplicativo pelo navegador, sem loja",
      "Em português, inglês, espanhol ou chinês",
      "Cada morador vê só os dados da própria unidade",
      "Pergunte ao Marquinhos e ele responde pelo regimento ou faz a reserva"
    ]
  }
];

// A jornada da encomenda é uma sequência real do produto, por isso numerada.
export const packageJourney = [
  {
    title: "Chegou na portaria",
    text: "O porteiro lê a etiqueta pela câmera (código de barras ou texto) e o sistema sugere a unidade e o destinatário."
  },
  {
    title: "Morador avisado",
    text: "Push e e-mail para o destinatário e, se ele quiser, para os outros moradores da unidade."
  },
  {
    title: "Retirada com QR Code",
    text: "O morador escaneia no app o QR Code da portaria, o porteiro confirma e a baixa sai com nome, data e hora. Terceiros podem retirar com autorização."
  },
  {
    title: "Nada fica esquecido",
    text: "Encomendas paradas há dias aparecem como atrasadas para a portaria e para o síndico."
  }
];

// Destaque 1: o que a gestão de encomendas resolve além do cadastro de pacote.
// Evidência: no código nenhum destes tem módulo próprio (são parte de PACKAGES), e o
// condomínio DEMO mostra cada um (retirada urgente no vídeo da portaria; MEI e irmão
// vinculados à Ana, A-101; Bruno, A-102, viajando com "retenha as encomendas").
export const cuidadosEncomenda = {
  titulo: "Os cuidados que fazem a encomenda chegar à pessoa certa.",
  intro: "Situações do dia a dia da portaria que um cadastro simples de pacote não resolve.",
  // Decisão comercial (28/11): ficam em "Consulte", fora da tabela de planos.
  nota: "Disponibilidade conforme a proposta. Consulte para o seu condomínio.",
  itens: [
    { titulo: "Retirada urgente", texto: "Remédio, perecível e correspondência judicial vão para o topo da portaria, com a instrução de cada tipo e o tempo de espera." },
    { titulo: "Destinatário vinculado", texto: "Pacote no nome da empresa do morador ou de um parente cai na unidade certa, sem o porteiro precisar adivinhar." },
    { titulo: "Morador viajando", texto: "Com a ausência avisada no app, a portaria vê a instrução de guardar as encomendas até a volta." },
    { titulo: "A unidade inteira sabe", texto: "O aviso vai para o destinatário e, se ele quiser, para os outros moradores do apartamento." }
  ]
};

// Destaque 2: relatórios que escrevem a leitura do período, não só os números.
// A tela ao lado é a leitura que o relatório gerou no DEMO (aba Encomendas, 90 dias).
// A análise fica nos Relatórios Avançados (REPORTS_ADVANCED), que associamos aos
// níveis "gerenciais" e "ampliados" da tabela comercial.
export const relatoriosQueExplicam = {
  titulo: "Relatórios que explicam o que está acontecendo.",
  texto: "Além dos números, o relatório escreve a leitura do período: onde estão os atrasos, o que melhorou e o que pede atenção. O síndico chega na reunião com a conclusão, não só com a planilha.",
  itens: [
    "Leitura escrita do período, com o que pede atenção",
    "Nível de serviço: quantas encomendas saem em até 24 horas",
    "Produtividade da portaria por porteiro",
    "Exportação em PDF e planilha"
  ],
  nota: "A leitura escrita faz parte dos relatórios gerenciais e ampliados (planos Gestão e Inteligência)."
};

// Três degraus de dados: do registro à decisão. O terceiro é o módulo Análises (CONDO_ANALYSIS),
// pronto no código e ainda não ativado em produção em 02/01/2027: por isso "em liberação" em todo lugar.
// Quando for liberado, troque `situacao` e mova o item do catálogo de "em-breve" para "outros".
export const degraus = {
  titulo: "Comece pelo registro. Chegue à decisão quando fizer sentido.",
  intro: "O que a equipe anota no dia a dia responde a três perguntas. O condomínio escolhe até onde quer ir.",
  itens: [
    { pergunta: "O que aconteceu?", texto: "Cada encomenda fica com data, hora e responsável, e os indicadores básicos já vêm prontos.", exemplo: "Recebida às 14h02. Retirada às 18h40.", plano: "Em todos os planos", href: "/funcionalidades/#base", link: "Ver o que vem em todos" },
    { pergunta: "O que pede atenção?", texto: "O relatório escreve a leitura do período: onde estão os atrasos e o que melhorou.", exemplo: "De cada 10 encomendas, 9 saíram em até 24 horas.", plano: "Planos Gestão e Inteligência", href: "/funcionalidades/#relatorios", link: "Ver os relatórios" },
    { pergunta: "O que vamos decidir?", texto: "As Análises comparam o mês com o costume do próprio prédio e sugerem responsável e prazo.", exemplo: "O caixa cobre 20 dias de despesas. O mínimo é 30.", plano: "Módulo premium, em liberação", href: "/analises/", link: "Conhecer as Análises" }
  ],
  fecho: "Nem todo prédio precisa do terceiro degrau. Se o registro já resolve o seu dia, comece por ele.",
  nota: "Exemplos com dados fictícios."
};

// Página /analises/. Fonte: condominio-dados/docs/REGRAS.md (regras e limites) e as telas do módulo.
export const analises = {
  situacao: "Módulo premium, em liberação. Contratado à parte, conforme a proposta.",
  // A região e o mínimo do caixa são os da tela; 6 e 12 meses são os da tabela "Quando existe conclusão".
  perguntas: [
    { titulo: "O dinheiro dá até quando?", texto: "O saldo vira dias de despesa, um número fácil de explicar ao conselho.", imagem: "caixa", largura: 483, altura: 541, alt: "Cartão do app: o caixa cobre 20 dias de despesas e o mínimo é 30. A linha mostra a queda em dezembro. O que fazer: levar ao conselho duas opções, rever a taxa ou adiar o que não é urgente." },
    { titulo: "Quem ficou de resolver?", texto: "Cada aviso traz o motivo, um responsável e um prazo sugeridos. Você confirma ou muda.", imagem: "decisao", largura: 486, altura: 337, alt: "Cartão do app: cobrar o que está travando os chamados. Metade dos chamados resolvidos levou 14 dias ou mais, e o costume é de 4,2 a 6,6 dias. Responsável sugerido: administradora. Prazo: 7 dias." },
    { titulo: "E quando está tudo bem?", texto: "A tela diz que não há nada a decidir. Mês calmo não precisa de alarme.", imagem: "mes-calmo", largura: 526, altura: 542, alt: "Resumo do app em um mês calmo: nada a decidir neste mês, e o caixa cobre 70 dias de despesas, no costume." }
  ],
  carteira: {
    titulo: "Cuida de vários prédios? Comece pelo que precisa de você.",
    texto: "Cada torre é um condomínio. Andar vermelho é um assunto que pede ação. Cada prédio é comparado com ele mesmo, nunca com o vizinho.",
    itens: ["As ações com prazo mais curto, de todos os prédios", "Filtro para ver só quem precisa de ação", "Um toque abre os detalhes do prédio"],
    alt: "Tela do app com oito prédios desenhados como torres. Seis têm andares vermelhos, os assuntos que precisam de ação. Em um não há nada a fazer, e outro ainda não tem base para comparar."
  },
  sim: [
    "O conselho pergunta pelo caixa e a resposta demora",
    "As decisões da reunião se perdem até a próxima",
    "Você cuida de vários prédios e não sabe por onde começar"
  ],
  ainda: [
    "O prédio está começando agora: a comparação precisa de pelo menos 6 meses completos de registro, e fica mais firme com 12",
    "As contas do prédio não são lançadas no Arcondo: sem elas, a parte do dinheiro fica vazia",
    "A sua dúvida é só sobre encomendas: os relatórios do plano já respondem"
  ],
  cuidados: [
    { title: "A conta é aberta", text: "A aba Como calculamos explica cada número e diz de onde ele saiu." },
    { title: "Só totais", text: "Nenhum morador, unidade ou porteiro aparece. Quantidades muito pequenas não são mostradas." },
    { title: "Sem nota e sem ranking", text: "O costume é a faixa do próprio prédio nos meses anteriores. Não é meta nem média de outros condomínios." },
    { title: "Mostra, não acusa", text: "A tela diz o que mudou e o que verificar. Ela não afirma a causa nem prevê o futuro." },
    { title: "Avisa quando não sabe", text: "Com poucos meses ou poucos casos, o número aparece com o aviso de que ainda não dá para comparar." },
    { title: "Quem decide é você", text: "O responsável e o prazo são sugestões. E um número pode variar por acaso: use como ponto de partida." }
  ],
  faq: [
    { q: "Já posso usar?", a: "O módulo está em liberação e ainda não está ativo nos condomínios. Na demonstração, mostramos as telas com dados fictícios e combinamos com você quando faz sentido ativar." },
    { q: "Vem em algum plano?", a: "Não. É um módulo premium, contratado à parte, e o valor sai na proposta. Os relatórios que já fazem parte dos planos continuam iguais." },
    { q: "Preciso preencher planilhas?", a: "Não. A análise usa o que já é registrado no Arcondo: lançamentos do Financeiro, chamados, encomendas, reservas e comunicados. O que não é registrado não aparece." },
    { q: "É inteligência artificial?", a: "As contas e as sugestões seguem regras fixas, que você pode ler na própria tela. Para perguntas sobre o regimento, existe o Marquinhos, que é outro recurso." },
    { q: "Quem vê as Análises?", a: "Quem tem permissão para consultar o Financeiro, como o síndico. A portaria só entra se receber essa permissão." }
  ]
};

// Catálogo de funcionalidades, organizado pela tabela comercial
// ("Planos e módulos do aplicativo", nov/2026): o que vem em todos os planos, o que
// depende do plano, os 6 módulos adicionais e o que existe no app mas ainda não está
// na tabela. Regra de comunicação (docs/conteudo-do-site.md): nada em desenvolvimento
// é anunciado como pronto, e o site não publica preços.
/**
 * @typedef {{ name: string; text: string; tag?: string; note?: string; status?: string; href?: string }} FeatureItem
 * @typedef {{ id: string; title: string; summary: string; features: FeatureItem[] }} FeatureGroup
 */
/** @type {FeatureGroup[]} */
export const featureGroups = [
  {
    id: "base",
    title: "Em todos os planos",
    summary: "O que todo condomínio recebe desde o plano Essencial.",
    features: [
      { name: "Gestão de encomendas", text: "Recebimento, histórico, retirada manual e guarda, com busca por unidade com ou sem bloco." },
      { name: "Moradores e unidades", text: "Cadastros, blocos, vínculos e permissões por função." },
      { name: "Cadastro de veículos", text: "Veículos dos moradores, para a portaria consultar na hora." },
      { name: "Cadastro de pets", text: "Animais vinculados aos moradores." },
      { name: "Notificações em 4 idiomas", text: "E-mails operacionais, e o app em português, inglês, espanhol e chinês." },
      { name: "Dashboard e relatórios", text: "Indicadores de encomendas: básicos no Essencial, gerenciais no Gestão e ampliados no Inteligência." }
    ]
  },
  {
    id: "plano",
    title: "Conforme o plano",
    summary: "Recursos que entram a partir de um plano específico. No Personalizado, são contratados separadamente.",
    features: [
      { name: "Retirada por QR Code", text: "O morador escaneia o QR Code fixo da portaria e o porteiro confirma a baixa.", tag: "Gestão e Inteligência" },
      { name: "Analytics do morador", text: "Painel com os números e o histórico das encomendas do próprio morador.", tag: "Inteligência" },
      { name: "Assistente de IA Marquinhos", text: "Respostas a partir de atas, convenção, regimento e documentos autorizados, com a fonte citada.", tag: "Inteligência", note: "Ativação após homologação." }
    ]
  },
  {
    id: "adicionais",
    title: "Módulos adicionais",
    summary: "Seis módulos para escolher. O Gestão inclui 1, o Inteligência inclui 2, e os outros podem ser contratados à parte. No Personalizado, todos são contratados separadamente.",
    features: [
      { name: "Comunicados", text: "Publicação de avisos e informações aos moradores, por push e e-mail.", tag: "Adicional" },
      { name: "Achados e perdidos", text: "Registro, acompanhamento e devolução de objetos, com fotos.", tag: "Adicional" },
      { name: "Chamados e ouvidoria", text: "Solicitações e manifestações com protocolo e acompanhamento, inclusive anônimas.", tag: "Adicional" },
      { name: "Reservas de ambientes", text: "Agendamento, cancelamento, regras por espaço e validação externa de reservas.", tag: "Adicional" },
      { name: "Controle de acesso e visitantes", text: "Cadastro e autorização de visitantes e registro de entradas e saídas.", tag: "Adicional" },
      { name: "Gestão de vagas", text: "Administração das vagas e dos vínculos com veículos e unidades.", tag: "Adicional" }
    ]
  },
  {
    id: "outros",
    title: "Outros recursos do aplicativo",
    summary: "Já existem no app, mas ainda não fazem parte da tabela de planos. Consulte a disponibilidade para o seu condomínio.",
    features: [
      { name: "Modo Expresso", text: "Leitura da etiqueta pela câmera para registrar várias encomendas em sequência.", tag: "Consulte" },
      { name: "Retirada urgente", text: "Remédio, perecível e correspondência judicial no topo da portaria, com a instrução de cada tipo.", tag: "Consulte" },
      { name: "Destinatário vinculado", text: "Pacote no nome da empresa ou de um parente do morador cai na unidade certa.", tag: "Consulte" },
      { name: "Morador viajando", text: "Com a ausência avisada no app, a portaria guarda as encomendas até a volta.", tag: "Consulte" },
      { name: "Aviso à unidade inteira", text: "O aviso de encomenda vai também para os outros moradores do apartamento.", tag: "Consulte" },
      { name: "Mapa da garagem", text: "Planta da garagem com a situação de cada vaga. Sem planta? O sistema desenha uma.", tag: "Consulte", note: "Requer o módulo Gestão de vagas." },
      { name: "Sorteio de vagas", text: "Sorteio auditável, com impressão do resultado para a ata.", tag: "Consulte", note: "Requer o módulo Gestão de vagas." },
      { name: "Chaves", text: "Empréstimo e devolução de chaves registrados pela portaria.", tag: "Consulte" },
      { name: "Botão de pânico", text: "Alerta de emergência do morador para a portaria e o síndico.", tag: "Consulte" },
      { name: "Área da administradora", text: "Visão da carteira de condomínios para administradoras e síndicos profissionais.", tag: "Consulte" }
    ]
  },
  {
    id: "em-breve",
    title: "Em liberação e em desenvolvimento",
    summary: "Ainda não estão ativos nos condomínios. Avisamos os clientes quando forem liberados.",
    features: [
      { name: "Análises do Condomínio", text: "O mês do prédio comparado com o costume dele, com responsável e prazo sugeridos para cada decisão.", tag: "Em liberação", note: "Módulo premium, contratado à parte.", href: "/analises/" },
      { name: "Avisos por WhatsApp", text: "Alerta de encomenda e de atraso pelo WhatsApp.", status: "em-breve" }
    ]
  }
];

export const trustPoints = [
  {
    title: "Cada condomínio isolado",
    text: "Os dados de um condomínio nunca aparecem para outro. O isolamento é aplicado pelo sistema em todas as consultas, não depende de cuidado manual."
  },
  {
    title: "LGPD na prática",
    text: "Fotos de encomendas com prazo de retenção, exportação dos dados do titular, pedido de exclusão com anonimização e consentimento registrado."
  },
  {
    title: "Acesso por função",
    text: "O porteiro vê o que precisa para trabalhar. O morador vê a própria unidade. Ninguém vê mais do que a função exige."
  },
  {
    title: "Rastro de cada ação",
    text: "Registro de quem recebeu, quem entregou, quem alterou e quando. Em caso de dúvida, a resposta está no histórico."
  },
  {
    title: "Infraestrutura em nuvem",
    text: "Hospedado na AWS em São Paulo, com banco de dados gerenciado, backups automáticos e comunicação criptografada."
  },
  {
    title: "Funciona com sinal fraco",
    text: "Em operações suportadas, a portaria continua registrando quando a internet oscila, e o envio é concluído quando a conexão volta."
  }
];

// Implantação: sequência real do onboarding (tabela comercial, item 05).
export const onboardingSteps = [
  { title: "Conversa e demonstração", text: "Entendemos a rotina do condomínio e mostramos o Arcondo com os fluxos que você usa." },
  { title: "Configuração", text: "Configuramos o condomínio e fazemos uma importação de planilha padronizada com blocos, unidades e moradores." },
  { title: "Moradores convidados", text: "Cada morador recebe o convite e cria o próprio acesso. Ninguém precisa digitar 300 cadastros." },
  { title: "Treinamento remoto", text: "Dois treinamentos remotos de até 60 minutos e 15 dias de apoio, até a equipe operar sozinha." }
];

export const implantacao = {
  items: [
    "Configuração inicial do condomínio",
    "1 importação de planilha padronizada",
    "2 treinamentos remotos de até 60 minutos",
    "15 dias de apoio depois da implantação"
  ],
  note: "Acima de 500 apartamentos, sob consulta. Equipamentos, integrações especiais e atendimento presencial são orçados à parte."
};

// Faixas de cobrança da tabela comercial. O site mostra as faixas, nunca os valores.
export const faixas = ["1 a 50", "51 a 100", "101 a 200", "201 a 300", "301 a 500", "501 ou mais"];

// Planos da tabela comercial (Essencial, Gestão, Inteligência) e o Personalizado.
export const plans = [
  {
    id: "essencial",
    name: "Essencial",
    fit: "A base: encomendas e moradores",
    modules: "Nenhum módulo adicional incluído",
    items: ["Gestão de encomendas com retirada manual", "Moradores, unidades, veículos e pets", "Notificações por e-mail em 4 idiomas", "Dashboard e relatórios básicos"]
  },
  {
    id: "gestao",
    name: "Gestão",
    fit: "Para o síndico acompanhar e decidir",
    modules: "1 módulo adicional à escolha",
    items: ["Tudo do Essencial", "Retirada por QR Code", "Dashboard e relatórios gerenciais", "1 módulo adicional à escolha"],
    highlight: true
  },
  {
    id: "inteligencia",
    name: "Inteligência",
    fit: "A operação completa, com análise e IA",
    modules: "2 módulos adicionais à escolha",
    items: ["Tudo do Gestão", "Dashboard e relatórios ampliados", "Analytics do morador", "Assistente de IA Marquinhos**", "2 módulos adicionais à escolha"]
  },
  {
    id: "personalizado",
    name: "Personalizado",
    fit: "O síndico escolhe o que entra",
    modules: "Cada item contratado separadamente",
    items: ["Escolha cada funcionalidade e módulo", "Inclusive encomendas, QR Code, Analytics e Marquinhos", "Combinação conferida por um especialista", "Proposta só com o que o condomínio escolheu"],
    custom: true
  }
];

// Tabela "Funcionalidades fixas de cada plano" (item 03), com a coluna do Personalizado.
export const planMatrix = {
  columns: ["Essencial", "Gestão", "Inteligência", "Personalizado"],
  rows: [
    { name: "Gestão de encomendas", text: "Recebimento, histórico, retirada manual e guarda", values: ["Incluído", "Incluído", "Incluído", "Contratar*"] },
    { name: "Moradores e unidades", text: "Cadastros, blocos, vínculos e permissões", values: ["Incluído", "Incluído", "Incluído", "Contratar*"] },
    { name: "Cadastro de veículos", text: "Veículos dos moradores, sem gestão de vagas", values: ["Incluído", "Incluído", "Incluído", "Contratar*"] },
    { name: "Cadastro de pets", text: "Animais vinculados aos moradores", values: ["Incluído", "Incluído", "Incluído", "Contratar*"] },
    { name: "Notificações e 4 idiomas", text: "E-mails operacionais; português, inglês, espanhol e chinês", values: ["Incluído", "Incluído", "Incluído", "Contratar*"] },
    { name: "Retirada por QR Code", text: "Confirmação digital da retirada de encomendas", values: ["—", "Incluído", "Incluído", "Contratar*"] },
    { name: "Dashboard e relatórios", text: "Indicadores de encomendas conforme o nível do plano", values: ["Básicos", "Gerenciais", "Ampliados", "Contratar*"] },
    { name: "Analytics do morador", text: "Painel analítico do morador", values: ["—", "—", "Incluído", "Contratar*"] },
    { name: "Assistente de IA Marquinhos", text: "Consultas a atas, convenção e documentos autorizados", values: ["—", "—", "Incluído**", "Contratar*"] },
    { name: "Módulos adicionais incluídos", text: "Entre os 6 módulos adicionais", values: ["0", "1", "2", "Contratar*"] }
  ],
  // Legenda: "*" é do Personalizado (pedido do comercial); "**" é a nota do Marquinhos da tabela.
  legend: [
    { mark: "*", text: "No Personalizado, cada item é contratado separadamente. Um módulo pode depender de outro para funcionar:", link: { label: "consulte um especialista", href: "/contato/?plano=personalizado&origem=legenda" } },
    { mark: "**", text: "Marquinhos: recurso fixo do Inteligência, sem ocupar a escolha de módulo. Ativação após homologação; a franquia de consultas é informada na proposta." }
  ]
};


// Teste gratuito (/teste-gratis/). As regras são as do sistema (Modo Deus > Testes > Regras): mudou lá, mude aqui.
export const teste = {
  dias: 14,
  etapas: [
    { title: "Pedido", text: "Você conta sobre o condomínio e nós respondemos por e-mail ou telefone. As vagas são limitadas, para acompanharmos cada teste de perto." },
    { title: "Preparação", text: "Cadastramos o condomínio e os moradores, treinamos quem recebe as encomendas e marcamos a reunião de decisão com o síndico e o conselho." },
    { title: "Uso de verdade", text: "A primeira encomenda registrada inicia os 14 dias. A nossa equipe acompanha o uso com você." },
    { title: "Decisão", text: "Na reunião, mostramos os números do teste. Se o condomínio quiser continuar, fazemos a proposta." }
  ],
  inclui: [
    "Registro de encomendas pela câmera, com aviso ao morador",
    "Retirada com QR Code e registro de quem entregou e quem retirou",
    "Comunicados do síndico para os moradores",
    "Reserva de áreas comuns, se o condomínio quiser testar também"
  ],
  faq: [
    { q: "Precisa de cartão de crédito?", a: "Não. Não pedimos cartão nem dado de pagamento para testar." },
    { q: "O teste vira contrato sozinho?", a: "Não. Só existe contrato se o condomínio decidir continuar e assinar a proposta." },
    { q: "O que acontece no fim dos 14 dias?", a: "O sistema para de aceitar registros novos. O condomínio ainda consulta e exporta os dados por mais 15 dias." },
    { q: "E os dados dos moradores?", a: "Antes de começar, o condomínio assina um termo de tratamento de dados. Se não quiser continuar, os dados do teste são apagados depois do prazo de consulta." },
    { q: "Quem pode pedir?", a: "Síndicos, conselhos e administradoras, com um condomínio que ainda não é cliente. Cada condomínio testa uma vez." }
  ]
};

export const faq = [
  {
    q: "Meu prédio é pequeno e não tem porteiro. Serve?",
    a: "Serve. O zelador ou um vizinho registra a encomenda pelo celular, e o próprio morador confirma a retirada no app. Você começa com poucos recursos e o valor segue a faixa de apartamentos."
  },
  {
    q: "E para um condomínio grande, com várias torres?",
    a: "Também. Blocos e torres são cadastrados separadamente, cada porteiro usa o próprio acesso e os módulos entram conforme o contrato. Acima de 500 apartamentos, a implantação é combinada sob consulta."
  },
  {
    q: "Precisa instalar alguma coisa?",
    a: "Não. O Arcondo funciona no navegador do celular, tablet ou computador, e pode ser instalado como aplicativo na tela inicial. A portaria usa o equipamento que já tem, desde que tenha câmera."
  },
  {
    q: "Como os moradores começam a usar?",
    a: "O condomínio envia um convite e cada morador cria o próprio acesso. O síndico aprova e pronto."
  },
  {
    q: "Os dados ficam seguros?",
    a: "Os dados ficam na AWS, em São Paulo, separados por condomínio e acessados conforme a função de cada pessoa. Detalhamos o tratamento de dados pessoais na página de Segurança e LGPD."
  },
  {
    q: "Posso contratar só a parte de encomendas?",
    a: "Sim. O plano Essencial já cobre encomendas, moradores, veículos e pets. Os módulos adicionais entram quando fizer sentido, ou você monta um plano personalizado."
  },
  {
    q: "E se a internet da portaria cair?",
    a: "Nas operações suportadas, como retiradas, o registro fica guardado no aparelho e é enviado quando a conexão volta."
  },
  {
    q: "Já tenho conta. Onde eu entro?",
    a: "Use o botão Entrar no topo do site. Ele leva para a tela de acesso do Arcondo, onde também é possível recuperar a senha."
  }
];

// Assistente de IA (Marquinhos). Resumo da documentação do produto:
// condominio-api/docs/ASSISTENTE-ACOES-E-LGPD.md, ASSISTENTE-GUARDRAILS.md e ASSISTENTE-BEDROCK.md.
export const assistente = {
  name: "Marquinhos",
  promise: "Um assistente que conhece as regras do condomínio e faz o que a sua função permite.",
  // Asterisco do "Faz": o quanto o Marquinhos pode agir depende do plano (tier do assistente)
  // e dos módulos contratados (o invocador confere o [RequiresModule] de cada endpoint).
  notaAcoes: "* O que o Marquinhos pode fazer pelo chat depende do plano contratado e dos módulos que o condomínio tem.",
  pillars: [
    {
      title: "Responde",
      text: "Normas do regimento, da convenção e dos comunicados, sempre com a fonte citada. Dúvidas sobre o app com respostas revisadas para cada perfil.",
      example: "“Até que horas posso fazer barulho?” → regimento interno, art. 5."
    },
    {
      title: "Faz",
      asterisco: true,
      text: "Monta um cartão com o pedido, pergunta só o que falta e grava depois que a pessoa confirma.",
      example: "“Quero reservar a churrasqueira no sábado à noite” → reserva confirmada."
    },
    {
      title: "Avisa",
      text: "Resumo do mês e pendências para o síndico. Alerta quando vários moradores relatam o mesmo problema e relatório do que mais perguntam.",
      example: "“O que está pendente?” → reservas, chamados e encomendas atrasadas."
    }
  ],
  actions: [
    { profile: "Morador", items: ["Reservar e cancelar espaço", "Autorizar visitante e retirada por terceiro", "Abrir chamado", "Ver encomendas e reservas", "Cadastrar pet e veículo", "Avisar ausência"] },
    { profile: "Portaria", items: ["Registrar encomenda", "Entrada e saída de visitante", "Empréstimo e devolução de chave", "Convidados de reserva", "Registrar achado"] },
    { profile: "Síndico e administração", items: ["Pendências e resumo do mês", "Aprovar ou recusar reserva", "Atualizar chamado", "Publicar comunicado com push e e-mail", "Reservar em nome do morador", "Cadastrar morador, bloco e unidade"] }
  ],
  safety: [
    { title: "Mesmas regras da tela", text: "O Marquinhos não tem permissão própria. Antes de cada ação ele confere as mesmas regras de acesso da tela correspondente." },
    { title: "Nada sem confirmação", text: "Nada é gravado antes do botão de confirmar. Clique duplo não grava duas vezes e há limite de ações por hora." },
    { title: "Fora do alcance do chat", text: "Excluir registros, senha, permissões, módulos, pagamentos e pedidos de LGPD só pela tela." },
    { title: "Dado pessoal protegido", text: "CPF, telefone, e-mail e placa são mascarados e nunca vão para o modelo de linguagem. O morador não consulta dados de outra unidade." },
    { title: "Emergência não espera a IA", text: "Pedidos de socorro são reconhecidos antes de qualquer processamento e direcionam para 190, 192 e 193." },
    { title: "LGPD", text: "Histórico na exportação dos dados do titular, botão para apagar o próprio histórico e documentos com visibilidade por público." }
  ],
  tech: [
    "A inteligência artificial roda em servidores no Brasil (AWS, em São Paulo)",
    "Incluído no plano Inteligência e disponível no Personalizado; ativação após homologação",
    "Testado contra tentativas de burlar as regras ou acessar dados de outra unidade"
  ]
};
