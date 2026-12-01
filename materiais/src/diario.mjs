// Bônus 1: Diário das 7 Noites (para imprimir ou preencher).
import { C, img, md, callout, lista, cabeca, pagina, capa, trilha, fotoFlex } from './base.mjs';
import { NOITES, ETAPAS } from './noites.mjs';

const M = 'Bônus 1 · Diário das 7 Noites';
const cor = { preparar: C.lavForte, transferir: C.sereno, consolidar: C.ambarTx };
const bg = { preparar: C.lavBg, transferir: C.salviaBg, consolidar: C.ambarCl };

const campo = (rot, h = 7.4, larg = '') => `<div style="${larg}"><p style="font-family:Nunito;font-weight:850;font-size:6.6pt;letter-spacing:.1em;text-transform:uppercase;color:${C.noite}99;margin-bottom:.8mm">${rot}</p><div class="campo" style="height:${h}mm"></div></div>`;
const campoFlex = (rot, min = 9) => `<div style="flex:1;display:flex;flex-direction:column;min-height:${min + 4}mm"><p style="font-family:Nunito;font-weight:850;font-size:6.6pt;letter-spacing:.1em;text-transform:uppercase;color:${C.noite}99;margin-bottom:.8mm">${rot}</p><div class="campo" style="flex:1;min-height:${min}mm"></div></div>`;
const grade = (cab, linhas, alt = 6.4, larg = []) =>
  `<table class="t" style="font-size:7pt"><tr>${cab.map((c, i) => `<th style="${larg[i] ? `width:${larg[i]}` : ''}">${c}</th>`).join('')}</tr>${Array.from({ length: linhas }, () => `<tr>${cab.map(() => `<td style="height:${alt}mm"></td>`).join('')}</tr>`).join('')}</table>`;
const luas = (n = 5) => `<div style="display:flex;gap:2mm">${Array.from({ length: n }, (_, i) => `<span style="display:grid;place-items:center;width:7mm;height:7mm;border-radius:50%;border:.35mm solid ${C.lavForte}66;font-family:Nunito;font-weight:900;font-size:7pt;color:${C.lavForte}">${i + 1}</span>`).join('')}</div>`;

export function diario() {
  const P = [];
  let n = 1;
  const add = (h) => { P.push(h); n++; };
  const pg = (c, o = {}) => add(pagina(c, { n, marca: M, ...o }));

  add(capa('capa-diario.jpg'));

  pg(`
    ${cabeca('Como usar', 'O diário que mostra o quanto vocês avançaram', 'Leva 3 minutos por noite. Anote logo de manhã, enquanto a madrugada ainda está fresca na memória.')}
    <div class="g2">
      <div class="box b-lav"><h3 style="margin-bottom:1.2mm">Por que anotar</h3>${lista(['Mostra padrões que o cansaço esconde', 'Prova a melhora quando bate a dúvida', 'Ajuda o pediatra se for preciso', 'Mantém os adultos da casa alinhados'])}</div>
      <div class="box b-salvia"><h3 style="margin-bottom:1.2mm">Como preencher</h3>${lista(['Uma página por noite, de 1 a 7', 'Horários aproximados já servem', 'Marque o que conseguiu aplicar', 'Termine com uma vitória do dia'], 'pt')}</div>
    </div>
    <div class="box b-creme"><h3 style="margin-bottom:1.6mm">Legenda rápida para os despertares</h3>
      <div class="g2" style="font-size:7.8pt;gap:1.4mm 3mm">${[
        ['V', 'Voltou sozinho, sem você entrar'],
        ['F', 'Só fala ou "shhh" (degrau 1)'],
        ['T', 'Toque no berço (degrau 2)'],
        ['C', 'Colo breve (degrau 3)'],
        ['M', 'Mamou (peito ou mamadeira)'],
        ['X', 'Outro: escreva o que foi'],
      ]
        .map(([k, t]) => `<p style="display:flex;gap:2mm;align-items:center"><span style="display:grid;place-items:center;width:5mm;height:5mm;border-radius:1.4mm;background:${C.noite};color:#fff;font-family:Nunito;font-weight:900;font-size:7pt">${k}</span>${t}</p>`)
        .join('')}</div></div>
    ${callout('bruna', 'Não precisa ser perfeito. Um diário com horários aproximados vale mil vezes mais do que nenhum. **E releia a Noite 1 sempre que achar que nada mudou.**')}
    ${fotoFlex('b-mother-multitasking.jpg', '50% 55%', 20)}`);

  pg(`
    ${cabeca('Antes de começar', 'Ficha do meu filho')}
    <div class="g2">${campo('Nome')}${campo('Idade')}</div>
    <div><p style="font-family:Nunito;font-weight:850;font-size:6.6pt;letter-spacing:.1em;text-transform:uppercase;color:${C.noite}99;margin-bottom:1.2mm">Perfil de sono principal</p>
      <div class="g2" style="gap:1.6mm">${['Dependente de colo', 'Associado à mamada', 'Dependente de presença', 'Sono fragmentado']
        .map((t) => `<p style="display:flex;gap:2mm;align-items:center;font-size:8pt"><span style="width:3.6mm;height:3.6mm;border-radius:1mm;border:.35mm solid ${C.sereno}"></span>${t}</p>`)
        .join('')}</div></div>
    <div class="g2">${campo('Horário de acordar escolhido')}${campo('Horário-alvo para dormir')}</div>
    <div><p style="font-family:Nunito;font-weight:850;font-size:6.6pt;letter-spacing:.1em;text-transform:uppercase;color:${C.noite}99;margin-bottom:1.2mm">Nossa sequência do sono (Noite 3)</p>
      <div style="display:flex;flex-direction:column;gap:1.4mm">${[1, 2, 3, 4, 5, 6].map((k) => `<div style="display:flex;gap:2mm;align-items:center"><span style="display:grid;place-items:center;width:5mm;height:5mm;border-radius:50%;background:${C.lavBg};color:${C.lavForte};font-family:Nunito;font-weight:900;font-size:7pt">${k}</span><div class="linha" style="flex:1"></div></div>`).join('')}</div></div>
    ${campo('Nossa frase da noite', 9)}
    ${campoFlex('Por que eu quero mudar as nossas noites', 16)}`);

  for (const nt of NOITES) {
    const et = ETAPAS[nt.etapa];
    pg(`
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:3mm">
        <div><p class="eb" style="color:${cor[nt.etapa]}">${et.nome} · Transição ${nt.etapa === 'preparar' ? 1 : nt.etapa === 'transferir' ? 2 : 3}</p><h1 style="font-size:20pt;margin-top:.6mm">Noite ${nt.n}</h1></div>
        <div style="width:58mm">${trilha(nt.n)}</div>
      </div>
      <div class="box" style="background:${bg[nt.etapa]};padding:2.4mm 3.2mm;font-size:8pt"><b>Foco de hoje:</b> ${md(nt.titulo)}. Data: ____ / ____</div>
      <div><p class="eb" style="margin-bottom:1.4mm">Hoje eu apliquei</p><div class="ck2">${lista(nt.checklist, 'ck')}</div></div>
      <div class="g3" style="gap:1.8mm">${campo('Início do ritual', 6.8)}${campo('Foi para o berço', 6.8)}${campo('Adormeceu às', 6.8)}</div>
      <div class="g2" style="gap:1.8mm">${campo('Minutos para adormecer', 6.8)}${campo('Quantas vezes precisou de colo', 6.8)}</div>
      <div><p class="eb" style="margin-bottom:1.4mm">Despertares da madrugada</p>${grade(['Hora', 'Duração', 'Legenda (V, F, T, C, M, X)', 'Observação'], 5, 5.6, ['15%', '16%', '31%', '38%'])}</div>
      <div class="row" style="align-items:flex-end">
        <div style="flex:1.25"><p class="eb" style="margin-bottom:1.4mm">Sonecas de ontem</p>${grade(['Início', 'Fim', 'Onde'], 3, 5.2)}</div>
        <div style="flex:1"><p class="eb" style="margin-bottom:1.4mm">Acordou de vez às</p><div class="campo" style="height:6.4mm"></div><p class="eb" style="margin:2.4mm 0 1.4mm">Como eu acordei</p>${luas()}</div>
      </div>
      ${campoFlex('Uma vitória de hoje (por menor que seja)')}`);
  }

  pg(`
    ${cabeca('Evolução', 'Pinte a evolução de vocês', 'Para cada noite, pinte uma bolinha por despertar e uma por cada 10 minutos para adormecer. Ver as colunas diminuindo é a melhor motivação.')}
    ${[['Despertares na noite', C.alerta], ['Minutos para adormecer (cada bolinha = 10 min)', C.lavForte]]
      .map(
        ([t, c]) => `<div class="box b-linha"><h3 style="margin-bottom:2mm">${t}</h3><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:1.6mm">${[1, 2, 3, 4, 5, 6, 7]
          .map((k) => `<div style="display:flex;flex-direction:column;align-items:center;gap:1mm">${Array.from({ length: 8 }, () => `<span style="width:4.6mm;height:4.6mm;border-radius:50%;border:.35mm solid ${c}66"></span>`).join('')}<span style="font-family:Nunito;font-weight:900;font-size:7pt;color:${C.noite}99;margin-top:.6mm">N${k}</span></div>`)
          .join('')}</div></div>`,
      )
      .join('')}
    ${callout('dica', 'Se as bolinhas não diminuírem depois da Noite 5, revise o horário de dormir (Noite 7) e a pausa antes de entrar nos despertares (Noite 6).')}`);

  pg(`
    ${cabeca('Fechamento', 'Noite 1 x Noite 7')}
    <table class="t"><tr><th style="width:44%"></th><th>Noite 1</th><th>Noite 7</th></tr>${['Tempo para adormecer', 'Número de despertares', 'Maior bloco de sono', 'Vezes que precisou de colo', 'Horário em que acordou de vez', 'Como eu acordei (1 a 5)']
      .map((t) => `<tr><td>${t}</td><td style="height:7.6mm"></td><td></td></tr>`)
      .join('')}</table>
    ${campo('O que mais mudou na nossa casa', 18)}
    <div class="box b-lav" style="flex:1;display:flex;flex-direction:column">
      <p class="eb" style="margin-bottom:1.4mm">Uma carta para mim mesma</p>
      <p class="small" style="margin-bottom:2mm">Escreva para a mãe que você era na Noite 1. O que você quer dizer a ela?</p>
      <div style="display:flex;flex-direction:column;justify-content:space-between;flex:1">${Array.from({ length: 7 }, () => '<div class="linha"></div>').join('')}</div>
    </div>`);

  // Rastreador dos 21 dias
  pg(`
    ${cabeca('Próximas semanas', 'Rastreador dos próximos 21 dias', 'Uma linha por dia. Marque o ritual feito e anote os despertares. Em 3 semanas, o novo jeito de dormir vira o padrão da casa.')}
    <table class="t" style="font-size:6.8pt"><tr><th style="width:12%">Dia</th><th style="width:16%">Dormiu</th><th style="width:16%">Ritual ✓</th><th style="width:18%">Despertares</th><th>Observação</th></tr>${Array.from({ length: 21 }, (_, i) => `<tr><td style="height:5.6mm;font-family:Nunito;font-weight:900;color:${C.lavForte}">${i + 8}</td><td></td><td></td><td></td><td></td></tr>`).join('')}</table>`);

  pg(`
    <img src="${img('bruna-familia.jpg')}" class="foto" style="height:72mm;object-position:50% 40%"/>
    ${cabeca('Você conseguiu', 'Cada página deste diário é uma prova de amor')}
    <p>Cada linha preenchida representa uma noite em que você escolheu acolher e recomeçar, mesmo cansada. Guarde este diário: um dia ele vai lembrar vocês do quanto cresceram juntos.</p>
    ${callout('bruna', 'Se em algum momento parecer que voltou tudo, abra a página da Noite 1. **A distância entre aquela noite e hoje é real**, e ela continua aí.')}
    <p class="assin" style="margin-top:auto">Com carinho, Bruna</p>`);

  return P;
}
