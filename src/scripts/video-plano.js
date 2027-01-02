// Vídeo com capa (Personalizado e Análises): troca a capa pelo player só no clique. Quem assistiu leva "video=..."
// no link do contato, e o e-mail para a Arcanos conta isso (sem cookie e sem dado pessoal).
import { marcarVideo } from "./contato.js";

const tela = document.querySelector("[data-vplano]");
tela?.querySelector("[data-vplano-abrir]").addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const v = document.createElement("video");
  const alto = window.matchMedia("(max-width: 700px)").matches;
  v.controls = true;
  v.playsInline = true;
  v.src = alto ? tela.dataset.alto : tela.dataset.largo;
  v.poster = v.src.replace(/\.mp4$/, ".jpg");
  v.width = alto ? 864 : 1600;
  v.height = alto ? Number(tela.dataset.alturaAlto) : 900;
  v.setAttribute("aria-label", tela.dataset.rotulo);
  let viu = false;
  v.addEventListener("playing", () => { viu = true; }, { once: true });
  tela.replaceChildren(v);
  v.focus();
  v.play().catch(() => {});
  // O configurador refaz o link a cada escolha; por isso a marca entra na hora do clique.
  document.addEventListener("click", (c) => {
    const a = c.target.closest?.('a[href^="/contato/"]');
    if (a && viu) a.setAttribute("href", marcarVideo(a.getAttribute("href"), tela.dataset.marca));
  }, true);
});
