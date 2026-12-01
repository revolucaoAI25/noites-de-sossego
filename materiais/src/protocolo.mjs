// Material principal: Protocolo Berço em 7 Noites.
import { C, img, md, callout, lista, passos, tabela, cabeca, pagina, capa, abertura, perfis, trilha, estrelas, fotoFlex } from './base.mjs';
import { NOITES, ETAPAS } from './noites.mjs';
import { hipnograma, cicloDependencia, escada, cadeira, duasForcas, linhaRitual } from './diagramas.mjs';

const corEtapa = { preparar: C.lavForte, transferir: C.sereno, consolidar: C.ambar };
const bgEtapa = { preparar: C.lavBg, transferir: C.salviaBg, consolidar: C.ambarCl };

/* ---------- blocos extras de cada noite ---------- */
const EXTRAS = {
  janelas: () => `<div>
    <h3>Janelas de sono: quanto tempo ele aguenta acordado</h3>
    <p class="small" style="margin:.6mm 0 1.6mm">Referência prática: cada criança tem o seu ritmo. Ajuste pelo diário.</p>
    ${tabela(
      ['Idade', 'Janela acordado', 'Sonecas', 'Dormir à noite'],
      [
        ['0 a 3 meses', '45 min a 1h30', '4 a 6, irregulares', 'tarde e variável'],
        ['4 e 5 meses', '1h30 a 2h30', '3 a 4', '19h a 20h30'],
        ['6 a 8 meses', '2h a 3h', '3 → 2', '19h a 20h'],
        ['9 a 12 meses', '2h30 a 3h30', '2', '19h a 20h'],
        ['13 a 18 meses', '3h a 5h', '2 → 1', '19h a 20h'],
        ['19 meses a 3 anos', '5h a 6h', '1', '19h30 a 20h30'],
      ],
      ['26%', '25%', '24%', '25%'],
    )}</div>`,
  seguro: () => callout('seguro', 'Bebê **sempre de barriga para cima**, em colchão firme e plano, com lençol de elástico e **nada mais no berço**. Nada de travesseiro, protetor lateral, almofada, posicionador ou pelúcia. O quarto dos pais é o lugar recomendado para o berço, de preferência nos primeiros 6 meses.'),
  ritual: () => `<div class="box b-lav">
    <h3 style="margin-bottom:2.6mm">Exemplo de sequência de sono (20 a 30 min)</h3>
    ${linhaRitual([['19h00', 'Banho morno'], ['19h10', 'Pijama e fralda'], ['19h15', 'Mamada com luz'], ['19h25', 'Dentes'], ['19h28', 'História'], ['19h35', 'Berço']])}
    <p class="small" style="margin-top:2.4mm">Sem banho todos os dias? Troque por "lavar rosto e mãos". O que importa é <b>a mesma ordem, toda noite</b>.</p></div>`,
  escada: () => `<div class="box b-creme"><h3 style="margin-bottom:1.6mm">A escada do conforto</h3>${escada()}<p class="small" style="margin-top:1.4mm">Comece sempre no degrau 1. Desça de novo assim que ele se acalmar.</p></div>`,
  cadeira: () => `<div class="box b-creme"><h3 style="margin-bottom:1.6mm">A cadeira vai até a porta</h3>${cadeira()}<p class="small" style="margin-top:1.4mm">Afaste um pouco a cada 1 ou 2 noites. Se ele estranhar, segure a posição por mais uma noite.</p></div>`,
  mamadas: () => `<div><h3 style="margin-bottom:2mm">Fome ou hábito? Como diferenciar</h3>${tabela(
    ['Sinal', 'Provável fome', 'Provável hábito'],
    [
      ['Duração', 'mamada longa e ativa', 'poucos minutos, sonolenta'],
      ['Horário', 'varia, longe da última', 'sempre igual, logo após dormir'],
      ['Depois', 'dorme satisfeito por horas', 'acorda de novo em 1 a 2 h'],
      ['Idade', 'menor de 6 meses', 'maior de 6 meses, com bom peso'],
    ],
    ['20%', '40%', '40%'],
  )}<p class="small" style="margin-top:1mm">Na dúvida, trate como fome e fale com o pediatra.</p></div>`,
  comparativo: () => `<div class="box b-salvia"><h3 style="margin-bottom:2mm">Noite 1 x Noite 7: preencha com os números do seu diário</h3>${tabela(
    ['', 'Noite 1', 'Noite 7'],
    [
      ['Tempo para adormecer', '', ''],
      ['Número de despertares', '', ''],
      ['Maior bloco de sono', '', ''],
      ['Como eu acordei (0 a 10)', '', ''],
    ],
    ['46%', '27%', '27%'],
  ).replace(/<td><\/td>/g, '<td style="height:6.6mm"></td>')}</div>`,
};

function paginasNoite(nt, n0) {
  const et = ETAPAS[nt.etapa];
  const cor = corEtapa[nt.etapa];
  const out = [];
  // Página A: abertura da noite
  out.push(`<section class="pg" style="background:#fff">
    <img src="${img(nt.foto)}" style="position:absolute;inset:0 0 auto 0;width:148mm;height:80mm;object-fit:cover;object-position:${nt.pos}"/>
    <div style="position:absolute;inset:0 0 auto 0;height:80mm;background:linear-gradient(180deg,rgba(38,43,73,.5),rgba(38,43,73,.05) 24%,rgba(38,43,73,.45) 55%,rgba(38,43,73,.95) 100%)"></div>
    <div style="position:absolute;left:12.5mm;right:12.5mm;top:9mm"><p style="font-family:Nunito;font-weight:900;font-size:6.4pt;letter-spacing:.2em;color:#fff;margin-bottom:1.4mm;text-shadow:0 .3mm 1mm rgba(0,0,0,.3)">AS 7 NOITES</p>${trilha(nt.n)}</div>
    <div style="position:absolute;left:12.5mm;right:12.5mm;top:57mm;color:#fff">
      <p style="font-family:Nunito;font-weight:900;font-size:7pt;letter-spacing:.22em;text-transform:uppercase;color:#fff;opacity:.85">Transição ${nt.etapa === 'preparar' ? 1 : nt.etapa === 'transferir' ? 2 : 3} · ${et.nome}</p>
      <p style="font-family:Nunito;font-weight:900;font-size:30pt;line-height:.95;margin-top:1mm;color:#fff;text-shadow:0 .4mm 2mm rgba(0,0,0,.35)">Noite ${nt.n}</p>
    </div>
    <div class="in" style="top:87mm;gap:3mm">
      <h1 style="font-size:17pt">${nt.titulo}</h1>
      <div style="display:flex;gap:2.6mm;align-items:stretch">
        <div class="box" style="flex:1;background:${bgEtapa[nt.etapa]};padding:2.8mm 3.2mm"><p class="eb" style="color:${cor === C.ambar ? C.ambarTx : cor}">Objetivo de hoje</p><p style="margin-top:.8mm;font-size:8.6pt;line-height:1.48">${md(nt.objetivo)}</p></div>
      </div>
      <p class="small" style="display:flex;gap:1.6mm;align-items:center"><span class="chip k-noite">Tempo</span>${nt.tempo}</p>
      <div><h3 style="margin-bottom:1.2mm">Por que funciona</h3><p>${md(nt.porque)}</p></div>
      <div style="margin-top:auto">${callout('ciencia', nt.ciencia)}</div>
    </div>
    <div class="pe"><span class="lua"><img src="${img('logo.png')}"/>Protocolo Berço em 7 Noites</span><span class="n">${n0}</span></div>
  </section>`);
  // Página B: passo a passo + checklist
  out.push(
    pagina(
      `<div style="display:flex;justify-content:space-between;align-items:center"><p class="eb" style="color:${cor === C.ambar ? C.ambarTx : cor}">Noite ${nt.n} · passo a passo</p><span class="chip" style="background:${bgEtapa[nt.etapa]};color:${cor === C.ambar ? C.ambarTx : cor}">${et.nome}</span></div>
      <h2 style="margin-top:-1.4mm">O que fazer hoje, na ordem</h2>
      ${passos(nt.passos)}
      <div class="box b-linha sombra" style="padding:2.8mm 3.4mm"><p class="eb" style="margin-bottom:1.6mm">Checklist da noite ${nt.n}</p><div class="ck2">${lista(nt.checklist, 'ck')}</div></div>
      <div style="margin-top:auto">${EXTRAS[nt.extra]()}</div>`,
      { n: n0 + 1 },
    ),
  );
  // Página C: perfis, choro, erros, sinal de avanço + extra
  out.push(
    pagina(
      `<p class="eb" style="color:${cor === C.ambar ? C.ambarTx : cor}">Noite ${nt.n} · ajuste para o seu filho</p>
      <h2 style="margin-top:-1.4mm">Adaptações por perfil</h2>
      ${perfis(nt.perfis)}
      <div class="row">
        <div class="box b-rosa" style="padding:2.8mm 3.2mm"><h3 style="font-size:8.8pt;margin-bottom:1mm;color:${C.rosaTx}">Se ele chorar</h3><p style="font-size:7.9pt;line-height:1.45">${md(nt.choro)}</p></div>
        <div class="box b-creme" style="padding:2.8mm 3.2mm"><h3 style="font-size:8.8pt;margin-bottom:1.2mm">Evite</h3><div style="font-size:7.8pt">${lista(nt.erros, 'no')}</div></div>
      </div>
      ${fotoFlex(nt.fotoC, '50% 45%', 18)}
      <div class="box b-noite" style="display:flex;gap:3mm;align-items:center;padding:3mm 3.6mm">
        <span style="flex-shrink:0;width:8mm;height:8mm;border-radius:50%;background:${C.salvia};display:grid;place-items:center;color:${C.noiteEsc};font-family:Nunito;font-weight:900;font-size:10pt">✓</span>
        <p style="font-size:8.4pt;line-height:1.45"><b style="font-family:Nunito;letter-spacing:.1em;text-transform:uppercase;font-size:6.8pt;display:block;color:${C.lav}">Sinal de avanço</b>${md(nt.avanco)}</p>
      </div>`,
      { n: n0 + 2 },
    ),
  );
  return out;
}

export function protocolo() {
  const P = [];
  let n = 1;
  const add = (h) => { P.push(h); n++; };
  const pg = (c, o = {}) => add(pagina(c, { n, ...o }));

  add(capa('capa-protocolo.jpg'));

  // ---------- BOAS-VINDAS ----------
  pg(`
    <img src="${img('bruna-destaque.jpg')}" class="foto" style="height:74mm;object-position:50% 22%"/>
    ${cabeca('Boas-vindas', 'Que bom ter você aqui. ==As suas noites vão mudar.==')}
    <p>Eu sou a <b>Bruna Monteiro</b>, mãe da Alice, do Theo e do Bento. A Alice só dormia no colo, por 14 meses. Eu passava as madrugadas sentada no sofá, com medo de me mexer, e chorava escondida no banho de tanto cansaço.</p>
    <p>Depois de estudar o sono infantil a fundo e de acompanhar centenas de famílias, entendi que o problema quase nunca é o bebê: <b>é a ordem em que as mudanças são feitas</b>. Este protocolo é exatamente essa ordem, noite por noite, <mark>sem deixar o seu filho chorando sozinho</mark> e sem exigir que você pare de amamentar.</p>
    <p class="assin" style="margin-top:1mm">Com carinho, Bruna</p>`);

  // ---------- COMECE HOJE ----------
  pg(`
    ${cabeca('Antes de tudo', 'Comece ainda hoje: o guia de 10 minutos', 'Você não precisa ler tudo antes de começar. Siga esta ordem.')}
    ${[
      ['1', 'Leia as Partes 1 e 2', '15 minutos. Você vai entender por que ele acorda e descobrir o **perfil de sono** dele.', C.lavBg, C.lavForte],
      ['2', 'Abra a Noite 1', 'Ela é de observação: nada muda no jeito de ele dormir. Você só anota e fixa o horário de acordar.', C.salviaBg, C.sereno],
      ['3', 'Imprima o Diário', 'O **Bônus 1** acompanha cada noite. Ver a melhora no papel é o que mantém você firme.', C.ambarCl, C.ambarTx],
      ['4', 'Siga uma noite por vez', 'Leia a noite do dia pela manhã e aplique à noite. Se precisar, **repita uma noite**: o método é seu.', C.rosa, C.rosaTx],
    ]
      .map(([k, t, d, bg, cor]) => `<div style="display:flex;gap:3mm;align-items:flex-start;background:${bg};border-radius:3.4mm;padding:3mm 3.4mm"><span style="flex-shrink:0;font-family:Nunito;font-weight:900;font-size:20pt;line-height:.9;color:${cor}">${k}</span><div><h3>${t}</h3><p style="margin-top:.6mm">${md(d)}</p></div></div>`)
      .join('')}
    ${callout('bruna', 'Combine o plano com quem divide a casa com você. **Consistência entre os adultos** é o que mais acelera o resultado: todos respondem do mesmo jeito.')}`);

  // ---------- SUMÁRIO ----------
  const marco = {};
  const sum = [
    ['Parte 1', 'Entenda o sono do seu filho', '{{P1}}'],
    ['Parte 2', 'Descubra o perfil de sono dele', '{{P2}}'],
    ['Parte 3', 'O Método das 3 Transições', '{{P3}}'],
    ['Parte 4', 'As 7 Noites, passo a passo', '{{P4}}'],
    ['Parte 5', 'Depois das 7 noites', '{{P5}}'],
    ['Parte 6', 'Cuidando de você', '{{P6}}'],
    ['', 'Perguntas frequentes e referências', '{{FAQ}}'],
  ];
  pg(`
    ${cabeca('Sumário', 'O que você vai encontrar')}
    <div style="display:flex;flex-direction:column;gap:2.2mm;margin-top:1mm">${sum
      .map(([p, t, pgn]) => `<div style="display:flex;align-items:baseline;gap:2.4mm;border-bottom:.3mm dashed ${C.noite}22;padding-bottom:2mm"><span class="chip k-lav" style="min-width:15mm;justify-content:center">${p || 'Final'}</span><span style="font-family:Nunito;font-weight:850;font-size:10.4pt;flex:1">${t}</span><span style="font-family:Nunito;font-weight:900;color:${C.lavForte}">${pgn}</span></div>`)
      .join('')}</div>
    <div class="box b-noite" style="margin-top:auto;position:relative;overflow:hidden">
      <p class="eb" style="color:${C.lav}">Os materiais que acompanham este protocolo</p>
      <div class="g3" style="margin-top:2.6mm">${[
        ['capa-diario.jpg', 'Bônus 1', 'Diário das 7 Noites'],
        ['capa-checklist.jpg', 'Bônus 2', 'Checklist do Quarto Perfeito'],
        ['capa-mapa.jpg', 'Bônus 3', 'Mapa do Sono por Idade'],
      ]
        .map(([f, k, t]) => `<div><img src="${img(f)}" style="width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:1.6mm;box-shadow:0 1mm 3mm rgba(0,0,0,.3)"/><p style="font-family:Nunito;font-weight:900;font-size:6.4pt;letter-spacing:.12em;color:${C.lav};margin-top:1.6mm">${k.toUpperCase()}</p><p style="font-size:7.4pt;line-height:1.3;color:#fff">${t}</p></div>`)
        .join('')}</div>
    </div>`);

  // ---------- O QUE ESPERAR ----------
  pg(`
    ${cabeca('Combinado honesto', 'O que esperar das próximas noites', 'Cada criança tem o seu ritmo, mas o caminho costuma ser parecido. Saber disso evita desistir justo antes da virada.')}
    ${[
      ['Noites 1 a 3', 'Preparar', 'Mudanças na rotina e no ambiente. O sono pode ficar igual, e isso é esperado: você está construindo a base.', C.lavBg, C.lavForte],
      ['Noites 4 e 5', 'Transferir', 'Ele começa a adormecer no berço. **É a fase com mais protesto**, e também a que mais traz resultado. Você fica por perto o tempo todo.', C.salviaBg, C.sereno],
      ['Noites 6 e 7', 'Consolidar', 'Menos tempo para adormecer e madrugadas mais curtas. Muitas mães percebem aqui a primeira noite realmente boa.', C.ambarCl, C.ambarTx],
      ['Semanas 2 a 4', 'Fixar', 'O novo jeito de dormir vira hábito. Uma noite ruim no meio é normal: responda igual e ela passa.', C.rosa, C.rosaTx],
    ]
      .map(([q, e, d, bg, cor]) => `<div style="display:flex;gap:3mm;border-radius:3.4mm;background:${bg};padding:3mm 3.4mm"><div style="flex-shrink:0;width:24mm"><p style="font-family:Nunito;font-weight:900;font-size:9pt;color:${cor}">${q}</p><span class="chip" style="background:#fff;color:${cor};margin-top:1mm">${e}</span></div><p style="font-size:8.3pt">${md(d)}</p></div>`)
      .join('')}
    ${callout('atencao', 'Este é um conteúdo educacional e **não substitui o pediatra**. Se o seu filho nasceu prematuro, tem alguma condição de saúde, refluxo com dor, ronco alto ou pausas na respiração, converse com o médico antes de começar.')}`);

  // ================= PARTE 1 =================
  marco.P1 = n;
  add(abertura(1, 'Entenda o sono do seu filho', 'Quando você entende **por que** ele acorda, as noites deixam de ser um mistério e cada passo do protocolo passa a fazer sentido.', ['Como funcionam os ciclos de sono', 'O relógio biológico e as janelas de sono', 'Quanto ele precisa dormir em cada idade', 'O Ciclo de Dependência do Sono', 'Sono seguro: o que nunca pode faltar'], 'b-sleeping-newborn-baby-face.jpg', '50% 40%'));

  pg(`
    ${cabeca('Parte 1 · Ciclos', 'Todo bebê acorda à noite. ==O problema é não conseguir voltar a dormir.==')}
    <p>O sono não é um bloco único. Ele acontece em <b>ciclos</b>, que alternam sono leve e sono profundo. No bebê, cada ciclo dura em média <b>de 40 a 60 minutos</b>; no adulto, cerca de 90. Entre um ciclo e outro existe um <b>microdespertar</b>: ele quase acorda, confere se está tudo igual e, se estiver, volta a dormir sem nem perceber.</p>
    <div class="box b-creme" style="padding:3mm 3mm 2mm">${hipnograma()}<p class="small" style="margin-top:1mm;display:flex;gap:1.4mm;align-items:center"><span style="width:2.4mm;height:2.4mm;border-radius:50%;background:${C.alerta};display:inline-block"></span>Microdespertares entre os ciclos: acontecem em toda criança, várias vezes por noite.</p></div>
    <p>Repare: esses despertares são <b>normais e saudáveis</b>. O que transforma a sua noite em uma maratona é o que acontece <b>depois</b> deles. Se, ao chegar no fim de um ciclo, ele percebe que algo mudou (o colo sumiu, o peito não está mais lá, você saiu do quarto), ele desperta de vez e chama você para recriar a condição em que adormeceu.</p>
    ${callout('ciencia', 'Uma revisão sistemática sobre o sono normal de bebês e crianças mostrou que despertares noturnos fazem parte do sono típico nos primeiros anos, com grande variação entre crianças (Galland e colaboradores, 2012).')}`);

  pg(`
    ${cabeca('Parte 1 · Relógio biológico', 'Duas forças decidem a hora certa de dormir')}
    <p>A primeira é a <b>pressão de sono</b>: quanto mais tempo acordado, maior a vontade de dormir. A segunda é o <b>relógio biológico</b> (ritmo circadiano), que ao longo do dia manda sinais de alerta e, à noite, libera <b>melatonina</b>, o hormônio que prepara o corpo para o sono.</p>
    ${duasForcas()}
    <p>Quando ele vai para o berço <b>no momento em que as duas forças se encontram</b>, adormece rápido e com menos choro. Se for cedo demais, ainda não tem sono. Se passar do ponto, o corpo libera hormônios de alerta e ele fica agitado, chora mais e, paradoxalmente, acorda mais vezes.</p>
    <div class="g2">
      <div class="box b-lav"><h3 style="margin-bottom:1.2mm">O que acerta o relógio</h3>${lista(['Horário de acordar fixo', 'Luz natural pela manhã', 'Refeições e sonecas regulares', 'Escuro e calma à noite'])}</div>
      <div class="box b-rosa"><h3 style="margin-bottom:1.2mm">O que desregula</h3>${lista(['Telas e luz forte à noite', 'Acordar cada dia num horário', 'Sonecas muito tarde', 'Passar da janela de sono'], 'no')}</div>
    </div>
    ${callout('ciencia', 'O ritmo circadiano do bebê se organiza nos primeiros meses de vida e responde à luz e à regularidade (Rivkees, 2003). Em crianças pequenas, a luz da noite reduz muito a melatonina (Hartstein e colaboradores, 2022). Por isso, a Sociedade Brasileira de Pediatria desaconselha telas antes dos 2 anos.')}`);

  pg(`
    ${cabeca('Parte 1 · Quanto dormir', 'Quanto sono o seu filho precisa', 'Horas totais em 24 horas, somando a noite e as sonecas, segundo as recomendações internacionais.')}
    ${tabela(
      ['Idade', 'Total em 24 h', 'Noite (aprox.)', 'Sonecas'],
      [
        ['0 a 3 meses', '14 a 17 h', 'em blocos de 2 a 4 h', 'várias, sem padrão'],
        ['4 a 11 meses', '12 a 16 h', '10 a 12 h', '2 a 4'],
        ['1 a 2 anos', '11 a 14 h', '10 a 12 h', '1 a 2'],
        ['3 a 5 anos', '10 a 13 h', '10 a 11 h', '0 a 1'],
      ],
      ['24%', '24%', '28%', '24%'],
    )}
    <p class="small">Fontes: Academia Americana de Medicina do Sono (Paruthi e colaboradores, 2016) e National Sleep Foundation (Hirshkowitz e colaboradores, 2015). Para 0 a 3 meses, referência da National Sleep Foundation.</p>
    <img src="${img('b-newborn-sleeping.jpg')}" class="foto" style="height:46mm;object-position:50% 45%"/>
    <h3>E dormir "a noite toda", o que significa?</h3>
    <p>Nos estudos, "dormir a noite toda" costuma significar <b>um bloco de 6 a 8 horas</b> sem precisar dos pais, e não 12 horas sem nenhum microdespertar. A maioria dos bebês consegue consolidar blocos longos ao longo do primeiro ano, especialmente a partir do segundo semestre, mas cada criança tem o seu tempo (Henderson e colaboradores, 2010). O objetivo deste protocolo é que ele <b>volte a dormir sozinho</b> nos despertares normais.</p>`);

  pg(`
    ${cabeca('Parte 1 · O mecanismo', 'O Ciclo de Dependência do Sono')}
    <p>Quando um bebê se acostuma a <b>sempre</b> adormecer com uma ajuda específica (colo, embalo, peito, mamadeira, a mão da mãe), essa ajuda vira parte do "pacote do sono": é a chamada <b>associação de sono</b>. Não é defeito nem erro seu, é aprendizagem. Só que, a cada microdespertar, ele precisa do pacote completo de novo.</p>
    <div class="box b-creme" style="padding:1mm 8mm">${cicloDependencia([['Adormece com', 'uma ajuda'], ['Você o coloca', 'no berço'], ['Microdespertar', 'entre ciclos'], ['Estranha e', 'chama você'], ['Você repete', 'tudo de novo']])}</div>
    <p>Mudar o horário, colocar música ou testar uma dica nova a cada noite não quebra esse ciclo, porque não mexe no ponto central: <b>como ele adormece</b>. O que quebra é ajudá-lo, aos poucos, a <mark>adormecer no próprio berço</mark>, para que ao despertar ele encontre exatamente o mesmo cenário.</p>
    ${callout('bruna', 'Isso não quer dizer acabar com o colo ou com a amamentação. O colo continua, a mamada continua, o carinho continua. **Eles só deixam de ser a única forma de dormir.**')}`);

  marco.SEGURO = n;
  pg(`
    ${cabeca('Parte 1 · Sono seguro', 'As regras que nunca mudam', 'Antes de qualquer mudança de rotina, confira estes pontos. Eles valem para todas as noites, sonecas e idades.')}
    <div class="g2">
      <div class="box b-salvia"><h3 style="margin-bottom:1.4mm">Sempre</h3>${lista([
        'De **barriga para cima**, no sono da noite e nas sonecas',
        '**Colchão firme e plano**, com lençol de elástico',
        '**Berço vazio**: sem travesseiro, protetor, pelúcia ou manta solta',
        'Berço no **quarto dos pais**, de preferência nos primeiros 6 meses',
        'Ambiente **fresco**, sem excesso de roupa',
        '**Amamentação** e chupeta para dormir (se ele usar) são fatores de proteção',
      ])}</div>
      <div class="box b-rosa"><h3 style="margin-bottom:1.4mm">Nunca</h3>${lista([
        'Dormir com o bebê em **sofá ou poltrona**',
        'Cama compartilhada com **prematuros, menores de 4 meses**, ou se alguém fuma, bebeu ou usou medicação que dá sono',
        '**Posicionadores**, travesseiros antirrefluxo ou colchão inclinado',
        'Deixar dormir em **cadeirinha, carrinho ou sling** por longos períodos',
        '**Cueiro** depois que ele começa a tentar rolar',
      ], 'no')}</div>
    </div>
    ${callout('seguro', 'Recomendações da Academia Americana de Pediatria (Moon e colaboradores, 2022) e da Sociedade Brasileira de Pediatria sobre sono seguro.', 'Fonte')}
    ${callout('atencao', '**Procure o pediatra** se ele ronca alto com frequência, faz pausas na respiração, tem refluxo com dor ou vômitos frequentes, não ganha peso, chora de forma inconsolável de repente ou perde habilidades que já tinha.', 'Quando procurar o médico')}`);

  // ================= PARTE 2 =================
  marco.P2 = n;
  add(abertura(2, 'Descubra o perfil de sono dele', 'Cada criança chega ao Ciclo de Dependência por um caminho. Conhecer o perfil dele mostra **onde dar mais atenção** em cada noite.', ['Teste rápido de 2 minutos', 'Os 4 perfis de sono', 'A trilha de cada perfil dentro do protocolo'], 'b-baby-rests-on-mothers-shoulder.jpg', '50% 40%'));

  pg(`
    ${cabeca('Parte 2 · Teste', 'Qual é o perfil do seu filho?', 'Marque a frase que mais descreve as suas noites hoje. Se ficar em dúvida entre duas, escolha a que acontece **na hora de adormecer**.')}
    ${[
      ['colo', 'Ele só adormece no colo ou sendo embalado, e acorda quando é colocado no berço.'],
      ['mama', 'Ele só adormece mamando (peito ou mamadeira) e pede para mamar a cada despertar.'],
      ['presenca', 'Ele adormece no berço ou na cama, mas só se eu ficar ao lado ou dentro do quarto.'],
      ['fragmentado', 'Ele até adormece com pouca ajuda, mas acorda muitas vezes e cada noite é diferente.'],
    ]
      .map(([k, t], i) => `<div class="perf p-${k}" style="display:flex;gap:3mm;align-items:center;padding:3.2mm 3.4mm"><span style="flex-shrink:0;width:5mm;height:5mm;border-radius:1.4mm;border:.4mm solid currentColor;background:#fff"></span><div><p class="pt" style="margin-bottom:.4mm"><i></i>${['Dependente de colo', 'Associado à mamada', 'Dependente de presença', 'Sono fragmentado'][i]}</p><p style="font-size:8.4pt">${t}</p></div></div>`)
      .join('')}
    ${callout('dica', 'Muitas crianças têm um pouco de cada perfil. Siga o **perfil principal** e leia também as dicas do segundo, nas páginas de cada noite.')}
    <img src="${img('b-mom-and-newborn-hands.jpg')}" class="foto" style="flex:1;min-height:30mm;object-position:50% 50%"/>`);

  const perfilPg = (k, titulo, foto, pos, reconhecer, porTras, foco, atencao, trilhaP) =>
    pg(`
      <div style="position:relative;margin:-13mm -12.5mm 0;height:66mm">
        <img src="${img(foto)}" style="width:100%;height:100%;object-fit:cover;object-position:${pos}"/>
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(38,43,73,0) 35%,rgba(38,43,73,.86))"></div>
        <div style="position:absolute;left:12.5mm;right:12.5mm;bottom:5mm;color:#fff"><p class="eb" style="color:${C.lav}">Perfil de sono</p><h1 style="color:#fff;font-size:19pt;margin-top:1mm">${titulo}</h1></div>
      </div>
      <div class="perf p-${k}" style="padding:3mm 3.4mm;font-size:8.4pt"><p class="pt"><i></i>Foco da trilha</p>${md(foco)}</div>
      <div class="row">
        <div><h3 style="margin-bottom:1.2mm">Como reconhecer</h3><div style="font-size:8.2pt">${lista(reconhecer, 'pt')}</div></div>
        <div><h3 style="margin-bottom:1.2mm">O que está por trás</h3><p style="font-size:8.2pt">${md(porTras)}</p></div>
      </div>
      <div class="g3">${trilhaP
        .map((t, i) => `<div style="border-radius:3mm;padding:2.4mm 2.6mm;background:${[C.lavBg, C.salviaBg, C.ambarCl][i]}"><p style="font-family:Nunito;font-weight:900;font-size:6.6pt;letter-spacing:.12em;text-transform:uppercase;color:${[C.lavForte, C.sereno, C.ambarTx][i]}">${['Preparar', 'Transferir', 'Consolidar'][i]}</p><p style="font-size:7.5pt;line-height:1.38;margin-top:.6mm">${md(t)}</p></div>`)
        .join('')}</div>
      ${callout('bruna', atencao, 'Onde dar mais atenção')}`);

  perfilPg('colo', 'Sono Dependente de Colo', 'b-baby-rests-on-mothers-shoulder.jpg', '60% 40%',
    ['Só adormece no colo, sendo embalado ou andando', 'Acorda no segundo em que encosta no colchão', 'As sonecas também só acontecem no colo', 'Você passa horas da noite sentada, com medo de se mexer'],
    'O movimento e o contato do seu corpo viraram o sinal de sono. Quando ele é transferido para o berço já dormindo, perde essa condição no primeiro microdespertar. A boa notícia: o colo pode continuar no ritual, **só não no adormecer**.',
    'Transição gradual do colo para o berço: colo **parado** antes do berço e conforto com a mão no lugar do embalo.',
    'Nas Noites 3 e 4. O passo mais importante é **parar o balanço** e colocá-lo no berço ainda acordado. Espere protesto: é nesse perfil que a Noite 4 costuma ser a mais trabalhosa, e a que mais muda tudo.', ['Colo **parado** no fim do ritual, sem balanço.', 'Berço sonolento, mão no peito no lugar do embalo.', 'Madrugadas resolvidas **dentro do berço**.']);

  perfilPg('mama', 'Sono Associado à Alimentação', 'b-woman-nurses-baby.jpg', '50% 40%',
    ['Só adormece mamando no peito ou na mamadeira', 'Acorda várias vezes e só volta a dormir mamando', 'Mamadas da noite curtas e sonolentas', 'Você sente que é a "chupeta humana" da casa'],
    'Sugar acalma de verdade: é reconfortante, quente e aconchegante. Por isso a mamada virou o principal sinal de sono. Muitas mamadas da madrugada deixam de ser fome e passam a ser **a forma que ele conhece de voltar a dormir**.',
    'Mudar a **ordem** do ritual para separar a mamada do adormecer, **sem desmamar** e preservando as mamadas necessárias para a idade.',
    'Na Noite 3 (mamada no começo do ritual, com luz) e na Noite 6 (fome ou hábito). **Nunca corte mamadas de uma vez**: reduza aos poucos e com o aval do pediatra.', ['Mamada **no começo** do ritual, com luz acesa.', '"Desligar suave" do peito antes do berço.', 'Separar fome de hábito, **com o pediatra**.']);

  perfilPg('presenca', 'Sono Dependente de Presença', 'b-mom-and-toddler-on-bed.jpg', '40% 45%',
    ['Adormece no berço ou na cama, mas só com você ao lado', 'Acorda quando você sai do quarto', 'Procura você com a mão ou chama a cada despertar', 'Muito comum depois dos 8 meses e em crianças maiores'],
    'Por volta dos 8 a 10 meses surge a **ansiedade de separação**: ele entende que você existe mesmo quando não está vendo e quer garantir que você está por perto. A sua presença virou a condição para se sentir seguro e dormir.',
    'Autonomia gradual **sem abandono**: você continua no quarto, mas cada vez mais longe e mais silenciosa, até sair antes de ele dormir.',
    'Nas Noites 4 e 5, com a cadeira. A chave é **avançar devagar**: meio metro por vez. Pressa nesse perfil aumenta a insegurança e o choro.', ['Cadeira ao lado do berço já no ritual.', 'Cadeira se afastando **meio metro por vez**.', 'Sair do quarto antes de ele dormir.']);

  perfilPg('fragmentado', 'Sono Fragmentado', 'b-baby-lays-on-white-duvet-looking-at-the-camera.jpg', '55% 50%',
    ['Adormece com relativa facilidade, mas acorda muitas vezes', 'Cada noite é de um jeito, sem padrão', 'Sonecas curtas ou irregulares durante o dia', 'Às vezes acorda muito cedo e não volta a dormir'],
    'Geralmente é uma soma de fatores: horários que mudam todo dia, sonecas desreguladas, ambiente com luz ou barulho e pequenas ajudas a cada despertar. Isoladamente nenhum parece grave, mas juntos **impedem que ele emende os ciclos**.',
    'Organizar **horários, sonecas e ambiente**, e responder aos despertares sempre do mesmo jeito.',
    'Nas Noites 1, 2 e 6. O diário é o seu maior aliado: ele mostra os horários dos despertares e o que muda quando você ajusta a rotina.', ['Horários fixos e quarto sem luz e ruído.', 'Escada do conforto **em cada despertar**.', 'Pausa de 1 a 2 min e ajuste das sonecas.']);

  // ================= PARTE 3 =================
  marco.P3 = n;
  add(abertura(3, 'O Método das 3 Transições', 'Em vez de uma mudança brusca, três etapas curtas, cada uma preparando a próxima. **É a ordem que faz funcionar.**', ['Preparar, Transferir e Consolidar', 'Os 7 princípios do método', 'A escada do conforto', 'Adaptações por idade'], 'bruna-notebook.jpg', '55% 40%'));

  pg(`
    ${cabeca('Parte 3 · O método', 'Três transições, sete noites')}
    ${Object.values(ETAPAS)
      .map((e, i) => {
        const cor = [C.lavForte, C.sereno, C.ambarTx][i];
        const bg = [C.lavBg, C.salviaBg, C.ambarCl][i];
        const itens = [
          ['Observar e fixar o relógio', 'Preparar o quarto e o berço', 'Criar a sequência do sono'],
          ['Adormecer no berço, ainda acordado', 'Reduzir sua ajuda aos poucos'],
          ['Organizar as madrugadas', 'Consolidar e planejar'],
        ][i];
        return `<div style="display:flex;gap:3.4mm;background:${bg};border-radius:3.6mm;padding:3.2mm 3.6mm"><span style="flex-shrink:0;display:grid;place-items:center;width:11mm;height:11mm;border-radius:3mm;background:#fff;color:${cor};font-family:Nunito;font-weight:900;font-size:16pt">${i + 1}</span><div style="flex:1"><p style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-family:Nunito;font-weight:900;font-size:12pt;color:${C.noite}">${e.nome}</span><span class="chip" style="background:#fff;color:${cor}">${e.noites}</span></p><p style="margin-top:.4mm">${e.desc}</p><div style="margin-top:1.4mm;font-size:8pt">${lista(itens, 'pt')}</div></div></div>`;
      })
      .join('')}
    ${callout('ciencia', 'Intervenções graduais, com rotina consistente e presença dos pais, estão entre as abordagens com melhor evidência para dificuldades de sono na primeira infância, com benefícios também para o humor das mães (Mindell e colaboradores, 2006; Hiscock e Wake, 2002).')}`);

  pg(`
    ${cabeca('Parte 3 · Princípios', 'Os 7 princípios que valem em todas as noites')}
    ${[
      ['Consistência vence intensidade', 'Fazer igual todas as noites importa mais do que fazer perfeito em uma.'],
      ['Uma mudança por vez', 'Cada noite muda **uma coisa**. É assim que ele entende o que está acontecendo.'],
      ['Você nunca some', 'Ele pode protestar, mas **nunca chora desamparado**. Você acolhe e recomeça.'],
      ['A ordem importa', 'Preparar antes de transferir, transferir antes de consolidar.'],
      ['Observe antes de agir', 'Uma pausa de 1 a 2 minutos nos despertares evita acordá-lo de vez.'],
      ['Segurança em primeiro lugar', 'Sono seguro e orientação do pediatra estão acima de qualquer passo.'],
      ['Você também importa', 'Uma mãe descansada aplica melhor. Peça ajuda e reveze.'],
    ]
      .map(([t, d], i) => `<div style="display:flex;gap:3mm;align-items:flex-start;padding-bottom:2.2mm;border-bottom:.3mm solid ${C.cremeEsc}"><span style="flex-shrink:0;font-family:Nunito;font-weight:900;font-size:15pt;line-height:1;color:${C.lav};width:8mm">${i + 1}</span><div><h3>${t}</h3><p style="margin-top:.3mm;font-size:8.3pt">${md(d)}</p></div></div>`)
      .join('')}
    ${fotoFlex('b-glowing-night-full-moon.jpg', '50% 50%', 20)}`);

  pg(`
    ${cabeca('Parte 3 · Ferramentas', 'Sonolento, mas acordado', 'É o ponto exato em que colocamos o bebê no berço. Aprender a reconhecê-lo é metade do método.')}
    <div class="g2">
      <div class="box b-salvia"><h3 style="margin-bottom:1.2mm">Sinais de que é a hora</h3>${lista(['Olhar parado, piscar lento', 'Bocejos e esfregar os olhos', 'Corpo mais mole e pesado', 'Menos interesse em brincar'])}</div>
      <div class="box b-rosa"><h3 style="margin-bottom:1.2mm">Sinais de que passou</h3>${lista(['Agitação e choro fácil', 'Costas arqueadas, irritação', '"Segundo fôlego": fica elétrico', 'Já está de olhos fechados'], 'no')}</div>
    </div>
    <div class="box b-creme"><h3 style="margin-bottom:1.6mm">A escada do conforto</h3>${escada()}<p class="small" style="margin-top:1.2mm">É a forma de acolher no berço que você vai usar da Noite 4 em diante, no começo da noite e em cada despertar.</p></div>
    ${callout('bruna', 'No começo, "sonolento" vai parecer "quase dormindo". Tudo bem. A cada noite, coloque-o no berço **um pouquinho mais acordado**.')}`);

  pg(`
    ${cabeca('Parte 3 · Por idade', 'Como adaptar para a idade dele')}
    ${[
      ['0 a 5 meses', C.lavBg, C.lavForte, 'Foco em **fundamentos**: sono seguro, diferença entre dia e noite, ritual curto e oportunidades de adormecer no berço sem pressão. Mamadas noturnas são necessárias: **não reduza**. Use as Noites 1 a 4 com calma; Noites 5 e 6 só com o aval do pediatra.'],
      ['6 a 12 meses', C.salviaBg, C.sereno, 'A fase ideal para o protocolo completo. A partir dos 8 meses, a ansiedade de separação pede **mais presença no início**: avance a cadeira devagar.'],
      ['1 a 2 anos', C.ambarCl, C.ambarTx, 'Ele entende mais do que fala: **explique o plano** com frases simples e use um bichinho de dormir (a partir de 12 meses). Testes de limite são comuns: mantenha a calma e a mesma resposta.'],
      ['2 anos ou mais', C.rosa, C.rosaTx, 'Use um **quadro de rotina** com desenhos dos passos e um "relógio do acordar" (luz que muda de cor). Combine as regras de dia, nunca na hora de dormir. Se dorme em cama, a "volta silenciosa" para a cama substitui a escada do conforto.'],
    ]
      .map(([t, bg, cor, d]) => `<div style="border-radius:3.4mm;background:${bg};padding:3mm 3.4mm"><p style="font-family:Nunito;font-weight:900;font-size:10pt;color:${cor}">${t}</p><p style="margin-top:.6mm;font-size:8.2pt">${md(d)}</p></div>`)
      .join('')}
    <img src="${img('b-happy-little-boy-sitting-on-bed.jpg')}" class="foto" style="flex:1;min-height:24mm;object-position:50% 35%"/>`);

  // ================= PARTE 4 =================
  marco.P4 = n;
  add(abertura(4, 'As 7 Noites, passo a passo', 'Uma noite por vez. Leia pela manhã, aplique à noite e anote no diário. **Se precisar, repita uma noite**: o ritmo é do seu filho.', ['Noites 1 a 3 · Preparar', 'Noites 4 e 5 · Transferir', 'Noites 6 e 7 · Consolidar'], 'berco.jpg', '50% 50%'));

  for (const nt of NOITES) for (const h of paginasNoite(nt, n)) add(h);

  // ================= PARTE 5 =================
  marco.P5 = n;
  add(abertura(5, 'Depois das 7 noites', 'Agora é fixar o hábito e saber o que fazer quando a vida acontece: dentes, viagens, doenças, saltos de desenvolvimento.', ['Plano dos próximos 21 dias', 'Sonecas no berço', 'Regressões e fases difíceis', 'Viagens, doenças e mudanças', 'Da cama dos pais para o berço'], 'descanso.jpg', '50% 45%'));

  pg(`
    ${cabeca('Parte 5 · Manutenção', 'O plano dos próximos 21 dias')}
    ${tabela(
      ['Semana', 'Foco', 'Meta'],
      [
        ['Semana 2', 'Mesma rotina, mesmos horários. Cadeira chegando à porta.', 'Sair do quarto antes de ele dormir, ao menos 3 noites'],
        ['Semana 3', 'Levar o método para todas as sonecas. Revisar mamadas noturnas com o pediatra.', 'Sonecas no berço; madrugadas com no máximo 1 despertar'],
        ['Semana 4', 'Flexibilidade com segurança: um passeio, uma visita, sem abandonar o ritual.', 'Retomar o padrão em até 2 noites depois de qualquer exceção'],
      ],
      ['18%', '48%', '34%'],
    )}
    <div class="box b-lav"><h3 style="margin-bottom:1.4mm">A regra das 3 noites</h3><p>Sempre que algo sair do lugar (doença, viagem, dente), volte para a <b>Noite 4</b> e siga por 3 noites. Como ele já conhece o caminho, a retomada é muito mais rápida que a primeira vez.</p></div>
    ${callout('dica', 'Mantenha o **diário por mais 7 dias**. Quando a semana estiver estável, anote só as noites diferentes do normal.')}
    <img src="${img('b-sleeping-infant.jpg')}" class="foto" style="flex:1;min-height:28mm;object-position:50% 50%"/>`);

  pg(`
    ${cabeca('Parte 5 · Sonecas', 'Sonecas mais longas e no berço')}
    <p>As sonecas são treino para a noite, e a noite é treino para as sonecas. Quando ele dorme bem de dia, chega à noite <b>cansado na medida certa</b>, e não exausto.</p>
    ${passos([
      'Comece pela **primeira soneca do dia**: é a mais fácil, porque a pressão de sono e o relógio ajudam.',
      'Faça um **mini-ritual de 5 minutos**: fralda, cortina fechada, frase da noite, berço.',
      'Use a mesma **escada do conforto**. Dê até 20 minutos de tentativa; se não dormir, levante, brinque e tente de novo em 30 minutos.',
      'Soneca de 30 minutos? Ao primeiro resmungo, **espere 5 a 10 minutos** antes de entrar: muitos bebês emendam o próximo ciclo.',
      'Proteja a **última soneca**: ela deve terminar entre 2 e 4 horas antes da hora de dormir, conforme a idade.',
    ])}
    ${callout('bruna', 'Sonecas costumam levar **mais tempo** para melhorar que a noite. Tudo bem fazer uma soneca no carrinho ou no colo de vez em quando: o importante é que a maioria aconteça no berço.')}
    ${fotoFlex('b-sleeping-newborn-baby-face.jpg', '50% 55%', 20)}`);

  pg(`
    ${cabeca('Parte 5 · Fases difíceis', 'Regressões, dentes e doenças')}
    ${tabela(
      ['Situação', 'O que acontece', 'O que fazer'],
      [
        ['Por volta dos 4 meses', 'O sono amadurece e passa a ter ciclos como o do adulto. Mais despertares.', 'Ótima fase para começar as Noites 1 a 3. Paciência e rotina.'],
        ['8 a 10 meses', 'Ansiedade de separação, engatinhar, ficar em pé no berço.', 'Mais presença no início; treine sentar e deitar durante o dia.'],
        ['18 meses e 2 anos', 'Independência, testes de limite, medos noturnos.', 'Regras combinadas de dia, ritual previsível, firmeza com carinho.'],
        ['Dentes', 'Desconforto por alguns dias, não semanas.', 'Converse com o pediatra sobre alívio da dor; mantenha a rotina.'],
        ['Doença', 'Ele precisa de mais colo e cuidado.', 'Acolha sem culpa. Quando melhorar, aplique a regra das 3 noites.'],
      ],
      ['22%', '39%', '39%'],
    )}
    <div class="box b-lav"><h3 style="margin-bottom:1.2mm">Regressão ou hábito voltando?</h3>${lista(['**Regressão**: vem junto com um salto (rolar, engatinhar, andar, falar) e melhora em 1 a 3 semanas se a rotina se mantém.', '**Hábito voltando**: começa depois de uma exceção (viagem, doença) e se instala se a ajuda extra continua. Aplique a regra das 3 noites.'], 'pt')}</div>
    ${callout('atencao', 'Febre, dificuldade para respirar, choro diferente do habitual ou sonolência excessiva: **procure atendimento médico**. Nessas horas, o sono fica em segundo plano.')}`);

  pg(`
    ${cabeca('Parte 5 · Mudanças', 'Viagens, visitas, creche e irmãos')}
    <div class="g2">
      ${[
        ['Viagens', 'Leve o lençol e o bichinho de dormir, mantenha o ritual na mesma ordem e escureça o quarto como puder. Fuso diferente: ajuste os horários em 30 minutos por dia.'],
        ['Visitas e festas', 'Uma noite fora da rotina não desfaz o hábito. No dia seguinte, volte ao normal sem compensar com mais colo.'],
        ['Volta ao trabalho ou creche', 'Combine com a escola os horários das sonecas e comece a rotina nova uma semana antes. Reforce o ritual da noite: é o reencontro de vocês.'],
        ['Chegada de um irmão', 'Faça as mudanças grandes **pelo menos 6 semanas antes** do nascimento, ou espere a casa se reorganizar depois.'],
      ]
        .map(([t, d], i) => `<div class="box ${['b-lav', 'b-salvia', 'b-ambar', 'b-rosa'][i]}"><h3 style="margin-bottom:1mm">${t}</h3><p style="font-size:8.1pt">${md(d)}</p></div>`)
        .join('')}
    </div>
    <img src="${img('bruna-familia.jpg')}" class="foto" style="flex:1;min-height:34mm;object-position:50% 40%"/>`);

  pg(`
    ${cabeca('Parte 5 · Cama compartilhada', 'Da cama dos pais para o berço ou o quarto dele')}
    <p>Muitas famílias chegam até aqui dormindo juntas, por escolha ou por cansaço. A mudança funciona melhor em etapas:</p>
    ${passos([
      '**Berço encostado na cama dos pais** (com a lateral no lugar): ele dorme no espaço dele, mas sente vocês por perto.',
      'Siga o protocolo normalmente com o berço nessa posição.',
      'Depois de uma semana estável, **afaste o berço** aos poucos dentro do quarto.',
      'Para o quarto próprio (o mais recomendado é a partir dos 6 meses): faça o ritual no quarto novo por alguns dias antes da primeira noite lá.',
      'Na primeira semana no quarto novo, use a **cadeira** da Noite 5 como ponte.',
    ])}
    <div class="box b-creme"><h3 style="margin-bottom:1.2mm">E se vocês preferem continuar na mesma cama?</h3><p style="font-size:8.2pt">É uma escolha da família. Mesmo assim, dá para aplicar o coração do método: ritual na mesma ordem, mamada longe do adormecer e a escada do conforto. Ele aprende a dormir com menos ajuda, e todos acordam menos.</p></div>
    ${callout('seguro', 'Se a sua família compartilha a cama, siga as regras de segurança da página {{SEGURO}} e **nunca** durma com o bebê no sofá ou na poltrona: é a situação de maior risco.')}
    ${fotoFlex('b-woman-sleeping-with-a-mask-covering-her-eyes.jpg', '50% 50%', 20)}`);

  // ================= PARTE 6 =================
  marco.P6 = n;
  pg(`
    <img src="${img('b-a-hot-cup-of-tea-in-bed.jpg')}" class="foto" style="height:34mm;object-position:50% 72%"/>
    ${cabeca('Parte 6 · Cuidando de você', 'Uma mãe descansada aplica melhor')}
    <p>Privação de sono não é "normal de mãe". Ela afeta a paciência, a memória, o humor e a saúde. Estudos mostram que, quando o sono do bebê melhora, <b>o humor das mães melhora junto</b> (Hiscock e Wake, 2002; Mindell e colaboradores, 2009).</p>
    <div class="g2">
      <div class="box b-lav"><h3 style="margin-bottom:1.2mm">Nestas 7 noites</h3>${lista(['Durma assim que ele dormir, pelo menos 2 noites', 'Reveze as madrugadas com o parceiro', 'Aceite ajuda com a casa e as refeições', 'Deixe o celular fora do quarto'])}</div>
      <div class="box b-salvia"><h3 style="margin-bottom:1.2mm">Frases para as noites difíceis</h3>${lista(['"Ele está protestando, não sofrendo: eu estou aqui."', '"Uma noite por vez."', '"Recuar um passo também é avançar."'], 'pt')}</div>
    </div>
    <div><h3 style="margin-bottom:1.6mm">Exemplo de divisão de turnos</h3>${tabela(['Turno', 'Quem atende', 'Quem dorme'], [['20h à 1h', 'Parceiro (ou rede de apoio)', 'Você, com tampão de ouvido'], ['1h às 6h', 'Você', 'Parceiro']], ['24%', '38%', '38%'])}</div>
    ${callout('atencao', 'Tristeza que dura mais de 2 semanas, perda de interesse por tudo, culpa intensa ou pensamentos de se machucar ou machucar o bebê podem ser sinais de **depressão pós-parto**. Procure um médico. Para conversar agora, o **CVV atende 24 horas pelo 188**, gratuito. Em emergência, ligue **192**.', 'Peça ajuda')}`);

  // ---------- FAQ ----------
  const faq = [
    ['Ele vai chorar?', 'Pode haver protesto, principalmente nas Noites 4 e 5. A diferença é que **você está sempre ali**: acolhe, acalma e recomeça. Ele nunca chora desamparado.'],
    ['Preciso parar de amamentar?', 'Não. A mamada continua no ritual e as mamadas noturnas necessárias para a idade são mantidas. Só a **associação** entre mamar e adormecer é trabalhada.'],
    ['E se não funcionar em 7 noites?', 'Algumas crianças precisam repetir uma noite ou duas. Volte um passo, mantenha 2 a 3 noites e avance de novo. O que mais atrasa é **desistir no meio**.'],
    ['Posso começar se ele está doente?', 'Não. Espere ele melhorar completamente. O mesmo vale para vacinas com reação e semanas de grandes mudanças.'],
    ['Meu parceiro faz diferente. E agora?', 'Leiam juntos a Parte 3 e combinem a escada do conforto. **Respostas iguais** são mais importantes do que quem responde.'],
    ['Ele acorda às 5h e quer começar o dia.', 'Trate como noite até o horário de acordar. Revise luz que entra cedo, horário de dormir (cedo ou tarde demais) e a duração das sonecas.'],
    ['Ele fica em pé no berço e não deita.', 'Treine durante o dia: brinque de sentar e deitar no berço. À noite, deite-o uma vez com a frase da noite e evite virar brincadeira.'],
    ['Posso usar chupeta?', 'Sim. Ela é inclusive associada a menor risco de morte súbita. Se ele acorda porque ela caiu, ensine a pegar sozinho deixando 2 ou 3 no berço (a partir de 8 meses).'],
    ['Gêmeos: dá para aplicar?', 'Sim. Sincronize os horários (acordar e dormir juntos), use ruído branco para um não acordar o outro e, nas Noites 4 e 5, comece pelo mais tranquilo se dividirem o quarto.'],
    ['Ruído branco a noite toda não vicia?', 'Ele é um som de fundo, não uma ajuda para adormecer como o colo. Use longe do berço e baixo. Para retirar depois, diminua o volume aos poucos ao longo de uma semana.'],
    ['E se ele vomitar de tanto chorar?', 'Alguns bebês têm o reflexo mais forte. Limpe com calma e pouca luz e retome a escada do conforto. Se acontecer com frequência, **fique mais perto e avance mais devagar**; com outros sintomas, procure o pediatra.'],
    ['Ele dorme bem na creche e mal em casa.', 'É um ótimo sinal: **ele sabe dormir**. Na escola a rotina é previsível e não há a associação com você. Copie em casa os horários e a sequência da creche.'],
  ];
  marco.FAQ = n;
  pg(`${cabeca('Dúvidas', 'Perguntas frequentes')}${faq
    .slice(0, 6)
    .map(([q, a]) => `<div class="box b-linha" style="padding:2.5mm 3.2mm"><h3 style="font-size:9.4pt">${q}</h3><p style="margin-top:.6mm;font-size:8.1pt">${md(a)}</p></div>`)
    .join('')}`);
  pg(`${faq
    .slice(6)
    .map(([q, a]) => `<div class="box b-linha" style="padding:2.5mm 3.2mm"><h3 style="font-size:9.4pt">${q}</h3><p style="margin-top:.6mm;font-size:8.1pt">${md(a)}</p></div>`)
    .join('')}
    ${callout('bruna', 'Sua dúvida não está aqui? Responda o e-mail de acesso: ele chega direto na nossa equipe.', 'Ainda com dúvida?')}`);

  // ---------- REFERÊNCIAS ----------
  pg(`
    ${cabeca('Base científica', 'Referências')}
    <p class="small">Este protocolo foi construído a partir de estudos e recomendações de sociedades médicas sobre sono infantil e sono seguro. As principais referências:</p>
    <ol style="padding-left:4mm;display:flex;flex-direction:column;gap:1.3mm;font-size:6.9pt;line-height:1.38;color:${C.noite}d0">
      ${[
        'Galland BC, Taylor BJ, Elder DE, Herbison P. Normal sleep patterns in infants and children: a systematic review of observational studies. <i>Sleep Med Rev</i>. 2012;16(3):213-222.',
        'Gradisar M, Jackson K, Spurrier NJ, et al. Behavioral interventions for infant sleep problems: a randomized controlled trial. <i>Pediatrics</i>. 2016;137(6):e20151486.',
        'Hartstein LE, Behn CD, Akacem LD, et al. High sensitivity of melatonin suppression response to evening light in preschool-aged children. <i>J Pineal Res</i>. 2022;72(2):e12780.',
        'Henderson JMT, France KG, Owens JL, Blampied NM. Sleeping through the night: the consolidation of self-regulated sleep across the first year of life. <i>Pediatrics</i>. 2010;126(5):e1081-e1087.',
        'Hirshkowitz M, Whiton K, Albert SM, et al. National Sleep Foundation’s sleep time duration recommendations. <i>Sleep Health</i>. 2015;1(1):40-43.',
        'Hiscock H, Wake M. Randomised controlled trial of behavioural infant sleep intervention to improve infant sleep and maternal mood. <i>BMJ</i>. 2002;324:1062.',
        'Hugh SC, Wolter NE, Propst EJ, et al. Infant sleep machines and hazardous sound pressure levels. <i>Pediatrics</i>. 2014;133(4):677-681.',
        'Mindell JA, Kuhn B, Lewin DS, Meltzer LJ, Sadeh A. Behavioral treatment of bedtime problems and night wakings in infants and young children. <i>Sleep</i>. 2006;29(10):1263-1276.',
        'Mindell JA, Telofski LS, Wiegand B, Kurtz ES. A nightly bedtime routine: impact on sleep in young children and maternal mood. <i>Sleep</i>. 2009;32(5):599-606.',
        'Mindell JA, Williamson AA. Benefits of a bedtime routine in young children: sleep, development, and beyond. <i>Sleep Med Rev</i>. 2018;40:93-108.',
        'Moon RY, Carlin RF, Hand I; Task Force on Sudden Infant Death Syndrome. Sleep-related infant deaths: updated 2022 recommendations for reducing infant deaths in the sleep environment. <i>Pediatrics</i>. 2022;150(1):e2022057990.',
        'Paruthi S, Brooks LJ, D’Ambrosio C, et al. Recommended amount of sleep for pediatric populations: a consensus statement of the American Academy of Sleep Medicine. <i>J Clin Sleep Med</i>. 2016;12(6):785-786.',
        'Price AMH, Wake M, Ukoumunne OC, Hiscock H. Five-year follow-up of harms and benefits of behavioral infant sleep intervention: randomized trial. <i>Pediatrics</i>. 2012;130(4):643-651.',
        'Rivkees SA. Developing circadian rhythmicity in infants. <i>Pediatrics</i>. 2003;112(2):373-381.',
        'Sociedade Brasileira de Pediatria. Documentos científicos do Departamento de Medicina do Sono e recomendações sobre sono seguro e uso de telas na infância. sbp.com.br.',
      ]
        .map((r) => `<li>${r}</li>`)
        .join('')}
    </ol>
    <p class="small" style="margin-top:auto">Conteúdo educacional. Não substitui a avaliação e a orientação do pediatra. Material de uso pessoal: é proibida a reprodução ou distribuição.</p>`);

  // ---------- ENCERRAMENTO ----------
  add(`<section class="pg" style="background:${C.noiteEsc};color:#fff">
    ${estrelas(18, 7)}
    <img src="${img('bruna-retrato.jpg')}" style="position:absolute;left:50%;top:26mm;transform:translateX(-50%);width:42mm;height:42mm;border-radius:50%;object-fit:cover;border:1.2mm solid ${C.lav}"/>
    <div style="position:absolute;left:15mm;right:15mm;top:76mm;text-align:center">
      <p class="eb" style="color:${C.lav}">Uma última coisa</p>
      <h1 style="color:#fff;font-size:19pt;margin-top:2mm">Você não está sozinha nas suas madrugadas</h1>
      <p style="margin-top:4mm;font-size:9.4pt;line-height:1.62;color:#ffffffd9">Se em algum momento você se sentir cansada demais, volte para a Parte 6, leia de novo o que já conquistou no seu diário e lembre: <b style="color:#fff">cada noite em que você acolheu e recomeçou foi uma noite de aprendizado para ele</b>.</p>
      <p style="margin-top:3mm;font-size:9.4pt;line-height:1.62;color:#ffffffd9">Daqui a pouco, a casa vai estar em silêncio às nove da noite, e você vai estar no sofá, com um chá, sem olhar o relógio. Eu sei, porque eu vivi isso.</p>
      <p class="assin" style="color:${C.lav};margin-top:5mm;font-size:14pt">Boas noites de sossego, Bruna</p>
    </div>
  </section>`);

  return P.map((h) => h.replace(/\{\{(\w+)\}\}/g, (_, k) => String(marco[k] ?? '?')));
}
