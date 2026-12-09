// Link e e-mail de contato com a marca do vídeo.  Rodar:  npm test
import test from "node:test";
import assert from "node:assert/strict";
import { marcarVideo, montarEmail } from "../../src/scripts/contato.js";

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
  assert.ok(montarEmail({ ...base, video: true }).body.includes("Abriu o vídeo do plano Personalizado: sim"));
});
