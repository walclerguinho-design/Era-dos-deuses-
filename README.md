# Era dos Deuses

Jogo de estratégia em tempo real com mitologias do mundo (gregos, nórdicos, egípcios, astecas, japoneses, hindus, celtas, iorubás e fon, romanos e tupi-guarani).

- **Jogar / instalar no celular:** abra o site do GitHub Pages deste repositório no Chrome do celular e toque em **Instalar app** (ou ⋮ → *Adicionar à tela inicial*). Funciona sem internet depois de aberto uma vez.
- **Versão PC:** `pc/` no mesmo site.

## Estrutura
- `index.html`, `pc/`, `manifest.webmanifest`, `sw.js`, `icons/` — o app publicado (gerado, não editar à mão).
- `projeto/` — código-fonte: `src/partes/*.js` (partes `*.mobile.js` só entram no celular), `build.js` (gera `dist/pc` e `dist/mobile`), `tools/testar.js` (teste automático), `tools/app.js` (gera o app na raiz).

Para atualizar: `cd projeto && node build.js && node tools/testar.js && node tools/app.js`.
