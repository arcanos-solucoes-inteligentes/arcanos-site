// Motor do configurador "Monte seu plano". Funções puras (sem DOM): a tela da página de
// Planos e o formulário de contato usam as mesmas regras, e os testes rodam no Node.
import { itens, planosTabela } from "../data/configurador.js";

const porId = new Map(itens.map((i) => [i.id, i]));
export const item = (id) => porId.get(id);
export const nomes = (ids) => ids.map((id) => porId.get(id)?.nome || id);

/** Ordem do catálogo (para listas e para a URL sempre saírem iguais). */
const ordenar = (ids) => itens.map((i) => i.id).filter((id) => ids.includes(id));

/**
 * Inclui tudo o que a seleção exige (dependências rígidas, em cadeia).
 * @returns {{ selecao: string[], incluidos: {id: string, por: string}[] }}
 *   `incluidos` diz o que entrou por dependência e por causa de quem, para o aviso na tela.
 */
export function fechar(selecao) {
  const set = new Set(["moradores", ...selecao]);
  const incluidos = [];
  let mudou = true;
  while (mudou) {
    mudou = false;
    for (const id of [...set]) {
      for (const req of item(id)?.requer || []) {
        if (!set.has(req)) {
          set.add(req);
          incluidos.push({ id: req, por: id });
          mudou = true;
        }
      }
    }
  }
  return { selecao: ordenar([...set]), incluidos };
}

/** Quem deixa de funcionar se `id` sair (dependentes diretos e indiretos que estão na seleção). */
export function dependentes(id, selecao) {
  const fora = new Set([id]);
  let mudou = true;
  while (mudou) {
    mudou = false;
    for (const s of selecao) {
      if (!fora.has(s) && (item(s)?.requer || []).some((r) => fora.has(r))) {
        fora.add(s);
        mudou = true;
      }
    }
  }
  fora.delete(id);
  return ordenar([...fora]);
}

/** Tira `id` e tudo o que dependia dele. O núcleo não sai. */
export function remover(id, selecao) {
  if (item(id)?.tipo === "nucleo") return { selecao, removidos: [] };
  const removidos = dependentes(id, selecao);
  const tirar = new Set([id, ...removidos]);
  return { selecao: selecao.filter((s) => !tirar.has(s)), removidos };
}

/** Sugestões brandas: o que melhora o que já foi escolhido (ex.: Reservas para o Marquinhos). */
export function sugestoes(selecao) {
  const out = [];
  for (const id of selecao) {
    const faltam = (item(id)?.melhoraCom || []).filter((m) => !selecao.includes(m));
    if (faltam.length) out.push({ id, faltam });
  }
  return out;
}

/** "1 adicional" / "2 adicionais". */
export const adicionais = (n) => `${n} ${n === 1 ? "adicional" : "adicionais"}`;

const doTipo = (selecao, tipo) => selecao.filter((id) => item(id)?.tipo === tipo);

/**
 * Como cada plano da tabela atende a seleção, mais o Personalizado.
 * Para os planos da tabela:
 *   cobre      – false se algum recurso escolhido não existe nesse plano (ex.: Analytics no Gestão)
 *   faltam     – os recursos que o plano não tem
 *   extras     – módulos adicionais além dos inclusos (contratados à parte)
 *   sobra      – inclusos que ficaram sem uso (o plano permitia mais módulos)
 *   naoMarcados– itens que o plano traz mesmo sem a pessoa ter marcado
 * Itens "sob consulta" ficam fora da conta de todos: entram na proposta à parte.
 */
export function avaliarPlanos(selecao) {
  const adicionais = doTipo(selecao, "adicional");
  const recursos = selecao.filter((id) => ["base", "plano", "nucleo"].includes(item(id)?.tipo));
  const consulte = doTipo(selecao, "consulte");
  const tabela = planosTabela.map((p) => {
    const faltam = recursos.filter((id) => !p.inclui.includes(id));
    return {
      id: p.id,
      nome: p.nome,
      ordem: p.ordem,
      cobre: faltam.length === 0,
      faltam,
      extras: Math.max(0, adicionais.length - p.adicionaisInclusos),
      sobra: Math.max(0, p.adicionaisInclusos - adicionais.length),
      naoMarcados: p.inclui.filter((id) => !selecao.includes(id)),
      consulte: consulte.length
    };
  });
  const personalizado = {
    id: "personalizado",
    nome: "Personalizado",
    ordem: 4,
    cobre: true,
    faltam: [],
    contratados: selecao.filter((id) => item(id)?.tipo !== "nucleo" && item(id)?.tipo !== "consulte").length,
    consulte: consulte.length
  };
  return [...tabela, personalizado];
}

/** "1 item contratado separadamente" / "N itens contratados separadamente" (ou aviso para 0). */
export const itensContratados = (n) =>
  n === 0 ? "somente o núcleo obrigatório (ou itens sob consulta)" : `${n} ${n === 1 ? "item contratado" : "itens contratados"} separadamente`;

/**
 * Escolhe o perfil que melhor atende a configuração.
 * @param {ReturnType<typeof avaliarPlanos>} candidatos  avaliação de Essencial, Gestão, Inteligência e Personalizado
 * @param {{ selecao: string[], faixa: string|null }} _contexto
 * @returns {{ id: string, motivo: string } | null}  null = sem recomendação (a tela mostra só o comparativo)
 */
export function escolherPerfil(candidatos, _contexto) {
  // Sem preços aqui (este arquivo vai para o navegador): o "custo" é relativo.
  // Cada degrau de plano (Essencial 1, Gestão 2, Inteligência 3) e cada adicional à parte valem 1.
  const atendem = candidatos.filter((c) => c.id !== "personalizado" && c.cobre);
  if (!atendem.length) {
    return { id: "personalizado", motivo: "nenhum plano da tabela reúne tudo o que você marcou; no Personalizado entra cada item escolhido" };
  }
  const custo = (c) => c.ordem + c.extras;
  // Empate de custo: vence o plano maior, que entrega mais recurso pelo mesmo "preço".
  const [melhor] = [...atendem].sort((a, b) => custo(a) - custo(b) || b.ordem - a.ordem);
  // Desmarcou parte do básico: num plano da tabela pagaria por itens que não quer.
  // (QR Code, Analytics e Marquinhos não contam: num plano maior são bônus, não sobra.)
  const basicoDeFora = melhor.naoMarcados.filter((id) => item(id)?.tipo === "base");
  if (basicoDeFora.length >= 2) {
    return { id: "personalizado", motivo: `você deixou de fora ${basicoDeFora.length} itens do básico que o ${melhor.nome} já traz; no Personalizado entra só o que escolheu` };
  }
  const partes = ["atende tudo o que você marcou"];
  if (melhor.extras) partes.push(`com ${adicionais(melhor.extras)} à parte`);
  if (melhor.sobra) partes.push(`e ainda ${melhor.sobra === 1 ? "sobra" : "sobram"} ${adicionais(melhor.sobra)} para escolher`);
  if (melhor.consulte) partes.push(`(${melhor.consulte === 1 ? "o item sob consulta entra" : `os ${melhor.consulte} itens sob consulta entram`} na proposta)`);
  return { id: melhor.id, motivo: partes.join(", ").replace(", e ainda", " e ainda").replace(", (", " (") };
}

/** Codifica a configuração para a URL do contato (só os códigos, nenhum dado pessoal). */
export function paraUrl(selecao, faixa, recomendado) {
  const p = new URLSearchParams();
  p.set("config", ordenar(selecao).join(","));
  if (faixa) p.set("faixa", faixa);
  p.set("plano", recomendado || "personalizado");
  p.set("origem", "configurador");
  return `/contato/?${p.toString()}`;
}

/** Lê a configuração da URL; ignora códigos desconhecidos e reaplica as dependências. */
export function daUrl(search) {
  const p = new URLSearchParams(search);
  const bruto = (p.get("config") || "").split(",").filter((id) => porId.has(id));
  if (!bruto.length) return null;
  return { selecao: fechar(bruto).selecao, faixa: p.get("faixa") };
}

/** Linhas da configuração para o corpo do e-mail. */
export function resumoParaEmail(selecao, faixa) {
  // Dependências que importam para a proposta (as de unidades e encomendas são óbvias).
  const ligacoes = selecao.flatMap((id) =>
    (item(id)?.requer || []).filter((r) => r !== "moradores" && r !== "encomendas").map((r) => `${item(id).nome} precisa de ${item(r).nome}`)
  );
  const grupo = (tipo) => nomes(doTipo(selecao, tipo));
  const planos = avaliarPlanos(selecao);
  const rec = escolherPerfil(planos, { selecao, faixa });
  const linha = (rotulo, lista) => (lista.length ? [`${rotulo}: ${lista.join(", ")}`] : []);
  const comparativo = planos.map((c) => {
    if (c.id === "personalizado") return `  ${c.nome}: ${itensContratados(c.contratados)}`;
    if (!c.cobre) return `  ${c.nome}: não atende (falta ${nomes(c.faltam).join(", ")})`;
    return `  ${c.nome}: atende${c.extras ? `, com ${adicionais(c.extras)} à parte` : ""}${c.sobra ? `, ${c.sobra === 1 ? "sobra" : "sobram"} ${adicionais(c.sobra)} para escolher` : ""}`;
  });
  return [
    "Configuração montada no site:",
    ...linha("Faixa de apartamentos", faixa ? [faixa] : []),
    ...linha("Básico", grupo("base")),
    ...linha("Recursos por plano", grupo("plano")),
    ...linha("Módulos adicionais", grupo("adicional")),
    ...linha("Sob consulta", grupo("consulte")),
    ...linha("Dependências", ligacoes),
    `Perfil sugerido: ${rec ? `${planos.find((c) => c.id === rec.id)?.nome}, porque ${rec.motivo}` : "a definir pelo especialista"}`,
    "Comparativo:",
    ...comparativo
  ];
}
