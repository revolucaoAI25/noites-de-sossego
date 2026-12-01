// Gera os 20 cartões do SOS Bebê Acordou (PNG 1080x1920, tema escuro para usar de madrugada) e o .zip.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, md } from './src/base.mjs';
import { SITUACOES, APOIO } from './src/sos.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const RAIZ = dirname(fileURLToPath(import.meta.url));
const OUT = join(RAIZ, '.build', 'cartoes');
const SAIDA = join(RAIZ, '..', 'public', 'a-6212b2dea9344925d82659aa');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const css = `
@font-face{font-family:Nunito;src:url(${RAIZ}/fontes/nunito.woff2) format('woff2');font-weight:200 1000}
@font-face{font-family:Inter;src:url(${RAIZ}/fontes/inter.woff2) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
body{width:360px;height:640px;font-family:Inter;color:#E9E8F4;background:radial-gradient(120% 70% at 85% 0%,#3B4372 0%,#262B49 55%,#1C2038 100%);overflow:hidden;position:relative}
b{color:#fff;font-weight:650}
.top{position:absolute;left:24px;right:24px;top:30px;display:flex;justify-content:space-between;align-items:center}
.chip{font-family:Nunito;font-weight:900;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:${C.lav};background:#ffffff12;border:1px solid #ffffff1c;padding:6px 11px;border-radius:99px}
.num{font-family:Nunito;font-weight:900;font-size:30px;color:#ffffff22}
h1{position:absolute;left:24px;right:24px;top:80px;font-family:Nunito;font-weight:900;font-size:27px;line-height:1.12;color:#fff;letter-spacing:-.01em}
.corpo{position:absolute;left:24px;right:24px;top:var(--t,170px);display:flex;flex-direction:column;gap:13px}
.p{display:flex;gap:12px;align-items:flex-start;font-size:14.6px;line-height:1.43}
.p i{flex-shrink:0;width:24px;height:24px;border-radius:50%;background:${C.lavForte};color:#fff;font-family:Nunito;font-weight:900;font-style:normal;font-size:12px;display:grid;place-items:center}
.am{border-radius:14px;background:#9BB7A722;border:1px solid #9BB7A744;padding:11px 13px;font-size:12px;line-height:1.42;color:#D6E6DC}.am b{color:#EDF6F0}
.ev{margin-top:4px;border-radius:14px;background:#D9574F22;border:1px solid #D9574F44;padding:11px 13px;font-size:12px;line-height:1.4;color:#F6C9C4}
.ev b{color:#FBD9D5}
.pe{position:absolute;left:24px;right:24px;bottom:26px;display:flex;justify-content:space-between;align-items:center;font-family:Nunito;font-weight:800;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#ffffff66}
.pe img{width:18px;height:18px;vertical-align:middle;margin-right:6px}
.estrela{position:absolute;width:8px;height:8px;opacity:.5}
`;

const estrelas = [[300, 140], [330, 220], [40, 600], [320, 520], [200, 40]]
  .map(([x, y], i) => `<svg class="estrela" style="left:${x}px;top:${y}px;transform:scale(${0.6 + (i % 3) * 0.3})" viewBox="0 0 24 24"><path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" fill="#E4E3F3"/></svg>`)
  .join('');

const pagina = (chip, num, titulo, corpo) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${estrelas}
  <div class="top"><span class="chip">${chip}</span><span class="num">${num}</span></div>
  <h1>${titulo}</h1>
  ${corpo}
  <div class="pe"><span><img src="${RAIZ}/img/logo.png"/>SOS Bebê Acordou</span><span>Noites de Sossego</span></div>
</body></html>`;

const cartoes = [
  ...SITUACOES.map((s, i) =>
    pagina(s.grupo, String(i + 1).padStart(2, '0'), s.titulo, `<div class="corpo">${s.agora.map((t, k) => `<p class="p"><i>${k + 1}</i><span>${md(t)}</span></p>`).join('')}<div class="ev"><b>Evite:</b> ${s.evite.map((e) => md(e)).join(' · ')}</div><div class="am"><b>Para amanhã:</b> ${md(s.amanha)}</div></div>`),
  ),
  ...APOIO.map((a, i) =>
    pagina('Lembrete', String(SITUACOES.length + i + 1).padStart(2, '0'), a.titulo, `<div class="corpo">${a.texto.map((t, k) => `<p class="p"><i>${k + 1}</i><span>${md(t)}</span></p>`).join('')}<div class="am">${['Despertares entre ciclos são normais. Dar uma chance para ele voltar sozinho é um dos pilares do protocolo.', 'Desça um degrau assim que ele se acalmar. O objetivo é ele terminar de adormecer <b>no berço</b>.', 'Respiração lenta acalma o seu corpo, e bebês percebem a tensão de quem os segura.', 'Na dúvida, ligue para o pediatra ou procure o pronto-atendimento. <b>Confie no seu instinto.</b>'][i]}</div></div>`),
  ),
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
let erros = 0;
for (let i = 0; i < cartoes.length; i++) {
  const f = join(OUT, `c${i}.html`);
  writeFileSync(f, cartoes[i]);
  await page.goto('file://' + f);
  await page.evaluate(() => document.fonts.ready);
  // o título define onde o corpo começa; confere se tudo cabe acima do rodapé
  const ok = await page.evaluate(() => {
    const h = document.querySelector('h1').getBoundingClientRect();
    const c = document.querySelector('.corpo');
    c.style.setProperty('--t', Math.ceil(h.bottom + 22) + 'px');
    // reduz a letra só nos cartões mais longos, até caber acima do rodapé
    for (const [f, g, e] of [[14.6, 13, 12], [14, 11, 11.5], [13.4, 10, 11]]) {
      c.querySelectorAll('.p').forEach((x) => (x.style.fontSize = f + 'px'));
      c.querySelectorAll('.ev,.am').forEach((x) => (x.style.fontSize = e + 'px'));
      c.style.gap = g + 'px';
      if (c.getBoundingClientRect().bottom < 606) return true;
    }
    return false;
  });
  if (!ok) { erros++; console.log('✗ cartão', i + 1, 'não cabe'); }
  await page.screenshot({ path: join(OUT, `SOS ${String(i + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 90 });
}
await browser.close();
execSync(`cd "${OUT}" && rm -f *.html && rm -f "${join(SAIDA, 'Extra - SOS Bebe Acordou - Cartoes.zip')}" && zip -q -9 "${join(SAIDA, 'Extra - SOS Bebe Acordou - Cartoes.zip')}" *.jpg`);
console.log(`✓ ${cartoes.length} cartões`);
process.exit(erros ? 1 : 0);
