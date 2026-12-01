// Gera os PDFs (A5) dos materiais. Uso: node build.mjs [protocolo|diario|checklist|mapa] [--png]
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CSS } from './src/base.mjs';
import { protocolo } from './src/protocolo.mjs';
import { diario } from './src/diario.mjs';
import { checklist } from './src/checklist.mjs';
import { mapa } from './src/mapa.mjs';
import { sos } from './src/sos.mjs';
import { sonecas } from './src/sonecas.mjs';
import { kit } from './src/kit.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const RAIZ = dirname(fileURLToPath(import.meta.url));
const BUILD = join(RAIZ, '.build');
const SAIDA = join(RAIZ, '..', 'public', 'a-6212b2dea9344925d82659aa');

const DOCS = {
  protocolo: ['Protocolo Berco em 7 Noites', protocolo],
  diario: ['Bonus 1 - Diario das 7 Noites', diario],
  checklist: ['Bonus 2 - Checklist do Quarto Perfeito', checklist],
  mapa: ['Bonus 3 - Mapa do Sono por Idade', mapa],
  sos: ['Extra - SOS Bebe Acordou', sos],
  sonecas: ['Extra - Sonecas Longas', sonecas],
  kit: ['Extra - Kit Dorme Mais Rapido', kit],
};

const args = process.argv.slice(2);
const png = args.includes('--png');
const quais = args.filter((a) => !a.startsWith('--'));
const lista = quais.length ? quais : Object.keys(DOCS);

mkdirSync(BUILD, { recursive: true });
mkdirSync(SAIDA, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 560, height: 794 } });
let erros = 0;

for (const id of lista) {
  const [nome, fn] = DOCS[id];
  const paginas = fn();
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${nome}</title><style>${CSS}</style></head><body>${paginas.join('\n')}</body></html>`;
  const arqHtml = join(BUILD, `${id}.html`);
  writeFileSync(arqHtml, html);
  // as imagens usam ../img e ../fontes: o HTML fica em .build, irmão de img/ e fontes/
  await page.goto('file://' + arqHtml, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  // Blocos opcionais (.opc): saem, do menor para o maior data-p, só nas páginas em que não cabem.
  await page.evaluate(() => {
    for (const pg of document.querySelectorAll('.pg')) {
      const inn = pg.querySelector('.in');
      if (!inn) continue;
      const opc = [...pg.querySelectorAll('.opc')].sort((a, b) => +a.dataset.p - +b.dataset.p);
      while (inn.scrollHeight > inn.clientHeight + 1 && opc.length) opc.shift().remove();
      pg.querySelectorAll('.opc-wrap').forEach((w) => { if (!w.children.length) w.remove(); });
    }
  });
  const estouros = await page.evaluate(() =>
    [...document.querySelectorAll('.pg')].flatMap((pg, i) => {
      const inn = pg.querySelector('.in');
      if (!inn) return [];
      const r = [];
      if (inn.scrollHeight > inn.clientHeight + 1) r.push(`pág ${i + 1}: conteúdo passa ${inn.scrollHeight - inn.clientHeight}px`);
      if (pg.scrollWidth > pg.clientWidth + 1) r.push(`pág ${i + 1}: largura passa ${pg.scrollWidth - pg.clientWidth}px`);
      return r;
    }),
  );
  const quebradas = await page.evaluate(() => [...document.images].filter((im) => !im.naturalWidth).map((im) => im.src));
  if (estouros.length || quebradas.length) {
    erros++;
    console.log(`✗ ${id}`, [...estouros, ...quebradas.map((s) => 'imagem: ' + s)].join('\n  '));
  }
  const arqPdf = join(BUILD, `${nome}.pdf`);
  await page.pdf({ path: arqPdf, width: '148mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
  copyFileSync(arqPdf, join(SAIDA, `${nome}.pdf`));
  console.log(`✓ ${id}: ${paginas.length} páginas`);
  if (png) {
    mkdirSync(join(BUILD, 'png', id), { recursive: true });
    const secs = await page.$$('.pg');
    for (let i = 0; i < secs.length; i++) await secs[i].screenshot({ path: join(BUILD, 'png', id, `${String(i + 1).padStart(2, '0')}.png`) });
  }
}
await browser.close();
process.exit(erros ? 1 : 0);
