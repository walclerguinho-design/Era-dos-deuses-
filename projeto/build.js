#!/usr/bin/env node
// Montador do Era dos Deuses: junta src/ e gera as duas versões do jogo.
//
//   node build.js            → gera dist/pc/index.html e dist/mobile/index.html
//   node build.js --verificar → também compara com as cópias publicadas guardadas em publicado/
//
// Regras das partes (src/partes/*.js), sempre na ordem do número do arquivo:
//   NNN-nome.js          → entra nas duas versões
//   NNN-nome.mobile.js   → só na Versão Mobile
//   NNN-nome.pc.js       → só na Versão PC
// A ordem importa: muitas partes "embrulham" funções definidas nas partes anteriores.
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const RAIZ = __dirname;
const SRC = path.join(RAIZ, 'src');
const VERSOES = {
  pc:     { titulo: 'Era dos Deuses — Versão PC', plataforma: 'PC' },
  mobile: { titulo: 'Era dos Deuses — Mobile',    plataforma: 'MOBILE' },
};

function lerPartes() {
  return fs.readdirSync(path.join(SRC, 'partes'))
    .filter(n => /^\d{3}-.+\.js$/.test(n))
    .sort()
    .map(n => ({ nome: n, so: (n.match(/\.(pc|mobile)\.js$/) || [])[1] || null,
                 texto: fs.readFileSync(path.join(SRC, 'partes', n), 'utf8') }));
}

function montar(versao) {
  const cfg = VERSOES[versao];
  const inicio = fs.readFileSync(path.join(SRC, 'pagina-inicio.html'), 'utf8').replace('{{TITULO}}', cfg.titulo);
  const fim = fs.readFileSync(path.join(SRC, 'pagina-fim.html'), 'utf8');
  const partes = lerPartes().filter(p => !p.so || p.so === versao).map(p => p.texto).join('');
  return inicio +
    `<script>window.PLATFORM='${cfg.plataforma}';window.OTHER_URL='';</script>\n` +
    '<script>\n' + partes + fim;
}

const sha = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
let ok = true;
for (const versao of Object.keys(VERSOES)) {
  const html = montar(versao);
  const saida = path.join(RAIZ, 'dist', versao, 'index.html');
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  fs.writeFileSync(saida, html);
  let nota = '';
  if (process.argv.includes('--verificar')) {
    const ref = path.join(RAIZ, 'publicado', versao, 'index.html');
    if (fs.existsSync(ref)) {
      const igual = fs.readFileSync(ref, 'utf8') === html;
      nota = igual ? '  ✔ idêntico à cópia publicada' : '  ✘ DIFERENTE da cópia publicada';
      if (!igual) ok = false;
    }
  }
  console.log(`${versao.padEnd(6)} ${(Buffer.byteLength(html) / 1048576).toFixed(2)} MB  sha ${sha(html)}  → ${path.relative(RAIZ, saida)}${nota}`);
}
process.exit(ok ? 0 : 1);
