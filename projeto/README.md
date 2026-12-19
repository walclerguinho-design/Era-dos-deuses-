# Era dos Deuses

Estratégia em tempo real com mitologia. Um único código gera as duas versões:

| Versão | Artefato | Arquivo gerado |
|---|---|---|
| PC | slug `69dcf0db-1209-4408-9ac4-15874247762f` (público) | `dist/pc/index.html` |
| Mobile | slug `b2dc0472-5355-40a4-b995-82f38e27b54b` | `dist/mobile/index.html` |

## Como o projeto é organizado

```
src/
  pagina-inicio.html   cabeçalho, estilos e a estrutura da página ({{TITULO}} é trocado pelo montador)
  pagina-fim.html      fechamento da página
  partes/              o código do jogo, dividido em partes numeradas
    001-base-utilidades-e-dados.js
    003-regras-novo-jogo-comandos-simulacao.js
    004-ia.js
    ...
    035-interface-mobile.mobile.js   ← só entra na Versão Mobile
publicado/             cópia exata do que está no ar (para conferir se algo mudou)
dist/                  saída do montador (não editar à mão)
build.js               o montador
tools/testar.js        teste automático das duas versões
```

**Regras das partes**

- Entram sempre **na ordem do número**. A ordem importa: muitas partes "embrulham" funções criadas em partes anteriores (ex.: `startGame=function(){… f.apply(this,arguments) …}`). Não mude a ordem nem renumere sem necessidade.
- `NNN-nome.js` entra nas duas versões; `NNN-nome.mobile.js` só no Mobile; `NNN-nome.pc.js` só no PC.
- Dentro do código, use `IS_PC` / `IS_MOB` para diferenças pequenas entre as versões.
- Recurso novo = parte nova com o próximo número livre (ou dentro da parte do assunto, se for pequeno).

## Fluxo de trabalho

```bash
node build.js --verificar   # gera dist/ e diz se mudou em relação ao que está no ar
node tools/testar.js        # abre as duas versões, joga 12 s em cada e falha se houver erro
node tools/testar.js --fotos  # o mesmo, salvando capturas em tools/fotos/
```

Para publicar: enviar `dist/pc/index.html` e `dist/mobile/index.html` para os artefatos e depois copiar
os dois para `publicado/` (assim `--verificar` volta a dizer "idêntico").

**Antes de editar:** os artefatos às vezes são alterados pelo chat do claude.ai. Baixe a versão atual
de cada um e compare com `publicado/`. Se mudou, traga a mudança para `src/` antes de continuar.

## Detalhes úteis do código

- Times: `0` = jogador, `1` e `3` = adversários, `2` = animais. Quem é inimigo de quem: `hostile(a,b)`.
- Plataforma: `window.PLATFORM` ('PC' ou 'MOBILE'), definida pelo montador; no código, `IS_PC` / `IS_MOB`.
- O multijogador 1x1 (PC) usa PeerJS/WebRTC com anfitrião autoritativo (parte 018).
- Modo de teste com a IA jogando sozinha: `?dev=1&auto=1` na URL.
