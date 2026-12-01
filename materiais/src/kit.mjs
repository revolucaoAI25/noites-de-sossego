// Material extra (order bump): Kit Dorme Mais Rápido. Rituais, massagem, cantigas, 7 histórias, cartões, sons e playlists.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { C, img, md, callout, lista, passos, cabeca, pagina, capaExtra, fotoFlex, estrelas } from './base.mjs';
import { linhaRitual } from './diagramas.mjs';

const M = 'Material extra · Kit Dorme Mais Rápido';

/** QR code em SVG (gerado pelo segno, em Python). */
const qr = (url) =>
  execFileSync('python3', ['-c', 'import segno,sys;print(segno.make(sys.argv[1],error="m").svg_inline(scale=2,border=0,dark="#262B49"))', url]).toString().trim();

/* ---------------------------------- Playlists ---------------------------------- */
export const PLAYLISTS = [
  {
    t: 'Ruídos contínuos para dormir', d: 'Som constante que disfarça barulhos da casa e da rua. Todos com tela preta.', cor: C.lavForte, bg: C.lavBg,
    v: [
      ['nMfPqeZjc2c', 'White Noise Black Screen (10 horas)', 'Relaxing White Noise', '392 mi de visualizações'],
      ['ZPznI4jmcns', 'Ruído branco, 10 horas, sem anúncio, tela preta', 'Puro Ruído Branco', '14 mi'],
      ['2wgg7KtzTrU', 'Pink Noise (ruído rosa), tela preta, 12 horas', 'DJ Grossman', '13 mi'],
      ['1S4YW6P7OKc', 'Ruído marrom, tela preta, 12 horas', 'SOM · Sons para relaxar', '3,4 mi'],
    ],
  },
  {
    t: 'Som do útero e "shhh"', d: 'Lembram o ambiente da barriga. Ótimos para recém-nascidos e cólica.', cor: C.rosaTx, bg: C.rosa,
    v: [
      ['Tf8aIQ5vckA', 'Som do útero, 12 horas, tela escura', 'Nathália Sutério', '5,5 mi'],
      ['f6P21sjvXYY', 'Som do útero, 3 horas, tela preta, sem anúncios', 'Grão de Gente', '2,2 mi'],
      ['tEqgs34dFnY', 'Shhh e ruído branco, 10 horas, tela escura', 'Baby Sleep Sounds', '37 mi'],
    ],
  },
  {
    t: 'Canções de ninar instrumentais', d: 'Melodias suaves para o ritual e para o começo do sono.', cor: C.sereno, bg: C.salviaBg,
    v: [
      ['nXqW5YvLO_I', '9 horas de canção de ninar com tela preta', 'Nature Studios', '37 mi'],
      ['QNzoaI_0ONQ', 'Brahms Lullaby, tela preta, 11 horas', 'Ian Bautista', '8 mi'],
      ['0Y0m2BDYKSo', 'Piano clássico suave, tela preta, 12 horas', 'Lullaby for babies', '9,1 mi'],
      ['XDT4-Xs4XXA', 'Música para acalmar bebês com cólica, tela preta', 'MeditarSons', '40 mi'],
    ],
  },
  {
    t: 'Chuva e natureza', d: 'Para quem prefere sons naturais ao ruído branco.', cor: C.ambarTx, bg: C.ambarCl,
    v: [
      ['ELY08moRqsw', 'Som de chuva para dormir, 24 horas, tela preta', 'Chuva Relaxante zzz', '61 mi'],
      ['QBw85okYkqc', 'Chuva na floresta enevoada, 10 horas', 'Natureza Relaxante', '20 mi'],
    ],
  },
  {
    t: 'Cantigas para você aprender', d: 'Para ouvir de dia e cantar à noite, com a sua voz. Não é para ele assistir.', cor: C.lavForte, bg: C.lavBg,
    v: [
      ['x3cZwk9VAzA', 'Nana neném, música de ninar', 'MundoDasCriancasTV', '36 mi'],
      ['EO8qk-b5VpE', 'As Corujas e mais canções de ninar', 'Um Herói do Coração', '59 mi'],
    ],
  },
  {
    t: 'Histórias para ouvir (2 anos ou mais)', d: 'Coloque o celular virado para baixo, longe da cama: só o áudio.', cor: C.sereno, bg: C.salviaBg,
    v: [
      ['xWym4nkzjKA', 'O coelhinho que queria dormir', 'Mundo Kids', '2,2 mi'],
      ['ZsrArs7zsAg', 'História para dormir: O presente mágico', 'Kidspace Tv', '3,9 mi'],
      ['urOwSI7aISM', 'A Joaninha Corajosa + Nina, a menina camaleão', 'Kidspace Tv', '1,2 mi'],
    ],
  },
];

/* ---------------------------------- Histórias ---------------------------------- */
const HISTORIAS = [
  {
    t: 'A Lua que apagava as luzes', foto: 'b-glowing-night-full-moon.jpg', pos: '50% 50%', idade: 'a partir de 1 ano', tema: 'a hora de dormir chegando',
    txt: [
      'Quando o sol ia descansar atrás dos morros, a Lua acordava devagarinho, espreguiçava os raios prateados e saía para o seu trabalho mais importante: **dar boa-noite à cidade**.',
      'Primeiro, ela passou pela padaria. "Boa noite, padaria", sussurrou. E a luz da padaria se apagou: *clic*.',
      'Depois, passou pela praça. "Boa noite, balanço. Boa noite, escorregador." E a luz do poste piscou e dormiu: *clic*.',
      'Passou pelo rio, que já cochilava, e pelo jardim, onde as flores fechavam as pétalas como mãozinhas. "Boa noite, flores." *Clic*.',
      'Por último, a Lua chegou bem pertinho de uma janela. Lá dentro tinha um quarto quentinho, um berço macio e uma criança chamada **(nome)**, de pijama, com os olhos ficando pesados.',
      'A Lua sorriu. "Boa noite, (nome). Eu vou ficar aqui no céu a noite inteira, cuidando do seu sono."',
      'E a última luz da casa se apagou, bem devagar: *clic*. Boa noite.',
    ],
    pergunta: 'Que luzes a Lua apagou hoje aqui em casa?',
  },
  {
    t: 'Boa noite, tudo', foto: 'b-bedroom-side-table-light.jpg', pos: '50% 50%', idade: 'a partir de 9 meses', tema: 'despedir-se do dia',
    txt: [
      'Era a hora mais calminha do dia. O banho já tinha acontecido, o pijama já estava vestido e **(nome)** estava pronto para dizer boa-noite a tudo.',
      '"Boa noite, janela." A janela fechou a cortina.',
      '"Boa noite, sapatinhos." Os sapatinhos ficaram lado a lado, quietinhos.',
      '"Boa noite, brinquedos." Os brinquedos entraram na cesta, um por um.',
      '"Boa noite, céu." O céu acendeu as estrelas, piscando bem devagar.',
      '"Boa noite, mamãe." A mamãe deu um beijo na testa, outro na bochecha e mais um no nariz.',
      '"Boa noite, berço." O berço abriu os braços de madeira e disse: "Pode vir, eu guardo o seu sono."',
      'E (nome) fechou os olhos, porque tudo, absolutamente tudo, já estava dormindo. Boa noite, tudo.',
    ],
    pergunta: 'Para quem mais vamos dar boa-noite?',
  },
  {
    t: 'O ursinho que contava estrelas', foto: 'a1a2.jpg', pos: '50% 40%', idade: 'a partir de 1 ano', tema: 'acalmar o corpo e a respiração',
    txt: [
      'O Ursinho Tobias tinha um segredo para dormir: **contar estrelas**. Mas não do jeito rápido. Do jeito ursinho: bem, bem devagar.',
      'Ele deitava, olhava pela janela e respirava fundo, enchendo a barriga como um balão. "Uma estrela", dizia, soltando o ar devagarinho.',
      'Respirava fundo de novo. "Duas estrelas." E a barriga descia, descia.',
      '"Três estrelas." As patinhas ficaram moles, moles.',
      '"Quatro estrelas." As orelhas relaxaram.',
      '"Cinco estrelas." Os olhos ficaram pesados como mel.',
      'Às vezes o Ursinho Tobias nem chegava à sexta estrela. Ele adormecia no meio do caminho, quentinho, enquanto as estrelas continuavam brilhando, só para ele.',
      'Vamos contar com o Tobias? Respira fundo, **(nome)**... uma estrela...',
    ],
    pergunta: 'Conte as estrelas com ele, respirando bem devagar.',
  },
  {
    t: 'A nuvem Algodão', foto: 'b-closeup-sleeping-baby.jpg', pos: '50% 45%', idade: 'a partir de 1 ano', tema: 'sentir-se seguro e aconchegado',
    txt: [
      'Lá no alto do céu morava uma nuvem pequenininha e fofinha chamada **Algodão**.',
      'Durante o dia, Algodão brincava de fazer formas: um coelho, um barco, um sorvete. Mas, quando a tarde ficava cor-de-rosa, ela ficava cansada.',
      'Então o vento, que era seu amigo, chegava cantando baixinho: "Shhh... shhh... hora de descansar, Algodão."',
      'Algodão se espalhava como um cobertor macio, bem devagar, e o vento a balançava de um lado para o outro, como um colo.',
      'Lá embaixo, as casas acendiam as luzes de dormir. E Algodão via, numa janela, **(nome)** deitado, quentinho, igualzinho a ela.',
      '"Você também está cansado?", perguntou a nuvem. E (nome) bocejou um bocejo bem grande.',
      'O vento cantou mais uma vez, "shhh... shhh...", e as duas, a nuvem e a criança, dormiram ao mesmo tempo. Uma no céu, outra no berço.',
    ],
    pergunta: 'Que forma a nuvem Algodão faria hoje?',
  },
  {
    t: 'O barquinho do sono', foto: 'b-sleeping-infant.jpg', pos: '50% 45%', idade: 'a partir de 2 anos', tema: 'deixar o dia ir embora',
    txt: [
      'Toda noite, quando os olhos de **(nome)** começam a pesar, um barquinho azul chega bem quietinho na beira da cama.',
      'Ele tem uma vela branca, um travesseiro de nuvem e uma lanterna que brilha da cor da lua.',
      '"Vamos navegar?", pergunta o barquinho. E (nome) sobe, levando só o que é importante: um abraço da mamãe e um sorriso do dia.',
      'O barquinho desliza por um mar bem calmo. A água faz *chuá... chuá...* devagarinho.',
      'Eles passam por uma ilha de peixinhos que já estão dormindo e por uma baleia que canta uma canção grave e lenta: *hummm... hummm...*',
      'O barquinho balança de um lado... e do outro... de um lado... e do outro.',
      'E, sem perceber, (nome) já está no porto mais bonito de todos: o **porto dos sonhos**, onde a gente fica até o sol voltar.',
    ],
    pergunta: 'O que você vai levar no barquinho hoje?',
  },
  {
    t: 'Dona Coruja e o silêncio da floresta', foto: 'descanso.jpg', pos: '50% 45%', idade: 'a partir de 2 anos', tema: 'todo mundo dorme',
    txt: [
      'Na floresta, quem cuida da noite é a **Dona Coruja**. Ela tem olhos grandes, penas macias e um jeito muito calmo de falar.',
      'Quando o céu escurece, ela voa de galho em galho, conferindo se todos estão prontos para dormir.',
      '"Dona Raposa, já está no seu cantinho?" "Já, Dona Coruja." "Boa noite, Dona Raposa."',
      '"Seu Coelho, já está na sua toca?" "Já, Dona Coruja." "Boa noite, Seu Coelho."',
      '"Passarinhos, já estão no ninho?" "Piu... já, Dona Coruja." "Boa noite, passarinhos."',
      'Depois de conferir todo mundo, a floresta ficou num silêncio tão gostoso que dava para ouvir as estrelas piscando.',
      'Dona Coruja olhou para a sua casa e perguntou baixinho: "E o **(nome)**, já está no berço?" Já, Dona Coruja. "Então boa noite, (nome). Eu fico de olho na floresta até amanhecer."',
    ],
    pergunta: 'Quem mais a Dona Coruja visitou hoje?',
  },
  {
    t: 'A estrelinha que cuidava de você', foto: 'bruna-familia.jpg', pos: '50% 40%', idade: 'a partir de 1 ano e meio', tema: 'separação: o amor continua quando a mamãe sai',
    txt: [
      'Quando **(nome)** nasceu, uma estrelinha nova acendeu no céu. Ela era pequena, mas tinha um brilho quentinho, cor de abraço.',
      'A mamãe contou um segredo: "Essa estrelinha é feita do nosso amor. Ela fica acesa o tempo todo, até quando a gente não está vendo."',
      'De dia, o sol é tão forte que a estrelinha se esconde. Mas ela continua lá.',
      'À noite, quando a mamãe dá o último beijo e sai do quarto, a estrelinha brilha ainda mais. Ela diz: "A mamãe está pertinho. O amor dela está aqui."',
      'Se (nome) acorda no meio da noite, a estrelinha sussurra: "Tá tudo bem. Respira devagar. Já já é manhã."',
      'E de manhã, quando a porta abre e a mamãe aparece com um sorriso, a estrelinha pisca, satisfeita: o amor cuidou de tudo, a noite inteira.',
      'Boa noite, (nome). **A mamãe sempre volta.**',
    ],
    pergunta: 'Onde está a sua estrelinha hoje?',
  },
];

/* ---------------------------------- Ícones dos cartões de rotina ---------------------------------- */
const ICO = {
  banho: '<path d="M4 12h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M14 8h.01M17 6h.01M16 3h.01"/>',
  pijama: '<path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3a4 4 0 0 1-8 0z"/>',
  mamar: '<path d="M9 3h6M10 3v3l-2 3v11a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V9l-2-3V3"/><path d="M8 13h8"/>',
  dentes: '<path d="M7 3c-2 0-3 2-3 4 0 3 1 4 2 7s1 7 3 7 2-4 3-4 1 4 3 4 2-4 3-7 2-4 2-7c0-2-1-4-3-4-2 0-3 1-5 1S9 3 7 3z"/>',
  historia: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>',
  abraco: '<path d="M20.8 8.6a5 5 0 0 0-8.8-3.2 5 5 0 0 0-8.8 3.2c0 5.6 8.8 10.4 8.8 10.4s8.8-4.8 8.8-10.4z"/>',
  luz: '<path d="M12 3a6 6 0 0 0 0 12 6 6 0 0 0 0-12z"/><path d="M12 15v6M9 21h6"/>',
  cama: '<path d="M3 18V8M21 18v-6a3 3 0 0 0-3-3H9v6"/><path d="M3 15h18"/><circle cx="6.5" cy="11.5" r="1.8"/>',
};
const CARTOES = [
  ['banho', 'Banho', C.lavBg, C.lavForte], ['pijama', 'Pijama', C.salviaBg, C.sereno], ['mamar', 'Leite', C.ambarCl, C.ambarTx], ['dentes', 'Dentes', C.rosa, C.rosaTx],
  ['historia', 'História', C.lavBg, C.lavForte], ['abraco', 'Abraço', C.rosa, C.rosaTx], ['luz', 'Luz baixa', C.ambarCl, C.ambarTx], ['cama', 'Boa noite!', C.salviaBg, C.sereno],
];

export function kit() {
  const P = [];
  let n = 1;
  const add = (h) => { P.push(h); n++; };
  const pg = (c, o = {}) => add(pagina(c, { n, marca: M, ...o }));

  add(capaExtra('bump-kit.jpg', '#B6B8DA', 'Histórias, sons, cantigas e rituais para a hora de dormir'));

  pg(`
    <img src="${img('b-son-and-mother-reading.jpg')}" class="foto" style="height:60mm;object-position:50% 35%"/>
    ${cabeca('Boas-vindas', 'Tudo o que ajuda o sono a chegar mais rápido')}
    <p>Este kit reúne as ferramentas que deixam a hora de dormir <b>mais curta, mais gostosa e mais previsível</b>: rituais prontos por idade, uma massagem de 5 minutos, cantigas (com versões sem medo), sete histórias inéditas, cartões de rotina para imprimir, um pacote de sons para usar sem internet e playlists selecionadas do YouTube.</p>
    <div class="g3">${[
      ['Ritual', 'o corpo aprende a desacelerar', C.lavBg, C.lavForte],
      ['Voz', 'a sua é o som que mais acalma', C.rosa, C.rosaTx],
      ['Som', 'constante, baixo e longe do berço', C.salviaBg, C.sereno],
    ]
      .map(([t, d, bg, cor]) => `<div style="background:${bg};border-radius:3mm;padding:2.6mm 2.8mm"><p style="font-family:Nunito;font-weight:900;font-size:10.4pt;color:${cor}">${t}</p><p style="font-size:7.6pt;margin-top:.4mm">${d}</p></div>`)
      .join('')}</div>
    ${callout('bruna', 'Use o kit **dentro do ritual** do protocolo. Ele não substitui as 7 noites: ele deixa cada uma delas mais leve.')}`);

  pg(`
    ${cabeca('A ciência', 'Por que essas ferramentas funcionam')}
    ${[
      ['Previsibilidade', 'Rotinas noturnas consistentes reduzem o tempo para adormecer e os despertares em poucas semanas, e melhoram o humor das mães (Mindell e colaboradores, 2009; Mindell e Williamson, 2018).', C.lavBg, C.lavForte],
      ['A voz dos pais', 'Bebês ficam mais calmos e prestam mais atenção quando os pais cantam no estilo de canção de ninar: mais lento, mais suave, mais grave (Cirelli e colaboradores, 2020).', C.rosa, C.rosaTx],
      ['Ruído contínuo', 'Em um estudo clássico com recém-nascidos, 80% adormeceram em até 5 minutos com ruído branco, contra 25% sem ele (Spencer e colaboradores, 1990). O volume precisa ser baixo e o aparelho, longe (Hugh e colaboradores, 2014).', C.salviaBg, C.sereno],
      ['Ler juntos', 'A leitura no ritual está associada a melhor sono e a ganhos de linguagem e vínculo (Mindell e Williamson, 2018).', C.ambarCl, C.ambarTx],
    ]
      .map(([t, d, bg, cor]) => `<div style="display:flex;gap:3mm;border-radius:3.2mm;background:${bg};padding:3mm 3.4mm"><span style="flex-shrink:0;width:2mm;border-radius:1mm;background:${cor}"></span><div><h3 style="color:${cor}">${t}</h3><p style="margin-top:.5mm;font-size:8.2pt">${d}</p></div></div>`)
      .join('')}
    ${callout('atencao', 'Telas não fazem parte do ritual: a luz delas atrasa o sono e a Sociedade Brasileira de Pediatria desaconselha telas antes dos 2 anos. Nas playlists, use **só o áudio**, com o celular longe e a tela apagada.')}`);

  // Rituais por idade
  const rituais = [
    ['0 a 5 meses', '10 a 15 min', [['1', 'Fralda'], ['2', 'Massagem'], ['3', 'Mamada'], ['4', 'Canção'], ['5', 'Berço']], 'Mamada com luz baixa, mas mantendo-o acordadinho no fim. Use "shhh" ou o som do útero.', C.lavBg, C.lavForte],
    ['6 a 12 meses', '20 a 30 min', [['1', 'Banho'], ['2', 'Massagem'], ['3', 'Pijama'], ['4', 'Mamada'], ['5', 'Livro'], ['6', 'Berço']], 'Livros de pano ou cartonados, com figuras grandes. A mesma canção toda noite.', C.salviaBg, C.sereno],
    ['1 a 2 anos', '25 a 30 min', [['1', 'Banho'], ['2', 'Pijama'], ['3', 'Leite'], ['4', 'Dentes'], ['5', 'História'], ['6', 'Berço']], 'Ofereça escolhas pequenas ("este pijama ou aquele?") e use o bichinho de dormir.', C.ambarCl, C.ambarTx],
    ['2 anos ou mais', '30 min', [['1', 'Banho'], ['2', 'Pijama'], ['3', 'Dentes'], ['4', 'Quadro'], ['5', 'História'], ['6', 'Cama']], 'Quadro de rotina com os cartões deste kit. "Última chamada": água, abraço, beijo. Depois, só a frase da noite.', C.rosa, C.rosaTx],
  ];
  pg(`${cabeca('Rituais prontos', 'Um ritual para cada fase')}
    ${rituais
      .map(([idade, tempo, ps, dica, bg, cor]) => `<div style="border-radius:3.4mm;background:${bg};padding:2.8mm 3.2mm 2.4mm"><div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:1.8mm"><p style="font-family:Nunito;font-weight:900;font-size:10.4pt;color:${cor}">${idade}</p><span class="chip" style="background:#fff;color:${cor}">${tempo}</span></div>${linhaRitual(ps.map(([, t]) => ['', t]))}<p style="font-size:7.6pt;margin-top:1.6mm">${md(dica)}</p></div>`)
      .join('')}`);

  // Massagem
  pg(`
    ${cabeca('Massagem', 'A massagem de 5 minutos antes de dormir', 'Um toque lento e firme acalma, aquece o vínculo e vira um sinal de sono. Faça depois do banho, em ambiente aquecido.')}
    <div class="row" style="align-items:stretch">
      <img src="${img('b-person-cups-the-top-of-a-babys-head-with-care.jpg')}" style="width:40mm;flex:none;border-radius:3.4mm;object-fit:cover;object-position:50% 40%"/>
      <div>${passos([
        '**Peça licença**: mãos aquecidas com óleo vegetal neutro, olho no olho, "posso fazer massagem?".',
        '**Pernas**: deslize da coxa ao pé, uma de cada vez, 5 vezes. Pressione suave a sola do pé com o polegar.',
        '**Barriga**: movimentos circulares no sentido horário, com a mão espalmada (ótimo para gases).',
        '**Peito**: abra as mãos do centro para os lados, como quem desenha um coração.',
        '**Braços e mãos**: deslize do ombro ao punho e abra os dedinhos com carinho.',
        '**Costas**: de bruços **no seu colo ou no trocador**, mãos descendo do pescoço ao bumbum. Depois, ele volta de barriga para cima.',
      ])}</div>
    </div>
    <div class="row">
      <div class="box b-salvia" style="padding:2.6mm 3.2mm"><h3 style="font-size:9pt;margin-bottom:1mm">Sinais de que ele gosta</h3><div style="font-size:7.8pt">${lista(['Corpo relaxado, olhar atento', 'Sorrisos e sons tranquilos', 'Bocejos no final'])}</div></div>
      <div class="box b-rosa" style="padding:2.6mm 3.2mm"><h3 style="font-size:9pt;margin-bottom:1mm">Pare se ele</h3><div style="font-size:7.8pt">${lista(['Virar o rosto ou chorar', 'Arquear as costas', 'Estiver com febre ou pele irritada'], 'no')}</div></div>
    </div>
    ${callout('dica', 'Use óleos vegetais sem perfume (como girassol ou coco) e teste numa pequena área da pele antes. Evite o rosto nos primeiros meses.')}`);

  // Você calma
  pg(`
    <img src="${img('b-mom-and-newborn-hands.jpg')}" class="foto" style="height:52mm;object-position:50% 50%"/>
    ${cabeca('Para você', 'Você calma, ele calmo')}
    <p>Bebês "pegam emprestada" a calma dos adultos. O ritmo da sua respiração, o tom de voz e a tensão dos seus braços chegam até ele. Por isso, antes do ritual (e antes de entrar no quarto de madrugada), cuide de você por um minuto.</p>
    <div class="box b-lav"><h3 style="margin-bottom:1.6mm">A respiração 4-4-6</h3>
      <div class="g3">${[['4', 'segundos inspirando pelo nariz'], ['4', 'segundos segurando'], ['6', 'segundos soltando pela boca']].map(([k, t]) => `<div style="text-align:center;background:#fff;border-radius:2.6mm;padding:2.4mm"><p class="num-g" style="font-size:20pt">${k}</p><p style="font-size:7.6pt;line-height:1.3;margin-top:.6mm">${t}</p></div>`).join('')}</div>
      <p style="font-size:8pt;margin-top:2mm">Repita 3 vezes. Expirar mais longo que inspirar desacelera o coração.</p></div>
    ${callout('bruna', 'Cante baixinho mesmo que você ache que canta mal. **Para ele, a sua voz é a mais bonita do mundo.**')}`);

  // Cantigas
  const cant = (t, origem, versos, obs) => `<div class="box b-linha sombra" style="padding:3mm 3.4mm"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:2mm"><h3>${t}</h3><span class="small" style="text-align:right">${origem}</span></div><div style="margin-top:1.4mm;font-family:Nunito;font-weight:700;font-size:8.8pt;line-height:1.5;color:${C.noite}">${versos.map((v) => `<p style="color:${C.noite}">${v}</p>`).join('')}</div>${obs ? `<p class="small" style="margin-top:1.4mm">${md(obs)}</p>` : ''}</div>`;
  pg(`
    ${cabeca('Cantigas', 'Cantigas de ninar (e versões sem medo)', 'As cantigas tradicionais são de domínio público. Algumas falam de Cuca e de boi que pega criança: trocamos por versões acolhedoras, com a mesma melodia.')}
    ${cant('Nana, neném', 'tradicional · versão sem medo', ['Nana, neném, que a mamãe vai ninar,', 'o papai tá pertinho, e a lua vem olhar.', 'Nana, neném, dorme com o luar,', 'que amanhã bem cedinho a gente vai brincar.'], 'Original: "Nana, neném, que a Cuca vem pegar...". Mesma melodia.')}
    ${cant('Boi da cara preta', 'tradicional · versão sem medo', ['Boi, boi, boi, boi do céu estrelado,', 'vem ninar quem quer dormir sossegado.', 'Boi, boi, boi, boi da noite mansa,', 'vem cantar baixinho pra esta criança.'], 'Original: "...pega essa criança que tem medo de careta".')}
    ${cant('Se essa rua fosse minha', 'tradicional', ['Se essa rua, se essa rua fosse minha,', 'eu mandava, eu mandava ladrilhar', 'com pedrinhas, com pedrinhas de brilhante,', 'para o meu, para o meu amor passar.'], '')}`);

  pg(`
    ${cabeca('Canções inéditas', 'Duas canções feitas para este kit', 'Letras originais da Bruna sobre melodias clássicas de domínio público. Você encontra as melodias em caixinha de música no pacote de áudios.')}
    ${cant('Canção do Sossego', 'melodia de "Brilha, brilha, estrelinha"', ['Dorme, dorme, meu amor,', 'tem estrela e tem calor.', 'A lua veio te ninar,', 'e a mamãe vai te guardar.', 'Dorme, dorme, meu amor,', 'tem estrela e tem calor.'], 'Áudio: **07 Caixinha de música · Brilha, brilha**.')}
    ${cant('Acalanto da Lua', 'melodia da "Canção de Ninar" de Brahms', ['Boa noite, meu bem,', 'a lua já vem,', 'traz um sonho macio', 'e um beijo também.', 'Fecha o olho, devagar,', 'que a noite vai cuidar,', 'e amanhã, com o sol,', 'a gente vai brincar.'], 'Áudio: **06 Caixinha de música · Brahms** e **08 Piano suave · Brahms**.')}
    ${fotoFlex('b-mother-kissing-newborn.jpg', '50% 30%', 16)}`);

  // Histórias: abertura
  add(`<section class="pg esc" style="background:${C.noiteEsc};color:#fff">
    ${estrelas(20, 3)}
    <img src="${img('b-son-and-mother-reading.jpg')}" style="position:absolute;inset:0 0 auto 0;width:148mm;height:90mm;object-fit:cover;object-position:50% 35%"/>
    <div style="position:absolute;left:0;right:0;top:50mm;height:41mm;background:linear-gradient(transparent,${C.noiteEsc})"></div>
    <div style="position:absolute;left:14mm;right:14mm;top:94mm">
      <p class="eb" style="color:${C.lav}">7 histórias inéditas</p>
      <h1 style="color:#fff;font-size:22pt;margin-top:1.6mm">Uma história para cada noite</h1>
      <p style="margin-top:3mm;font-size:9.4pt;line-height:1.6;color:#ffffffd6">Histórias curtas (3 a 4 minutos), lentas e repetitivas, pensadas para <b>desacelerar</b>. Onde aparece <b>(nome)</b>, diga o nome do seu filho: ele adora se ouvir na história.</p>
      <div style="margin-top:4mm;display:flex;flex-direction:column;gap:1.5mm">${HISTORIAS.map((h, i) => `<p style="display:flex;gap:2.4mm;font-size:8.6pt;color:#fff"><b style="color:${C.lav};font-family:Nunito;width:5mm">${i + 1}</b>${h.t}</p>`).join('')}</div>
      <p style="margin-top:4mm;font-size:8pt;color:#ffffffb0">Dica: leia com voz cada vez mais baixa e mais lenta. A última frase, quase sussurrando.</p>
    </div>
  </section>`);

  HISTORIAS.forEach((h, i) =>
    pg(`
      <div style="position:relative;margin:-13mm -12.5mm 0;height:58mm">
        <img src="${img(h.foto)}" style="width:100%;height:100%;object-fit:cover;object-position:${h.pos}"/>
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(38,43,73,.05) 30%,rgba(38,43,73,.85))"></div>
        <div style="position:absolute;left:12.5mm;right:12.5mm;bottom:4.4mm;color:#fff"><p class="eb" style="color:${C.lav}">História ${i + 1} · ${h.idade}</p><h1 style="color:#fff;font-size:17pt;margin-top:.8mm">${h.t}</h1></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:2mm;font-size:9.9pt;line-height:1.62">${h.txt.map((p) => `<p>${md(p).replace(/\*(.+?)\*/g, '<i>$1</i>')}</p>`).join('')}</div>
      <div class="box b-lav" style="margin-top:auto;padding:2.6mm 3.2mm;display:flex;justify-content:space-between;gap:3mm;align-items:center"><p style="font-size:7.8pt"><b>Para conversar:</b> ${h.pergunta}</p><span class="chip k-lav" style="background:#fff">${h.tema}</span></div>`),
  );

  // Cartões de rotina
  pg(`
    ${cabeca('Para imprimir', 'Cartões do quadro de rotina', 'Para crianças a partir de 18 meses. Imprima, recorte e cole numa cartolina na ordem do seu ritual. A cada passo feito, ele vira o cartão: a hora de dormir vira um jogo previsível.')}
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2.4mm">${CARTOES.map(
      ([k, t, bg, cor]) => `<div style="border:.4mm dashed ${C.noite}30;border-radius:3mm;padding:3mm 2mm;text-align:center;background:${bg}"><svg viewBox="0 0 24 24" style="width:13mm;height:13mm;color:${cor}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg><p style="font-family:Nunito;font-weight:900;font-size:9.4pt;margin-top:1.4mm;color:${C.noite}">${t}</p></div>`,
    ).join('')}</div>
    ${callout('dica', 'Combine as regras **durante o dia**, nunca na hora de dormir. Elogie cada passo cumprido: "Você escovou os dentes sozinho!"')}
    <div class="box b-creme"><h3 style="margin-bottom:1.2mm">Quadro de estrelas (2 anos ou mais)</h3><p style="font-size:8pt">Uma estrela para cada noite em que o ritual acontecer tranquilo. Cinco estrelas = uma recompensa simples combinada antes (escolher a história, um passeio no parque). Recompense o <b>esforço</b>, não o "dormir rápido".</p></div>
    ${fotoFlex('b-happy-little-boy-sitting-on-bed.jpg', '50% 30%', 16)}`);

  // Sons
  const AUDIOS = [
    ['01', 'Ruído branco', 'sons agudos e médios por igual; disfarça barulhos da casa'],
    ['02', 'Ruído rosa', 'mais suave e "macio" que o branco, parecido com chuva fina'],
    ['03', 'Ruído marrom', 'grave e profundo, como uma cachoeira distante'],
    ['04', 'Shhh contínuo', 'o "shhh" que os pais fazem, em ritmo de respiração'],
    ['05', 'Som do útero', 'batimentos lentos e um fundo grave, para os primeiros meses'],
    ['06', 'Caixinha de música · Brahms', 'para o ritual e o começo do sono'],
    ['07', 'Caixinha de música · Brilha, brilha', 'melodia da Canção do Sossego'],
    ['08', 'Piano suave · Brahms', 'versão lenta e grave, para os maiores'],
  ];
  pg(`
    ${cabeca('Sons', 'Seu pacote de sons, sem internet', 'Os 8 áudios estão numa pasta do Google Drive (link no seu e-mail de acesso). Baixe para o celular e use em modo avião: sem anúncios e sem tela acesa.')}
    ${AUDIOS.map(([k, t, d], i) => `<div style="display:flex;gap:3mm;align-items:center;border-bottom:.3mm solid ${C.cremeEsc};padding-bottom:1mm"><span style="flex-shrink:0;display:grid;place-items:center;width:7mm;height:7mm;border-radius:50%;background:${i < 5 ? C.lavBg : C.salviaBg};color:${i < 5 ? C.lavForte : C.sereno};font-family:Nunito;font-weight:900;font-size:8pt">${k}</span><div><p style="font-family:Nunito;font-weight:900;font-size:9.4pt">${t}</p><p style="font-size:7.8pt">${d}</p></div></div>`).join('')}
    ${callout('seguro', 'Coloque o aparelho a **pelo menos 2 metros do berço**, em volume de conversa baixa (até 50 decibéis), e use o modo **repetir** para tocar a noite toda. Nunca coloque o celular dentro do berço.')}`);

  // Playlists
  const videoBox = ([id, t, canal, views], cor) => {
    const url = `https://www.youtube.com/watch?v=${id}`;
    return `<a href="${url}" style="text-decoration:none;color:inherit;display:flex;gap:2.4mm;align-items:center;background:#fff;border-radius:2.4mm;padding:1.3mm 1.8mm"><span style="flex-shrink:0;width:11mm;height:11mm;display:block">${qr(url).replace('<svg ', '<svg style="width:11mm;height:11mm;display:block" ')}</span><span style="min-width:0"><span style="display:block;font-family:Nunito;font-weight:850;font-size:7.8pt;line-height:1.25;color:${C.noite}">${t}</span><span style="display:block;font-size:6.6pt;color:${cor};margin-top:.4mm">${canal} · ${views}</span></span></a>`;
  };
  const blocoPl = (p) => `<div style="border-radius:3.2mm;background:${p.bg};padding:2.6mm 2.8mm"><p style="font-family:Nunito;font-weight:900;font-size:9.6pt;color:${p.cor}">${p.t}</p><p style="font-size:7.3pt;margin:.4mm 0 1.6mm">${p.d}</p><div style="display:flex;flex-direction:column;gap:1.1mm">${p.v.map((v) => videoBox(v, p.cor)).join('')}</div></div>`;
  pg(`
    ${cabeca('Playlists', 'Selecionadas no YouTube', 'Os vídeos mais assistidos de cada tipo, com tela preta sempre que possível. Aponte a câmera para o código ou toque no título.')}
    ${blocoPl(PLAYLISTS[0])}
    ${blocoPl(PLAYLISTS[1])}`);
  pg(`
    ${blocoPl(PLAYLISTS[2])}
    ${blocoPl(PLAYLISTS[3])}`);
  pg(`
    ${blocoPl(PLAYLISTS[4])}
    ${blocoPl(PLAYLISTS[5])}
    ${callout('atencao', 'O YouTube pode exibir anúncios com som alto no meio da noite. Prefira os **áudios do kit** para a noite inteira e use o YouTube no ritual ou nas sonecas. Links verificados em dezembro de 2026: se algum sair do ar, procure pelo mesmo título.')}`);

  pg(`
    ${cabeca('Referências', 'Base científica')}
    <ol style="padding-left:4mm;display:flex;flex-direction:column;gap:1.4mm;font-size:7.1pt;line-height:1.4;color:${C.noite}d0">${[
      'Cirelli LK, Jurewicz ZB, Trehub SE. Effects of maternal singing style on mother–infant arousal and behavior. <i>J Cogn Neurosci</i>. 2020;32(7):1213-1220.',
      'Spencer JA, Moran DJ, Lee A, Talbert D. White noise and sleep induction. <i>Arch Dis Child</i>. 1990;65(1):135-137.',
      'Hugh SC, Wolter NE, Propst EJ, et al. Infant sleep machines and hazardous sound pressure levels. <i>Pediatrics</i>. 2014;133(4):677-681.',
      'Mindell JA, Telofski LS, Wiegand B, Kurtz ES. A nightly bedtime routine: impact on sleep in young children and maternal mood. <i>Sleep</i>. 2009;32(5):599-606.',
      'Mindell JA, Williamson AA. Benefits of a bedtime routine in young children: sleep, development, and beyond. <i>Sleep Med Rev</i>. 2018;40:93-108.',
      'Hartstein LE, Behn CD, Akacem LD, et al. High sensitivity of melatonin suppression response to evening light in preschool-aged children. <i>J Pineal Res</i>. 2022;72(2):e12780.',
      'Moon RY, Carlin RF, Hand I; Task Force on SIDS. Sleep-related infant deaths: updated 2022 recommendations. <i>Pediatrics</i>. 2022;150(1):e2022057990.',
      'Sociedade Brasileira de Pediatria. Manual de orientação: saúde de crianças e adolescentes na era digital. sbp.com.br.',
    ]
      .map((r) => `<li>${r}</li>`)
      .join('')}</ol>
    ${fotoFlex('b-sleeping-newborn-baby-face.jpg', '50% 45%', 30)}
    <p class="small">Histórias, letras inéditas e áudios © Noites de Sossego, para uso pessoal. Os vídeos do YouTube pertencem aos seus canais.</p>`);

  return P;
}
