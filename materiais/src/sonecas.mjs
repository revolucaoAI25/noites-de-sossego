// Material extra (order bump): Sonecas Longas.
import { C, img, md, callout, lista, passos, tabela, cabeca, pagina, capaExtra, fotoFlex } from './base.mjs';
import { duasForcas } from './diagramas.mjs';

const M = 'Material extra · Sonecas Longas';

/** Linha do tempo visual de um dia (6h às 21h), com blocos de sono. */
const diaVisual = (blocos, noite) => {
  const x = (h) => 4 + ((h - 6) / 15) * 112;
  return `<svg viewBox="0 0 120 22" style="width:100%;display:block">
    <rect x="4" y="6" width="112" height="9" rx="4.5" fill="${C.ambarCl}"/>
    ${noite ? `<rect x="${x(noite)}" y="6" width="${116 - x(noite)}" height="9" rx="4.5" fill="${C.noite}"/>` : ''}
    ${blocos.map(([a, b]) => `<rect x="${x(a)}" y="6" width="${x(b) - x(a)}" height="9" rx="3" fill="${C.lavForte}"/>`).join('')}
    ${[6, 9, 12, 15, 18, 21].map((h) => `<text x="${x(h)}" y="21" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="3.2" fill="${C.noite}" fill-opacity=".5">${h}h</text>`).join('')}
  </svg>`;
};

const ROTINAS = [
  { idade: '4 meses', sonecas: '4 sonecas', total: '3h a 4h30 de dia', blocos: [[8.5, 9.75], [11.5, 12.75], [14.5, 15.5], [17.25, 17.75]], noite: 19.5,
    linhas: [['7h00', 'Acorda, mama, luz natural'], ['8h30', 'Soneca 1 · 1h a 1h30'], ['11h30', 'Soneca 2 · 1h a 1h30'], ['14h30', 'Soneca 3 · 1h'], ['17h15', 'Soneca 4 · 30 min (cochilo)'], ['19h00', 'Ritual · 19h30 dorme']] },
  { idade: '6 meses', sonecas: '3 sonecas', total: '3h a 3h30 de dia', blocos: [[9, 10.25], [12.5, 14], [16.5, 17]], noite: 19.75,
    linhas: [['7h00', 'Acorda'], ['9h00', 'Soneca 1 · 1h a 1h30'], ['12h30', 'Soneca 2 · 1h30 a 2h'], ['16h30', 'Soneca 3 · 30 a 45 min'], ['19h15', 'Ritual · 19h45 dorme']] },
  { idade: '8 meses', sonecas: '2 a 3 sonecas', total: '2h30 a 3h de dia', blocos: [[9.5, 10.75], [13.75, 15.25]], noite: 19.5,
    linhas: [['7h00', 'Acorda'], ['9h30', 'Soneca 1 · 1h a 1h30'], ['13h45', 'Soneca 2 · 1h30'], ['(16h45)', 'Cochilo de 20 min, se precisar'], ['19h00', 'Ritual · 19h30 dorme']] },
  { idade: '10 a 12 meses', sonecas: '2 sonecas', total: '2h30 a 3h de dia', blocos: [[9.75, 11], [14.25, 15.75]], noite: 19.5,
    linhas: [['7h00', 'Acorda'], ['9h45', 'Soneca 1 · 1h a 1h15'], ['14h15', 'Soneca 2 · 1h30'], ['19h00', 'Ritual · 19h30 dorme']] },
  { idade: '15 meses', sonecas: '1 a 2 sonecas', total: '2h a 2h30 de dia', blocos: [[12, 14.25]], noite: 19.5,
    linhas: [['7h00', 'Acorda'], ['12h00', 'Soneca única · 2h a 2h30'], ['(ou)', '10h + 15h, nos dias de transição'], ['19h00', 'Ritual · 19h30 dorme']] },
  { idade: '18 meses a 3 anos', sonecas: '1 soneca', total: '1h30 a 2h30 de dia', blocos: [[12.75, 14.75]], noite: 20,
    linhas: [['7h00', 'Acorda'], ['12h45', 'Soneca · 1h30 a 2h'], ['19h30', 'Ritual · 20h dorme']] },
];

export function sonecas() {
  const P = [];
  let n = 1;
  const add = (h) => { P.push(h); n++; };
  const pg = (c, o = {}) => add(pagina(c, { n, marca: M, ...o }));

  add(capaExtra('bump-sonecas.jpg', '#F6F1E6', 'Guia de janelas de sono e rotinas prontas'));

  pg(`
    <img src="${img('b-newborn-sleeping.jpg')}" class="foto" style="height:58mm;object-position:50% 45%"/>
    ${cabeca('Por que as sonecas importam', 'O dia bem dormido faz a noite dar certo')}
    <p>Parece contraditório, mas <b>um bebê que dorme bem de dia dorme melhor à noite</b>. Quando as sonecas são curtas ou irregulares, ele chega ao fim do dia exausto: o corpo libera hormônios de alerta, ele resiste ao sono, acorda mais vezes e, muitas vezes, cedo demais.</p>
    <div class="g3">${[
      ['Menos choro', 'no fim da tarde', C.lavBg, C.lavForte],
      ['Adormecer', 'mais rápido à noite', C.salviaBg, C.sereno],
      ['Menos despertares', 'de madrugada', C.ambarCl, C.ambarTx],
    ]
      .map(([t, d, bg, cor]) => `<div style="background:${bg};border-radius:3mm;padding:2.6mm 2.8mm"><p style="font-family:Nunito;font-weight:900;font-size:10pt;color:${cor};line-height:1.1">${t}</p><p style="font-size:7.6pt;margin-top:.6mm">${d}</p></div>`)
      .join('')}</div>
    ${callout('ciencia', 'As sonecas são parte do total de sono recomendado para cada idade (Paruthi e colaboradores, 2016). Estudos sobre o sono normal mostram que a quantidade e a duração das sonecas mudam muito nos primeiros anos, com grande variação entre crianças (Galland e colaboradores, 2012).')}`);

  pg(`
    ${cabeca('Fundamento', 'A janela de sono: o segredo do horário certo')}
    <p>Janela de sono é o tempo que ele consegue ficar <b>acordado e bem-humorado</b> entre um sono e outro. Durante esse tempo, a pressão de sono vai subindo. Se ele for para o berço cedo demais, não tem sono suficiente; se passar do ponto, fica agitado e briga com o sono.</p>
    ${duasForcas()}
    ${tabela(
      ['Idade', 'Janela acordado', 'Sonecas', 'Total de dia'],
      [
        ['0 a 3 meses', '45 min a 1h30', '4 a 6+', '4 a 6 h'],
        ['4 e 5 meses', '1h30 a 2h30', '3 a 4', '3 a 4h30'],
        ['6 a 8 meses', '2h a 3h', '3 → 2', '2h30 a 3h30'],
        ['9 a 12 meses', '2h30 a 3h30', '2', '2h30 a 3h'],
        ['13 a 18 meses', '3h a 5h', '2 → 1', '2h a 3h'],
        ['19 meses a 3 anos', '5h a 6h', '1', '1h30 a 2h30'],
      ],
      ['27%', '27%', '18%', '28%'],
    )}
    <p class="small">Referências práticas para adaptar. A primeira janela do dia costuma ser a mais curta; a última, antes da noite, a mais longa.</p>`);

  pg(`
    ${cabeca('Método', 'Encontre a janela do seu filho em 3 dias')}
    ${passos([
      '**Dia 1: observe.** Anote o horário em que ele acordou e os primeiros sinais de sono (olhar parado, bocejo, esfregar os olhos). A diferença é a janela real dele.',
      '**Dia 2: antecipe.** Comece o mini-ritual da soneca **10 minutos antes** do horário em que os sinais apareceram ontem.',
      '**Dia 3: ajuste.** Demorou mais de 20 minutos para dormir? A janela foi curta: aumente 15 minutos. Chorou muito e dormiu pouco? Passou do ponto: diminua 15 minutos.',
      'Repita por mais 3 dias com o horário ajustado e anote a duração das sonecas no **planejador semanal** (final deste guia).',
    ])}
    <div class="g2">
      <div class="box b-salvia"><h3 style="margin-bottom:1.2mm">Sinais de sono</h3>${lista(['Olhar parado, piscar lento', 'Bocejos', 'Esfregar olhos e orelhas', 'Menos interesse em brincar'])}</div>
      <div class="box b-rosa"><h3 style="margin-bottom:1.2mm">Sinais de que passou</h3>${lista(['Choro fácil e irritação', 'Costas arqueadas', '"Segundo fôlego": elétrico', 'Agarrado em você'], 'no')}</div>
    </div>
    ${callout('bruna', 'Bebês mais velhos escondem bem o cansaço. Por isso, a partir dos 9 meses, confie **mais no relógio** do que nos sinais.')}`);

  pg(`
    ${cabeca('Rotina da soneca', 'O mini-ritual de 5 minutos')}
    <p>A soneca também precisa de um aviso. Uma versão curta do ritual da noite ajuda o corpo dele a reconhecer o momento, em qualquer lugar.</p>
    <div style="display:flex;flex-direction:column;gap:2mm">${[
      ['1', 'Fralda trocada', 'conforto antes de deitar'],
      ['2', 'Quarto escuro', 'cortina fechada, como à noite'],
      ['3', 'Ruído branco', 'o mesmo som de sempre, se você usa'],
      ['4', 'Saco de dormir', 'ele passa a significar "hora de dormir"'],
      ['5', 'Frase da noite + berço', 'sonolento, mas acordado'],
    ]
      .map(([k, t, d], i) => `<div style="display:flex;gap:3mm;align-items:center;background:${[C.lavBg, C.salviaBg, C.ambarCl, C.rosa, C.creme][i]};border-radius:3mm;padding:2.6mm 3.2mm"><span style="flex-shrink:0;display:grid;place-items:center;width:7mm;height:7mm;border-radius:50%;background:#fff;font-family:Nunito;font-weight:900;font-size:9pt;color:${C.noite}">${k}</span><div><p style="font-family:Nunito;font-weight:900;font-size:9.6pt">${t}</p><p style="font-size:7.8pt">${d}</p></div></div>`)
      .join('')}</div>
    ${callout('dica', 'Dê até **20 minutos** de tentativa no berço, com a escada do conforto. Não dormiu? Tire do quarto, brinque com calma e tente de novo em 20 a 30 minutos.')}
    ${fotoFlex('b-bedroom-side-table-light.jpg', '50% 55%', 18)}`);

  pg(`
    ${cabeca('A soneca de 30 minutos', 'Como transformar sonecas curtas em longas')}
    <p>Sonecas de 30 a 45 minutos são <b>muito comuns até os 6 meses</b>: é exatamente um ciclo de sono. O desafio é ensinar o bebê a emendar o segundo ciclo, e isso costuma levar algumas semanas.</p>
    ${passos([
      'Quando ele resmungar no fim do primeiro ciclo, **espere 5 a 10 minutos** antes de entrar. Muitos voltam a dormir sozinhos.',
      'Se precisar entrar, use **voz e toque** no berço, sem tirar dele. A ideia é ele emendar o ciclo onde está.',
      'Mantenha o **quarto escuro** e o ruído branco ligado durante toda a soneca.',
      'Confira a **janela anterior**: sono curto muitas vezes vem de janela curta (pouca pressão de sono) ou longa demais (cansaço).',
      'Persista por **2 semanas**. Sonecas melhoram mais devagar que a noite.',
    ])}
    ${callout('ciencia', 'A estrutura do sono muda ao longo do primeiro ano e os ciclos ficam mais organizados com a idade. É esperado que sonecas curtas melhorem com o amadurecimento, principalmente a partir do segundo semestre (Galland e colaboradores, 2012).')}
    ${callout('bruna', 'A primeira soneca do dia é a mais fácil de prolongar. Comece por ela e só depois trabalhe as outras.')}`);

  pg(`${cabeca('Rotinas prontas', 'Um dia possível, idade por idade', 'Ajuste pelas janelas do seu filho. Lilás: sonecas. Azul-noite: a noite.')}
    ${ROTINAS.slice(0, 3).map((r) => `<div class="box b-linha sombra" style="padding:2.8mm 3.2mm"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3>${r.idade}</h3><span class="small">${r.sonecas} · ${r.total}</span></div>${diaVisual(r.blocos, r.noite)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:.6mm 3mm;margin-top:1mm">${r.linhas.map(([h, t]) => `<p style="font-size:7.5pt;line-height:1.3"><b style="color:${C.lavForte};font-family:Nunito">${h}</b> ${t}</p>`).join('')}</div></div>`).join('')}`);

  pg(`${ROTINAS.slice(3).map((r) => `<div class="box b-linha sombra" style="padding:2.8mm 3.2mm"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3>${r.idade}</h3><span class="small">${r.sonecas} · ${r.total}</span></div>${diaVisual(r.blocos, r.noite)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:.6mm 3mm;margin-top:1mm">${r.linhas.map(([h, t]) => `<p style="font-size:7.5pt;line-height:1.3"><b style="color:${C.lavForte};font-family:Nunito">${h}</b> ${t}</p>`).join('')}</div></div>`).join('')}
    ${callout('dica', 'Proteja a **última soneca**: ela deve terminar de 2h30 a 4h antes da hora de dormir, conforme a idade. Soneca tarde demais empurra a noite para frente.')}
    ${fotoFlex('a2mais.jpg', '50% 50%', 18)}`);

  pg(`
    ${cabeca('Transições', 'Quando tirar uma soneca')}
    <p>Toda transição tem uma fase confusa. Os sinais aparecem por <b>pelo menos 1 a 2 semanas</b> (não em um dia ruim isolado):</p>
    ${tabela(
      ['Transição', 'Quando', 'Sinais', 'Como fazer'],
      [
        ['4 → 3', '5 a 6 meses', 'recusa o último cochilo', 'esticar janelas em 15 min'],
        ['3 → 2', '7 a 9 meses', 'a 3ª soneca empurra a noite para tarde', 'cochilo curto por 1 a 2 semanas, depois só 2'],
        ['2 → 1', '13 a 18 meses', 'recusa uma das sonecas, noite piora', 'soneca única perto do meio-dia; antecipe a noite em 30 min'],
        ['1 → 0', '3 a 5 anos', 'demora horas para dormir à noite', '"momento calmo" de 1 h no lugar da soneca'],
      ],
      ['16%', '18%', '33%', '33%'],
    )}
    ${callout('bruna', 'Durante a transição, alterne: um dia com a soneca extra, outro sem, conforme o cansaço. E **antecipe a hora de dormir** nos dias com menos sono: isso evita a bola de neve.')}
    ${fotoFlex('b-happy-little-boy-sitting-on-bed.jpg', '50% 30%', 20)}`);

  pg(`
    ${cabeca('Vida real', 'Sonecas fora de casa')}
    <div class="g2">${[
      ['Carrinho', 'Cobertura de sombra arejada (nunca pano grosso sobre o carrinho, que esquenta) e ruído branco no celular, baixo.'],
      ['Carro', 'Ótimo para emergências. Ao chegar, retire da cadeirinha: **cadeirinha não é lugar para dormir** fora do carro.'],
      ['Creche e escola', 'Envie os horários e o saco de dormir. Peça para manter o **mesmo mini-ritual** e a mesma frase.'],
      ['Casa dos avós', 'Leve o ruído branco e o lençol de casa. Combine as regras de sono seguro.'],
    ]
      .map(([t, d], i) => `<div class="box ${['b-lav', 'b-salvia', 'b-ambar', 'b-rosa'][i]}" style="padding:2.8mm 3.2mm"><h3 style="margin-bottom:.8mm">${t}</h3><p style="font-size:8pt">${md(d)}</p></div>`)
      .join('')}</div>
    ${callout('dica', '**Regra 80/20**: se 80% das sonecas acontecem no berço, as outras 20% podem ser no carrinho, no carro ou no colo, sem atrapalhar o processo.')}
    ${callout('seguro', 'Bebês que adormecem no carrinho, no sling ou na cadeirinha devem ser transferidos para uma **superfície plana e firme** assim que possível (Moon e colaboradores, 2022).')}
    ${fotoFlex('b-baby-rests-on-mothers-shoulder.jpg', '60% 40%', 18)}`);

  pg(`
    ${cabeca('Resolva', 'Problemas comuns e o que fazer')}
    ${tabela(
      ['Problema', 'Causa provável', 'O que fazer'],
      [
        ['Só dorme no colo de dia', 'associação de sono', 'mini-ritual + escada do conforto; comece pela 1ª soneca'],
        ['Briga muito com o sono', 'janela curta ou longa demais', 'método dos 3 dias; ajuste em 15 min'],
        ['Sonecas de 30 min', 'troca de ciclo', 'pausa de 5 a 10 min; quarto escuro; 2 semanas'],
        ['Soneca da tarde muito longa', 'sono "roubado" da noite', 'acorde com carinho no limite do total diário'],
        ['Acorda cedo das sonecas com sol', 'luz no quarto', 'blackout; teste da mão'],
        ['Cada dia é de um jeito', 'horários variando', 'acordar fixo pela manhã; mesmas janelas'],
      ],
      ['30%', '30%', '40%'],
    )}
    ${callout('atencao', 'Sonolência excessiva durante o dia, ronco alto ou pausas na respiração merecem avaliação do pediatra.')}
    ${fotoFlex('b-closeup-sleeping-baby.jpg', '50% 45%', 20)}`);

  // Planejador semanal (imprimível)
  pg(`
    ${cabeca('Planejador', 'Planejador semanal de sonecas', 'Imprima ou preencha no celular. Anote início e fim de cada soneca e a hora de dormir.')}
    <table class="t" style="font-size:6.8pt"><tr><th style="width:15%">Dia</th><th>Acordou</th><th>Soneca 1</th><th>Soneca 2</th><th>Soneca 3</th><th>Dormiu</th></tr>${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
      .map((d) => `<tr><td style="height:16.5mm;font-family:Nunito;font-weight:900;color:${C.lavForte};vertical-align:middle">${d}</td><td></td><td><span style="color:${C.noite}55">___ às ___</span></td><td><span style="color:${C.noite}55">___ às ___</span></td><td><span style="color:${C.noite}55">___ às ___</span></td><td></td></tr>`)
      .join('')}</table>
    <div class="row"><div><p class="eb" style="margin-bottom:1mm">Janela que funcionou</p><div class="campo" style="height:9mm"></div></div><div><p class="eb" style="margin-bottom:1mm">Ajuste da próxima semana</p><div class="campo" style="height:9mm"></div></div></div>`);

  pg(`
    ${cabeca('Referências', 'Base científica')}
    <ol style="padding-left:4mm;display:flex;flex-direction:column;gap:1.4mm;font-size:7.1pt;line-height:1.4;color:${C.noite}d0">${[
      'Paruthi S, Brooks LJ, D’Ambrosio C, et al. Recommended amount of sleep for pediatric populations: a consensus statement of the American Academy of Sleep Medicine. <i>J Clin Sleep Med</i>. 2016;12(6):785-786.',
      'Galland BC, Taylor BJ, Elder DE, Herbison P. Normal sleep patterns in infants and children: a systematic review of observational studies. <i>Sleep Med Rev</i>. 2012;16(3):213-222.',
      'Hirshkowitz M, Whiton K, Albert SM, et al. National Sleep Foundation’s sleep time duration recommendations. <i>Sleep Health</i>. 2015;1(1):40-43.',
      'Mindell JA, Williamson AA. Benefits of a bedtime routine in young children. <i>Sleep Med Rev</i>. 2018;40:93-108.',
      'Moon RY, Carlin RF, Hand I; Task Force on SIDS. Sleep-related infant deaths: updated 2022 recommendations. <i>Pediatrics</i>. 2022;150(1):e2022057990.',
      'Rivkees SA. Developing circadian rhythmicity in infants. <i>Pediatrics</i>. 2003;112(2):373-381.',
    ]
      .map((r) => `<li>${r}</li>`)
      .join('')}</ol>
    ${fotoFlex('b-sleeping-infant.jpg', '50% 45%', 30)}
    <p class="small">Janelas de sono e rotinas são referências práticas, não regras médicas. Conteúdo educacional: não substitui a orientação do pediatra.</p>`);

  return P;
}
