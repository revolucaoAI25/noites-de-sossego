// Base visual dos materiais (PDF A5): cores da marca Noites de Sossego, tipografia e componentes.

export const C = {
  noite: '#343B60', noiteEsc: '#262B49', noiteCl: '#4A5280',
  lav: '#B8B9DB', lavForte: '#8E86C8', lavCl: '#E4E3F3', lavBg: '#F1EFF9',
  salvia: '#9BB7A7', salviaCl: '#DCE8E1', salviaBg: '#EDF4F0',
  sereno: '#537D70', serenoEsc: '#3F6457',
  creme: '#FAF6EF', cremeEsc: '#F2EBDF',
  ambar: '#F0B04A', ambarCl: '#FDF1DC', ambarTx: '#8A5A0E',
  rosa: '#F6E9EE', rosaTx: '#A3506A',
  alerta: '#D9574F', alertaCl: '#FBE7E4', alertaTx: '#B23F38',
};

export const img = (n) => `../img/${n}`;
/** **negrito** e ==grifo== dentro de textos. */
export const md = (s) => String(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>');

export const CSS = /* css */ `
@font-face{font-family:Nunito;src:url(../fontes/nunito.woff2) format('woff2');font-weight:200 1000}
@font-face{font-family:Inter;src:url(../fontes/inter.woff2) format('woff2');font-weight:100 900}
@page{size:148mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Inter;font-weight:400;font-size:8.6pt;line-height:1.55;color:${C.noite};font-feature-settings:'ss01','cv11'}
b,strong{font-weight:650;color:${C.noiteEsc}}
mark{background:linear-gradient(transparent 55%, ${C.lav}c0 55%, ${C.lav}c0 92%, transparent 92%);color:inherit;padding:0 .3mm}
.pg{width:148mm;height:210mm;position:relative;overflow:hidden;break-after:page;background:#fff}
.in{position:absolute;inset:13mm 12.5mm 15.5mm;display:flex;flex-direction:column;gap:3.3mm}
.pe{position:absolute;left:12.5mm;right:12.5mm;bottom:6.2mm;display:flex;justify-content:space-between;align-items:center;font-family:Nunito;font-size:6.4pt;font-weight:800;letter-spacing:.14em;color:${C.noite}80;text-transform:uppercase}
.pe .n{display:inline-grid;place-items:center;min-width:6mm;height:6mm;border-radius:3mm;background:${C.lavBg};color:${C.lavForte};font-weight:900;letter-spacing:0}
.pe .lua{display:inline-flex;align-items:center;gap:1.6mm}
.pe .lua img{width:3.6mm;height:3.6mm}
.filete{position:absolute;left:0;right:0;top:0;height:1.4mm;background:linear-gradient(90deg,${C.lavForte},${C.lav} 45%,${C.salvia})}
h1{font-family:Nunito;font-weight:900;font-size:19pt;line-height:1.08;letter-spacing:-.02em;color:${C.noite}}
h2{font-family:Nunito;font-weight:900;font-size:12.6pt;line-height:1.16;letter-spacing:-.01em;color:${C.noite}}
h3{font-family:Nunito;font-weight:850;font-size:10pt;line-height:1.22;color:${C.noite}}
.eb{font-family:Nunito;font-weight:900;font-size:6.8pt;letter-spacing:.22em;text-transform:uppercase;color:${C.lavForte}}
.lead{font-size:9.5pt;line-height:1.58;color:${C.noite}e0}
p{color:${C.noite}e6}
p+p{margin-top:1.5mm}
.row{display:flex;gap:3mm}.row>*{flex:1;min-width:0}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:2.6mm}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:2.4mm}
.box{border-radius:3.4mm;padding:3.2mm 3.6mm}
.b-lav{background:linear-gradient(145deg,${C.lavBg},#F8F7FC)}
.b-salvia{background:linear-gradient(145deg,${C.salviaBg},#F6FAF7)}
.b-creme{background:linear-gradient(145deg,${C.creme},#FFFDF9)}
.b-ambar{background:linear-gradient(145deg,${C.ambarCl},#FFF9EE)}
.b-rosa{background:linear-gradient(145deg,${C.rosa},#FDF7F9)}
.b-noite{background:linear-gradient(140deg,${C.noite},${C.noiteEsc});color:#fff;box-shadow:0 1.2mm 3.4mm rgba(38,43,73,.22)}
.b-noite p,.b-noite li{color:#ffffffde}.b-noite b{color:#fff}
.esc b{color:#fff}.esc mark{background:linear-gradient(transparent 55%, ${C.lavForte}aa 55%, ${C.lavForte}aa 92%, transparent 92%)}.b-noite h2,.b-noite h3{color:#fff}
.b-linha{border:.35mm solid ${C.cremeEsc};background:#fff}
.sombra{box-shadow:0 .8mm 2.6mm rgba(52,59,96,.08)}
.call{display:flex;gap:2.6mm;align-items:flex-start;border-radius:3.2mm;padding:2.9mm 3.3mm;font-size:8.3pt;line-height:1.48}
.call .ic{flex-shrink:0;width:6.4mm;height:6.4mm;border-radius:50%;display:grid;place-items:center}
.call .ic svg{width:3.6mm;height:3.6mm}
.call .tt{font-family:Nunito;font-weight:900;font-size:6.8pt;letter-spacing:.16em;text-transform:uppercase;display:block;margin-bottom:.5mm}
.c-dica{background:linear-gradient(145deg,${C.salviaBg},#F6FAF7)}.c-dica .ic{background:${C.sereno};color:#fff}.c-dica .tt{color:${C.sereno}}
.c-atencao{background:linear-gradient(145deg,${C.alertaCl},#FEF5F3)}.c-atencao .ic{background:${C.alertaTx};color:#fff}.c-atencao .tt{color:${C.alertaTx}}
.c-bruna{background:linear-gradient(145deg,${C.lavBg},#F9F8FD)}.c-bruna .ic{background:${C.lavForte};color:#fff}.c-bruna .tt{color:${C.lavForte}}
.c-ciencia{background:linear-gradient(145deg,${C.ambarCl},#FFF9EF)}.c-ciencia .ic{background:${C.ambar};color:${C.noiteEsc}}.c-ciencia .tt{color:${C.ambarTx}}
.c-seguro{background:linear-gradient(145deg,#E8EEF8,#F5F8FC)}.c-seguro .ic{background:${C.noite};color:#fff}.c-seguro .tt{color:${C.noite}}
ul.ck{list-style:none;display:flex;flex-direction:column;gap:1.35mm}
.ck2 ul.ck{display:grid;grid-template-columns:1fr 1fr;gap:1.3mm 3mm;font-size:8pt}
ul.ck li{display:flex;gap:2.2mm;align-items:flex-start;line-height:1.42}
ul.ck li::before{content:'';flex-shrink:0;width:3.3mm;height:3.3mm;margin-top:.45mm;border-radius:1mm;border:.35mm solid ${C.sereno};background:#fff}
ul.ok{list-style:none;display:flex;flex-direction:column;gap:1.25mm}
ul.ok li{display:flex;gap:2.2mm;align-items:flex-start;line-height:1.44}
ul.ok li::before{content:'';flex-shrink:0;width:3.6mm;height:3.6mm;margin-top:.3mm;border-radius:50%;background:${C.salviaBg} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23537D70' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/62% no-repeat}
ul.no{list-style:none;display:flex;flex-direction:column;gap:1.25mm}
ul.no li{display:flex;gap:2.2mm;align-items:flex-start;line-height:1.44}
ul.no li::before{content:'';flex-shrink:0;width:3.6mm;height:3.6mm;margin-top:.3mm;border-radius:50%;background:${C.alertaCl} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23B23F38' stroke-width='3.4' stroke-linecap='round'%3E%3Cpath d='M7 7l10 10M17 7L7 17'/%3E%3C/svg%3E") center/58% no-repeat}
ul.pt{list-style:none;display:flex;flex-direction:column;gap:1.2mm}
ul.pt li{display:flex;gap:2mm;align-items:flex-start;line-height:1.45}
ul.pt li::before{content:'';flex-shrink:0;width:1.6mm;height:1.6mm;margin-top:1.5mm;border-radius:50%;background:${C.lavForte}}
ol.passos{list-style:none;counter-reset:p;display:flex;flex-direction:column;gap:1.8mm}
ol.passos li{counter-increment:p;display:flex;gap:2.6mm;align-items:flex-start;line-height:1.45}
ol.passos li::before{content:counter(p);flex-shrink:0;display:grid;place-items:center;width:5.4mm;height:5.4mm;border-radius:50%;background:${C.noite};color:#fff;font-family:Nunito;font-weight:900;font-size:7.6pt;margin-top:-.2mm}
table.t{width:100%;border-collapse:separate;border-spacing:0;font-size:7.7pt;border-radius:2.8mm;overflow:hidden;border:.3mm solid ${C.cremeEsc};box-shadow:0 .6mm 2mm rgba(52,59,96,.06)}
table.t th{background:linear-gradient(120deg,${C.noite},${C.noiteCl});color:#fff;font-family:Nunito;font-weight:850;font-size:6.6pt;letter-spacing:.08em;text-transform:uppercase;text-align:left;padding:1.9mm 2.2mm}
table.t td{padding:1.65mm 2.2mm;border-top:.3mm solid ${C.cremeEsc};vertical-align:top;line-height:1.36;background:#fff}
table.t tr:nth-child(even) td{background:${C.creme}}
table.t td:first-child{font-weight:600;color:${C.noiteEsc}}
.chip{display:inline-flex;align-items:center;gap:1mm;padding:.75mm 2.4mm;border-radius:10mm;font-family:Nunito;font-weight:850;font-size:6.7pt;letter-spacing:.05em;white-space:nowrap}
.k-lav{background:${C.lavBg};color:${C.lavForte}}.k-salvia{background:${C.salviaBg};color:${C.sereno}}.k-ambar{background:${C.ambarCl};color:${C.ambarTx}}.k-rosa{background:${C.rosa};color:${C.rosaTx}}.k-noite{background:${C.noite};color:#fff}.k-alerta{background:${C.alertaCl};color:${C.alertaTx}}
.foto{width:100%;border-radius:3.4mm;object-fit:cover;display:block}
.sep{height:.35mm;background:${C.cremeEsc};border-radius:1mm}
.small{font-size:7.3pt;color:${C.noite}b0}
.quote{position:relative;padding:3.4mm 4mm 3.4mm 9.5mm;border-radius:3.4mm;background:linear-gradient(140deg,#fff,${C.lavBg});box-shadow:0 .8mm 2.4mm rgba(52,59,96,.08);font-size:9pt;line-height:1.52}
.quote::before{content:'“';position:absolute;left:2.6mm;top:-1.8mm;font-family:Nunito;font-weight:900;font-size:28pt;color:${C.lavForte}}
.assin{font-family:Nunito;font-weight:900;font-style:italic;font-size:12pt;color:${C.lavForte}}
.perf{border-radius:3mm;padding:2.6mm 3mm;font-size:7.9pt;line-height:1.42}
.perf .pt{font-family:Nunito;font-weight:900;font-size:7pt;letter-spacing:.1em;text-transform:uppercase;display:flex;align-items:center;gap:1.4mm;margin-bottom:.8mm}
.perf .pt i{width:2.2mm;height:2.2mm;border-radius:50%;display:inline-block}
.p-colo{background:${C.lavBg}}.p-colo .pt{color:${C.lavForte}}.p-colo .pt i{background:${C.lavForte}}
.p-mama{background:${C.rosa}}.p-mama .pt{color:${C.rosaTx}}.p-mama .pt i{background:${C.rosaTx}}
.p-presenca{background:${C.salviaBg}}.p-presenca .pt{color:${C.sereno}}.p-presenca .pt i{background:${C.sereno}}
.p-fragmentado{background:${C.ambarCl}}.p-fragmentado .pt{color:${C.ambarTx}}.p-fragmentado .pt i{background:${C.ambar}}
.num-g{font-family:Nunito;font-weight:900;line-height:1;color:${C.lavForte}}
.linha{border-bottom:.3mm solid ${C.noite}30;height:6.4mm}
.campo{border:.35mm solid ${C.noite}22;border-radius:2.4mm;background:#fff}
`;

const ICONES = {
  dica: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2V16h5.4v-.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3z"/>',
  atencao: '<path d="M12 8v5M12 16.5v.5"/><path d="M10.3 3.9 2.5 17.5A2 2 0 0 0 4.2 20.5h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  bruna: '<path d="M20.8 8.6a5 5 0 0 0-8.8-3.2 5 5 0 0 0-8.8 3.2c0 5.6 8.8 10.4 8.8 10.4s8.8-4.8 8.8-10.4z"/>',
  ciencia: '<path d="M9 3h6M10 3v6L4.5 18.5A1.6 1.6 0 0 0 5.9 21h12.2a1.6 1.6 0 0 0 1.4-2.5L14 9V3"/><path d="M7.5 15h9"/>',
  seguro: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
};
const TITULOS = { dica: 'Dica', atencao: 'Atenção', bruna: 'Da Bruna para você', ciencia: 'O que a ciência diz', seguro: 'Sono seguro' };

export const callout = (tipo, texto, titulo = TITULOS[tipo]) =>
  `<div class="call c-${tipo}"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONES[tipo]}</svg></span><div><span class="tt">${titulo}</span>${md(texto)}</div></div>`;
export const lista = (itens, cls = 'ok') => `<ul class="${cls}">${itens.map((t) => `<li><span>${md(t)}</span></li>`).join('')}</ul>`;
export const passos = (itens) => `<ol class="passos">${itens.map((t) => `<li><span>${md(t)}</span></li>`).join('')}</ol>`;
export const tabela = (cab, linhas, larg = []) =>
  `<table class="t"><tr>${cab.map((c, i) => `<th${larg[i] ? ` style="width:${larg[i]}"` : ''}>${c}</th>`).join('')}</tr>${linhas.map((l) => `<tr>${l.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</table>`;
export const cabeca = (eb, titulo, lead = '') =>
  `<div><p class="eb">${eb}</p><h1 style="margin-top:1.4mm">${md(titulo)}</h1>${lead ? `<p class="lead" style="margin-top:2.3mm">${md(lead)}</p>` : ''}</div>`;

/** Bloco com as adaptações dos 4 perfis de sono. */
export const perfis = (o) =>
  `<div class="g2">${[
    ['colo', 'Dependente de colo'],
    ['mama', 'Associado à mamada'],
    ['presenca', 'Dependente de presença'],
    ['fragmentado', 'Sono fragmentado'],
  ]
    .map(([k, t]) => `<div class="perf p-${k}"><p class="pt"><i></i>${t}</p>${md(o[k])}</div>`)
    .join('')}</div>`;

/** Página padrão. */
export const pagina = (conteudo, { n, marca = 'Protocolo Berço em 7 Noites', fundo = '#fff', semRodape = false, cls = '', filete = true } = {}) =>
  `<section class="pg ${cls}" style="background:${fundo}">${filete ? '<div class="filete"></div>' : ''}<div class="in">${conteudo}</div>${
    semRodape ? '' : `<div class="pe"><span class="lua"><img src="${img('logo.png')}"/>${marca}</span><span class="n">${n ?? ''}</span></div>`
  }</section>`;

/** Capa: a arte gerada ocupa a página inteira. */
export const capa = (arquivo) => `<section class="pg" style="background:${C.creme}">
  <img src="${img(arquivo)}" style="position:absolute;inset:0;width:148mm;height:210mm;object-fit:cover;object-position:50% 40%"/>
</section>`;

/** Estrelinhas decorativas para fundos escuros. */
export const estrelas = (n = 9, seed = 1) => {
  let s = seed;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => {
    const t = 1.2 + r() * 2.4;
    return `<svg viewBox="0 0 24 24" style="position:absolute;left:${(r() * 138).toFixed(1)}mm;top:${(r() * 70).toFixed(1)}mm;width:${t}mm;height:${t}mm;opacity:${(0.35 + r() * 0.5).toFixed(2)}"><path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" fill="#E4E3F3"/></svg>`;
  }).join('');
};

/** Abertura de parte (página cheia, azul-noite, com foto no topo). */
export const abertura = (num, titulo, resumo, itens, foto, pos = '50% 50%') => `<section class="pg esc" style="background:${C.noiteEsc};color:#fff">
  ${foto ? `<img src="${img(foto)}" style="position:absolute;inset:0 0 auto 0;width:148mm;height:96mm;object-fit:cover;object-position:${pos}"/><div style="position:absolute;left:0;right:0;top:50mm;height:47mm;background:linear-gradient(transparent,${C.noiteEsc})"></div>` : estrelas(14, num)}
  <div style="position:absolute;left:13mm;right:13mm;top:${foto ? 90 : 42}mm">
    <p style="font-family:Nunito;font-weight:900;font-size:44pt;line-height:.9;color:${C.lav}">${String(num).padStart(2, '0')}</p>
    <p style="font-family:Nunito;font-weight:900;font-size:7pt;letter-spacing:.24em;text-transform:uppercase;color:#ffffffb0;margin-top:2.2mm">Parte ${num}</p>
    <h1 style="color:#fff;font-size:21pt;margin-top:1mm">${titulo}</h1>
    <p style="margin-top:3mm;font-size:9.4pt;line-height:1.58;color:#ffffffd6">${md(resumo)}</p>
    <div style="margin-top:4.6mm;display:flex;flex-direction:column;gap:1.7mm">${itens
      .map((t) => `<p style="display:flex;gap:2.2mm;font-size:8.5pt;color:#fff;align-items:flex-start"><span style="color:${C.lav};font-weight:900;font-family:Nunito">→</span><span>${md(t)}</span></p>`)
      .join('')}</div>
  </div>
</section>`;

/** Barra de progresso das 7 noites. */
export const trilha = (atual) =>
  `<div style="display:flex;align-items:center;gap:1.2mm">${[1, 2, 3, 4, 5, 6, 7]
    .map((k) => {
      const et = k <= 3 ? C.lavForte : k <= 5 ? C.sereno : C.ambar;
      const on = k === atual;
      const feito = k < atual;
      return `<span style="flex:1;height:${on ? 6.4 : 5}mm;border-radius:1.6mm;display:grid;place-items:center;font-family:Nunito;font-weight:900;font-size:${on ? 8 : 6.6}pt;background:${on ? et : feito ? et + 'b8' : C.creme};color:${on || feito ? '#fff' : C.noite + '70'}">${k}</span>`;
    })
    .join('')}</div>`;

/** Foto que ocupa o espaço que sobrar na página. */
export const fotoFlex = (nome, pos = '50% 50%', min = 22) => `<img src="${img(nome)}" class="foto" style="flex:1;min-height:${min}mm;object-position:${pos}"/>`;

/** Capa dos materiais extras: arte quadrada sobre fundo da cor da arte, com faixa de identificação. */
export const capaExtra = (arquivo, fundo, faixa, claro = false) => `<section class="pg" style="background:${fundo}">
  <img src="${img(arquivo)}" style="position:absolute;left:0;top:14mm;width:148mm;height:148mm;object-fit:cover"/>
  <div style="position:absolute;left:0;right:0;top:0;height:16mm;background:linear-gradient(${fundo},transparent)"></div>
  <div style="position:absolute;left:0;right:0;top:158mm;height:12mm;background:linear-gradient(transparent,${fundo})"></div>
  <div style="position:absolute;left:14mm;right:14mm;bottom:15mm;text-align:center">
    <p style="display:inline-block;font-family:Nunito;font-weight:900;font-size:7pt;letter-spacing:.24em;text-transform:uppercase;padding:1.6mm 4mm;border-radius:10mm;background:${claro ? '#ffffff22' : C.noite};color:${claro ? '#fff' : '#fff'}">Material extra</p>
    <p style="margin-top:3mm;font-size:8pt;color:${claro ? '#ffffffcc' : C.noite + 'bb'}">${faixa}</p>
  </div>
</section>`;
