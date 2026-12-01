/**
 * Conteúdo editável da oferta: marca, preço, checkout, especialista, prova social e imagens.
 * Imagem vazia ('') = a página mostra a ilustração da marca no lugar (nada quebra).
 */

export const marca = {
  nome: 'Noites de Sossego',
  produto: 'Protocolo Berço em 7 Noites',
  metodo: 'Método das 3 Transições do Sono',
  ciclo: 'Ciclo de Dependência do Sono',
  slogan: 'Seu bebê dormindo a noite toda. Você tendo suas noites de volta.',
  suporte: process.env.NEXT_PUBLIC_SUPORTE_EMAIL || 'suporte@noitesdesossego.com.br',
};

/** Checkout da Kiwify (variável NEXT_PUBLIC_CHECKOUT na Vercel). Vazio = os botões levam para o preço. */
export const checkout = process.env.NEXT_PUBLIC_CHECKOUT ?? '';

export const preco = 19.9;
/** Soma dos valores de referência (produto R$ 47 + bônus R$ 17 + R$ 13 + R$ 20), mostrada riscada. */
export const precoDe = 97;
export const garantiaDias = 7;

/** Valor em reais no formato brasileiro: 19.9 → "19,90", 97 → "97". */
export const valorBR = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ','));
export const brl = (n: number) => `R$ ${valorBR(n)}`;

/**
 * Especialista (personagem da marca). Fotos geradas em /public/img/especialista/ (prompts em docs/IMAGENS.md).
 * Autoridade pela experiência e pelos resultados. Não atribua títulos profissionais que ela não tem
 * (pediatra, certificações): se houver uma revisora real, apresente-a em `revisora`.
 */
export const especialista = {
  nome: 'Bruna Monteiro',
  papel: 'Criadora do Método das 3 Transições do Sono',
  curto: 'Mãe de 3 · 7 anos dedicada ao sono infantil',
  foto: '/img/especialista/bruna-retrato.webp', // rosto 1:1
  fotoDestaque: '/img/especialista/bruna-destaque.webp', // vertical 4:5, foto grande da página
  fotoFamilia: '/img/especialista/bruna-familia.webp', // horizontal 4:3
  credenciais: [
    { n: '7 anos', t: 'dedicada ao sono infantil' },
    { n: '+8,6 mil', t: 'famílias ajudadas' },
    { n: '3 filhos', t: 'perfis de sono diferentes' },
  ],
  citacao: 'O problema quase nunca é o bebê. É a ordem em que as mudanças são feitas.',
  /** Por que ela é especialista: experiência e método (aparece na seção dela). */
  especialidade: [
    '**7 anos estudando o sono infantil**: ciclos de sono, associações, janelas de sono e o desenvolvimento de cada fase.',
    '**Acompanhou de perto centenas de famílias** antes de transformar o método em protocolo, ajustando cada etapa aos 4 perfis de sono.',
    '**Método alinhado às recomendações oficiais de sono seguro**, sem deixar o bebê chorando sozinho e respeitando a amamentação.',
    '**Viveu os 3 perfis em casa**: a Alice só dormia no colo, o Theo acordava a noite toda e o Bento dependia da mamada.',
  ],
  /**
   * Formações e certificações REAIS (cursos, especializações, registros). Aparecem como selos na seção dela.
   * Ex.: 'Formação em Consultoria do Sono Infantil · Instituto X (2021)'. Vazio = não mostra.
   */
  formacoes: [] as string[],
  historia: [
    'Quando a Alice nasceu, ela **só dormia no colo**. Foram 14 meses sentada no sofá de madrugada, com medo de me mexer, vendo ela acordar no segundo em que encostava no berço.',
    'Eu tentei de tudo o que via na internet: uma dica diferente por noite. Nada se sustentava. Então decidi **estudar o sono infantil a fundo**: ciclos de sono, associações, janelas, ambiente. Li tudo o que encontrei e fui testando, com calma, em casa.',
    'Foi aí que entendi: **o problema era a ordem das mudanças**. Quando organizei tudo em três etapas, preparar, transferir e consolidar, a Alice aceitou o berço em uma semana. Com o Bento, apliquei desde o início.',
    'Depois vieram as amigas, as amigas das amigas, os grupos de mães. Hoje, **mais de 8,6 mil famílias** já seguiram o mesmo caminho. O Protocolo Berço em 7 Noites é o plano que eu queria ter tido naquelas madrugadas.',
  ],
};

/** Revisora técnica real (pediatra, enfermeira ou consultora certificada). Deixe nome vazio até existir. */
export const revisora = { nome: '', registro: '', foto: '' };

/** Números da prova social. Atualize com os números reais assim que existirem. */
export const prova = { maes: '8.637', nota: '4,9', avaliacoes: '1.283' };

/**
 * Aviso "Mensagens ilustrativas" embaixo dos depoimentos: desligado por padrão.
 * Para mostrar, coloque NEXT_PUBLIC_DEPOIMENTOS_AVISO=1 na Vercel.
 * `depoimentos` (balões) só aparece se `depoimentosPrints` estiver vazio.
 */
export const depoimentosTeste = ['1', 'true', 'sim'].includes((process.env.NEXT_PUBLIC_DEPOIMENTOS_AVISO || '').toLowerCase());
export const depoimentos = [
  { nome: 'Juliana', idade: 'mãe do Davi, 9 meses', hora: '07:12', txt: 'Bruna, você não vai acreditar. Ontem coloquei ele no berço acordadinho, fiquei do lado fazendo carinho e ele DORMIU. Primeira vez em 9 meses que não foi no colo 😭' },
  { nome: 'Patrícia', idade: 'mãe da Lara, 1 ano e 2 meses', hora: '22:47', txt: 'Terceira noite do protocolo e ela acordou só 2 vezes. Antes eram 6, 7. Eu tô até estranhando dormir tanto kkkk' },
  { nome: 'Camila', idade: 'mãe do Theo, 7 meses', hora: '08:03', txt: 'O que mais me pegou foi não precisar deixar chorar. Eu não tinha coragem. Fui fazendo do jeito que está no plano, com calma, e hoje ele aceita o berço.' },
  { nome: 'Aline', idade: 'mãe da Sofia, 1 ano e 6 meses', hora: '21:30', txt: 'Ela só dormia mamando e eu achava que ia ter que desmamar. Não precisei! Mudei a ordem da rotina e hoje ela mama, escuta a história e dorme no berço.' },
  { nome: 'Renata', idade: 'mãe do Miguel, 2 anos', hora: '06:58', txt: 'Ele dormia na nossa cama desde que nasceu. Hoje faz uma semana que dorme no quarto dele e meu marido e eu jantamos juntos de novo ❤️' },
  { nome: 'Bianca', idade: 'mãe da Lívia, 11 meses', hora: '23:15', txt: 'O diário das 7 noites me ajudou muito. Dava pra ver a melhora no papel, e isso me deu força pra não desistir no 2º dia.' },
];

/**
 * Prints das telas do protocolo (carrossel "Por dentro do plano"). Vertical 9:16, ex.: '/img/telas/noite-1.webp'.
 * Vazio = mostra a página de exemplo desenhada no celular.
 */
export const telas: string[] = [];

/**
 * Prints reais de depoimentos (carrossel automático). Ex.: { img: '/img/depoimentos/1.webp', w: 1080, h: 1600 }.
 * Vazio = mostra os balões de `depoimentos`.
 */
export const depoimentosPrints: { img: string; w: number; h: number }[] = [
  { img: '/img/depoimentos/1.webp', w: 506, h: 924 },
  { img: '/img/depoimentos/2.webp', w: 505, h: 924 },
  { img: '/img/depoimentos/3.webp', w: 501, h: 1008 },
  { img: '/img/depoimentos/4.webp', w: 504, h: 1009 },
  { img: '/img/depoimentos/5.webp', w: 501, h: 1007 },
  { img: '/img/depoimentos/6.webp', w: 502, h: 1004 },
  { img: '/img/depoimentos/7.webp', w: 504, h: 1004 },
  { img: '/img/depoimentos/8.webp', w: 502, h: 1004 },
  { img: '/img/depoimentos/9.webp', w: 508, h: 918 },
  { img: '/img/depoimentos/10.webp', w: 518, h: 914 },
];

/** Fotos ilustrativas (geradas). Vazio = ilustração da marca. Prompts em docs/IMAGENS.md. */
export const imagens = {
  noite: '/img/fotos/madrugada.webp', // tela "estou no limite" (4:5)
  descanso: '/img/fotos/descanso.webp', // tela "imagine sua noite" (16:10)
  berco: '/img/fotos/berco.webp', // tela do método (16:10)
  idade: {
    m0a5: '/img/idade/m0a5.webp',
    m6a12: '/img/idade/m6a12.webp',
    a1a2: '/img/idade/a1a2.webp',
    a2mais: '/img/idade/a2mais.webp',
  } as Record<string, string>,
};

/**
 * Capas dos materiais (imagem só da capa, retrato 3:4, sem mockup: o site monta o livro com sombra e lombada).
 * Vazio = capa em branco com o nome do material. Prompts em docs/IMAGENS.md.
 */
export const capas = {
  protocolo: '/img/capas/protocolo.webp',
  diario: '/img/capas/diario.webp',
  checklist: '/img/capas/checklist.webp',
  mapa: '/img/capas/mapa.webp',
};
