/**
 * Perguntas do quiz e regras do diagnóstico.
 * Nenhuma resposta sai do navegador (nada vai para plataformas de anúncio).
 */

export type Op = { v: string; t: string; /** ícone (lucide) */ i?: string; /** selo curto no lugar do ícone */ n?: string };
export type Pergunta = { id: string; titulo: string; sub?: string; ops: Op[]; multi?: boolean; cta?: string };

export const IDADES: Op[] = [
  { v: 'm0a5', t: 'Até 5 meses', n: '0–5m' },
  { v: 'm6a12', t: '6 a 12 meses', n: '6–12m' },
  { v: 'a1a2', t: '1 a 2 anos', n: '1–2a' },
  { v: 'a2mais', t: '2 anos ou mais', n: '2a+' },
];

/** Máximo de 5 opções por pergunta, com texto curto. */
export const P: Record<string, Pergunta> = {
  noites: {
    id: 'noites', titulo: 'Qual frase mais parece com as noites na sua casa?',
    ops: [
      { v: 'colo', t: 'Só dorme no colo', i: 'HandHeart' },
      { v: 'mama', t: 'Só dorme mamando', i: 'Milk' },
      { v: 'acorda', t: 'Acorda muitas vezes à noite', i: 'MoonStar' },
      { v: 'demora', t: 'Demora muito para pegar no sono', i: 'Hourglass' },
      { v: 'berco', t: 'Não aceita o berço', i: 'BedSingle' },
    ],
  },
  adormece: {
    id: 'adormece', titulo: 'Como ele costuma pegar no sono?',
    ops: [
      { v: 'mama', t: 'Mamando (peito ou mamadeira)', i: 'Milk' },
      { v: 'colo', t: 'No colo ou sendo embalado', i: 'HandHeart' },
      { v: 'lado', t: 'Comigo ao lado ou no quarto', i: 'BedDouble' },
      { v: 'sozinho', t: 'Sozinho, mas acorda depois', i: 'Repeat' },
      { v: 'varia', t: 'Cada noite de um jeito', i: 'Shuffle' },
    ],
  },
  despertares: {
    id: 'despertares', titulo: 'Quantas vezes ele acorda de madrugada?',
    ops: [
      { v: '0', t: 'Nenhuma ou 1 vez', n: '0–1' },
      { v: '2', t: '2 a 3 vezes', n: '2–3' },
      { v: '4', t: '4 a 5 vezes', n: '4–5' },
      { v: '6', t: '6 vezes ou mais', n: '6+' },
      { v: 'perdi', t: 'Já perdi a conta', n: '∞' },
    ],
  },
  tempo: {
    id: 'tempo', titulo: 'Quanto tempo você leva para fazê-lo dormir?',
    ops: [
      { v: '15', t: 'Menos de 15 minutos', i: 'Clock2' },
      { v: '30', t: '15 a 30 minutos', i: 'Clock4' },
      { v: '60', t: '30 minutos a 1 hora', i: 'Clock6' },
      { v: '90', t: 'Mais de 1 hora', i: 'Clock10' },
    ],
  },
  berco: {
    id: 'berco', titulo: 'E quando você tenta colocá-lo no berço?',
    ops: [
      { v: 'encosta', t: 'Acorda ao encostar no colchão', i: 'Zap' },
      { v: 'chora', t: 'Começa a chorar', i: 'CloudRain' },
      { v: 'minutos', t: 'Dorme uns minutos e acorda', i: 'Repeat' },
      { v: 'lado', t: 'Só fica se eu ficar do lado', i: 'HeartHandshake' },
      { v: 'cama', t: 'Acaba indo para a minha cama', i: 'BedDouble' },
    ],
  },
  duracao: {
    id: 'duracao', titulo: 'Há quanto tempo as noites estão assim?',
    ops: [
      { v: '0', t: 'Algumas semanas', i: 'Calendar' },
      { v: '2', t: '1 a 3 meses', i: 'CalendarDays' },
      { v: '4', t: '3 a 6 meses', i: 'CalendarRange' },
      { v: '9', t: 'Mais de 6 meses', i: 'CalendarClock' },
      { v: 'nasc', t: 'Desde que ele nasceu', i: 'Baby' },
    ],
  },
  impactos: {
    id: 'impactos', titulo: 'O que a falta de sono tem feito com você?', sub: 'Marque tudo o que sente. Ninguém vai ver.', multi: true,
    ops: [
      { v: 'cansada', t: 'Cansaço o dia inteiro', i: 'BatteryLow' },
      { v: 'paciencia', t: 'Menos paciência', i: 'Flame' },
      { v: 'tempo', t: 'Zero tempo para mim', i: 'Hourglass' },
      { v: 'relacao', t: 'Relacionamento abalado', i: 'HeartCrack' },
      { v: 'culpa', t: 'Culpa e sobrecarga', i: 'Weight' },
    ],
  },
  sonecas: {
    id: 'sonecas', titulo: 'E as sonecas durante o dia?',
    ops: [
      { v: 'bem', t: 'Dorme bem de dia', i: 'Sun' },
      { v: 'curtas', t: 'Curtas, de 20 a 30 minutos', i: 'Timer' },
      { v: 'colo', t: 'Só no colo', i: 'HandHeart' },
      { v: 'resiste', t: 'Resiste muito para dormir', i: 'Hand' },
      { v: 'varia', t: 'Cada dia de um jeito', i: 'Shuffle' },
    ],
  },
  tentou: {
    id: 'tentou', titulo: 'O que você já tentou?', sub: 'Pode marcar mais de uma.', multi: true,
    ops: [
      { v: 'horarios', t: 'Mudar os horários', i: 'AlarmClock' },
      { v: 'ruido', t: 'Música ou ruído branco', i: 'Music' },
      { v: 'internet', t: 'Dicas da internet', i: 'Smartphone' },
      { v: 'ritual', t: 'Rotina antes de dormir', i: 'Bath' },
      { v: 'tudo', t: 'Já tentei de tudo', i: 'CircleHelp' },
    ],
  },
  medo: {
    id: 'medo', titulo: 'Qual é o seu maior medo ao mudar o sono dele?',
    ops: [
      { v: 'choro', t: 'Que ele chore muito', i: 'CloudRain' },
      { v: 'abandono', t: 'Que se sinta abandonado', i: 'HeartHandshake' },
      { v: 'amamentar', t: 'Ter que parar de amamentar', i: 'Milk' },
      { v: 'funcionar', t: 'Não funcionar com ele', i: 'CircleHelp' },
      { v: 'frustrar', t: 'Me frustrar de novo', i: 'RotateCcw' },
    ],
  },
  desejo: {
    id: 'desejo', titulo: 'O que mais faria diferença para você agora?', cta: 'Ver meu diagnóstico',
    ops: [
      { v: 'noite', t: 'Dormir a noite inteira', i: 'Moon' },
      { v: 'berco', t: 'Berço sem ele acordar', i: 'BedSingle' },
      { v: 'rapido', t: 'Fazê-lo dormir rápido', i: 'Timer' },
      { v: 'livre', t: 'Ter horas livres à noite', i: 'Coffee' },
      { v: 'energia', t: 'Acordar com energia', i: 'Sunrise' },
    ],
  },
};

/**
 * Ordem das telas. 'q:' pergunta, 't:' tela de transição (autoridade, emoção, mecanismo, solução).
 * 12 perguntas: "rotina" e "saúde" saíram (pouco sinal; a nota de mamadas e saúde agora aparece sempre no diagnóstico e no FAQ).
 */
export const PASSOS = [
  'q:idade', 't:prova', 'q:noites', 'q:adormece', 't:limite', 'q:despertares', 'q:tempo', 'q:berco', 'q:duracao',
  'q:impactos', 't:imagine', 'q:sonecas', 'q:tentou', 't:ciclo', 'q:medo', 't:transicoes', 'q:desejo',
] as const;
export type Passo = (typeof PASSOS)[number];

export type Respostas = Partial<Record<string, string | string[]>>;

/* ============================== DIAGNÓSTICO ============================== */

export type Perfil = 'colo' | 'mama' | 'presenca' | 'fragmentado';

export const PERFIS: Record<Perfil, { nome: string; curto: string; problema: string; caminho: string; primeira: string; muleta: string; dep: string; foco: string }> = {
  colo: {
    nome: 'Sono Dependente de Colo', curto: 'dependência de colo',
    problema: 'ele aprendeu a adormecer no colo e no embalo, e precisa dessa mesma condição toda vez que desperta',
    caminho: 'preparar o ambiente, introduzir novas formas de conforto e construir familiaridade com o berço, aos poucos',
    primeira: 'Preparar a rotina e introduzir novas formas de conforto fora do colo',
    muleta: 'o colo e o embalo', dep: 'Dependência do colo e do embalo', foco: 'a transição do colo para o berço',
  },
  mama: {
    nome: 'Sono Associado à Alimentação', curto: 'associação com a mamada',
    problema: 'o peito ou a mamadeira viraram o principal sinal de sono, e ele procura a mamada para voltar a dormir',
    caminho: 'criar novos sinais de sono e separar aos poucos a mamada do adormecer, sem precisar desmamar',
    primeira: 'Mudar a ordem da rotina para que a mamada deixe de ser o último passo antes de dormir',
    muleta: 'a mamada', dep: 'Dependência da mamada para dormir', foco: 'novos sinais de sono, preservando a amamentação',
  },
  presenca: {
    nome: 'Sono Dependente de Presença', curto: 'dependência de presença',
    problema: 'ele só se sente seguro para adormecer com você deitada ao lado ou dentro do quarto',
    caminho: 'construir autonomia de forma progressiva, mantendo o acolhimento em cada etapa',
    primeira: 'Criar um ritual previsível e reduzir sua participação de forma gradual',
    muleta: 'a sua presença', dep: 'Dependência da sua presença', foco: 'autonomia gradual, sem abandono',
  },
  fragmentado: {
    nome: 'Sono Fragmentado', curto: 'sono fragmentado',
    problema: 'ele até adormece, mas não consegue emendar os ciclos de sono e desperta várias vezes na madrugada',
    caminho: 'ajustar a rotina, o ambiente e as associações que fazem os despertares se repetirem',
    primeira: 'Mapear os despertares e ajustar a rotina do dia que interfere na noite',
    muleta: 'ajuda a cada despertar', dep: 'Precisa de ajuda a cada despertar', foco: 'organizar as madrugadas',
  },
};

const um = (r: Respostas, k: string) => (typeof r[k] === 'string' ? (r[k] as string) : '');
const varios = (r: Respostas, k: string) => (Array.isArray(r[k]) ? (r[k] as string[]) : []);

export function perfilDe(r: Respostas): Perfil {
  const a = um(r, 'adormece');
  const n = um(r, 'noites');
  if (a === 'mama' || (a === 'varia' && n === 'mama')) return 'mama';
  if (a === 'colo' || (a === 'varia' && n === 'colo')) return 'colo';
  if (a === 'lado') return 'presenca';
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
  return ({ '15': 12, '30': 25, '60': 45, '90': 75 } as Record<string, number>)[um(r, 'tempo')] ?? 30;
}
/** Meses de dificuldade (usa a idade quando é "desde que nasceu"). */
export function mesesDificuldade(r: Respostas) {
  const d = um(r, 'duracao');
  if (d === 'nasc') return ({ m0a5: 3, m6a12: 9, a1a2: 18, a2mais: 30 } as Record<string, number>)[um(r, 'idade')] ?? 8;
  return ({ '0': 0.75, '2': 2, '4': 4.5, '9': 10 } as Record<string, number>)[d] ?? 3;
}

/**
 * Índice interno de sobrecarga (0 a 12), como no briefing.
 * O resultado exibido é sempre de alerta: a pontuação só decide a intensidade do texto e a posição no medidor.
 */
export function indice(r: Respostas) {
  const d = ({ '0': 0, '2': 1, '4': 2, '6': 3, perdi: 3 } as Record<string, number>)[um(r, 'despertares')] ?? 1;
  const t = ({ '15': 0, '30': 1, '60': 2, '90': 3 } as Record<string, number>)[um(r, 'tempo')] ?? 1;
  const du = ({ '0': 0, '2': 1, '4': 2, '9': 3, nasc: 3 } as Record<string, number>)[um(r, 'duracao')] ?? 1;
  const n = varios(r, 'impactos').length;
  const i = n <= 1 ? 0 : n <= 2 ? 1 : n <= 3 ? 2 : 3;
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
  const bebeNovo = idade === 'm0a5';
  const maior = idade === 'a2mais';
  const filho = maior ? 'seu filho' : 'seu bebê';
  const meses = mesesDificuldade(r);
  const noites = Math.max(7, Math.round(meses * 30));
  const despertares = Math.round(noites * despertaresNoite(r));
  const horasNinar = Math.round((noites * minutosNinar(r)) / 60);
  const impactos = varios(r, 'impactos');

  /* Causas identificadas: só o que a mãe de fato respondeu (no máximo 4, curtas) */
  const pontos: { t: string; d: string }[] = [];
  pontos.push({ t: PERFIS[perfil].dep, d: 'É o que ele procura de novo a cada despertar.' });
  const desp = um(r, 'despertares');
  if (desp && desp !== '0') pontos.push({ t: desp === 'perdi' ? 'Despertares incontáveis' : `${({ '2': '2 a 3', '4': '4 a 5', '6': '6 ou mais' } as Record<string, string>)[desp]} despertares por noite`, d: 'O sono de vocês dois é interrompido toda noite.' });
  const b = um(r, 'berco');
  if (b) pontos.push({ t: ({ encosta: 'Acorda ao encostar no berço', chora: 'Rejeita o berço', minutos: 'Não sustenta o sono no berço', lado: 'Só aceita o berço com você ao lado', cama: 'Termina a noite na sua cama' } as Record<string, string>)[b] || 'Dificuldade com o berço', d: 'O berço ainda não é um lugar onde ele sabe adormecer.' });
  const tp = um(r, 'tempo');
  if (tp === '60' || tp === '90') pontos.push({ t: tp === '90' ? 'Mais de 1 hora para adormecer' : 'Até 1 hora para adormecer', d: 'Boa parte da sua noite vai embora só nisso.' });
  const sn = um(r, 'sonecas');
  if (['curtas', 'colo', 'resiste', 'varia'].includes(sn)) pontos.push({ t: sn === 'curtas' ? 'Sonecas curtas de dia' : sn === 'colo' ? 'Sonecas só no colo' : 'Sonecas irregulares', d: 'O dia desregulado chega à noite como agitação.' });
  if (impactos.length >= 2) pontos.push({ t: 'Sobrecarga materna', d: `Você marcou ${impactos.length} efeitos da falta de sono.` });

  const dur = ({ '0': 'há algumas semanas', '2': 'há 1 a 3 meses', '4': 'há 3 a 6 meses', '9': 'há mais de 6 meses', nasc: 'desde que ele nasceu' } as Record<string, string>)[um(r, 'duracao')] || 'há algum tempo';

  const medo = um(r, 'medo');
  const respostaMedo = ({
    choro: { t: 'Sem deixá-lo chorando sozinho', d: 'As mudanças são graduais e você fica por perto em cada etapa.' },
    abandono: { t: 'Sem ele se sentir abandonado', d: 'Sua participação diminui aos poucos, nunca de uma vez.' },
    amamentar: { t: 'Sem parar de amamentar', d: 'O protocolo não exige desmame nem tirar as mamadas necessárias.' },
    funcionar: { t: 'Feito para o perfil dele', d: 'Trilhas por perfil e por idade, e você repete a etapa quando precisar.' },
    frustrar: { t: 'Uma sequência, não mais uma dica', d: 'Começo, meio e fim, na ordem certa, em vez de testar algo novo a cada noite.' },
  } as Record<string, { t: string; d: string }>)[medo] || { t: 'Sem deixá-lo chorando sozinho', d: 'As mudanças são graduais e você fica por perto em cada etapa.' };

  const tentou = varios(r, 'tentou');
  const respostaTentou = tentou.length
    ? 'Não é falha sua: técnica isolada, fora de ordem, não muda um padrão que já se instalou.'
    : 'Mudar um padrão de sono não depende de uma técnica isolada, e sim da ordem das mudanças.';

  const desejo = ({
    noite: 'dormir a noite inteira', berco: 'colocá-lo no berço sem que ele acorde', rapido: 'fazê-lo dormir rápido',
    livre: 'ter horas livres à noite', energia: 'acordar com energia',
  } as Record<string, string>)[um(r, 'desejo')] || 'voltar a ter noites tranquilas';

  const alertaSaude = bebeNovo || perfil === 'mama'
    ? 'Respeita as mamadas noturnas necessárias para a idade. Prematuro ou com condição de saúde? Aplique com o aval do pediatra.'
    : 'Prematuro ou com alguma condição de saúde? Aplique com o aval do pediatra: o protocolo traz as adaptações.';

  return { perfil, p: PERFIS[perfil], pts, pct, nivel, filho, maior, bebeNovo, meses, noites, despertares, horasNinar, pontos: pontos.slice(0, 4), impactos, dur, respostaMedo, respostaTentou, tentouAlgo: tentou.length > 0, desejo, alertaSaude };
}
