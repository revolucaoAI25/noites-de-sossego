// Diagramas em SVG (nítidos no PDF), nas cores da marca.
import { C } from './base.mjs';

const F = 'font-family="Nunito" font-weight="800"';

/** Hipnograma simplificado: ciclos de sono ao longo da noite, com microdespertares. */
export const hipnograma = () => {
  const W = 120, H = 46;
  // pontos (hora, profundidade 0=acordado 3=profundo)
  const pts = [[0, 0.2], [0.3, 1.4], [0.7, 3], [1.1, 2.2], [1.25, 0.35], [1.5, 1.6], [1.9, 2.9], [2.3, 2], [2.5, 0.3], [2.8, 1.5], [3.3, 2.6], [3.7, 1.8], [3.9, 0.35], [4.3, 1.4], [4.9, 2.1], [5.3, 1.3], [5.5, 0.3], [5.9, 1.2], [6.5, 1.6], [7, 0.9], [7.2, 0.3], [7.7, 1], [8.3, 1.2], [8.8, 0.5], [9, 0.1]];
  const x = (h) => 8 + (h / 9) * (W - 12);
  const y = (d) => 6 + (d / 3) * (H - 16);
  const path = pts.map(([h, d], i) => `${i ? 'L' : 'M'}${x(h).toFixed(1)} ${y(d).toFixed(1)}`).join(' ');
  const micro = pts.filter(([, d], i) => i && d < 0.5).map(([h]) => `<circle cx="${x(h).toFixed(1)}" cy="${y(0.32).toFixed(1)}" r="1.5" fill="${C.alerta}"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block">
    <defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.lavForte}" stop-opacity=".28"/><stop offset="1" stop-color="${C.lavForte}" stop-opacity="0"/></linearGradient></defs>
    ${[0, 1, 2, 3].map((d) => `<line x1="8" x2="${W - 4}" y1="${y(d)}" y2="${y(d)}" stroke="${C.noite}" stroke-opacity=".07"/>`).join('')}
    <path d="${path} L${x(9)} ${y(3)} L${x(0)} ${y(3)}Z" fill="url(#hg)"/>
    <path d="${path}" fill="none" stroke="${C.lavForte}" stroke-width="1.3" stroke-linejoin="round"/>
    ${micro}
    <g ${F} font-size="3" fill="${C.noite}" fill-opacity=".55">
      <text x="1" y="${y(0) + 1}">acordado</text><text x="1" y="${y(1.5) + 1}">leve</text><text x="1" y="${y(3) + 1}">profundo</text>
      ${['20h', '22h', '0h', '2h', '4h', '6h'].map((t, i) => `<text x="${x(i * 1.8) - 2}" y="${H - 2}">${t}</text>`).join('')}
    </g>
  </svg>`;
};

/** Ciclo de Dependência do Sono (5 etapas em círculo). */
export const cicloDependencia = (etapas) => {
  const R = 34, cx = 60, cy = 50;
  const itens = etapas
    .map((t, i) => {
      const a = (i / etapas.length) * Math.PI * 2 - Math.PI / 2;
      const px = cx + R * Math.cos(a), py = cy + R * Math.sin(a);
      return `<g><rect x="${(px - 21).toFixed(1)}" y="${(py - 6.5).toFixed(1)}" width="42" height="13" rx="4" fill="#fff" stroke="${C.cremeEsc}" stroke-width=".6"/>
      <text x="${px.toFixed(1)}" y="${(py - 0.6).toFixed(1)}" text-anchor="middle" ${F} font-size="3.3" fill="${C.noite}"><tspan fill="${C.alertaTx}">${i + 1}. </tspan>${t[0]}</text>
      <text x="${px.toFixed(1)}" y="${(py + 3.6).toFixed(1)}" text-anchor="middle" ${F} font-size="3.3" fill="${C.noite}">${t[1] || ''}</text></g>`;
    })
    .join('');
  return `<svg viewBox="0 0 120 100" style="width:100%;display:block">
    <defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.alerta}" fill-opacity=".6"/></marker></defs>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.alerta}" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="3 2.4"/>
    <circle cx="${cx}" cy="${cy}" r="15" fill="${C.alertaCl}"/>
    <text x="${cx}" y="${cy - 3}" text-anchor="middle" ${F} font-size="3.4" fill="${C.alertaTx}">CICLO DE</text>
    <text x="${cx}" y="${cy + 1.4}" text-anchor="middle" ${F} font-size="3.4" fill="${C.alertaTx}">DEPENDÊNCIA</text>
    <text x="${cx}" y="${cy + 5.8}" text-anchor="middle" ${F} font-size="3.4" fill="${C.alertaTx}">DO SONO</text>
    ${itens}
  </svg>`;
};

/** Escada do conforto: voz → toque → colo. */
export const escada = () => {
  const deg = [
    ['1', 'Voz', 'frase da noite, "shhh"', C.lavBg, C.lavForte],
    ['2', 'Toque', 'mão no peito, carinho', C.salviaBg, C.sereno],
    ['3', 'Colo breve', 'só até acalmar', C.ambarCl, C.ambarTx],
  ];
  return `<svg viewBox="0 0 120 46" style="width:100%;display:block">
    ${deg
      .map(([n, t, d, bg, cor], i) => {
        const x = 4 + i * 39, h = 18 + i * 9, y = 42 - h;
        return `<rect x="${x}" y="${y}" width="36" height="${h}" rx="3" fill="${bg}"/>
        <circle cx="${x + 7}" cy="${y + 7}" r="4.2" fill="${cor}"/><text x="${x + 7}" y="${y + 8.6}" text-anchor="middle" ${F} font-size="4.4" fill="#fff">${n}</text>
        <text x="${x + 14}" y="${y + 8.5}" ${F} font-size="4.6" fill="${C.noite}">${t}</text>
        <text x="${x + 3.5}" y="${y + 15.5}" font-family="Inter" font-size="3" fill="${C.noite}" fill-opacity=".72">${d}</text>`;
      })
      .join('')}
    <path d="M10 44 H116" stroke="${C.noite}" stroke-opacity=".12" stroke-width=".6"/>
    <text x="116" y="6" text-anchor="end" ${F} font-size="3" fill="${C.noite}" fill-opacity=".5">suba só se precisar ↗</text>
  </svg>`;
};

/** Vista de cima do quarto: a cadeira se afastando do berço até a porta. */
export const cadeira = () => {
  const pos = [[40, 30, 'Noite 4'], [56, 34, 'Noite 5'], [72, 38, 'Noites 6-7'], [92, 40, 'Semana 2']];
  return `<svg viewBox="0 0 120 58" style="width:100%;display:block">
    <rect x="2" y="2" width="116" height="54" rx="4" fill="${C.creme}" stroke="${C.cremeEsc}"/>
    <rect x="8" y="12" width="22" height="30" rx="2.4" fill="#fff" stroke="${C.lavForte}" stroke-width="1"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="${10 + i * 3.6}" x2="${10 + i * 3.6}" y1="13" y2="41" stroke="${C.lavForte}" stroke-opacity=".35" stroke-width=".5"/>`).join('')}
    <text x="19" y="49" text-anchor="middle" ${F} font-size="3.4" fill="${C.noite}">berço</text>
    <rect x="104" y="40" width="14" height="14" fill="none"/><path d="M118 38 V56" stroke="${C.sereno}" stroke-width="2"/><path d="M118 38 A14 14 0 0 0 104 52" fill="none" stroke="${C.sereno}" stroke-opacity=".5" stroke-dasharray="1.6 1.4"/>
    <text x="110" y="34" text-anchor="middle" ${F} font-size="3.4" fill="${C.sereno}">porta</text>
    <path d="M${pos.map(([x, y]) => `${x} ${y}`).join(' L')}" fill="none" stroke="${C.lavForte}" stroke-width=".8" stroke-dasharray="2 1.6"/>
    ${pos
      .map(([x, y, t], i) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" rx="1.8" fill="${i === 0 ? C.lavForte : '#fff'}" stroke="${C.lavForte}" stroke-width=".8"/>
      <text x="${x}" y="${y - 6}" text-anchor="middle" ${F} font-size="3.1" fill="${C.noite}">${t}</text>`)
      .join('')}
  </svg>`;
};

/** Pressão de sono x relógio: as duas forças que decidem a hora certa de dormir. */
export const duasForcas = () => `<svg viewBox="0 0 120 50" style="width:100%;display:block">
  <rect x="0" y="0" width="120" height="50" rx="4" fill="${C.creme}"/>
  ${[12, 22, 32].map((y) => `<line x1="10" x2="114" y1="${y}" y2="${y}" stroke="${C.noite}" stroke-opacity=".06"/>`).join('')}
  <path d="M10 40 C40 34 70 22 100 9" fill="none" stroke="${C.lavForte}" stroke-width="1.6"/>
  <path d="M10 14 C35 15 55 22 75 30 S100 40 114 40" fill="none" stroke="${C.ambar}" stroke-width="1.6"/>
  <rect x="86" y="5" width="22" height="38" rx="3" fill="${C.salvia}" fill-opacity=".22"/>
  <text x="97" y="47" text-anchor="middle" ${F} font-size="3.2" fill="${C.sereno}">janela ideal</text>
  <text x="12" y="45" ${F} font-size="3.2" fill="${C.lavForte}">pressão de sono ↑</text>
  <text x="12" y="10" ${F} font-size="3.2" fill="${C.ambarTx}">sinal de alerta do relógio ↓</text>
  <text x="10" y="49" font-family="Inter" font-size="2.6" fill="${C.noite}" fill-opacity=".5">acordou</text>
</svg>`;

/** Linha do tempo de um ritual (até 6 passos). */
export const linhaRitual = (passos) => `<div style="display:flex;align-items:flex-start;gap:0">${passos
  .map(
    ([h, t], i) => `<div style="flex:1;text-align:center;position:relative">
      ${i ? `<span style="position:absolute;left:-50%;right:50%;top:3.2mm;height:.5mm;background:${C.lav}"></span>` : ''}
      <span style="position:relative;display:inline-grid;place-items:center;width:6.8mm;height:6.8mm;border-radius:50%;background:${i === passos.length - 1 ? C.noite : C.lavBg};color:${i === passos.length - 1 ? '#fff' : C.lavForte};font-family:Nunito;font-weight:900;font-size:7pt;border:.5mm solid #fff">${i + 1}</span>
      <p style="font-family:Nunito;font-weight:900;font-size:6.6pt;color:${C.lavForte};margin-top:1mm">${h}</p>
      <p style="font-size:7pt;line-height:1.25;margin-top:.3mm;padding:0 .6mm">${t}</p></div>`,
  )
  .join('')}</div>`;
