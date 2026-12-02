"""Fichas de edição dos 8 criativos com narração (texto do roteiro, cenas ancoradas na fala, cartões, trilha)."""
import math
from PIL import Image, ImageDraw
from nds import *

SPEC = {}

# ------------------------------------------------------------------ B01
SPEC['B01'] = dict(
    roteiro='No colo, ele dorme profundamente. Mas é só tentar colocá-lo no berço... que os olhinhos se abrem novamente. Lá vai mais uma tentativa. Mais alguns minutos embalando. Mais uma madrugada em que ninguém consegue descansar direito. Essa situação é muito comum entre bebês que associam o sono ao colo e ao movimento. E simplesmente repetir a transferência para o berço pode não resolver essa dificuldade. O caminho pode estar em uma transição gradual, em que o colo continua fazendo parte da rotina, mas deixa de ser a única forma de adormecer. Existe um plano de sono que trabalha exatamente essa adaptação. Toque em Saiba Mais, descubra o perfil de sono do seu bebê e veja por onde começar.',
    titulo=[('No colo ele **dorme**.', 0), ('No berço ele **acorda**.', 1.5)],
    cenas=[(0, 'A', dict(id='L01', ss=2.0)),
           ('Mas é só', 'A', dict(id='L02', ss=2.6)),
           ('que os olhinhos', 'A', dict(id='L03', ss=1.2)),
           ('Lá vai', 'A', dict(id='L04', ss=0.8)),
           ('Mais alguns minutos', 'A', dict(id='L05', ss=1.5)),
           ('Mais uma madrugada', 'S', dict(id='M07', kb='in')),
           ('Essa situação', 'S', dict(id='L01b', kb='out')),
           ('E simplesmente', 'S', dict(id='R02', kb='left')),
           ('O caminho', 'S', dict(id='N04', kb='in')),
           ('em que o colo', 'A', dict(id='R04', ss=0.3)),
           ('Existe um plano', 'A', dict(id='P05c', ss=0.8)),
           ('que trabalha exatamente', 'A', dict(id='R05', ss=0.5))],
    cards=[('Lá vai', 'mais uma **tentativa**'),
           ('Essa situação', 'associa o sono ao **colo e ao movimento**'),
           ('O caminho', 'uma transição **gradual**'),
           ('mas deixa de ser', 'o colo continua, mas deixa de ser **a única forma**')],
    relogios=[('Mais uma madrugada', 'Essa situação', '02:47')],
    hl=['colo', 'berço', 'tentativa', 'madrugada', 'movimento', 'gradual', 'única', 'perfil'],
    cta='Toque em Saiba Mais', final_txt='Descubra o **perfil de sono** do seu bebê',
    legenda='branco', musica='piano')

# ------------------------------------------------------------------ B03
SPEC['B03'] = dict(
    roteiro='23h30 da noite. O bebê acorda. 1h15 da manhã. Acorda novamente. 3h40. Mais uma tentativa de fazê-lo dormir. Quando amanhece, parece que a noite inteira foi passada em pequenos pedaços de sono. E existem diferentes razões pelas quais um bebê pode despertar tantas vezes. Horários irregulares, sonecas, ambiente e associações de sono são alguns dos fatores que merecem atenção. Por isso, antes de testar outra dica aleatória, vale entender o padrão de sono daquela criança. Criamos um teste gratuito que ajuda a identificar esse perfil e apresenta um caminho para organizar a rotina. São apenas 2 minutos. Clique em Saiba Mais.',
    titulo=[('Mais uma **madrugada**.', 0)], titulo_fim=1.2,
    cenas=[(0, 'S', dict(id='M07', kb='in', z=(1.0, 1.05))),
           ('O bebê acorda', 'A', dict(id='M01', ss=0.6)),
           ('1h15', 'S', dict(id='M07', kb='out', v='b', z=(1.0, 1.05))),
           ('Acorda novamente', 'A', dict(id='M02', ss=0.8)),
           ('3h40', 'S', dict(id='M07', kb='in', z=(1.02, 1.08))),
           ('Mais uma tentativa', 'A', dict(id='M03', ss=0.8)),
           ('Quando amanhece', 'S', dict(id='M05b', kb='in')),
           ('E existem', 'A', dict(id='M04', ss=0.5)),
           ('Horários irregulares', 'S', dict(id='B03_X1', kb='left')),
           ('ambiente', 'S', dict(id='R01', kb='in')),
           ('associações', 'A', dict(id='L01', ss=1.0)),
           ('Por isso', 'A', dict(id='L05', ss=0.5)),
           ('Criamos um teste', 'PHONE', dict(ss=0.0))],
    relogios=[(0.0, 'O bebê acorda', '23:30'), ('1h15', 'Acorda novamente', '01:15'), ('3h40', 'Mais uma tentativa', '03:40')],
    cards=[('Quando amanhece', 'a noite inteira em **pequenos pedaços**'),
           ('Horários irregulares', 'horários · **sonecas**'),
           ('ambiente', '**ambiente**'),
           ('associações', '**associações** de sono'),
           ('Por isso', 'antes de outra **dica aleatória**…')],
    hl=['23h30', '1h15', '3h40', 'pedaços', 'sonecas', 'ambiente', 'associações', 'padrão', 'gratuito', '2', 'minutos'],
    cta='Clique em Saiba Mais', final_txt='Descubra o **padrão de sono** do seu bebê',
    legenda='branco', musica='pulso', phone=('Criamos um teste', 'Clique em Saiba Mais'), phone_card='Teste gratuito · **2 minutos**')

# ------------------------------------------------------------------ G01
SPEC['G01'] = dict(
    roteiro='Existem 4 perfis de sono infantil que ajudam a entender diferentes dificuldades na hora de dormir. O primeiro é o bebê que só consegue adormecer no colo. O segundo é aquele que associa o sono à mamada. O terceiro consegue dormir no berço, mas precisa que alguém permaneça ao lado. E o quarto até consegue adormecer com facilidade, mas desperta várias vezes durante a madrugada. Cada um desses perfis merece uma atenção diferente na hora de organizar a rotina. E muitas crianças apresentam características de mais de um deles. Quer descobrir qual perfil mais se aproxima do sono do seu bebê? Clique em Saiba Mais e responda ao teste gratuito. Leva apenas 2 minutos.',
    titulo=[('Qual desses **4 perfis**', 0), ('é o do seu bebê?', 0)], titulo_fim=3.6,
    cenas=[(0, 'GRID', dict(ids=['L01', 'N01', 'P01', 'M01'])),
           ('O primeiro', 'A', dict(id='L01', ss=0.8)),
           ('O segundo', 'A', dict(id='N01', ss=0.5)),
           ('O terceiro', 'A', dict(id='P01', ss=0.5)),
           ('E o quarto', 'A', dict(id='M01', ss=0.5)),
           ('mas desperta', 'A', dict(id='M02', ss=1.0)),
           ('Cada um', 'GRID', dict(ids=['L01', 'N01', 'P01', 'M01'])),
           ('Quer descobrir', 'PHONE', dict(ss=0.0))],
    cards=[('E muitas crianças', 'muitos bebês têm **mais de um**')],
    perfis=[('O primeiro', '**1** · Dependente de **colo**'), ('O segundo', '**2** · Associado à **mamada**'),
            ('O terceiro', '**3** · Dependente de **presença**'), ('E o quarto', '**4** · Sono **fragmentado**')],
    grades=[(0.0, 'O primeiro'), ('Cada um', 'Quer descobrir')],
    hl=['4', 'perfis', 'colo', 'mamada', 'lado', 'madrugada', 'diferente', 'perfil', 'gratuito', '2', 'minutos'],
    cta='Clique em Saiba Mais', final_txt='Descubra o **perfil de sono** do seu bebê',
    legenda='cartao', musica='curiosidade', simbolo=True, phone=('Quer descobrir', 'Clique em Saiba Mais'), phone_card='Teste gratuito · **2 minutos**')

# ------------------------------------------------------------------ A01
SPEC['A01'] = dict(
    roteiro='Todo bebê acorda durante a noite. Mas existe uma diferença entre acordar e precisar de ajuda para conseguir dormir novamente. Quando um bebê se acostuma a adormecer sempre no colo, no embalo ou mamando, ele pode procurar essas mesmas condições toda vez que desperta. E é assim que uma única noite acaba se transformando em várias tentativas de fazê-lo dormir. É o que chamamos de Ciclo de Dependência do Sono. A boa notícia é que existem formas graduais de trabalhar essas associações, sem abandonar o bebê chorando e sem precisar interromper a amamentação. Mas o primeiro passo é entender qual é o perfil de sono dele. Toque em Saiba Mais, responda ao teste gratuito e descubra por onde começar.',
    titulo=[('Acordar à noite é **normal**.', 0, 76), ('Entenda o que acontece depois.', 0.5, 54)], titulo_fim=3.6,
    cenas=[(0, 'S', dict(id='BR01', kb='in', z=(1.0, 1.06))),
           ('Mas existe', 'A', dict(id='L01', ss=1.0)),
           ('Quando um bebê', 'A', dict(id='L05', ss=1.0)),
           ('ele pode procurar', 'A', dict(id='M01', ss=0.5)),
           ('E é assim', 'A', dict(id='M03', ss=1.0)),
           ('É o que chamamos', 'COR', {}),
           ('A boa notícia', 'A', dict(id='R04', ss=0.3)),
           ('sem abandonar', 'A', dict(id='N05', ss=0.6)),
           ('Mas o primeiro passo', 'S', dict(id='BR05', kb='in', z=(1.0, 1.05)))],
    cards=[('Mas existe', 'acordar ≠ **precisar de ajuda**'),
           ('Quando um bebê', 'colo · embalo · **mamando**'),
           ('E é assim', 'várias **tentativas** por noite'),
           ('A boa notícia', 'formas **graduais**'),
           ('sem abandonar', 'sem deixar chorar sozinho · **sem desmame**')],
    ciclo=('É o que chamamos', 'A boa notícia'),
    hl=['acorda', 'ajuda', 'colo', 'embalo', 'mamando', 'tentativas', 'ciclo', 'dependência', 'graduais', 'perfil'],
    cta='Toque em Saiba Mais', final_txt='Descubra o **perfil de sono** do seu bebê',
    legenda='cartao', musica='piano', simbolo=True)

# ------------------------------------------------------------------ C02
SPEC['C02'] = dict(
    roteiro='Às vezes, tudo o que uma mãe deseja é conseguir terminar uma xícara de café ainda quente. Tomar um banho com calma. Assistir a um filme com o marido. Deitar na cama e não precisar levantar de novo poucos minutos depois. São coisas tão simples, mas que podem fazer muita falta quando as noites são difíceis. Cuidar do sono do bebê também pode significar cuidar do descanso de toda a família. O Método das 3 Transições propõe um caminho gradual para organizar essa rotina, com acolhimento e sem deixar o bebê chorando sozinho. Existe um primeiro passo para começar. Clique em Saiba Mais e descubra o perfil de sono do seu filho.',
    titulo=[('Às vezes, tudo o que uma mãe quer é uma **noite tranquila**.', 0)], titulo_estilo='cartao', titulo_tam=68, titulo_fim=3.6,
    cenas=[(0, 'S', dict(id='E02', kb='in')),
           ('Tomar um banho', 'S', dict(id='E03', kb='out')),
           ('Assistir a um filme', 'S', dict(id='E04', kb='left')),
           ('Deitar na cama', 'S', dict(id='E05', kb='in')),
           ('São coisas', 'A', dict(id='L05', ss=1.0)),
           ('Cuidar do sono', 'S', dict(id='R08', kb='right')),
           ('O Método', 'S', dict(id='R02', kb='in')),
           ('com acolhimento', 'A', dict(id='R05', ss=0.5)),
           ('Existe um primeiro', 'S', dict(id='M05b', kb='out'))],
    cards=[('Tomar um banho', 'um banho com **calma**'),
           ('Assistir a um filme', 'um filme **a dois**'),
           ('Deitar na cama', 'deitar e **não levantar**'),
           ('Cuidar do sono', 'cuidar de **toda a família**'),
           ('O Método', '**Método das 3 Transições**'),
           ('com acolhimento', 'sem deixar chorar **sozinho**')],
    hl=['café', 'quente', 'calma', 'filme', 'simples', 'família', 'gradual', 'acolhimento', 'perfil'],
    cta='Clique em Saiba Mais', final_txt='Descubra o **perfil de sono** do seu filho',
    legenda='branco', musica='piano')

# ------------------------------------------------------------------ F01
SPEC['F01'] = dict(
    roteiro='Essa é uma das situações mais comuns quando falamos de associações de sono. O bebê pode se acostumar a adormecer sentindo o calor do corpo, o contato e o movimento do colo. Quando essas condições mudam, ele pode despertar e procurar novamente aquilo que o ajudou a dormir. Mas isso não significa que você precise parar de dar colo. O que podemos trabalhar é uma transição gradual, para que outras formas de conforto também façam parte do adormecer. Inclusive, existe um perfil de sono específico para essa situação. Preparei um teste gratuito para ajudar as mães a identificarem esses perfis. O acesso está aqui embaixo.',
    titulo=[], cenas=[(0, 'S', dict(id='BR02', kb='in', z=(1.0, 1.03))),
                      ('O bebê pode', 'S', dict(id='BR02', kb='in', z=(1.12, 1.14))),
                      ('Quando essas', 'S', dict(id='BR01', kb='in', z=(1.0, 1.03))),
                      ('Mas isso não', 'S', dict(id='BR03', kb='in', z=(1.0, 1.03))),
                      ('O que podemos', 'S', dict(id='BR02', kb='in', z=(1.1, 1.12))),
                      ('Inclusive', 'S', dict(id='BR01', kb='in', z=(1.12, 1.14))),
                      ('Preparei', 'S', dict(id='BR05', kb='in', z=(1.0, 1.04)))],
    cards=[('O bebê pode', 'calor · contato · **movimento**'),
           ('Mas isso não', 'não precisa **parar de dar colo**'),
           ('Inclusive', 'existe um **perfil de sono** para isso')],
    caixinha='Por que meu bebê dorme no colo, mas acorda assim que coloco no berço?',
    pip=('Quando essas', 'L02', 'L03'),
    seta=('O acesso', 'Teste gratuito'),
    hl=['associações', 'calor', 'contato', 'movimento', 'colo', 'gradual', 'perfil', 'gratuito'],
    cta=None, final=False, cauda=2.4, legenda='stories', musica=None)

# ------------------------------------------------------------------ E01
SPEC['E01'] = dict(
    roteiro='Observe esse ciclo. O bebê adormece no colo. Depois, é colocado no berço. Algum tempo depois, acontece um despertar natural do sono. Só que ele pode perceber que as condições em que adormeceu mudaram e procurar novamente o colo. A mãe o embala, ele adormece e o ciclo recomeça. É o chamado Ciclo de Dependência do Sono. Uma maneira de trabalhar essa associação é ajudar o bebê, gradualmente, a adormecer em condições mais parecidas com aquelas que encontrará durante a noite. Mas essa adaptação depende da idade e do perfil de sono. Clique em Saiba Mais e faça o teste gratuito para descobrir qual caminho conhecer primeiro.',
    titulo=[('Observe **esse ciclo**.', 0)], titulo_estilo='cartao', titulo_fim=2.2,
    cenas=[(0, 'COR', {}),
           ('O bebê adormece', 'A', dict(id='L01', ss=1.0)),
           ('Depois, é colocado', 'A', dict(id='L02', ss=2.0)),
           ('Algum tempo', 'A', dict(id='L03', ss=1.0)),
           ('Só que ele', 'A', dict(id='L04', ss=0.5)),
           ('A mãe o embala', 'COR', {}),
           ('Uma maneira', 'A', dict(id='R04', ss=0.3)),
           ('a adormecer em condições', 'A', dict(id='R05', ss=0.5)),
           ('Mas essa adaptação', 'GRID', dict(ids=['L01', 'N01', 'P01', 'M01']))],
    etapas=['O bebê adormece', 'Depois, é colocado', 'Algum tempo', 'Só que ele', 'A mãe o embala'],
    cards=[('a adormecer em condições', 'adormecer em condições **parecidas** com as da noite'),
           ('Mas essa adaptação', 'depende da **idade** e do **perfil**')],
    hl=['ciclo', 'colo', 'berço', 'despertar', 'recomeça', 'dependência', 'gradualmente', 'idade', 'perfil'],
    cta='Clique em Saiba Mais', final_txt='Descubra **qual caminho** conhecer primeiro',
    legenda='cartao', musica='curiosidade', simbolo=True)

# ------------------------------------------------------------------ H01
SPEC['H01'] = dict(
    roteiro='Conheça o Protocolo Berço em 7 Noites, um guia completo para famílias que desejam melhorar a rotina de sono do bebê. São 55 páginas com orientações sobre sono infantil, identificação de diferentes perfis de sono e um plano organizado em 7 noites. Tudo através do Método das 3 Transições: preparar, transferir e consolidar. Você ainda recebe o Diário das 7 Noites, o Checklist do Quarto Perfeito e o Mapa do Sono por Idade. Um material digital para consultar pelo celular e aplicar gradualmente na rotina. Tudo isso por apenas R$ 19,90. Clique em Saiba Mais, faça o teste gratuito e conheça o protocolo completo.',
    titulo=[('Um plano de **7 noites**', 0), ('para a rotina de sono.', 0)], titulo_estilo='cartao', titulo_tam=70, titulo_fim=3.4,
    cenas=[(0, 'S', dict(id='R10', kb='in', blur=18, z=(1.0, 1.1)))],
    veu=0.80,
    hl=['7', 'noites', '55', 'páginas', 'perfis', 'preparar', 'transferir', 'consolidar', 'diário', 'checklist', 'mapa', 'celular', 'r$', '19,90'],
    cta='Clique em Saiba Mais', comercial=True, botao='Conheça o protocolo →',
    legenda='cartao', musica='otimista', simbolo=True, card_dur=3.0)
