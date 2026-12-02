"""Rodada 2 · 8 roteiros novos (voz Jessica, ritmo rápido, gancho na tela, CTA para o método).

Cada roteiro: texto falado (TTS) + gancho escrito + estrutura. Números por extenso na fala e em algarismos na legenda (NUMS).
"""

ROT = {
    # 1) Dor → desenvolvimento → solução → produto na prática → CTA
    'N01': dict(
        nome='No colo dorme, no berço acorda',
        estrutura='dor → por que acontece → solução → produto → CTA',
        gancho='NO COLO ELE DORME.\nNO BERÇO ELE **ACORDA**.',
        texto='Se o seu bebê dorme no colo e acorda no segundo em que encosta no berço, presta atenção. Você embala mais uma vez, às três da manhã, sem conseguir descansar. Isso acontece porque o bebê aprendeu que dormir é igual a colo e movimento. Quando isso muda, ele acorda e pede tudo de novo. A boa notícia é que dá pra ensinar outro jeito de adormecer, sem tirar o colo e sem deixar ele chorando sozinho. O Protocolo Berço em 7 Noites mostra o passo a passo, noite por noite, com o Método das 3 Transições. Toque em Saiba Mais e comece hoje.'),

    # 2) Solução primeiro → produto → dor → CTA
    'N02': dict(
        nome='Existe um método',
        estrutura='solução → produto por dentro → dor → CTA',
        gancho='O MÉTODO PRO BEBÊ DORMIR NO\nBERÇO **SEM CHORAR SOZINHO**',
        texto='Tem um jeito de fazer o seu bebê dormir no próprio berço sem deixar ele chorando sozinho, e quase nenhuma mãe conhece. São três etapas. Primeiro você prepara a rotina e o quarto. Depois ensina o bebê a adormecer no berço, com você do lado. E por fim organiza as madrugadas. Está tudo no Protocolo Berço em 7 Noites, com o que fazer em cada noite e as adaptações pra idade dele. Porque ninar por horas, acordar cinco vezes por noite e não ter um minuto pra você não precisa ser o normal. Toque em Saiba Mais e acesse o método agora.'),

    # 3) Dor → produto → volta na dor → CTA (com preço)
    'N03': dict(
        nome='Acorda 5 vezes por noite',
        estrutura='dor → produto → aprofunda a dor → CTA com preço',
        gancho='SE O SEU BEBÊ ACORDA\n**5 VEZES POR NOITE**, VEJA ISSO',
        texto='Se o seu bebê acorda cinco, seis vezes por noite, assiste isso até o fim. Esse é o Protocolo Berço em 7 Noites, um plano noite a noite pra organizar o sono do seu bebê. E vem com três bônus: o diário das noites, o checklist do quarto e o mapa do sono por idade. Eu sei como é: você mal deita e ele chora de novo. O dia começa cansada, o café esfria, a paciência acaba. E nenhuma dica da internet parece servir pro seu filho. Aqui você faz uma mudança de cada vez, no ritmo dele. Tudo por dezenove e noventa. Toque em Saiba Mais e conheça o protocolo.'),

    # 4) Dor específica: mamada
    'N04': dict(
        nome='Só dorme mamando',
        estrutura='dor específica → explicação → quebra de objeção (desmame) → produto → CTA',
        gancho='ELE SÓ DORME **MAMANDO**?',
        texto='Se o seu bebê só dorme mamando e acorda de hora em hora procurando o peito, isso tem nome. Chama associação de sono. O bebê aprende que só consegue adormecer mamando, e precisa da mamada toda vez que desperta entre um ciclo e outro. Por isso a noite inteira vira uma sequência de mamadas. E não, você não precisa desmamar pra resolver. O Protocolo Berço em 7 Noites mostra como apresentar outras formas de conforto aos poucos, mantendo a amamentação. Toque em Saiba Mais e veja o passo a passo.'),

    # 5) Dor específica: presença / sair do quarto
    'N05': dict(
        nome='Basta sair do quarto',
        estrutura='cena da dor → explicação → caminho gradual → produto → CTA',
        gancho='BASTA VOCÊ SAIR DO QUARTO\nPRA ELE **ACORDAR**?',
        texto='Basta você sair do quarto pra ele acordar? Você levanta devagar, segura a respiração, abre a porta, e ele acorda. De novo. Muitos bebês precisam sentir a mãe por perto pra conseguir dormir. E tirar essa presença de uma vez só gera mais choro e mais noites difíceis. O caminho é se afastar aos poucos, com segurança, até ele conseguir adormecer sozinho no berço. É exatamente isso que o Protocolo Berço em 7 Noites ensina, noite por noite. Toque em Saiba Mais e acesse o método.'),

    # 6) Os 4 perfis → teste (o único com CTA de teste)
    'N06': dict(
        nome='Os 4 perfis de sono',
        estrutura='curiosidade → 4 perfis → por que dica não funciona → teste',
        gancho='QUAL DESSES **4 PERFIS**\nÉ O DO SEU BEBÊ?',
        texto='O seu bebê tem um desses quatro perfis de sono, e cada um precisa de um caminho diferente. Um: só dorme no colo. Dois: só dorme mamando. Três: dorme no berço, mas só com você do lado. Quatro: dorme fácil, mas acorda várias vezes de madrugada. É por isso que tanta dica não funciona pro seu filho. Faz o teste gratuito: em dois minutos você descobre o perfil do seu bebê e recebe o plano certo pra ele. Toque em Saiba Mais.'),

    # 7) Caso: a história da Bruna (a mesma contada na página)
    'N07': dict(
        nome='14 meses no colo (história da Bruna)',
        estrutura='caso → tentativa e erro → virada → método → CTA',
        gancho='14 MESES NINANDO NO COLO.\nATÉ ELA DESCOBRIR **ISSO**',
        texto='Catorze meses. Foi o tempo que a Bruna passou com a filha dormindo só no colo. Madrugadas inteiras sentada no sofá, com medo de se mexer. Ela tentou tudo o que via na internet, uma dica diferente por noite, e nada se sustentava. Até entender que o problema não era a filha. Era a ordem das mudanças. Ela organizou tudo em três etapas: preparar, transferir e consolidar. E a Alice aceitou o berço. Foi assim que nasceu o Protocolo Berço em 7 Noites. Toque em Saiba Mais e conheça o método da Bruna.'),

    # 8) Emocional: a mãe exausta → produto completo com preço
    'N08': dict(
        nome='Quando foi a última noite inteira',
        estrutura='emoção (a mãe) → virada (falta um caminho) → produto completo → preço → CTA',
        gancho='QUANDO FOI A ÚLTIMA VEZ QUE\nVOCÊ **DORMIU A NOITE TODA**?',
        texto='Quando foi a última vez que você dormiu a noite toda? Tomou um café quente? Um banho sem pressa? Quando o bebê não dorme, ninguém na casa descansa. E não é falta de amor nem de esforço. Falta um caminho. O Protocolo Berço em 7 Noites te dá esse caminho, noite por noite, com o Método das 3 Transições, os quatro perfis de sono e três bônus pra acompanhar tudo. Por apenas dezenove e noventa, direto no seu celular. Toque em Saiba Mais e comece hoje à noite.'),
    # 9) O completão: dor detalhada → tem solução → objeções → promessa forte → produto → acesso
    'N09': dict(
        nome='Completão',
        estrutura='dor (berço + noite inteira) e implicações → tem solução → quebra de objeções → promessa → produto completo → preço → acesso',
        gancho='SEU BEBÊ NÃO DORME NO BERÇO\nNEM A **NOITE INTEIRA**?',
        texto='Se o seu bebê não dorme no berço, ou acorda a noite inteira, esse vídeo é pra você. É ninar por meia hora e ele acordar no segundo em que encosta no colchão. É levantar três, quatro, cinco vezes por noite. É ele só pegar no sono na sua cama, e você toda torta, com medo de se mexer. E no dia seguinte vem a conta: sem paciência, sem tempo pra você, sem tempo pro casal. Isso tem solução. E não, você não vai precisar deixar ele chorando sozinho. Não vai precisar parar de amamentar. E não importa se ele tem quatro meses ou dois anos, ou se você já tentou de tudo. O Protocolo Berço em 7 Noites é o passo a passo completo pra o seu bebê dormir a noite inteira no próprio berço em 7 noites. Com o Método das 3 Transições, adaptações pros 4 perfis de sono e pra cada idade, e três bônus: o diário, o checklist do quarto e o mapa do sono. Tudo por dezenove e noventa, direto no seu celular. Toque em Saiba Mais e garanta seu acesso agora.'),
}
ROT['N09B'] = dict(ROT['N09'], nome='Completão sem preço', estrutura=ROT['N09']['estrutura'].replace(' → preço', ''),
                   texto=ROT['N09']['texto'].replace('Tudo por dezenove e noventa, direto no seu celular. ', ''))

# fala por extenso -> legenda em algarismos
NUMS = [('três, quatro, cinco vezes', '3, 4, 5 vezes'), ('quatro meses', '4 meses'), ('dois anos', '2 anos'), ('Catorze meses', '14 meses'), ('três da manhã', '3h da manhã'), ('cinco, seis vezes', '5, 6 vezes'), ('cinco vezes', '5 vezes'), ('dezenove e noventa', 'R$ 19,90'),
        ('catorze meses', '14 meses'), ('quatro perfis', '4 perfis'), ('dois minutos', '2 minutos'), ('três etapas', '3 etapas'),
        ('três bônus', '3 bônus')]
