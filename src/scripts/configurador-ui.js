// Liga a tela do configurador às regras de configurador.js.
import { fechar, remover, sugestoes, avaliarPlanos, escolherPerfil, paraUrl, item, nomes, adicionais, itensContratados } from "./configurador.js";
import { selecaoInicial } from "../data/configurador.js";

const raiz = document.querySelector("[data-cfg]");
if (raiz) {
  const CHAVE = "arcondo-configurador"; // só conveniência: volta igual se a pessoa sair e voltar
  const $ = (s) => raiz.querySelector(s);
  const caixas = [...raiz.querySelectorAll("[data-cfg-item]")];
  const faixasEl = [...raiz.querySelectorAll("[data-cfg-faixa]")];

  let estado = { selecao: fechar(selecaoInicial).selecao, faixa: null, avisos: [] };
  try {
    const salvo = JSON.parse(sessionStorage.getItem(CHAVE) || "null");
    if (salvo?.selecao) estado = { ...estado, selecao: fechar(salvo.selecao).selecao, faixa: salvo.faixa || null };
  } catch { /* sem armazenamento: começa do zero */ }

  const avisar = (texto, tipo = "info") => {
    estado.avisos = [{ texto, tipo }, ...estado.avisos].slice(0, 4);
  };

  const linhaPlano = (c, rec) => {
    let txt;
    if (c.id === "personalizado") txt = itensContratados(c.contratados);
    else if (!c.cobre) txt = `Não atende: falta ${nomes(c.faltam).join(", ")}`;
    else {
      const partes = ["Atende"];
      if (c.extras) partes.push(`${adicionais(c.extras)} à parte`);
      if (c.sobra) partes.push(`${c.sobra === 1 ? "sobra" : "sobram"} ${adicionais(c.sobra)} para escolher`);
      txt = partes.join(", ");
    }
    if (c.consulte) txt += `. ${c.consulte === 1 ? "1 item" : `${c.consulte} itens`} sob consulta`;
    const li = document.createElement("li");
    li.className = `cfg__plano${c.cobre ? "" : " cfg__plano--nao"}${rec?.id === c.id ? " cfg__plano--rec" : ""}`;
    li.innerHTML = `<b></b><span></span>`;
    li.querySelector("b").textContent = c.nome;
    li.querySelector("span").textContent = txt;
    return li;
  };

  const desenhar = () => {
    const sel = estado.selecao;
    caixas.forEach((cx) => {
      cx.checked = sel.includes(cx.value);
      cx.closest("[data-cfg-item-wrap]").classList.toggle("is-on", cx.checked);
    });
    faixasEl.forEach((r) => (r.checked = r.value === estado.faixa));

    const conta = (tipo) => sel.filter((id) => item(id).tipo === tipo).length;
    $("[data-cfg-contagem]").textContent =
      `${sel.length} ${sel.length === 1 ? "item escolhido" : "itens escolhidos"}, sendo ${conta("adicional")} entre os módulos adicionais, ${conta("plano")} entre os recursos por plano e ${conta("consulte")} sob consulta.`;

    const avisosEl = $("[data-cfg-avisos]");
    avisosEl.replaceChildren();
    const dicas = sugestoes(sel).map((s) => ({ tipo: "dica", texto: `Para o ${item(s.id).nome} agir pelo chat, inclua também: ${nomes(s.faltam).join(", ")}.` }));
    [...estado.avisos, ...dicas].forEach((a) => {
      const li = document.createElement("li");
      li.className = `cfg__aviso cfg__aviso--${a.tipo}`;
      li.textContent = a.texto;
      avisosEl.append(li);
    });

    const cands = avaliarPlanos(sel);
    const rec = escolherPerfil(cands, { selecao: sel, faixa: estado.faixa });
    const recEl = $("[data-cfg-rec]");
    recEl.replaceChildren();
    const t = document.createElement("p");
    if (rec) {
      t.innerHTML = `<span>Perfil sugerido</span><b></b><small></small>`;
      t.querySelector("b").textContent = cands.find((c) => c.id === rec.id).nome;
      t.querySelector("small").textContent = rec.motivo;
    } else {
      t.innerHTML = `<span>Perfil sugerido</span><small>Compare os planos abaixo. O especialista confirma o melhor perfil na proposta.</small>`;
    }
    recEl.append(t);

    $("[data-cfg-comp]").replaceChildren(...cands.map((c) => linhaPlano(c, rec)));
    $("[data-cfg-enviar]").href = paraUrl(sel, estado.faixa, rec?.id);

    try { sessionStorage.setItem(CHAVE, JSON.stringify({ selecao: sel, faixa: estado.faixa })); } catch { /* ok */ }
  };

  raiz.addEventListener("change", (e) => {
    const alvo = e.target;
    if (alvo.matches("[data-cfg-faixa]")) {
      estado.faixa = alvo.value;
    } else if (alvo.matches("[data-cfg-item]")) {
      const id = alvo.value;
      if (alvo.checked) {
        const { selecao, incluidos } = fechar([...estado.selecao, id]);
        estado.selecao = selecao;
        incluidos.forEach((x) => avisar(`${item(x.id).nome} entrou junto: ${item(x.por).nome} depende desse item.`, "incluido"));
      } else {
        const { selecao, removidos } = remover(id, estado.selecao);
        estado.selecao = selecao;
        if (removidos.length) avisar(`Também saiu: ${nomes(removidos).join(", ")}, que depende de ${item(id).nome}.`, "removido");
      }
    }
    desenhar();
  });

  $("[data-cfg-limpar]").addEventListener("click", () => {
    estado = { selecao: fechar(selecaoInicial).selecao, faixa: null, avisos: [] };
    desenhar();
  });

  desenhar();
}
