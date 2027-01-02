# Conteúdo do Site

## Textos existentes

- "Tiramos do oculto. Revelamos soluções."
- "Conectamos administração, portaria e moradores em uma plataforma segura, simples e inteligente para a gestão condominial."

## Textos provisórios

- Descrições institucionais das seções da home.
- Resumo da plataforma Arcanos.
- Informações de contato institucional.

## Pendências de aprovação

- TODO: validar texto comercial do hero e das seções de posicionamento.
- TODO: validar lista final de módulos que podem ser destacados no site.
- TODO: substituir placeholders de marca por arquivos oficiais.
- TODO: substituir capturas por telas reais do sistema, se entrarem nesta fase.

## Funcionalidades que não podem ser anunciadas como prontas

- push notifications completas;
- IA que aprende e corrige OCR automaticamente;
- assistente conversacional integrado;
- ~~Marquinhos IA como produto disponível~~ (liberado em 25/11/2026: o assistente de IA do site se chama Marquinhos);
- laboratórios de machine learning;
- OCR experimental em produção garantida;
- integrações futuras ainda não conectadas ao produto.

## Observações de comunicação

- Não publicar métricas, números de clientes ou percentuais sem confirmação.
- Não prometer conformidade absoluta com a LGPD.
- Indicar quando o recurso depende do módulo ou da configuração contratada.

## Análises do Condomínio (02/01/2027)

- Módulo pronto no código e **ainda não ativo em produção**. No site, sempre "em liberação" e "contratado à parte".
- Ao liberar, atualize em `src/data/site.js`: `degraus`, `analises.situacao`, a pergunta "Já posso usar?" e o item do catálogo.
- Pode dizer: compara o prédio com o próprio costume, mostra o que mudou, sugere responsável e prazo.
- Não pode dizer: que prevê, que aponta a causa, que dá nota, que compara com outros condomínios ou que gera economia.
- Fontes: `condominio-dados/docs/REGRAS.md` e `condominio-api/docs/ANALISES.md`. Imagens e vídeo com prédios fictícios.

## Tamanhos de condomínio (02/01/2027)

- Três perfis, em `tamanhos` (`src/data/site.js`): sem porteiro, porteiro em parte do dia e portaria 24 horas. São os modos de operação do produto.
- Pode dizer: quem recebe registra pelo apartamento, e o morador confirma a retirada no app.
- Não pode dizer: que o app abre o portão, que o armário está incluído ou que correspondência judicial pode ficar no armário.
- Não citar o plano "Autogestão": ele existe no sistema, mas não está na tabela comercial.
- Toda tela nova precisa de prazos realistas, nomes fictícios ou cobertos, e o nome "Marquinhos".

## Preços (28/11/2026)

- O site não publica valores de planos, módulos ou implantação. Mostra as faixas de apartamentos e leva para "Pedir proposta".
- Planos e módulos seguem a tabela comercial de nov/2026; o que não está nela aparece como "Consulte".
