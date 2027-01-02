// Link e e-mail de contato com a marca do vídeo.  Rodar:  npm test
import test from "node:test";
import assert from "node:assert/strict";
import { assuntoDe, marcarVideo, montarEmail, rotuloDoBotao } from "../../src/scripts/contato.js";
import { tamanhos, teste } from "../../src/data/site.js";

test("a marca do vídeo preserva a configuração e não se repete", () => {
  const href = marcarVideo(marcarVideo("/contato/?config=moradores%2Cvagas&origem=configurador"));
  const p = new URL(href, "https://x.test").searchParams;
  assert.equal(p.get("config"), "moradores,vagas");
  assert.equal(p.get("origem"), "configurador");
  assert.deepEqual(p.getAll("video"), ["1"]);
});

test("o e-mail só cita o vídeo para quem abriu", () => {
  const base = { para: "a@x.test", dados: {}, planoId: "", planoNome: "", pagina: null, botao: null };
  assert.ok(!montarEmail(base).body.includes("vídeo"));
  assert.ok(montarEmail({ ...base, video: "1" }).body.includes("Abriu o vídeo do plano Personalizado: sim"));
  const url = new URL(marcarVideo("/contato/?origem=analises", "analises"), "https://x.test").searchParams;
  assert.ok(montarEmail({ ...base, botao: url.get("origem"), video: url.get("video") }).body.includes("Abriu o vídeo das Análises: sim"));
  assert.ok(!montarEmail({ ...base, video: "inventado" }).body.includes("vídeo"));
});

test("o pedido de teste tem assunto próprio e mantém a etiqueta do filtro do Gmail", () => {
  const { subject, body } = montarEmail({
    para: "a@x.test", dados: { condominio: "Residencial X" }, planoId: "teste", planoNome: "Quero o teste grátis de 14 dias", pagina: "Teste grátis", botao: "teste"
  });
  assert.equal(subject, "[Site Arcondo] Teste grátis de 14 dias | Residencial X");
  assert.ok(body.includes('Veio de: página Teste grátis, botão "Pedir teste grátis"'));
  assert.equal(rotuloDoBotao("teste"), "Pedir teste grátis");
});

test("os dias do assunto são os mesmos da página", () => {
  assert.equal(assuntoDe("teste"), `Teste grátis de ${teste.dias} dias`);
});

test("o e-mail diz de qual tamanho de prédio a pessoa veio", () => {
  for (const p of tamanhos.perfis) {
    const { body } = montarEmail({ para: "a@x.test", dados: {}, planoId: "", planoNome: "", pagina: "Início", botao: p.origem });
    assert.ok(body.includes(`link do perfil "${p.nome}"`), p.origem);
  }
});
