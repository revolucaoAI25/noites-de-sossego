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
/** Soma dos valores de referência (produto + bônus), mostrada riscada. */
export const precoDe = 97;
/** Preço depois do lote de lançamento (aparece como "próximo lote"). */
export const precoProximo = 37;
export const garantiaDias = 7;

/** Valor em reais no formato brasileiro: 19.9 → "19,90", 97 → "97". */
export const valorBR = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ','));
export const brl = (n: number) => `R$ ${valorBR(n)}`;

/**
 * Especialista (personagem da marca). Trocar pelas fotos geradas em /public/img/especialista/.
 * Não atribua títulos profissionais que ela não tem: se houver uma revisora real, apresente-a em `revisora`.
 */
export const especialista = {
  nome: 'Helena Prado',
  papel: 'Criadora do Noites de Sossego · mãe de 3',
  foto: '', // ex.: '/img/especialista/retrato.webp' (rosto, 1:1)
  fotoFamilia: '', // ex.: '/img/especialista/com-bebe.webp' (vertical 4:5)
  historia: [
    'Quando a Alice nasceu, eu achei que já sabia tudo: era meu segundo filho. Só que ela só dormia no colo. Eu passava a noite sentada no sofá, com medo de me mexer, e ela acordava no segundo em que encostava no berço.',
    'Foram 14 meses assim. Eu cochilava em pé, perdia a paciência com o meu filho mais velho e chorava escondida no banho. Tentei tudo que via na internet, uma dica diferente por noite, e nada se sustentava.',
    'O que mudou foi entender que o problema não era a Alice, era a ordem das coisas. Quando eu organizei as mudanças em etapas, preparar, transferir e consolidar, ela começou a aceitar o berço. Em uma semana, eu voltei a dormir na minha cama.',
    'Depois vieram as amigas, as amigas das amigas e, quando o Bento nasceu, eu apliquei o mesmo caminho desde o início. Foi daí que nasceu o Protocolo Berço em 7 Noites: o plano que eu queria ter tido naquelas madrugadas.',
  ],
};

/** Revisora técnica real (pediatra, enfermeira ou consultora certificada). Deixe nome vazio até existir. */
export const revisora = { nome: '', registro: '', foto: '' };

/** Números da prova social. Atualize com os números reais assim que existirem. */
export const prova = { maes: '8.400', nota: '4,9', avaliacoes: '1.312' };

/**
 * Depoimentos em formato de conversa. Enquanto não houver relatos reais autorizados,
 * mantenha `depoimentosTeste = true` (os balões aparecem como exemplo de aplicação).
 */
export const depoimentosTeste = true;
export const depoimentos = [
  { nome: 'Juliana', idade: 'mãe do Davi, 9 meses', hora: '07:12', txt: 'Helena, você não vai acreditar. Ontem coloquei ele no berço acordadinho, fiquei do lado fazendo carinho e ele DORMIU. Primeira vez em 9 meses que não foi no colo 😭' },
  { nome: 'Patrícia', idade: 'mãe da Lara, 1 ano e 2 meses', hora: '22:47', txt: 'Terceira noite do protocolo e ela acordou só 2 vezes. Antes eram 6, 7. Eu tô até estranhando dormir tanto kkkk' },
  { nome: 'Camila', idade: 'mãe do Theo, 7 meses', hora: '08:03', txt: 'O que mais me pegou foi não precisar deixar chorar. Eu não tinha coragem. Fui fazendo do jeito que está no plano, com calma, e hoje ele aceita o berço.' },
  { nome: 'Aline', idade: 'mãe da Sofia, 1 ano e 6 meses', hora: '21:30', txt: 'Ela só dormia mamando e eu achava que ia ter que desmamar. Não precisei! Mudei a ordem da rotina e hoje ela mama, escuta a história e dorme no berço.' },
  { nome: 'Renata', idade: 'mãe do Miguel, 2 anos', hora: '06:58', txt: 'Ele dormia na nossa cama desde que nasceu. Hoje faz uma semana que dorme no quarto dele e meu marido e eu jantamos juntos de novo ❤️' },
  { nome: 'Bianca', idade: 'mãe da Helena, 11 meses', hora: '23:15', txt: 'O diário das 7 noites me ajudou muito. Dava pra ver a melhora no papel, e isso me deu força pra não desistir no 2º dia.' },
];

/** Fotos (bancos de imagem ou geradas). Vazio = ilustração da marca. */
export const imagens = {
  heroMae: '', // mãe com bebê dormindo no colo (vertical 4:5)
  noite: '', // mãe cansada, madrugada, luz de abajur (vertical)
  descanso: '', // mulher relaxada, banho/sofá/cama tranquila (vertical)
  idade: {
    ate3m: '',
    m4a5: '',
    m6a12: '',
    a1a2: '',
    a2a3: '',
    mais3: '',
  } as Record<string, string>,
};

/**
 * Capas dos materiais (imagem só da capa, retrato 3:4, sem mockup: o site monta o livro com sombra e lombada).
 * Vazio = capa em branco com o nome do material. Prompts em docs/IMAGENS.md.
 */
export const capas = {
  protocolo: '', // /img/capas/protocolo.webp
  diario: '', // /img/capas/diario.webp
  checklist: '', // /img/capas/checklist.webp
  mapa: '', // /img/capas/mapa.webp
};
