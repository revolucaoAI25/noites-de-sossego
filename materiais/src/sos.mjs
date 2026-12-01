// Material extra (order bump): SOS Bebê Acordou. Manual de consulta rápida + dados dos 20 cartões.
import { C, img, md, callout, lista, passos, tabela, cabeca, pagina, capaExtra, fotoFlex, estrelas } from './base.mjs';
import { escada } from './diagramas.mjs';

const M = 'Material extra · SOS Bebê Acordou';

/** As situações (uma página cada no manual e um cartão cada no celular). */
export const SITUACOES = [
  {
    id: 'cedo-demais', grupo: 'Começo da noite', titulo: 'Acordou 30 a 45 minutos depois de dormir',
    curto: 'Acordou logo depois de dormir',
    porque: 'É a passagem do **primeiro ciclo de sono** para o segundo. Se ele adormeceu com uma ajuda (colo, peito, balanço) e ela sumiu, ele estranha e desperta de vez. Também acontece quando foi para o berço **cansado demais** ou **sem sono suficiente**.',
    agora: ['Espere **1 a 2 minutos** antes de entrar: muitos bebês emendam o ciclo sozinhos.', 'Entre sem acender a luz e diga a **frase da noite**.', 'Use a **escada do conforto** no berço: voz → toque → colo breve.', 'Devolva ao berço **sonolento, mas acordado**, e saia do jeito de sempre.'],
    evite: ['Tirar do berço e recomeçar o ritual inteiro', 'Acender a luz ou pegar o celular perto dele'],
    amanha: 'Confira o horário de dormir: se ele chega irritado, **antecipe 15 minutos**; se demora mais de 20 minutos para adormecer, **atrase 15 minutos**.',
  },
  {
    id: 'hora-em-hora', grupo: 'Madrugada', titulo: 'Acorda de hora em hora',
    curto: 'Acorda de hora em hora',
    porque: 'Despertares a cada ciclo quase sempre indicam uma **associação de sono**: ele precisa da mesma ajuda do adormecer para voltar a dormir. Fome, calor e desconforto também entram na lista, mas costumam gerar despertares mais espaçados.',
    agora: ['Faça a **checagem rápida**: fralda, temperatura (nuca), roupa, nariz entupido.', 'Se estiver tudo bem, responda com a **escada do conforto** no berço.', 'Repita **exatamente igual** a cada despertar, sem trocar a estratégia no meio da noite.', 'Anote os horários no diário: eles mostram o padrão.'],
    evite: ['Oferecer o peito ou o colo até dormir a cada despertar', 'Mudar de tática três vezes na mesma noite'],
    amanha: 'A solução está no **começo da noite**: siga a Noite 4 do protocolo e faça ele terminar de adormecer no berço.',
  },
  {
    id: 'mamar', grupo: 'Madrugada', titulo: 'Acorda várias vezes pedindo para mamar',
    curto: 'Acorda pedindo para mamar',
    porque: 'Pode ser **fome de verdade** (comum até os 6 meses, em estirões ou com baixo ganho de peso) ou **hábito**: mamadas curtas e sonolentas que servem para voltar a dormir. As duas são legítimas; só pedem respostas diferentes.',
    agora: ['Mamou há **menos de 2 horas**? Tente primeiro a escada do conforto por alguns minutos.', 'Se for fome (mamada longa e ativa), **ofereça**, com luz baixa e pouca conversa.', 'No fim, mantenha-o **acordadinho** e devolva ao berço antes de dormir.', 'Em bebês maiores e com bom peso, quem atende pode ser **o parceiro**.'],
    evite: ['Cortar as mamadas de uma vez', 'Decidir sobre mamadas noturnas sem conversar com o pediatra'],
    amanha: 'Use a tabela **"fome ou hábito"** da Noite 6 e combine com o pediatra quais mamadas continuam. Reduza as de hábito em 2 a 3 minutos a cada 2 noites.',
  },
  {
    id: 'cedinho', grupo: 'Fim da madrugada', titulo: 'Acordou às 4h ou 5h e não dorme mais',
    curto: 'Acordou cedo demais',
    porque: 'No fim da madrugada a pressão de sono está baixa e o relógio biológico começa a "ligar". Luz entrando no quarto, barulho da rua, horário de dormir cedo ou tarde demais e sonecas desreguladas costumam estar por trás.',
    agora: ['Trate **como noite** até o horário de acordar escolhido: escuro, silêncio, frase da noite.', 'Escada do conforto no berço, sem começar o dia.', 'Se ele não dormir de novo, mantenha o quarto escuro e calmo até o horário (ou até as 6h).', 'No horário, abra as cortinas com festa: **"bom dia!"**'],
    evite: ['Levar para a sala, ligar a TV ou dar café da manhã às 5h', 'Colocar na sua cama "para ver se dorme mais um pouco"'],
    amanha: 'Revise o **blackout**, o ruído branco e a **primeira soneca**: se ela acontece muito cedo, o corpo dele aprende a acordar cedo para ela. Segure-a 15 minutos mais tarde a cada 2 dias.',
  },
  {
    id: 'terror', grupo: 'Começo da noite', titulo: 'Acordou gritando e parece não me ver',
    curto: 'Grita e parece não me ver',
    porque: 'Se acontece **1 a 3 horas depois de dormir**, com olhos abertos, choro intenso e ele não reconhece você, é provavelmente um **despertar confusional ou terror noturno**: ele não está acordado de verdade. É comum entre 18 meses e 6 anos e ele não vai lembrar de manhã.',
    agora: ['**Não tente acordá-lo** nem fazer perguntas: isso prolonga o episódio.', 'Fique por perto e garanta que ele **não se machuque**.', 'Fale pouco, com voz calma. Em geral passa em **5 a 15 minutos**.', 'Quando ele relaxar, deixe-o voltar a dormir sozinho.'],
    evite: ['Sacudir, acender luz forte ou chamar alto', 'Comentar o episódio com ele no dia seguinte'],
    amanha: 'Os episódios aumentam com **cansaço acumulado**: antecipe o horário de dormir em 30 minutos por uma semana. Se forem frequentes, longos ou com movimentos estranhos, converse com o pediatra.',
  },
  {
    id: 'pesadelo', grupo: 'Madrugada', titulo: 'Acordou com medo depois de um pesadelo',
    curto: 'Acordou com medo (pesadelo)',
    porque: 'Pesadelos acontecem mais na **segunda metade da noite**. Diferente do terror noturno, ele está acordado, reconhece você e pede conforto. São comuns a partir dos 2 anos, quando a imaginação se desenvolve.',
    agora: ['Vá até ele, **acolha** e confirme que foi um sonho: "Você está seguro, a mamãe está aqui."', 'Fique no quarto até ele se acalmar, com luz bem fraca.', 'Ofereça o bichinho de dormir e uma **frase de coragem** combinada.', 'Quando ele estiver calmo, saia com a frase da noite.'],
    evite: ['Dizer que monstros não existem e encerrar a conversa', 'Telas e histórias assustadoras no fim do dia'],
    amanha: 'Converse **de dia** sobre o sonho, desenhe "o final feliz" e use histórias de coragem no ritual (veja o Kit Dorme Mais Rápido).',
  },
  {
    id: 'em-pe', grupo: 'Qualquer hora', titulo: 'Fica em pé ou sentado no berço e não deita',
    curto: 'Fica em pé no berço',
    porque: 'Ele aprendeu uma habilidade nova e o cérebro quer treinar, inclusive de madrugada. Muitos bebês ainda **não sabem voltar a deitar** sozinhos e ficam "presos" de pé.',
    agora: ['Entre, diga a frase da noite e **deite-o uma vez**, com calma.', 'Depois, fique ao lado e use voz e toque. Se ele levantar de novo, **não vire brincadeira** de deitar e levantar.', 'Ele vai deitar quando estiver cansado: fique por perto até lá.', 'Confira se o **estrado está na posição mais baixa**.'],
    evite: ['Deitá-lo dezenas de vezes seguidas', 'Rir ou conversar como se fosse brincadeira'],
    amanha: 'Durante o dia, **treine** deitar no berço e no chão: "olha como a gente deita!". Em poucos dias a fase passa.',
  },
  {
    id: 'separacao', grupo: 'Qualquer hora', titulo: 'Chora sempre que eu saio do quarto',
    curto: 'Chora quando eu saio',
    porque: 'É a **ansiedade de separação**, uma fase normal do desenvolvimento, mais forte entre 8 e 18 meses. Ele já entende que você existe mesmo quando não está vendo, mas ainda não confia que você volta.',
    agora: ['Volte, acalme **com a sua presença** e saia de novo, sempre com a mesma frase.', 'Se precisar, use a **cadeira** da Noite 5 e afaste devagar.', 'Saia **antes** de ele dormir profundamente, para ele confiar que você entra e sai.', 'Mantenha a voz tranquila: ele lê a sua segurança.'],
    evite: ['Sair escondido quando ele se distrai', 'Ficar até ele dormir profundamente toda noite'],
    amanha: 'Brinque de **esconde-esconde** e de "tchau e volto já" durante o dia. Ele aprende que você sempre volta.',
  },
  {
    id: 'dentes', grupo: 'Qualquer hora', titulo: 'Parece estar com dor (dentes)',
    curto: 'Dentes ou dor',
    porque: 'O nascimento dos dentes pode causar **desconforto por poucos dias**: gengiva inchada, mais saliva, vontade de morder. Ele não costuma causar febre alta nem semanas de noites ruins (Macknin e colaboradores, 2000).',
    agora: ['Acolha com mais colo, sem culpa: **dor pede cuidado**.', 'Converse com o pediatra sobre como **aliviar a dor** à noite.', 'Quando ele se acalmar, devolva ao berço do jeito de sempre.', 'Se houver **febre**, siga o cartão "Doente ou com febre".'],
    evite: ['Pomadas e géis sem orientação médica', 'Culpar os dentes por meses de noites ruins'],
    amanha: 'Passou a dor? Aplique a **regra das 3 noites**: volte à Noite 4 por 3 noites e o padrão retorna.',
  },
  {
    id: 'doente', grupo: 'Qualquer hora', titulo: 'Está doente ou com febre',
    curto: 'Doente ou com febre',
    porque: 'Doença muda tudo: nariz entupido atrapalha mamar e respirar, febre deixa irritado e com o sono leve. Nesses dias, **o sono fica em segundo plano**.',
    agora: ['Meça a temperatura e siga a orientação do pediatra para febre e dor.', 'Lave o nariz com **soro fisiológico** se estiver entupido.', 'Dê **mais colo e mais mamadas** se ele pedir. Sem culpa.', 'Mantenha o sono **seguro**: de barriga para cima e no berço, mesmo doente.'],
    evite: ['Medicação sem orientação', 'Travesseiro ou elevar o colchão por conta própria'],
    amanha: 'Melhorou? Espere **1 a 2 dias** sem sintomas e aplique a regra das 3 noites.',
    alerta: true,
  },
  {
    id: 'colica', grupo: 'Bebês até 4 meses', titulo: 'Choro forte no fim do dia (cólica)',
    curto: 'Cólica do fim do dia',
    porque: 'A cólica do lactente é um **choro intenso e difícil de consolar**, geralmente no fim da tarde e à noite, em um bebê saudável. Costuma começar nas primeiras semanas e melhorar por volta dos 3 a 4 meses.',
    agora: ['Ofereça **colo, contato pele a pele** e movimento suave.', 'Diminua estímulos: **luz baixa, ruído branco**, menos gente em volta.', 'Se o choro te esgotar, coloque-o **seguro no berço** e respire por alguns minutos.', 'Peça ajuda: **revezem**. Ninguém precisa aguentar sozinho.'],
    evite: ['Chás, simpatias ou remédios sem orientação', '**Nunca sacuda o bebê**: isso pode causar lesões graves'],
    amanha: 'Converse com o pediatra para descartar refluxo, alergia e outras causas, e anote os horários do choro.',
    alerta: true,
  },
  {
    id: 'fralda', grupo: 'Madrugada', titulo: 'Fez cocô, vazou a fralda ou vomitou',
    curto: 'Fralda, cocô ou vômito',
    porque: 'São despertares "práticos". O objetivo é resolver **com o mínimo de estímulo**, para ele voltar a dormir rapidamente.',
    agora: ['Luz âmbar fraca, **sem conversa**, só a frase da noite.', 'Troque com tudo já à mão (deixe um kit noturno separado).', 'Lençol molhado? Tenha um **lençol extra** pronto, ou dois lençóis sobrepostos com protetor impermeável entre eles.', 'Devolva ao berço e saia como de costume.'],
    evite: ['Brincar ou conversar durante a troca', 'Trocar a fralda só de xixi a cada despertar (se não vazou, deixe)'],
    amanha: 'Fralda vazando sempre? Use **uma numeração acima** ou fralda noturna, e evite muito líquido na última hora.',
  },
  {
    id: 'agitado', grupo: 'Madrugada', titulo: 'Ficou acordado e "elétrico" por 1 a 2 horas',
    curto: 'Acordado por horas',
    porque: 'É a chamada **noite partida**: ele acorda no meio da madrugada animado, como se fosse dia. Geralmente o **sono do dia está sobrando** (sonecas longas ou tarde demais) ou ele foi dormir **cedo demais** para a quantidade de sono que precisa.',
    agora: ['Mantenha **tudo com cara de noite**: escuro, silêncio, berço.', 'Fique por perto com presença calma, sem brincar.', 'Ofereça a escada do conforto de tempos em tempos.', 'Aceite: algumas noites ele vai demorar. **Não transforme em festa.**'],
    evite: ['Levar para a sala ou ligar telas', 'Compensar com uma soneca longa de manhã'],
    amanha: 'Some as horas de sono das últimas 24 h e compare com o **Mapa do Sono**. Se passou do total da idade, encurte a última soneca.',
  },
  {
    id: 'rotina-mudou', grupo: 'Qualquer hora', titulo: 'Voltou a acordar depois de viagem ou visita',
    curto: 'Piorou depois de mudança',
    porque: 'Viagens, festas, visitas e doenças desorganizam o relógio e muitas vezes trazem de volta as ajudas antigas (colo, cama dos pais). É **esperado**, e não significa que tudo se perdeu.',
    agora: ['Responda **igual à Noite 4**: escada do conforto, no berço.', 'Volte aos horários de sempre já no dia seguinte.', 'Seja paciente: ele está se reorganizando.', 'Combine com todos os adultos a **mesma resposta**.'],
    evite: ['Manter as ajudas extras "só mais um pouco"', 'Achar que precisa recomeçar do zero'],
    amanha: 'Use a **regra das 3 noites**: três noites seguindo a Noite 4 do protocolo costumam bastar.',
  },
  {
    id: 'temperatura', grupo: 'Qualquer hora', titulo: 'Acordou suado ou com frio',
    curto: 'Calor ou frio',
    porque: 'Temperatura desconfortável fragmenta o sono, e o **excesso de calor** é também um fator de risco para o bebê. Mãos e pés frios são normais: o termômetro é a **nuca**.',
    agora: ['Toque na **nuca ou no peito**: suado = tire uma camada; frio = acrescente.', 'Prefira **saco de dormir** a cobertor solto.', 'Ventile o quarto; use ventilador direcionado à parede, nunca nele.', 'Devolva ao berço do jeito de sempre.'],
    evite: ['Gorro para dormir', 'Cobertores e mantas soltas no berço'],
    amanha: 'Consulte a **tabela de roupa por temperatura** do Checklist do Quarto Perfeito.',
  },
  {
    id: 'barulho', grupo: 'Qualquer hora', titulo: 'Um barulho ou uma luz acordou ele',
    curto: 'Barulho ou luz',
    porque: 'No sono leve, sons repentinos (cachorro, porta, moto) e luz (corredor, celular, sol) despertam com facilidade. Um ambiente **constante** protege o sono.',
    agora: ['Pausa de 1 a 2 minutos: talvez ele volte sozinho.', 'Se precisar, escada do conforto no berço.', 'Apague ou cubra a luz que entrou e feche a porta devagar.', 'Ligue o **ruído branco** baixo, se não estiver ligado.'],
    evite: ['Entrar com a lanterna do celular', 'Deixar a porta aberta com a TV ligada perto'],
    amanha: 'Faça o **teste da mão** no quarto escuro e revise o Checklist do Quarto Perfeito.',
  },
];

/** Os 4 cartões de apoio (além das 16 situações). */
export const APOIO = [
  { id: 'pausa', titulo: 'A pausa de 2 minutos', texto: ['Ouviu um barulho? **Espere 1 a 2 minutos.**', 'Resmungos e choro curto podem ser só a troca de ciclo.', 'Se o choro aumentar, entre com calma.'] },
  { id: 'escada', titulo: 'A escada do conforto', texto: ['**1. Voz:** frase da noite, "shhh".', '**2. Toque:** mão no peito, carinho.', '**3. Colo breve:** só até acalmar.', 'Comece sempre pelo degrau 1.'] },
  { id: 'respire', titulo: 'Respire antes de entrar', texto: ['Inspire em **4 tempos**.', 'Segure por **4**.', 'Solte em **6**.', 'Repita 3 vezes. Ele sente a sua calma.'] },
  { id: 'alerta', titulo: 'Quando ligar para o médico', texto: ['Febre em bebê **menor de 3 meses**.', 'Dificuldade para respirar, lábios arroxeados.', 'Moleza, sonolência estranha, recusa total de líquidos.', 'Emergência: **192 (SAMU)**.'] },
];

const fluxo = () => {
  const box = (x, y, w, h, t, bg, cor = C.noite) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${bg}"/><text x="${x + w / 2}" y="${y + h / 2 + 1.4}" text-anchor="middle" font-family="Nunito" font-weight="850" font-size="3.6" fill="${cor}">${t}</text>`;
  const seta = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${C.noite}" stroke-opacity=".35" stroke-width=".7" marker-end="url(#fs)"/>`;
  const sim = (x, y, t) => `<text x="${x}" y="${y}" font-family="Nunito" font-weight="900" font-size="3" fill="${C.sereno}">${t}</text>`;
  return `<svg viewBox="0 0 120 132" style="width:100%;display:block">
  <defs><marker id="fs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.noite}" fill-opacity=".45"/></marker></defs>
  ${box(30, 2, 60, 10, 'Ele acordou', C.noite, '#fff')}
  ${seta(60, 12, 60, 18)}
  ${box(20, 18, 80, 10, '1. Espere 1 a 2 minutos', C.lavBg)}
  ${seta(60, 28, 60, 34)}
  ${box(14, 34, 92, 10, '2. Está doente, com febre ou dor?', C.alertaCl, C.alertaTx)}
  ${seta(106, 39, 112, 39)}${sim(103, 37, 'sim')}
  <text x="114" y="35" font-family="Nunito" font-weight="900" font-size="3" fill="${C.alertaTx}" transform="rotate(90 114 35)">cuide · cartões 9-11</text>
  ${seta(60, 44, 60, 50)}${sim(62, 48.5, 'não')}
  ${box(14, 50, 92, 10, '3. É fome? (idade, última mamada)', C.ambarCl, C.ambarTx)}
  ${seta(14, 55, 6, 55)}${sim(7, 53, 'sim')}
  <text x="4" y="66" font-family="Nunito" font-weight="900" font-size="3" fill="${C.ambarTx}" transform="rotate(-90 4 66)">mamada calma</text>
  ${seta(60, 60, 60, 66)}${sim(62, 64.5, 'não')}
  ${box(14, 66, 92, 10, '4. Fralda, calor, frio, barulho?', C.rosa, C.rosaTx)}
  ${seta(106, 71, 112, 71)}${sim(103, 69, 'sim')}
  <text x="114" y="68" font-family="Nunito" font-weight="900" font-size="3" fill="${C.rosaTx}" transform="rotate(90 114 68)">resolva rápido</text>
  ${seta(60, 76, 60, 82)}${sim(62, 80.5, 'não')}
  ${box(14, 82, 92, 10, '5. Escada do conforto no berço', C.salviaBg, C.sereno)}
  ${seta(60, 92, 60, 98)}
  ${box(14, 98, 92, 10, '6. De volta ao berço, acordadinho', C.salviaBg, C.sereno)}
  ${seta(60, 108, 60, 114)}
  ${box(24, 114, 72, 12, 'Anote no diário e respire', C.noite, '#fff')}
</svg>`;
};

const POOL = ['b-closeup-sleeping-baby.jpg', 'b-sleeping-infant.jpg', 'b-woman-nurses-baby.jpg', 'b-copper-light-in-bedroom.jpg', 'b-glowing-night-full-moon.jpg', 'b-mom-and-toddler-on-bed.jpg', 'm6a12.jpg', 'b-person-cups-the-top-of-a-babys-head-with-care.jpg', 'b-hand-of-newborn-baby-against-white-fabric.jpg', 'b-mother-kissing-newborn.jpg', 'b-baby-rests-on-mothers-shoulder.jpg', 'b-bottle-feeding-baby.jpg', 'b-happy-little-boy-sitting-on-bed.jpg', 'descanso.jpg', 'b-bedroom-side-table-light.jpg', 'berco.jpg'];
const paginaSituacao = (s, k) => `
  <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip ${s.alerta ? 'k-alerta' : 'k-lav'}">${s.grupo}</span><span style="font-family:Nunito;font-weight:900;font-size:22pt;line-height:1;color:${C.lavCl}">${String(k).padStart(2, '0')}</span></div>
  <h1 style="font-size:17pt;margin-top:-2mm">${s.titulo}</h1>
  <div class="box b-creme" style="padding:3mm 3.4mm"><p class="eb" style="margin-bottom:.8mm">Por que acontece</p><p style="font-size:8.4pt">${md(s.porque)}</p></div>
  <div><h2 style="font-size:11.5pt;margin-bottom:2mm">O que fazer agora</h2>${passos(s.agora)}</div>
  <div class="row">
    <div class="box b-rosa" style="padding:2.8mm 3.2mm"><h3 style="font-size:8.8pt;margin-bottom:1.2mm;color:${C.rosaTx}">Evite</h3><div style="font-size:7.9pt">${lista(s.evite, 'no')}</div></div>
    <div class="box b-salvia" style="padding:2.8mm 3.2mm"><h3 style="font-size:8.8pt;margin-bottom:1.2mm;color:${C.sereno}">Para amanhã</h3><p style="font-size:7.9pt;line-height:1.45">${md(s.amanha)}</p></div>
  </div>
  ${fotoFlex(POOL[(k - 1) % POOL.length], '50% 45%', 14)}
  ${s.alerta ? callout('atencao', 'Procure atendimento se houver **febre em bebê menor de 3 meses**, dificuldade para respirar, moleza, sonolência fora do comum, recusa de líquidos, manchas na pele ou choro diferente de tudo o que você conhece. Emergência: **192**.', 'Sinais de alerta') : ''}`;

export function sos() {
  const P = [];
  let n = 1;
  const add = (h) => { P.push(h); n++; };
  const pg = (c, o = {}) => add(pagina(c, { n, marca: M, ...o }));

  add(capaExtra('bump-sos.jpg', '#2E3459', 'Manual de consulta rápida para as madrugadas', true));

  pg(`
    ${cabeca('Como usar', 'Para abrir às 3 da manhã', 'Este manual foi feito para ser consultado no escuro, com o bebê chorando e você cansada. Sem teoria longa: **o que está acontecendo e o que fazer agora**.')}
    ${lista(['Abra a pasta dos **20 cartões** (link no seu e-mail de acesso) e salve as imagens no celular, numa pasta "SOS" da galeria.', 'Siga o **fluxograma** da próxima página: ele leva você ao cartão certo em segundos.', 'Cada situação tem o porquê, o passo a passo, o que evitar e **o que ajustar no dia seguinte**.', 'Use com o **Protocolo Berço em 7 Noites**: o SOS resolve a madrugada, o protocolo muda o padrão.'])}
    <div class="box b-lav"><p class="eb" style="margin-bottom:1.6mm">Índice das situações</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:1.1mm 3mm;font-size:7.7pt">${SITUACOES.map((s, i) => `<p style="display:flex;gap:1.6mm"><b style="color:${C.lavForte};font-family:Nunito;width:4.4mm">${String(i + 1).padStart(2, '0')}</b>${s.curto}</p>`).join('')}</div></div>
    ${callout('bruna', 'Antes de qualquer coisa: **respire**. A sua calma chega até ele antes de você chegar ao berço.')}`);

  pg(`
    ${cabeca('Fluxograma', 'Ele acordou. E agora?')}
    <div class="box b-creme" style="padding:3mm 4mm">${fluxo()}</div>
    <p class="small">Em qualquer passo, se você sentir que algo está diferente do habitual, confie no seu instinto e procure orientação médica.</p>`);

  pg(`
    <img src="${img('madrugada.jpg')}" class="foto" style="height:52mm;object-position:50% 35%"/>
    ${cabeca('Os 3 primeiros minutos', 'O que fazer antes de tudo')}
    <div class="g3">${[
      ['Pause', 'Conte até 60 ou 120. Muitos despertares se resolvem sozinhos.', C.lavBg, C.lavForte],
      ['Observe', 'Choro de dor é agudo e diferente. Resmungo é troca de ciclo.', C.salviaBg, C.sereno],
      ['Respire', '4 segundos para dentro, 4 segurando, 6 para fora. Três vezes.', C.ambarCl, C.ambarTx],
    ]
      .map(([t, d, bg, cor]) => `<div style="background:${bg};border-radius:3mm;padding:2.8mm"><p style="font-family:Nunito;font-weight:900;font-size:11pt;color:${cor}">${t}</p><p style="font-size:7.8pt;line-height:1.4;margin-top:.6mm">${d}</p></div>`)
      .join('')}</div>
    <div class="box b-creme" style="padding:2.6mm">${escada()}</div>
    ${callout('ciencia', 'Despertares breves entre ciclos são normais em todas as idades (Galland e colaboradores, 2012). Pais que esperam um pouco antes de intervir dão ao bebê a chance de voltar a dormir sozinho, um dos pilares das abordagens graduais estudadas (Mindell e colaboradores, 2006).')}`);

  SITUACOES.forEach((s, i) => pg(paginaSituacao(s, i + 1)));

  pg(`
    ${cabeca('Para você', 'Frases para as madrugadas difíceis')}
    <div class="g2">${['"Ele está protestando, não sofrendo: eu estou aqui."', '"Uma noite por vez."', '"Recuar um passo também é avançar."', '"Eu não preciso resolver tudo agora."', '"A minha calma é o melhor remédio."', '"Amanhã eu ajusto. Agora eu acolho."']
      .map((f, i) => `<div class="quote" style="font-size:8.6pt;padding:3mm 3mm 3mm 8mm${i % 2 ? '' : ''}">${f}</div>`)
      .join('')}</div>
    ${callout('atencao', 'Se o choro te levar ao limite, **coloque o bebê seguro no berço**, saia do quarto e respire por alguns minutos, ou peça ajuda a alguém. Cansaço extremo e sentimentos de desespero merecem cuidado: fale com seu médico. O **CVV atende 24 horas pelo 188**.', 'Cuide de você')}
    ${fotoFlex('b-a-hot-cup-of-tea-in-bed.jpg', '50% 70%', 26)}`);

  pg(`
    ${cabeca('Referências', 'Base científica')}
    <ol style="padding-left:4mm;display:flex;flex-direction:column;gap:1.4mm;font-size:7.1pt;line-height:1.4;color:${C.noite}d0">${[
      'Galland BC, Taylor BJ, Elder DE, Herbison P. Normal sleep patterns in infants and children: a systematic review of observational studies. <i>Sleep Med Rev</i>. 2012;16(3):213-222.',
      'Mindell JA, Kuhn B, Lewin DS, Meltzer LJ, Sadeh A. Behavioral treatment of bedtime problems and night wakings in infants and young children. <i>Sleep</i>. 2006;29(10):1263-1276.',
      'Macknin ML, Piedmonte M, Jacobs J, Skibinski C. Symptoms associated with infant teething: a prospective study. <i>Pediatrics</i>. 2000;105(4):747-752.',
      'Moon RY, Carlin RF, Hand I; Task Force on SIDS. Sleep-related infant deaths: updated 2022 recommendations. <i>Pediatrics</i>. 2022;150(1):e2022057990.',
      'Wessel MA, Cobb JC, Jackson EB, Harris GS, Detwiler AC. Paroxysmal fussing in infancy, sometimes called "colic". <i>Pediatrics</i>. 1954;14(5):421-435.',
      'Hugh SC, Wolter NE, Propst EJ, et al. Infant sleep machines and hazardous sound pressure levels. <i>Pediatrics</i>. 2014;133(4):677-681.',
      'American Academy of Sleep Medicine. <i>International Classification of Sleep Disorders</i>, 3rd ed. (parassonias do sono não REM: despertar confusional e terror noturno).',
      'Sociedade Brasileira de Pediatria. Documentos científicos sobre sono, febre, cólica do lactente e sono seguro. sbp.com.br.',
    ]
      .map((r) => `<li>${r}</li>`)
      .join('')}</ol>
    <p class="small" style="margin-top:auto">Conteúdo educacional. Não substitui a avaliação do pediatra. Em emergência, ligue 192.</p>`);

  return P;
}
