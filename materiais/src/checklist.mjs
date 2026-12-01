// Bônus 2: Checklist do Quarto Perfeito.
import { C, img, md, callout, lista, tabela, cabeca, pagina, capa, fotoFlex } from './base.mjs';

const M = 'Bônus 2 · Checklist do Quarto Perfeito';

/** Berço seguro, vista lateral. */
const bercoSeguro = () => `<svg viewBox="0 0 120 64" style="width:100%;display:block">
  <rect x="38" y="12" width="46" height="36" rx="2" fill="#fff" stroke="${C.noite}" stroke-opacity=".5" stroke-width="1"/>
  ${Array.from({ length: 9 }, (_, i) => `<line x1="${42 + i * 4.8}" x2="${42 + i * 4.8}" y1="13" y2="39" stroke="${C.noite}" stroke-opacity=".28" stroke-width=".8"/>`).join('')}
  <rect x="39" y="39" width="44" height="7" rx="1" fill="${C.lavCl}" stroke="${C.lavForte}" stroke-width=".7"/>
  <rect x="55" y="34.5" width="16" height="4.6" rx="2.3" fill="${C.salviaCl}" stroke="${C.sereno}" stroke-width=".6"/>
  <circle cx="58" cy="36.8" r="2.3" fill="${C.ambarCl}" stroke="${C.ambarTx}" stroke-width=".5"/>
  <line x1="38" x2="38" y1="8" y2="56" stroke="${C.noite}" stroke-width="1.6"/><line x1="84" x2="84" y1="8" y2="56" stroke="${C.noite}" stroke-width="1.6"/>
  <g font-family="Nunito" font-weight="800" font-size="3.1" fill="${C.noite}">
    <path d="M45 22 L33 20" stroke="${C.sereno}" stroke-width=".5"/><text x="31" y="17" text-anchor="end">berço vazio:</text><text x="31" y="21" text-anchor="end" fill-opacity=".7">sem protetor,</text><text x="31" y="25" text-anchor="end" fill-opacity=".7">travesseiro</text><text x="31" y="29" text-anchor="end" fill-opacity=".7">ou pelúcia</text>
    <path d="M70 36 L88 26" stroke="${C.sereno}" stroke-width=".5"/><text x="89" y="24">de barriga</text><text x="89" y="28">para cima</text>
    <path d="M80 43 L88 40" stroke="${C.sereno}" stroke-width=".5"/><text x="89" y="39">colchão firme</text><text x="89" y="43" fill-opacity=".7">e lençol de</text><text x="89" y="47" fill-opacity=".7">elástico</text>
    <path d="M47 13 L33 38" stroke="${C.sereno}" stroke-width=".5"/><text x="31" y="38" text-anchor="end">grades a no</text><text x="31" y="42" text-anchor="end" fill-opacity=".7">máximo 6 cm</text>
  </g>
</svg>`;

export function checklist() {
  const P = [];
  let n = 1;
  const add = (h) => { P.push(h); n++; };
  const pg = (c, o = {}) => add(pagina(c, { n, marca: M, ...o }));

  add(capa('capa-checklist.jpg'));

  pg(`
    <img src="${img('b-copper-light-in-bedroom.jpg')}" class="foto" style="height:62mm;object-position:50% 60%"/>
    ${cabeca('Introdução', 'O quarto que trabalha a favor do sono', 'Rotina e ambiente são as duas partes do sono que acontecem todas as noites, sem esforço. Acertar o quarto uma vez ajuda em todas as noites seguintes.')}
    <div class="g2">
      ${[['Luz', 'escuro de verdade à noite, claridade de manhã'], ['Som', 'silêncio ou um ruído constante e baixo'], ['Temperatura', 'fresco e ventilado, sem excesso de roupa'], ['Segurança', 'berço vazio e quarto sem riscos']]
        .map(([t, d], i) => `<div class="box ${['b-lav', 'b-salvia', 'b-ambar', 'b-rosa'][i]}" style="padding:2.6mm 3.2mm"><h3>${t}</h3><p style="font-size:8pt;margin-top:.4mm">${d}</p></div>`)
        .join('')}
    </div>
    ${callout('dica', 'Faça a revisão completa em 5 minutos com a página **Checklist rápido** (no final). Refaça sempre que mudar algo no quarto ou na estação do ano.')}`);

  pg(`
    ${cabeca('1 · Luz', 'Escuro à noite, claridade de manhã')}
    <p>A melatonina, o hormônio do sono, é liberada no escuro e bloqueada pela luz, especialmente a branca e azulada de telas e lâmpadas frias. Crianças pequenas são <b>mais sensíveis</b> a esse efeito que os adultos (Hartstein e colaboradores, 2022).</p>
    <div class="box b-linha sombra"><p class="eb" style="margin-bottom:1.6mm">Confira</p>${lista([
      '**Teste da mão**: com a luz apagada, você não deveria enxergar bem a sua mão esticada.',
      'Cortina **blackout** ou película escura; fresta de luz vedada com fita ou rolinho de tecido.',
      'Luzes de aparelhos (babá eletrônica, ar, umidificador) **cobertas** com fita.',
      'Luz para cuidar dele à noite: **fraca e quente** (âmbar ou vermelha), fora da linha de visão do berço.',
      'Nada de **telas** no quarto, nem na hora anterior ao sono.',
      'De manhã: **abra tudo** e deixe a luz natural entrar ao acordar.',
    ], 'ck')}</div>
    ${callout('bruna', 'Muitas mães se surpreendem: só o blackout já diminui os despertares do começo da manhã, quando o sol nasce às 5h no verão.')}
    ${fotoFlex('b-bedroom-side-table-light.jpg', '50% 55%', 20)}`);

  pg(`
    ${cabeca('2 · Som e temperatura', 'Silêncio constante e um quarto fresco')}
    <div class="box b-linha sombra"><h3 style="margin-bottom:1.4mm">Som</h3>${lista([
      'Casa barulhenta? Use **ruído branco contínuo** (chuva, ventilador, "shhh") a noite inteira, sem desligar no meio.',
      'Aparelho a **pelo menos 2 metros** do berço e em volume de conversa baixa (até 50 decibéis).',
      'Evite músicas com letra ou melodias que acabam: a mudança de som acorda.',
      'Combine com a casa: TV e conversas mais baixas perto do quarto nas primeiras horas.',
    ], 'ck')}</div>
    ${callout('ciencia', 'Um estudo testou 14 aparelhos de ruído para bebês: todos podiam ultrapassar o limite recomendado em volume máximo e perto do berço. Por isso, **longe e baixo** (Hugh e colaboradores, 2014).')}
    <div><h3 style="margin-bottom:1.6mm">Temperatura e roupa</h3>${tabela(
      ['Quarto', 'Sensação', 'Para dormir'],
      [
        ['Acima de 26 °C', 'quente', 'só body de manga curta ou fralda e body leve'],
        ['22 a 26 °C', 'agradável', 'pijama leve de algodão'],
        ['18 a 22 °C', 'fresco', 'pijama de manga longa + saco de dormir leve'],
        ['Abaixo de 18 °C', 'frio', 'pijama comprido + saco de dormir mais grosso'],
      ],
      ['24%', '18%', '58%'],
    )}</div>
    ${callout('seguro', 'Para saber se ele está confortável, toque na **nuca ou no peito**, não nas mãos e pés (que ficam frios normalmente). Nuca suada = roupa demais. Sem gorro para dormir e sem cobertor solto: prefira o **saco de dormir**.')}`);

  pg(`
    ${cabeca('3 · Berço seguro', 'O berço ideal é o mais simples')}
    <div class="box b-creme" style="padding:2.4mm">${bercoSeguro()}</div>
    <div class="box b-linha sombra"><p class="eb" style="margin-bottom:1.6mm">Confira</p>${lista([
      'Berço com **certificação do Inmetro**, sem peças soltas, lascas ou pintura descascando.',
      'Distância entre as grades de **no máximo 6 cm**.',
      '**Colchão firme**, do tamanho exato do berço: não pode sobrar espaço de mais de 2 dedos nas laterais.',
      '**Só o lençol de elástico**. Sem protetor lateral, travesseiro, almofada, pelúcia ou manta solta.',
      'Estrado **abaixado** assim que ele começar a sentar ou ficar de joelhos.',
      'Móbile **retirado** quando ele começar a se apoiar nas mãos e joelhos (por volta dos 5 meses).',
    ], 'ck')}</div>
    ${callout('seguro', 'Recomendações de sono seguro da Academia Americana de Pediatria (Moon e colaboradores, 2022) e da Sociedade Brasileira de Pediatria.', 'Fonte')}`);

  pg(`
    ${cabeca('4 · Quarto seguro', 'Um olhar de "bebê curioso" pelo quarto')}
    <p>Do berço, ele alcança mais do que parece. Abaixe-se até a altura dele e confira:</p>
    <div class="box b-linha sombra"><p class="eb" style="margin-bottom:1.6mm">Confira</p>${lista([
      'Berço **longe da janela**, de cordões de cortina e persiana e do ar-condicionado direto.',
      'Cabos de babá eletrônica e abajur a **pelo menos 1 metro** do berço.',
      'Cômoda, estante e TV **fixadas na parede**.',
      'Tomadas com protetor e **nada pendurado** sobre o berço (quadros, prateleiras).',
      'Fraldas, pomadas e objetos pequenos **fora do alcance** dele.',
      'Umidificador (se usar) fora do alcance e limpo conforme o fabricante.',
    ], 'ck')}</div>
    <div class="g2">
      <div class="box b-lav"><h3 style="margin-bottom:1mm">Bichinho de dormir</h3><p style="font-size:8pt">Um objeto de apego ajuda muito na transição, mas só <b>a partir de 12 meses</b>. Antes disso, o berço fica vazio.</p></div>
      <div class="box b-salvia"><h3 style="margin-bottom:1mm">Cheiro de casa</h3><p style="font-size:8pt">Lavar o lençol com o mesmo sabão de sempre e evitar perfumes fortes deixa o berço com cheiro conhecido.</p></div>
    </div>
    ${fotoFlex('b-sleeping-infant.jpg', '50% 45%', 20)}`);

  pg(`
    ${cabeca('Compras', 'O que vale a pena (e o que não precisa)')}
    ${tabela(
      ['Item', 'Vale a pena?', 'Por quê'],
      [
        ['Cortina blackout', '**Essencial**', 'escuro é a base de tudo'],
        ['Saco de dormir', '**Essencial**', 'aquece sem cobertor solto'],
        ['Luz noturna âmbar', 'Muito útil', 'cuidar dele sem acordá-lo'],
        ['Aparelho de ruído branco', 'Útil em casa barulhenta', 'disfarça sons da rua e da casa'],
        ['Babá eletrônica', 'Útil', 'permite a pausa de 1 a 2 minutos'],
        ['Termômetro de ambiente', 'Útil', 'acaba com a dúvida da roupa'],
        ['Protetor de berço', '**Não use**', 'risco de sufocamento'],
        ['Posicionador e travesseiro', '**Não use**', 'não são seguros'],
        ['Berço "vibratório" ou balanço para dormir', 'Dispensável', 'cria nova dependência de movimento'],
      ],
      ['36%', '26%', '38%'],
    )}
    ${callout('bruna', 'Você não precisa gastar para aplicar o protocolo. Um lençol escuro bem preso na janela e um ventilador ligado longe do berço já resolvem muito.')}
    ${fotoFlex('berco.jpg', '50% 50%', 20)}`);

  pg(`
    ${cabeca('Checklist rápido', 'Revisão do quarto em 5 minutos', 'Imprima e cole na porta do guarda-roupa. Refaça a cada mudança de estação.')}
    ${[
      ['Luz', ['Quarto escuro (teste da mão)', 'Luzes de aparelhos cobertas', 'Luz noturna fraca e quente', 'Claridade de manhã ao acordar']],
      ['Som', ['Ruído constante a 2 m do berço', 'Volume baixo, a noite toda', 'Casa mais silenciosa no início da noite']],
      ['Temperatura', ['Quarto fresco e ventilado', 'Roupa adequada (nuca seca)', 'Saco de dormir no lugar de cobertor']],
      ['Berço', ['Barriga para cima, sempre', 'Colchão firme e do tamanho certo', 'Só o lençol de elástico', 'Estrado na altura certa para a idade']],
      ['Quarto', ['Longe de cordões, cabos e janela', 'Móveis fixados na parede', 'Nada pendurado sobre o berço']],
    ]
      .map(([t, itens], i) => `<div class="box ${['b-lav', 'b-salvia', 'b-ambar', 'b-rosa', 'b-creme'][i]}" style="padding:2.6mm 3.2mm"><h3 style="margin-bottom:1.2mm">${t}</h3><div class="ck2">${lista(itens, 'ck')}</div></div>`)
      .join('')}
    <div class="g3" style="margin-top:auto">${['Revisão 1', 'Revisão 2', 'Revisão 3'].map((t) => `<div><p class="eb" style="margin-bottom:.8mm">${t} · data</p><div class="campo" style="height:7mm"></div></div>`).join('')}</div>`);

  return P;
}
