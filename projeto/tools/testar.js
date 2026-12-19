#!/usr/bin/env node
// Teste rápido das duas versões geradas (dist/). Uso: node tools/testar.js [--fotos]
// Para cada versão: abre o jogo, começa uma partida, deixa rodar e falha se aparecer qualquer erro de JavaScript.
// No mobile testa também o celular DEITADO (menu ☰) e a tela de Qualidade gráfica.
'use strict';
const path = require('path');
const { chromium, devices } = require('playwright');

const RAIZ = path.join(__dirname, '..');
const FOTOS = process.argv.includes('--fotos');
const pasta = process.env.FOTOS_DIR || path.join(RAIZ, 'tools', 'fotos');

const CENARIOS = [
  { nome: 'PC (1366×768)', versao: 'pc', ctx: { viewport: { width: 1366, height: 768 } } },
  { nome: 'Mobile em pé', versao: 'mobile', ctx: { ...devices['Pixel 7'] } },
  { nome: 'Mobile deitado', versao: 'mobile', ctx: { ...devices['Pixel 7 landscape'] }, menu: true },
];

(async () => {
  if (FOTOS) require('fs').mkdirSync(pasta, { recursive: true });
  const nav = await chromium.launch();
  let falhas = 0;
  for (const c of CENARIOS) {
    const ctx = await nav.newContext(c.ctx);
    const p = await ctx.newPage();
    const erros = [];
    p.on('pageerror', e => erros.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_|net::/.test(m.text())) erros.push('console: ' + m.text()); });
    const passos = [];
    try {
      await p.goto('file://' + path.join(RAIZ, 'dist', c.versao, 'index.html'));
      await p.waitForTimeout(2500);
      passos.push('tela inicial');
      await p.click('#bStart');
      await p.waitForTimeout(3000);
      const emJogo = await p.evaluate(() => getComputedStyle(document.getElementById('game')).display !== 'none');
      if (!emJogo) throw new Error('a partida não começou');
      passos.push('partida começou');
      if (c.menu) {
        await p.click('#mMenu');
        await p.getByText(/Qualidade gráfica/).click();
        await p.waitForTimeout(400);
        if (!await p.$eval('#mqScr', e => e.classList.contains('on'))) throw new Error('Qualidade gráfica não abriu');
        await p.click('#mqScr [data-q="alta"]');
        await p.click('#mqOk');
        passos.push('menu ☰ e qualidade gráfica');
      }
      await p.waitForTimeout(12000);
      passos.push('12 s de jogo');
      if (FOTOS) await p.screenshot({ path: path.join(pasta, c.nome.replace(/\W+/g, '_') + '.png') });
    } catch (e) {
      erros.push('falha no teste: ' + e.message);
    }
    const ok = !erros.length;
    if (!ok) falhas++;
    console.log(`${ok ? '✔' : '✘'} ${c.nome}: ${passos.join(' → ')}${ok ? '' : '\n    ' + erros.slice(0, 5).join('\n    ')}`);
    await ctx.close();
  }
  await nav.close();
  console.log(falhas ? `\n${falhas} cenário(s) com problema.` : '\nTudo certo.');
  process.exit(falhas ? 1 : 0);
})();
