/**
 * Perguntas do quiz e regras do diagnóstico.
 * Nenhuma resposta sai do navegador (nada vai para plataformas de anúncio).
 */

export type Op = { v: string; t: string; e?: string };
export type Pergunta = { id: string; titulo: string; sub?: string; ops: Op[]; multi?: boolean; cta?: string };

export const IDADES: Op[] = [
  { v: 'ate3m', t: 'Até 3 meses', e: '👶' },
  { v: 'm4a5', t: '4 a 5 meses', e: '🍼' },
  { v: 'm6a12', t: '6 a 12 meses', e: '🧸' },
  { v: 'a1a2', t: '1 a 2 anos', e: '🚼' },
  { v: 'a2a3', t: '2 a 3 anos', e: '🧒' },
  { v: 'mais3', t: 'Mais de 3 anos', e: '🎒' },
];

export const P: Record<string, Pergunta> = {
  noites: {
    id: 'noites', titulo: 'Como estão as noites na sua casa hoje?', sub: 'Escolha a que mais parece com a sua realidade.',
    ops: [
      { v: 'colo', t: 'Ele só consegue dormir no colo', e: '🤱' },
      { v: 'acorda', t: 'Acorda várias vezes durante a madrugada', e: '🌙' },
      { v: 'demora', t: 'Demoro muito para conseguir fazê-lo dormir', e: '⏳' },
      { v: 'mama', t: 'Ele só consegue dormir mamando', e: '🍼' },
      { v: 'berco', t: 'Ele não aceita o próprio berço', e: '🛏️' },
      { v: 'caos', t: 'Cada noite é uma surpresa, não temos rotina', e: '🌀' },
    ],
  },
  adormece: {
    id: 'adormece', titulo: 'Como seu filho costuma pegar no sono?',
    ops: [
      { v: 'mama', t: 'Mamando no peito ou na mamadeira', e: '🍼' },
      { v: 'colo', t: 'No colo ou sendo embalado', e: '🤱' },
      { v: 'lado', t: 'Comigo deitada ao lado', e: '🛌' },
      { v: 'quarto', t: 'Precisa que eu fique no quarto', e: '🚪' },
      { v: 'sozinho', t: 'Dorme sozinho, mas acorda várias vezes', e: '🔁' },
      { v: 'varia', t: 'Varia muito de uma noite para outra', e: '🎲' },
    ],
  },
  despertares: {
    id: 'despertares', titulo: 'Quantas vezes ele costuma acordar durante a madrugada?',
    ops: [
      { v: '0', t: 'Nenhuma ou só uma vez', e: '🌙' },
      { v: '2', t: 'De 2 a 3 vezes', e: '😪' },
      { v: '4', t: 'De 4 a 5 vezes', e: '😫' },
      { v: '6', t: '6 vezes ou mais', e: '🥱' },
      { v: 'perdi', t: 'Perdi a conta. Parece que acordo a noite inteira', e: '😵‍💫' },
    ],
  },
  tempo: {
    id: 'tempo', titulo: 'Quanto tempo você leva, em média, para fazê-lo dormir?',
    ops: [
      { v: '15', t: 'Menos de 15 minutos', e: '⏱️' },
      { v: '30', t: 'Entre 15 e 30 minutos', e: '⏱️' },
      { v: '60', t: 'Entre 30 minutos e 1 hora', e: '⏰' },
      { v: '90', t: 'Mais de 1 hora', e: '😮‍💨' },
      { v: 'nunca', t: 'Nunca sei quanto tempo vai levar', e: '🤷‍♀️' },
    ],
  },
  berco: {
    id: 'berco', titulo: 'O que acontece quando você tenta colocá-lo no berço?',
    ops: [
      { v: 'encosta', t: 'Acorda assim que encosta no colchão', e: '⚡' },
      { v: 'chora', t: 'Começa a chorar', e: '😢' },
      { v: 'minutos', t: 'Dorme alguns minutos e acorda de novo', e: '🔁' },
      { v: 'lado', t: 'Só aceita se eu ficar do lado', e: '🫶' },
      { v: 'aceita', t: 'Aceita, mas acorda várias vezes', e: '🌙' },
      { v: 'cama', t: 'Acabo desistindo e levando para a minha cama', e: '🛏️' },
    ],
  },
  duracao: {
    id: 'duracao', titulo: 'Há quanto tempo vocês enfrentam essa dificuldade?',
    ops: [
      { v: '0', t: 'Há algumas semanas', e: '📅' },
      { v: '2', t: 'Entre 1 e 3 meses', e: '📅' },
      { v: '4', t: 'Entre 3 e 6 meses', e: '📆' },
      { v: '9', t: 'Entre 6 meses e 1 ano', e: '📆' },
      { v: 'nasc', t: 'Desde que ele nasceu', e: '🗓️' },
    ],
  },
  impactos: {
    id: 'impactos', titulo: 'O que a falta de sono tem feito com você?', sub: 'Marque tudo o que você sente. Ninguém vai ver suas respostas.', multi: true,
    ops: [
      { v: 'cansada', t: 'Estou sempre cansada, até durante o dia', e: '😩' },
      { v: 'paciencia', t: 'Tenho menos paciência do que gostaria', e: '😤' },
      { v: 'tempo', t: 'Não tenho mais tempo para mim', e: '⌛' },
      { v: 'relacao', t: 'Meu relacionamento tem sido afetado', e: '💔' },
      { v: 'foco', t: 'Tenho dificuldade para me concentrar', e: '🌫️' },
      { v: 'culpa', t: 'Me sinto culpada por estar irritada', e: '😔' },
      { v: 'sobrecarga', t: 'Estou emocionalmente sobrecarregada', e: '🥀' },
      { v: 'saudade', t: 'Sinto saudade de simplesmente dormir', e: '🛌' },
    ],
  },
  rotina: {
    id: 'rotina', titulo: 'Como funciona a rotina antes de dormir?',
    ops: [
      { v: 'tem', t: 'Temos horários, mas ele continua dormindo mal', e: '📋' },
      { v: 'tenta', t: 'Tentamos, mas nem sempre conseguimos manter', e: '🔀' },
      { v: 'nao', t: 'Não temos uma rotina definida', e: '🌀' },
      { v: 'cansado', t: 'Ele só dorme quando está exausto', e: '🥱' },
      { v: 'naosei', t: 'Não sei qual seria a rotina certa para a idade', e: '❓' },
    ],
  },
  sonecas: {
    id: 'sonecas', titulo: 'E as sonecas durante o dia, como são?',
    ops: [
      { v: 'bem', t: 'Dorme bem durante o dia', e: '☀️' },
      { v: 'curtas', t: 'Sonecas muito curtas, de 20 a 30 minutos', e: '⏲️' },
      { v: 'colo', t: 'Só faz soneca no colo', e: '🤱' },
      { v: 'resiste', t: 'Resiste muito para dormir de dia', e: '🙅' },
      { v: 'varia', t: 'Cada dia acontece de um jeito', e: '🎲' },
      { v: 'nao', t: 'Já não faz sonecas', e: '🚫' },
    ],
  },
  tentou: {
    id: 'tentou', titulo: 'O que você já tentou para melhorar o sono dele?', sub: 'Pode marcar mais de uma.', multi: true,
    ops: [
      { v: 'horarios', t: 'Mudar os horários de dormir', e: '🕘' },
      { v: 'janelas', t: 'Controlar as janelas de sono', e: '🪟' },
      { v: 'ruido', t: 'Música ou ruído branco', e: '🎶' },
      { v: 'internet', t: 'Dicas da internet e das redes', e: '📱' },
      { v: 'ritual', t: 'Criar uma rotina noturna', e: '🛁' },
      { v: 'sozinho', t: 'Tentar fazê-lo dormir sozinho', e: '🚪' },
      { v: 'cursos', t: 'Cursos ou outros materiais', e: '📚' },
      { v: 'tudo', t: 'Já tentei tanta coisa que não sei mais o que fazer', e: '😮‍💨' },
    ],
  },
  medo: {
    id: 'medo', titulo: 'Qual é a sua maior preocupação ao mudar o sono dele?',
    ops: [
      { v: 'choro', t: 'Que ele chore muito', e: '😢' },
      { v: 'abandono', t: 'Que ele se sinta abandonado', e: '🫂' },
      { v: 'amamentar', t: 'Ter que parar de amamentar', e: '🤱' },
      { v: 'funcionar', t: 'Não funcionar com o meu filho', e: '🤔' },
      { v: 'dificil', t: 'Ser um processo muito difícil', e: '⛰️' },
      { v: 'frustrar', t: 'Me frustrar de novo depois de tanto tentar', e: '💭' },
    ],
  },
  saude: {
    id: 'saude', titulo: 'Existe alguma necessidade especial durante a noite?', sub: 'Isso ajusta o seu plano. Fica só no seu celular.',
    ops: [
      { v: 'mamadas', t: 'Ele ainda precisa de mamadas noturnas', e: '🍼' },
      { v: 'prematuro', t: 'Nasceu prematuro ou tem necessidades de saúde', e: '🩺' },
      { v: 'doente', t: 'Está passando por algum problema de saúde', e: '🤒' },
      { v: 'nao', t: 'Não que eu saiba', e: '✅' },
      { v: 'naosei', t: 'Não tenho certeza', e: '❔' },
    ],
  },
  desejo: {
    id: 'desejo', titulo: 'Qual dessas mudanças faria mais diferença na sua vida hoje?', cta: 'Ver meu resultado',
    ops: [
      { v: 'noite', t: 'Conseguir dormir a noite inteira', e: '😴' },
      { v: 'berco', t: 'Colocar no berço sem que ele acorde', e: '🛏️' },
      { v: 'rapido', t: 'Não passar horas tentando fazê-lo dormir', e: '⏳' },
      { v: 'livre', t: 'Ter algumas horas livres depois que ele dorme', e: '🛁' },
      { v: 'energia', t: 'Acordar com mais disposição e energia', e: '☀️' },
      { v: 'familia', t: 'Uma rotina mais tranquila para a família toda', e: '🏡' },
    ],
  },
};

/** Ordem das telas. 'q:' pergunta, 't:' tela de transição (autoridade, emoção, mecanismo, solução). */
export const PASSOS = [
  'q:idade', 't:prova', 'q:noites', 'q:adormece', 't:limite', 'q:despertares', 'q:tempo', 'q:berco', 'q:duracao',
  'q:impactos', 't:imagine', 'q:rotina', 'q:sonecas', 'q:tentou', 't:ciclo', 'q:medo', 't:transicoes', 'q:saude', 'q:desejo',
] as const;
export type Passo = (typeof PASSOS)[number];

export type Respostas = Partial<Record<string, string | string[]>>;

/* ============================== DIAGNÓSTICO ============================== */

export type Perfil = 'colo' | 'mama' | 'presenca' | 'fragmentado';

export const PERFIS: Record<Perfil, { nome: string; curto: string; problema: string; caminho: string; primeira: string; muleta: string; foco: string }> = {
  colo: {
    nome: 'Sono Dependente de Colo', curto: 'dependência de colo',
    problema: 'ele aprendeu a adormecer no colo e no embalo, e precisa dessa mesma condição toda vez que desperta',
    caminho: 'preparar o ambiente, introduzir novas formas de conforto e construir familiaridade com o berço, aos poucos',
    primeira: 'Preparar a rotina e introduzir novas formas de conforto fora do colo',
    muleta: 'o colo e o embalo', foco: 'a transição do colo para o berço',
  },
  mama: {
    nome: 'Sono Associado à Alimentação', curto: 'associação com a mamada',
    problema: 'o peito ou a mamadeira viraram o principal sinal de sono, e ele procura a mamada para voltar a dormir',
    caminho: 'criar novos sinais de sono e separar aos poucos a mamada do adormecer, sem precisar desmamar',
    primeira: 'Mudar a ordem da rotina para que a mamada deixe de ser o último passo antes de dormir',
    muleta: 'a mamada', foco: 'novos sinais de sono, preservando a amamentação',
  },
  presenca: {
    nome: 'Sono Dependente de Presença', curto: 'dependência de presença',
    problema: 'ele só se sente seguro para adormecer com você deitada ao lado ou dentro do quarto',
    caminho: 'construir autonomia de forma progressiva, mantendo o acolhimento em cada etapa',
    primeira: 'Criar um ritual previsível e reduzir sua participação de forma gradual',
    muleta: 'a sua presença', foco: 'autonomia gradual, sem abandono',
  },
  fragmentado: {
    nome: 'Sono Fragmentado', curto: 'sono fragmentado',
    problema: 'ele até adormece, mas não consegue emendar os ciclos de sono e desperta várias vezes na madrugada',
    caminho: 'ajustar a rotina, o ambiente e as associações que fazem os despertares se repetirem',
    primeira: 'Mapear os despertares e ajustar a rotina do dia que interfere na noite',
    muleta: 'ajuda a cada despertar', foco: 'organizar as madrugadas',
  },
};

const um = (r: Respostas, k: string) => (typeof r[k] === 'string' ? (r[k] as string) : '');
const varios = (r: Respostas, k: string) => (Array.isArray(r[k]) ? (r[k] as string[]) : []);

export function perfilDe(r: Respostas): Perfil {
  const a = um(r, 'adormece');
  const n = um(r, 'noites');
  if (a === 'mama' || (a === 'varia' && n === 'mama')) return 'mama';
  if (a === 'colo' || (a === 'varia' && n === 'colo')) return 'colo';
  if (a === 'lado' || a === 'quarto') return 'presenca';
  if (a === 'sozinho') return 'fragmentado';
  if (n === 'mama') return 'mama';
  if (n === 'colo' || n === 'berco') return 'colo';
  return 'fragmentado';
}

/** Despertares por noite (estimativa para as contas da página). */
export function despertaresNoite(r: Respostas) {
  return ({ '0': 1, '2': 2.5, '4': 4.5, '6': 6, perdi: 6 } as Record<string, number>)[um(r, 'despertares')] ?? 3;
}
/** Minutos para fazer dormir. */
export function minutosNinar(r: Respostas) {
  return ({ '15': 12, '30': 25, '60': 45, '90': 75, nunca: 50 } as Record<string, number>)[um(r, 'tempo')] ?? 30;
}
/** Meses de dificuldade (usa a idade quando é "desde que nasceu"). */
export function mesesDificuldade(r: Respostas) {
  const d = um(r, 'duracao');
  if (d === 'nasc') return ({ ate3m: 2, m4a5: 4.5, m6a12: 9, a1a2: 18, a2a3: 30, mais3: 40 } as Record<string, number>)[um(r, 'idade')] ?? 8;
  return ({ '0': 0.75, '2': 2, '4': 4.5, '9': 9 } as Record<string, number>)[d] ?? 3;
}

/**
 * Índice interno de sobrecarga (0 a 12), como no briefing.
 * O resultado exibido é sempre de alerta: a pontuação só decide a intensidade do texto e a posição no medidor.
 */
export function indice(r: Respostas) {
  const d = ({ '0': 0, '2': 1, '4': 2, '6': 3, perdi: 3 } as Record<string, number>)[um(r, 'despertares')] ?? 1;
  const t = ({ '15': 0, '30': 1, '60': 2, '90': 3, nunca: 3 } as Record<string, number>)[um(r, 'tempo')] ?? 1;
  const du = ({ '0': 0, '2': 1, '4': 2, '9': 3, nasc: 3 } as Record<string, number>)[um(r, 'duracao')] ?? 1;
  const n = varios(r, 'impactos').length;
  const i = n <= 1 ? 0 : n <= 3 ? 1 : n <= 5 ? 2 : 3;
  return d + t + du + i;
}

export type Diagnostico = ReturnType<typeof diagnosticar>;

export function diagnosticar(r: Respostas) {
  const perfil = perfilDe(r);
  const pts = indice(r);
  // Medidor sempre na faixa vermelha (80% a 97%), proporcional ao que a mãe relatou.
  const pct = Math.round(80 + (pts / 12) * 17);
  const nivel = pts >= 5 ? 'Crítico' : 'Alto';
  const idade = um(r, 'idade');
  const bebeNovo = idade === 'ate3m' || idade === 'm4a5';
  const maior = idade === 'a2a3' || idade === 'mais3';
  const filho = maior ? 'seu filho' : 'seu bebê';
  const meses = mesesDificuldade(r);
  const noites = Math.max(7, Math.round(meses * 30));
  const despertares = Math.round(noites * despertaresNoite(r));
  const horasNinar = Math.round((noites * minutosNinar(r)) / 60);
  const impactos = varios(r, 'impactos');
  const saude = um(r, 'saude');

  /* Pontos identificados: só o que a mãe de fato respondeu */
  const pontos: { t: string; d: string }[] = [];
  const desp = um(r, 'despertares');
  if (desp && desp !== '0') pontos.push({ t: desp === 'perdi' ? 'Despertares incontáveis na madrugada' : `${({ '2': '2 a 3', '4': '4 a 5', '6': '6 ou mais' } as Record<string, string>)[desp]} despertares por noite`, d: 'O sono dele (e o seu) é interrompido várias vezes, toda noite.' });
  const b = um(r, 'berco');
  if (b && b !== 'aceita') pontos.push({ t: ({ encosta: 'Acorda ao encostar no berço', chora: 'Rejeita o berço com choro', minutos: 'Não sustenta o sono no berço', lado: 'Só aceita o berço com você ao lado', cama: 'Termina a noite na sua cama' } as Record<string, string>)[b] || 'Dificuldade com o berço', d: 'O berço ainda não é um lugar onde ele sabe adormecer sozinho.' });
  pontos.push({ t: `Dependência de ${PERFIS[perfil].muleta}`, d: `É assim que ele aprendeu a pegar no sono e é isso que ele procura de novo a cada despertar.` });
  const tp = um(r, 'tempo');
  if (tp === '60' || tp === '90' || tp === 'nunca') pontos.push({ t: tp === 'nunca' ? 'Hora de dormir imprevisível' : tp === '90' ? 'Mais de 1 hora para adormecer' : 'Até 1 hora para adormecer', d: 'Boa parte da sua noite vai embora só tentando fazê-lo dormir.' });
  const rt = um(r, 'rotina');
  if (rt && rt !== 'tem') pontos.push({ t: 'Rotina de sono desorganizada', d: 'Sem uma sequência previsível, o corpo dele não reconhece a hora de desligar.' });
  const sn = um(r, 'sonecas');
  if (sn === 'curtas' || sn === 'colo' || sn === 'resiste' || sn === 'varia') pontos.push({ t: sn === 'curtas' ? 'Sonecas curtas durante o dia' : sn === 'colo' ? 'Sonecas só no colo' : 'Sonecas irregulares', d: 'O sono do dia desregulado chega à noite em forma de cansaço e agitação.' });
  if (impactos.length >= 2) pontos.push({ t: 'Sobrecarga física e emocional materna', d: `Você marcou ${impactos.length} efeitos da falta de sono na sua vida.` });
  if (meses >= 3) pontos.push({ t: 'Dificuldade persistente há meses', d: 'Não é uma fase ruim: o padrão já se instalou na rotina da família.' });

  /* Textos personalizados */
  const dur = ({ '0': 'há algumas semanas', '2': 'há 1 a 3 meses', '4': 'há 3 a 6 meses', '9': 'há quase um ano', nasc: 'desde que ele nasceu' } as Record<string, string>)[um(r, 'duracao')] || 'há algum tempo';
  const resumo = `Pelas suas respostas, ${filho} apresenta um padrão de ${PERFIS[perfil].curto}: ${PERFIS[perfil].problema}. Isso acontece ${dur}, e a falta de descanso já está afetando a sua rotina.`;

  const medo = um(r, 'medo');
  const respostaMedo = ({
    choro: 'Você disse que tem medo de que ele chore muito. O protocolo trabalha com transições graduais e acolhimento: você não vai precisar deixá-lo chorando sozinho.',
    abandono: 'Você disse que tem medo de que ele se sinta abandonado. Por isso o método reduz sua participação aos poucos, sem nunca tirar o acolhimento de uma vez.',
    amamentar: 'Você disse que tem medo de precisar parar de amamentar. O protocolo não exige desmame nem a retirada das mamadas necessárias.',
    funcionar: 'Você disse que tem medo de que não funcione com o seu filho. Por isso o plano tem trilhas por perfil e por idade, e você repete uma etapa sempre que ele precisar.',
    dificil: 'Você disse que tem medo de que seja difícil. O plano é dividido em 7 noites, com um passo pequeno por noite e checklist do que fazer.',
    frustrar: 'Você disse que tem medo de se frustrar de novo. A diferença aqui é a ordem: em vez de uma dica solta por noite, você segue uma sequência com começo, meio e fim.',
  } as Record<string, string>)[medo] || 'O protocolo trabalha com transições graduais e acolhimento, sem precisar deixá-lo chorando sozinho.';

  const tentou = varios(r, 'tentou');
  const respostaTentou = tentou.length
    ? `Você já tentou ${tentou.length >= 3 ? 'várias coisas' : tentou.length === 2 ? 'duas abordagens' : 'uma abordagem'} e o sono não se sustentou. Isso não é falha sua: técnica isolada, fora de ordem, não muda um padrão que já se instalou.`
    : 'Mudar um padrão de sono não depende de uma técnica isolada, e sim da ordem em que as mudanças são feitas.';

  const desejo = ({
    noite: 'dormir a noite inteira', berco: 'colocá-lo no berço sem que ele acorde', rapido: 'não passar horas tentando fazê-lo dormir',
    livre: 'ter algumas horas livres depois que ele dorme', energia: 'acordar com mais disposição', familia: 'uma rotina mais tranquila para a família',
  } as Record<string, string>)[um(r, 'desejo')] || 'voltar a ter noites tranquilas';

  const alertaSaude = saude === 'prematuro' || saude === 'doente'
    ? 'Como você indicou uma necessidade de saúde, converse com o pediatra antes de mudar a rotina. O protocolo traz as adaptações para aplicar com o aval dele.'
    : saude === 'mamadas' || bebeNovo
      ? 'O plano respeita as mamadas noturnas que ainda são necessárias para a idade dele: o objetivo é mudar a forma de adormecer, não tirar alimento.'
      : '';

  return { perfil, p: PERFIS[perfil], pts, pct, nivel, filho, maior, bebeNovo, meses, noites, despertares, horasNinar, pontos: pontos.slice(0, 6), impactos, resumo, respostaMedo, respostaTentou, desejo, alertaSaude, sonecasRuins: ['curtas', 'colo', 'resiste', 'varia'].includes(sn) };
}
