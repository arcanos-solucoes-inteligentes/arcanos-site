// Catálogo do configurador "Monte seu plano" (página de Planos).
//
// Cada item tem um `tipo`:
//   nucleo    – sempre ligado, não dá para tirar (todo o sistema parte do cadastro de unidades)
//   base      – vem em todos os planos da tabela; no Personalizado é contratado separadamente
//   plano     – só em alguns planos (QR Code, Analytics do morador, Marquinhos)
//   adicional – os 6 módulos adicionais da tabela comercial
//   consulte  – existe no app, mas está fora da tabela: sempre "sob consulta"
//
// `requer` = dependência rígida: o item não funciona sem o outro, então o configurador
// inclui o outro sozinho. Evidências:
//   - mapa e sorteio de vagas exigem Gestão de vagas: ModuleCodes.RequiredModule
//     (PARKING_MAP e PARKING_DRAW -> PARKING_SPOTS), condominio-api.
//   - validação externa faz parte de Reservas (RESERVATION_EXTERNAL_VALIDATION -> AREA_RESERVATION);
//     a tabela comercial já vende as duas juntas, por isso não é um item separado aqui.
//   - Gestão de vagas trabalha "com veículos e unidades" (tabela comercial, item 04).
//   - Analytics do morador resume a atividade de encomendas (comentário de RESIDENT_ANALYTICS).
//   - QR Code, Modo Expresso e os cuidados com a encomenda operam sobre a gestão de encomendas.
// `melhoraCom` = dependência branda: funciona sem, mas fica limitado (o Marquinhos só age pelo
// chat nos módulos contratados: AssistantEndpointInvoker confere o [RequiresModule] de cada ação).

export const itens = [
  { id: "moradores", tipo: "nucleo", nome: "Moradores e unidades", texto: "Cadastros, blocos, vínculos e permissões. Todo o sistema parte daqui.", requer: [] },

  { id: "encomendas", tipo: "base", nome: "Gestão de encomendas", texto: "Recebimento, histórico, retirada manual e guarda.", requer: ["moradores"] },
  { id: "veiculos", tipo: "base", nome: "Cadastro de veículos", texto: "Veículos dos moradores, sem gestão de vagas.", requer: ["moradores"] },
  { id: "pets", tipo: "base", nome: "Cadastro de pets", texto: "Animais vinculados aos moradores.", requer: ["moradores"] },
  { id: "notificacoes", tipo: "base", nome: "Notificações e 4 idiomas", texto: "E-mails operacionais; português, inglês, espanhol e chinês.", requer: ["moradores"] },
  { id: "dashboard", tipo: "base", nome: "Dashboard e relatórios", texto: "Indicadores de encomendas, no nível do plano.", requer: ["encomendas"] },

  { id: "qr", tipo: "plano", nome: "Retirada por QR Code", texto: "O morador escaneia o QR Code da portaria e o porteiro confirma.", requer: ["encomendas"] },
  { id: "analytics", tipo: "plano", nome: "Analytics do morador", texto: "Painel com os números das encomendas do próprio morador.", requer: ["encomendas"] },
  { id: "marquinhos", tipo: "plano", nome: "Assistente de IA Marquinhos", texto: "Responde pelos documentos do condomínio e faz pedidos pelo chat. Ativação após homologação.", requer: ["moradores"], melhoraCom: ["reservas", "acesso", "chamados", "comunicados"] },

  { id: "comunicados", tipo: "adicional", nome: "Comunicados", texto: "Avisos aos moradores por push e e-mail.", requer: ["moradores"] },
  { id: "achados", tipo: "adicional", nome: "Achados e perdidos", texto: "Registro e devolução de objetos, com fotos.", requer: ["moradores"] },
  { id: "chamados", tipo: "adicional", nome: "Chamados e ouvidoria", texto: "Solicitações e manifestações com protocolo, inclusive anônimas.", requer: ["moradores"] },
  { id: "reservas", tipo: "adicional", nome: "Reservas de ambientes", texto: "Agendamento, regras por espaço e validação externa.", requer: ["moradores"] },
  { id: "acesso", tipo: "adicional", nome: "Controle de acesso e visitantes", texto: "Autorização de visitantes e registro de entradas e saídas.", requer: ["moradores"] },
  { id: "vagas", tipo: "adicional", nome: "Gestão de vagas", texto: "Vagas e vínculos com veículos e unidades.", requer: ["moradores", "veiculos"] },

  { id: "expresso", tipo: "consulte", nome: "Modo Expresso", texto: "Leitura da etiqueta pela câmera, várias encomendas em sequência.", requer: ["encomendas"] },
  { id: "urgente", tipo: "consulte", nome: "Retirada urgente", texto: "Remédio, perecível e judicial no topo da portaria.", requer: ["encomendas"] },
  { id: "destinatario", tipo: "consulte", nome: "Destinatário vinculado", texto: "Pacote no nome da empresa ou de um parente cai na unidade certa.", requer: ["encomendas"] },
  { id: "ausencia", tipo: "consulte", nome: "Morador viajando", texto: "A portaria guarda as encomendas até a volta.", requer: ["encomendas"] },
  { id: "aviso-unidade", tipo: "consulte", nome: "Aviso à unidade inteira", texto: "O aviso de encomenda vai para todos do apartamento.", requer: ["encomendas"] },
  { id: "mapa", tipo: "consulte", nome: "Mapa da garagem", texto: "Planta da garagem com a situação de cada vaga.", requer: ["vagas"] },
  { id: "sorteio", tipo: "consulte", nome: "Sorteio de vagas", texto: "Sorteio auditável, com impressão para a ata.", requer: ["vagas"] },
  { id: "chaves", tipo: "consulte", nome: "Chaves", texto: "Empréstimo e devolução registrados pela portaria.", requer: ["moradores"] },
  { id: "panico", tipo: "consulte", nome: "Botão de pânico", texto: "Alerta de emergência do morador para a portaria e o síndico.", requer: ["moradores"] },
  { id: "administradora", tipo: "consulte", nome: "Área da administradora", texto: "Visão da carteira para quem administra vários condomínios.", requer: [] }
];

// Planos da tabela comercial: o que cada um inclui e quantos módulos adicionais cabem nele.
export const planosTabela = [
  { id: "essencial", nome: "Essencial", ordem: 1, inclui: ["moradores", "encomendas", "veiculos", "pets", "notificacoes", "dashboard"], adicionaisInclusos: 0, relatorios: "básicos" },
  { id: "gestao", nome: "Gestão", ordem: 2, inclui: ["moradores", "encomendas", "veiculos", "pets", "notificacoes", "dashboard", "qr"], adicionaisInclusos: 1, relatorios: "gerenciais" },
  { id: "inteligencia", nome: "Inteligência", ordem: 3, inclui: ["moradores", "encomendas", "veiculos", "pets", "notificacoes", "dashboard", "qr", "analytics", "marquinhos"], adicionaisInclusos: 2, relatorios: "ampliados" }
];

export const gruposDoConfigurador = [
  { tipo: "nucleo", titulo: "Obrigatório", texto: "Todo condomínio começa pelo cadastro de unidades." },
  { tipo: "base", titulo: "Básico", texto: "Vem em todos os planos da tabela. No Personalizado, só entra o que você marcar." },
  { tipo: "plano", titulo: "Recursos por plano", texto: "Retirada por QR Code a partir do Gestão; Analytics e Marquinhos no Inteligência." },
  { tipo: "adicional", titulo: "Módulos adicionais", texto: "O Gestão inclui 1 e o Inteligência inclui 2. Os demais são contratados à parte." },
  { tipo: "consulte", titulo: "Sob consulta", texto: "Já existem no app, fora da tabela de planos. Entram na proposta conforme o condomínio." }
];

// Seleção inicial: o básico de todos os planos.
export const selecaoInicial = ["moradores", "encomendas", "veiculos", "pets", "notificacoes", "dashboard"];
