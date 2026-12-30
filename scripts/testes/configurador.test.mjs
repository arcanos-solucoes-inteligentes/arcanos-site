// Regras do configurador "Monte seu plano".  Rodar:  npm test
import test from "node:test";
import assert from "node:assert/strict";
import { fechar, remover, dependentes, sugestoes, avaliarPlanos, escolherPerfil, paraUrl, daUrl, resumoParaEmail, itensContratados } from "../../src/scripts/configurador.js";
import { selecaoInicial, itens } from "../../src/data/configurador.js";

const plano = (cands, id) => cands.find((c) => c.id === id);

test("mapa da garagem puxa Gestão de vagas, que puxa veículos (ModuleCodes.RequiredModule)", () => {
  const { selecao, incluidos } = fechar(["mapa"]);
  for (const id of ["mapa", "vagas", "veiculos", "moradores"]) assert.ok(selecao.includes(id), id);
  assert.deepEqual(incluidos.find((x) => x.id === "vagas"), { id: "vagas", por: "mapa" });
  assert.deepEqual(incluidos.find((x) => x.id === "veiculos"), { id: "veiculos", por: "vagas" });
});

test("tirar Gestão de vagas tira também o mapa e o sorteio", () => {
  const sel = fechar(["mapa", "sorteio", "reservas"]).selecao;
  const { selecao, removidos } = remover("vagas", sel);
  assert.deepEqual(removidos, ["mapa", "sorteio"]);
  assert.ok(!selecao.includes("vagas") && selecao.includes("reservas"));
});

test("tirar encomendas derruba tudo o que opera sobre elas, em cadeia", () => {
  const sel = fechar(["qr", "analytics", "urgente", "dashboard"]).selecao;
  assert.deepEqual(dependentes("encomendas", sel), ["dashboard", "qr", "analytics", "urgente"]);
});

test("o núcleo (moradores e unidades) não sai", () => {
  const sel = fechar(["reservas"]).selecao;
  assert.deepEqual(remover("moradores", sel), { selecao: sel, removidos: [] });
  assert.ok(fechar([]).selecao.includes("moradores"));
});

test("toda dependência aponta para um item que existe", () => {
  const ids = new Set(itens.map((i) => i.id));
  for (const i of itens) for (const r of [...i.requer, ...(i.melhoraCom || [])]) assert.ok(ids.has(r), `${i.id} -> ${r}`);
});

test("básico de todos os planos: Essencial atende; Gestão atende e sobra 1 adicional", () => {
  const c = avaliarPlanos(fechar(selecaoInicial).selecao);
  assert.equal(plano(c, "essencial").cobre, true);
  assert.equal(plano(c, "essencial").extras, 0);
  assert.equal(plano(c, "gestao").sobra, 1);
  assert.equal(plano(c, "personalizado").contratados, 5);
});

test("Analytics do morador só existe no Inteligência", () => {
  const c = avaliarPlanos(fechar([...selecaoInicial, "analytics"]).selecao);
  assert.deepEqual(plano(c, "essencial").faltam, ["analytics"]);
  assert.equal(plano(c, "gestao").cobre, false);
  assert.equal(plano(c, "inteligencia").cobre, true);
});

test("três adicionais: Gestão fica com 2 à parte, Inteligência com 1", () => {
  const c = avaliarPlanos(fechar([...selecaoInicial, "reservas", "comunicados", "acesso"]).selecao);
  assert.equal(plano(c, "gestao").extras, 2);
  assert.equal(plano(c, "inteligencia").extras, 1);
});

test("itens sob consulta não tiram plano nenhum da disputa", () => {
  const c = avaliarPlanos(fechar([...selecaoInicial, "expresso", "panico"]).selecao);
  assert.equal(plano(c, "essencial").cobre, true);
  assert.equal(plano(c, "essencial").consulte, 2);
});

test("Marquinhos sem Reservas sugere Reservas (dependência branda, não obrigatória)", () => {
  const s = sugestoes(fechar(["marquinhos"]).selecao);
  assert.deepEqual(s[0].id, "marquinhos");
  assert.ok(s[0].faltam.includes("reservas"));
  assert.ok(!fechar(["marquinhos"]).selecao.includes("reservas"));
});

test("a configuração vai e volta pela URL, sem códigos estranhos e com as dependências", () => {
  const url = paraUrl(["mapa", "reservas"], "101 a 200", "gestao");
  const lido = daUrl(url.split("?")[1] + ",hackeado");
  assert.ok(lido.selecao.includes("vagas"), "reaplica a dependência");
  assert.ok(!lido.selecao.includes("hackeado"));
  assert.equal(lido.faixa, "101 a 200");
  assert.equal(daUrl("config="), null);
});

test("a recomendação, quando existe, aponta um dos candidatos e explica o motivo", () => {
  for (const sel of [selecaoInicial, [...selecaoInicial, "analytics"], ["reservas"], [...selecaoInicial, "reservas", "comunicados", "acesso", "chamados"]]) {
    const selecao = fechar(sel).selecao;
    const cands = avaliarPlanos(selecao);
    const rec = escolherPerfil(cands, { selecao, faixa: null });
    if (rec === null) continue;
    assert.ok(cands.some((c) => c.id === rec.id), `id ${rec.id}`);
    assert.equal(typeof rec.motivo, "string");
    const escolhido = cands.find((c) => c.id === rec.id);
    assert.ok(escolhido.cobre, "nunca recomenda um plano que não atende");
  }
});

test("o resumo do e-mail traz grupos, dependências e o comparativo", () => {
  const linhas = resumoParaEmail(fechar(["mapa", "analytics"]).selecao, "51 a 100").join("\n");
  assert.match(linhas, /Faixa de apartamentos: 51 a 100/);
  assert.match(linhas, /Mapa da garagem precisa de Gestão de vagas/);
  assert.match(linhas, /Gestão: não atende \(falta Analytics do morador\)/);
  assert.match(linhas, /Personalizado: \d+ itens contratados separadamente/);
});

test("recomendações de referência (custo relativo, sem preço)", () => {
  const rec = (sel) => { const s = fechar(sel).selecao; return escolherPerfil(avaliarPlanos(s), { selecao: s, faixa: null }); };
  assert.equal(rec(selecaoInicial).id, "essencial", "só o básico");
  assert.equal(rec([...selecaoInicial, "reservas"]).id, "gestao", "empate de custo: vence o plano que entrega mais");
  assert.equal(rec([...selecaoInicial, "analytics"]).id, "inteligencia", "Analytics só existe no Inteligência");
  assert.equal(rec([...selecaoInicial, "reservas", "comunicados", "acesso"]).id, "inteligencia");
  assert.equal(rec(["reservas"]).id, "personalizado", "deixou o básico de fora");
  assert.match(rec([...selecaoInicial, "qr"]).motivo, /sobra 1 adicional/);
});

test("pluralização de itens contratados no Personalizado (0, 1 e N)", () => {
  assert.equal(itensContratados(0), "somente o núcleo obrigatório (ou itens sob consulta)");
  assert.equal(itensContratados(1), "1 item contratado separadamente");
  assert.equal(itensContratados(3), "3 itens contratados separadamente");
  assert.match(resumoParaEmail(fechar([]).selecao, "1 a 50").join("\n"), /Personalizado: somente o núcleo obrigatório/);
  assert.match(resumoParaEmail(fechar(["reservas"]).selecao, "1 a 50").join("\n"), /Personalizado: 1 item contratado separadamente/);
  assert.match(resumoParaEmail(fechar(["reservas", "comunicados"]).selecao, "51 a 100").join("\n"), /Personalizado: 2 itens contratados separadamente/);
});
