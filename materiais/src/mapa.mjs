// Bônus 3: Mapa do Sono por Idade.
import { C, img, md, callout, lista, tabela, cabeca, pagina, capa, fotoFlex } from './base.mjs';

const M = 'Bônus 3 · Mapa do Sono por Idade';

const FASES = [
  {
    id: '0 a 3 meses', foto: 'm0a5.jpg', pos: '50% 45%', cor: C.lavForte, bg: C.lavBg,
    total: '14 a 17 h', noite: 'em blocos de 2 a 4 h', sonecas: '4 a 6+', janela: '45 min a 1h30',
    normal: ['Dormir e acordar a qualquer hora: o relógio biológico ainda está se formando', 'Mamadas noturnas a cada 2 a 4 horas', 'Sono "barulhento", com gemidos e caretas', 'Confundir o dia com a noite nas primeiras semanas'],
    rotina: [['7h00', 'Acorda, mama, luz natural'], ['8h00', 'Soneca 1'], ['a cada 1h a 1h30', 'Mama → acordado → soneca'], ['19h00 a 20h00', 'Banho e ritual curto'], ['madrugada', 'Mamadas sob demanda']],
    mamadas: 'Necessárias e frequentes. **Não reduza.** Mantenha luz baixa e pouca conversa para ensinar a diferença entre dia e noite.',
    foco: 'Sono seguro, dia claro e noite escura, ritual curto e algumas oportunidades de adormecer no berço, sem pressão.',
    dica: 'Ofereça a última mamada antes de dormir com a luz acesa e o bebê acordado: é o primeiro passo para ele não depender dela para adormecer.',
  },
  {
    id: '4 e 5 meses', foto: 'b-baby-lays-on-white-duvet-looking-at-the-camera.jpg', pos: '50% 50%', cor: C.sereno, bg: C.salviaBg,
    total: '12 a 16 h', noite: '10 a 12 h (com mamadas)', sonecas: '3 a 4', janela: '1h30 a 2h30',
    normal: ['A famosa "regressão dos 4 meses": o sono passa a ter ciclos como o do adulto', 'Mais despertares entre os ciclos', 'Sonecas curtas, de 30 a 45 minutos', 'Começar a rolar e se distrair mais'],
    rotina: [['7h00', 'Acorda'], ['8h30', 'Soneca 1 (1h a 1h30)'], ['11h30', 'Soneca 2 (1h a 1h30)'], ['14h30', 'Soneca 3 (1h)'], ['17h15', 'Soneca 4 curta, se precisar'], ['19h00', 'Ritual · 19h30 dorme']],
    mamadas: 'Ainda comuns: 1 a 3 por noite. Converse com o pediatra antes de qualquer mudança.',
    foco: 'Ótima fase para as Noites 1 a 4. **Pare o cueiro** assim que ele tentar rolar.',
    dica: 'Se ele acordar 30 a 40 minutos depois de dormir, espere alguns minutos antes de entrar: muitas vezes ele emenda o próximo ciclo.',
  },
  {
    id: '6 a 8 meses', foto: 'b-sleeping-infant.jpg', pos: '50% 45%', cor: C.ambarTx, bg: C.ambarCl,
    total: '12 a 16 h', noite: '10 a 12 h', sonecas: '3 → 2', janela: '2h a 3h',
    normal: ['Começar a sentar, rolar para os dois lados e engatinhar', 'Treinar as novas habilidades no berço', 'Primeiros dentes', 'Transição de 3 para 2 sonecas'],
    rotina: [['7h00', 'Acorda'], ['9h00', 'Soneca 1 (1h a 1h30)'], ['12h30', 'Soneca 2 (1h a 2h)'], ['16h30', 'Soneca 3 curta (até 30 min)'], ['19h15', 'Ritual · 19h45 dorme']],
    mamadas: 'Muitos bebês já conseguem dormir longos períodos. Com bom ganho de peso e aval do pediatra, mamadas de hábito podem ser reduzidas aos poucos.',
    foco: '**A melhor fase para o protocolo completo.** Treine as habilidades novas durante o dia.',
    dica: 'Quando ele sentar no berço e não souber deitar, brinque de "deitar e levantar" durante o dia. À noite, deite-o uma vez só e siga a escada do conforto.',
  },
  {
    id: '9 a 12 meses', foto: 'm6a12.jpg', pos: '50% 40%', cor: C.rosaTx, bg: C.rosa,
    total: '12 a 16 h', noite: '10 a 12 h', sonecas: '2', janela: '2h30 a 3h30',
    normal: ['Ansiedade de separação: chora quando você sai', 'Ficar em pé no berço', 'Primeiros passos e palavras', 'Recusar a segunda soneca de vez em quando'],
    rotina: [['7h00', 'Acorda'], ['9h30', 'Soneca 1 (1h a 1h30)'], ['14h00', 'Soneca 2 (1h a 1h30)'], ['19h00', 'Ritual'], ['19h30', 'Dorme']],
    mamadas: 'Em geral, não há mais necessidade nutricional de mamar à noite, mas confirme com o pediatra.',
    foco: '**Presença gradual** (a cadeira) é a grande aliada desta fase.',
    dica: 'Brincadeiras de esconde-esconde durante o dia ajudam muito na ansiedade de separação: ele aprende que você sempre volta.',
  },
  {
    id: '13 a 18 meses', foto: 'a1a2.jpg', pos: '50% 40%', cor: C.lavForte, bg: C.lavBg,
    total: '11 a 14 h', noite: '10 a 12 h', sonecas: '2 → 1', janela: '3h a 5h',
    normal: ['Transição de 2 para 1 soneca (geralmente entre 13 e 18 meses)', 'Testar limites na hora de dormir', 'Molares nascendo', 'Pedir "mais uma" história'],
    rotina: [['7h00', 'Acorda'], ['12h00', 'Soneca única (1h30 a 2h30)'], ['ou 9h45 + 14h30', 'Duas sonecas curtas, na transição'], ['19h00', 'Ritual'], ['19h30', 'Dorme']],
    mamadas: 'Não são necessárias por fome. O leite pode fazer parte do ritual, longe do adormecer.',
    foco: 'Bichinho de dormir liberado. Ritual com **escolhas simples** ("este pijama ou aquele?").',
    dica: 'Na transição para uma soneca, antecipe o horário de dormir em 30 minutos por algumas semanas para compensar o cansaço.',
  },
  {
    id: '19 a 24 meses', foto: 'b-happy-little-boy-sitting-on-bed.jpg', pos: '50% 35%', cor: C.sereno, bg: C.salviaBg,
    total: '11 a 14 h', noite: '10 a 12 h', sonecas: '1', janela: '5h a 6h',
    normal: ['A "regressão dos 2 anos": independência, birras, medos', 'Pedidos para ficar mais tempo acordado', 'Pesadelos ocasionais', 'Linguagem explodindo'],
    rotina: [['7h00', 'Acorda'], ['12h30', 'Soneca (1h30 a 2h)'], ['19h30', 'Ritual com quadro de rotina'], ['20h00', 'Dorme']],
    mamadas: 'Não há necessidade nutricional. Se ainda mama no peito, mantenha a mamada no início do ritual.',
    foco: '**Quadro de rotina** com desenhos e regras combinadas durante o dia.',
    dica: 'Ofereça a "última chamada": um copo de água, um abraço e um beijo, sempre na mesma ordem. Depois disso, a resposta é sempre a frase da noite.',
  },
  {
    id: '2 a 3 anos', foto: 'a2mais.jpg', pos: '50% 50%', cor: C.ambarTx, bg: C.ambarCl,
    total: '11 a 14 h', noite: '10 a 12 h', sonecas: '1 (algumas param)', janela: '5h a 6h antes da noite',
    normal: ['Mudança do berço para a cama', 'Medo do escuro e de monstros', 'Sair da cama várias vezes', 'Despertar cedo demais'],
    rotina: [['7h00', 'Acorda'], ['13h00', 'Soneca (1h a 1h30)'], ['20h00', 'Ritual'], ['20h30', 'Dorme']],
    mamadas: 'Não são necessárias.',
    foco: '**Relógio do acordar** (luz que muda de cor) e a "volta silenciosa" para a cama.',
    dica: 'Mude para a cama só quando ele começar a escalar o berço ou pedir. Muitas crianças dormem melhor no berço até perto dos 3 anos.',
  },
  {
    id: '3 anos ou mais', foto: 'b-mom-and-toddler-on-bed.jpg', pos: '40% 45%', cor: C.rosaTx, bg: C.rosa,
    total: '10 a 13 h', noite: '10 a 11 h', sonecas: '0 a 1', janela: 'dia todo acordado, com pausa calma',
    normal: ['Deixar a soneca entre 3 e 5 anos', 'Perguntas e conversas longas na hora de dormir', 'Medos mais elaborados', 'Resistência em dias de muita agitação'],
    rotina: [['7h00', 'Acorda'], ['13h00', 'Soneca ou momento calmo de 1 h'], ['19h45', 'Ritual'], ['20h15', 'Dorme']],
    mamadas: 'Não são necessárias.',
    foco: '**Combinados**, quadro de estrelas e um momento só de vocês dois no ritual.',
    dica: 'Sem soneca, antecipe o horário de dormir em 30 a 60 minutos nos primeiros meses.',
  },
];

export function mapa() {
  const P = [];
  let n = 1;
  const add = (h) => { P.push(h); n++; };
  const pg = (c, o = {}) => add(pagina(c, { n, marca: M, ...o }));

  add(capa('capa-mapa.jpg'));

  pg(`
    ${cabeca('Como usar', 'O sono muda muito no começo da vida', 'Este mapa mostra, fase por fase, quanto o seu filho precisa dormir, como distribuir as sonecas e o que é normal em cada idade. Use para planejar o dia e entender as fases difíceis.')}
    <div class="g2">${[
      ['Total em 24 h', 'soma da noite e das sonecas'],
      ['Janela acordado', 'quanto tempo ele aguenta entre um sono e outro'],
      ['Sonecas', 'quantidade típica por dia'],
      ['Rotina exemplo', 'um dia possível, para adaptar à sua casa'],
    ]
      .map(([t, d], i) => `<div class="box ${['b-lav', 'b-salvia', 'b-ambar', 'b-rosa'][i]}" style="padding:2.6mm 3.2mm"><h3>${t}</h3><p style="font-size:8pt;margin-top:.4mm">${d}</p></div>`)
      .join('')}</div>
    ${callout('atencao', 'São **referências médias**, não metas. Prematuros usam a idade corrigida. Se o seu filho foge muito destas faixas e parece cansado ou irritado, converse com o pediatra.')}
    ${callout('ciencia', 'Faixas de sono baseadas nas recomendações da Academia Americana de Medicina do Sono (Paruthi e colaboradores, 2016) e da National Sleep Foundation (Hirshkowitz e colaboradores, 2015). Janelas e rotinas são referências práticas para adaptar.')}
    ${fotoFlex('b-newborn-sleeping.jpg', '50% 45%', 20)}`);

  for (const f of FASES) {
    pg(`
      <div style="position:relative;margin:-13mm -12.5mm 0;height:68mm">
        <img src="${img(f.foto)}" style="width:100%;height:100%;object-fit:cover;object-position:${f.pos}"/>
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(38,43,73,0) 30%,rgba(38,43,73,.85))"></div>
        <div style="position:absolute;left:12.5mm;bottom:4.6mm;color:#fff"><p class="eb" style="color:${C.lav}">Fase</p><h1 style="color:#fff;font-size:22pt;margin-top:.6mm">${f.id}</h1></div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1.6mm">${[
        ['Total 24 h', f.total], ['Noite', f.noite], ['Sonecas', f.sonecas], ['Janela', f.janela],
      ]
        .map(([k, v]) => `<div style="background:${f.bg};border-radius:2.6mm;padding:2mm 2.2mm"><p style="font-family:Nunito;font-weight:900;font-size:6pt;letter-spacing:.1em;text-transform:uppercase;color:${f.cor}">${k}</p><p style="font-family:Nunito;font-weight:900;font-size:8.6pt;line-height:1.18;margin-top:.5mm">${v}</p></div>`)
        .join('')}</div>
      <div class="row">
        <div><h3 style="margin-bottom:1.4mm">Um dia possível</h3>
          <div style="display:flex;flex-direction:column;gap:1.1mm">${f.rotina
            .map(([h, t]) => `<p style="display:flex;gap:2mm;font-size:8.2pt;line-height:1.32"><span style="flex-shrink:0;width:16mm;font-family:Nunito;font-weight:900;color:${f.cor}">${h}</span><span>${t}</span></p>`)
            .join('')}</div></div>
        <div><h3 style="margin-bottom:1.4mm">É normal nesta fase</h3><div style="font-size:8.1pt">${lista(f.normal, 'pt')}</div></div>
      </div>
      <div class="box b-creme" style="padding:2.6mm 3.2mm"><p style="font-size:8pt"><b>Mamadas noturnas:</b> ${md(f.mamadas)}</p><p style="font-size:8pt;margin-top:1mm"><b>Foco no protocolo:</b> ${md(f.foco)}</p></div>
      <div style="margin-top:auto">${callout('bruna', f.dica)}</div>`);
  }

  pg(`
    ${cabeca('Resumo', 'O mapa inteiro em uma página')}
    ${tabela(
      ['Idade', 'Total 24 h', 'Sonecas', 'Janela', 'Dormir'],
      [
        ['0 a 3 m', '14 a 17 h', '4 a 6+', '45 min a 1h30', 'variável'],
        ['4 e 5 m', '12 a 16 h', '3 a 4', '1h30 a 2h30', '19h a 20h30'],
        ['6 a 8 m', '12 a 16 h', '3 → 2', '2h a 3h', '19h a 20h'],
        ['9 a 12 m', '12 a 16 h', '2', '2h30 a 3h30', '19h a 20h'],
        ['13 a 18 m', '11 a 14 h', '2 → 1', '3h a 5h', '19h a 20h'],
        ['19 a 24 m', '11 a 14 h', '1', '5h a 6h', '19h30 a 20h30'],
        ['2 a 3 anos', '11 a 14 h', '1', '5h a 6h', '20h a 20h30'],
        ['3 anos +', '10 a 13 h', '0 a 1', 'dia todo', '19h45 a 20h30'],
      ],
      ['18%', '18%', '16%', '26%', '22%'],
    )}
    <div class="g2">
      <div class="box b-salvia"><h3 style="margin-bottom:1.2mm">Sinais de sono (todas as idades)</h3>${lista(['Olhar parado, bocejos', 'Esfregar olhos e orelhas', 'Perder o interesse em brincar', 'Ficar mais "grudado" em você'])}</div>
      <div class="box b-rosa"><h3 style="margin-bottom:1.2mm">Procure o pediatra se</h3>${lista(['Ronco alto ou pausas na respiração', 'Muito sono durante o dia', 'Dor, refluxo ou baixo ganho de peso', 'Mudança brusca e sem motivo'], 'no')}</div>
    </div>`);

  return P;
}
