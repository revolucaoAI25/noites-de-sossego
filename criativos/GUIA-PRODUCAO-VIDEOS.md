# Noites de Sossego · Guia de Produção dos Criativos em Vídeo

**Para quem é este guia:** para a IA (ou o produtor) que vai **gerar as imagens e animar os takes** dos 20 criativos. A montagem final (narração, legendas, títulos, trilha, relógios, produto e preço) é feita depois, na edição. Por isso, **nenhuma imagem deve conter texto, número, logotipo ou legenda**.

**Como usar:**
1. Leia as seções 1 a 7 uma vez. Elas valem para todos os vídeos (personagens, cenários, cores, segurança, prompts mestres).
2. Gere primeiro as **fichas de personagem** (seção 4) e os **cenários-base** (seção 5). Use essas imagens como referência em todos os takes, para o rosto, a roupa e o quarto não mudarem.
3. Gere os takes da **Biblioteca** (seção 8). Muitos takes servem para vários vídeos, então cada um é gerado **uma vez só**.
4. Gere os takes **exclusivos** de cada criativo (fichas na seção 11).
5. Entregue tudo com os nomes de arquivo da seção 9.

---

## 1. Fatos da oferta (conferidos no site e no PDF)

| Item | Valor |
|---|---|
| Marca | Noites de Sossego |
| Produto | Protocolo Berço em 7 Noites (PDF, 55 páginas) |
| Mecanismo do problema | Ciclo de Dependência do Sono |
| Mecanismo da solução | Método das 3 Transições do Sono: **Preparar** (noites 1–3), **Transferir** (noites 4–5), **Consolidar** (noites 6–7) |
| Os 4 perfis | 1 Dependente de colo · 2 Associado à mamada · 3 Dependente de presença · 4 Sono fragmentado |
| Bônus | Diário das 7 Noites · Checklist do Quarto Perfeito · Mapa do Sono por Idade |
| Preço | **R$ 19,90** (protocolo + 3 bônus). Order bumps não entram como "grátis". |
| Especialista | **Bruna Monteiro**, criadora do Método das 3 Transições (personagem da marca; fotos de referência em `public/img/especialista/`) |
| Destino | Quiz gratuito de ~2 minutos → oferta. Página: https://noites-de-sossego.vercel.app |

**Materiais reais para a edição** (não gerar por IA):
- Capas: `public/img/capas/protocolo.webp`, `diario.webp`, `checklist.webp`, `mapa.webp`
- Páginas internas do PDF: `materiais/.build/Protocolo Berco em 7 Noites.pdf` e prints em `public/img/telas/`
- Logotipo: `public/img/logo.png` e `public/img/logo-simbolo.png`
- Interface do quiz: gravação de tela do site no celular (ver seção 9.4)

---

## 2. Identidade visual

### 2.1 Cores (as da marca e do site; substituem a paleta do briefing)

| Nome | Hex | Uso nos vídeos |
|---|---|---|
| Lavanda | `#B8B9DB` | Cor principal: palavras em destaque, cartões, ícones |
| Lavanda forte | `#8E86C8` | Destaque de legenda sobre fundo claro |
| Azul Noturno | `#343B60` | Títulos, fundo de cartões educativos, texto sobre creme |
| Sálvia | `#9BB7A7` | Equilíbrio, cartões "Transferir", detalhes |
| Verde Sereno | `#537D70` | Botão de CTA, selos |
| Creme | `#FAF6EF` | Fundo de telas finais e cartões |
| Branco | `#FFFFFF` | Legendas, respiro |

Nas cenas geradas por IA, as cores aparecem só **no ambiente**: roupas, mantas, paredes e objetos em creme, bege, lavanda clara e sálvia. Nada saturado.

### 2.2 Tipografia (edição)
- **Nunito ExtraBold:** títulos na tela e destaques.
- **Nunito SemiBold:** legendas e chamadas.
- **Inter Regular/Medium:** textos pequenos (preço riscado, rodapés).

### 2.3 Logotipo
- **Nunca** abre o vídeo.
- Aparece só na tela final, ou como símbolo pequeno (lua) num canto superior a partir da metade, a 60% de opacidade, em criativos educativos e comerciais.
- UGC e caixinhas: sem logo, ou só na tela final.

### 2.4 Tom visual
Acolhimento, tranquilidade, segurança, leveza e sofisticação discreta. **Evitar:** cara de comercial de TV, banco de imagens, cenário perfeito demais, estética infantil caricata e animações agressivas.

---

## 3. Formatos e tamanhos

| Formato | Tamanho | Uso | Como gerar |
|---|---|---|---|
| **9:16 (master)** | 1080 × 1920 | Reels, Stories, TikTok | Gerar todas as imagens e takes neste formato |
| **4:5** | 1080 × 1350 | Feed do Instagram e Facebook | Recorte do 9:16 (corta ~285 px em cima e embaixo) |
| **1:1** | 1080 × 1080 | Feed e coluna da direita | Recorte do 9:16, centralizado no rosto ou na ação |

**Regra de enquadramento para os recortes funcionarem:**
- O assunto principal (rosto, bebê, mãos, berço) fica **no terço central vertical** da imagem 9:16 (entre 30% e 70% da altura).
- Topo e base do 9:16 ficam com "respiro" (parede, teto, lençol), onde entram título e legenda.

**Zonas seguras no 9:16 (edição):**
- Topo livre: 220 px (nome do perfil e botões do Instagram).
- Base livre: 420 px (botão "Saiba mais", legenda do anúncio).
- Laterais: 64 px de margem; à direita, 140 px a partir da metade de baixo (ícones de curtir e comentar).
- **Título de abertura:** entre 300 e 520 px do topo.
- **Legendas:** centro-inferior, com a base da legenda em ~1380 px (acima da zona do botão).

---

## 4. Bíblia de personagens

Gere **uma ficha de referência para cada personagem**: rosto de frente, ¾ e perfil, corpo inteiro e a roupa principal, em fundo neutro. Use sempre essa ficha como referência (image reference / character reference) nos takes.

### BRUNA MONTEIRO (especialista)
- **Referência obrigatória:** `public/img/especialista/bruna-retrato.webp` e `bruna-destaque.webp` (são as fotos da página). Preserve o rosto delas.
- Mulher brasileira, ~34 anos, cabelo castanho-escuro ondulado na altura dos ombros, pele clara-média com textura real, maquiagem discreta, sobrancelhas naturais.
- **Roupa principal:** suéter de tricô fino creme ou lavanda clara. **Alternativa:** camisa de linho bege.
- **Cenário:** "Canto da Bruna" (cenário S6).
- **Atuação:** fala como quem conversa com outra mãe. Sorriso leve, sem sorriso fixo. Gestos moderados, um de cada vez.
- **Voz (narração):** voz feminina brasileira, ~30–38 anos, quente, segura, pausas naturais, 130–140 palavras por minuto. É a mesma voz em todos os vídeos.
- **Transparência:** a Bruna é uma personagem da marca gerada por IA. Use-a como apresentadora. Na dramatização da história dela (C03), siga a observação da ficha.

### MÃE 1 · CAROL + bebê DAVI (Perfil 1: colo)
- Carol: ~30 anos, cabelo castanho médio preso em coque baixo meio desfeito, olheiras leves, camiseta de algodão cinza-mescla e calça de moletom bege. Aliança.
- Davi: menino, ~8 meses, cabelo ralo castanho-claro, macacão de algodão creme com mangas compridas.
- Cenários: S1 (quarto do bebê) e S2 (sala).

### MÃE 2 · LÍVIA + bebê SOFIA (Perfil 2: mamada)
- Lívia: ~28 anos, pele morena, cabelo cacheado preto na altura dos ombros (solto ou com faixa), regata de amamentação lavanda e cardigã cinza.
- Sofia: menina, ~10 meses, cabelo escuro curto, body manga longa branco com estrelinhas cinza.
- Cenários: S1-B (quarto da Sofia, versão com poltrona de amamentação) e S3 (quarto do casal).

### MÃE 3 · RENATA + bebê MIGUEL (Perfil 3: presença)
- Renata: ~35 anos, cabelo liso castanho-escuro comprido, rabo de cavalo, camiseta oversized verde-sálvia clara.
- Miguel: menino, ~14 meses, cabelo castanho-claro com franjinha, pijama de duas peças azul-acinzentado.
- Cenário: S1-C (quarto do Miguel, berço com uma cadeira ao lado e porta visível ao fundo).

### MÃE 4 · PAULA + bebê THEO (Perfil 4: sono fragmentado)
- Paula: ~32 anos, cabelo loiro-escuro ondulado, curto (chanel), pijama de manga longa xadrez azul-claro.
- Theo: menino, ~9 meses, cabelo loiro-claro, macacão sálvia.
- Cenários: S1 (variação de cor: manta e quadro diferentes), S4 (cozinha) e S3.

### PAI · RAFAEL (parceiro da Carol)
- ~33 anos, barba curta, camiseta azul-marinho lisa. Aparece em C01, C02 e H02, sempre participando dos cuidados.

### CRIADORA UGC · MARI (blocos D)
- ~29 anos, mãe e criadora de conteúdo, cabelo castanho-claro liso com franja cortininha, camiseta branca básica e brincos pequenos.
- Grava selfie com o celular na mão, na cozinha ou na sala (S5).
- Aparência menos produzida que a da Bruna, com textura de câmera frontal.

### Bebês: regras fixas
Mesma idade aparente em todos os takes da história. Proporções reais (cabeça grande, mãos gordinhas). Nada de bebê "boneco" ou rosto adulto.

---

## 5. Bíblia de cenários

Gere cada cenário vazio primeiro (plano geral 9:16) e use como referência de ambiente.

| ID | Cenário | Elementos fixos | Luz |
|---|---|---|---|
| **S1** | Quarto do bebê (Davi/Theo) | Berço de madeira clara de grades verticais encostado na parede; colchão firme com lençol de elástico branco; parede creme com faixa lavanda clara; poltrona de amamentação bege à direita; abajur de cúpula de linho; cortina blackout cinza-claro; tapete redondo de algodão; prateleira com 3 livros infantis e um bichinho **fora do berço** | Dia: luz natural difusa pela cortina entreaberta. Noite: só o abajur (2700K) + luz fraca de corredor, ambiente escuro mas legível |
| **S1-B** | Quarto da Sofia | Mesmo padrão, berço branco, poltrona de amamentação cinza com almofada de amamentação, luminária de sal ou de nuvem | Noite: luz âmbar muito baixa |
| **S1-C** | Quarto do Miguel | Berço branco no centro; cadeira de madeira encostada ao berço; **porta branca entreaberta ao fundo** com luz do corredor | Noite: luz do corredor entrando pela porta + abajur baixo |
| **S2** | Sala | Sofá cinza-claro de linho, manta bege, almofadas sálvia e lavanda, janela grande com cortina de voil, luminária de chão, plantas | Dia natural. Noite: luminária de chão quente |
| **S3** | Quarto do casal | Cama de casal com roupa de cama branca e manta cinza, criado-mudo com abajur, celular e copo d'água | Noite: abajur baixo ou tela do celular iluminando o rosto |
| **S4** | Cozinha | Bancada clara, cafeteira, caneca de cerâmica bege, janela com luz da manhã | Manhã: luz fria-neutra entrando de lado |
| **S5** | Cantinho UGC (Mari) | Sala comum com estante, planta e parede branca; luz de janela de frente | Dia natural, levemente estourado como em câmera de celular |
| **S6** | Canto da Bruna | Poltrona de tecido creme, janela à esquerda com voil, estante com livros e uma planta, abajur de linho aceso ao fundo, parede bege quente; profundidade de campo moderada | Luz lateral suave da janela (dia, 5000K) + abajur quente ao fundo |
| **S7** | Banheiro | Banheiro simples e limpo, toalhas brancas, box de vidro embaçado | Luz branca suave |

**Continuidade:** dentro de uma mesma história, o berço, a cortina, o abajur e a roupa de cama não mudam.

---

## 6. Segurança nas cenas com bebês (obrigatório)

1. Bebê dormindo: **de barriga para cima**, sozinho no berço.
2. Berço: colchão firme e plano, **lençol de elástico ajustado**, **sem** travesseiro, almofada, protetor, manta solta, bichinho ou objeto.
   - Saco de dormir (sleep sack) é permitido.
   - Para ter "aconchego" visual, use o saco de dormir em tom creme ou lavanda.
3. Adulto com bebê no colo: **sempre acordado**. Nunca adulto cochilando com bebê no sofá, na poltrona ou na cama.
4. Nada de posicionadores, redinhas ou objetos pendurados ao alcance.
5. Amamentação: só enquadramentos de rosto, ombro e colo. **Nada explícito.**
6. Se um take sair com objeto solto no berço, descarte e gere de novo.

---

## 7. Prompts mestres

Escreva os prompts **em inglês** (rendem melhor nos geradores) e cole o bloco mestre antes da descrição do take.

### 7.1 Prompt mestre: mães e bebês (still)
```
Vertical 9:16 photograph, realistic domestic documentary style, shot on a high-end smartphone, authentic Brazilian family home, comfortable but real (not a studio, not a TV ad). Natural skin texture, no beauty filter, subtle imperfections, gentle depth of field. Soft color palette: cream, beige, light lavender, sage green; nothing saturated. Main subject placed in the vertical middle third of the frame, with calm empty space at the top and bottom. Correct anatomy, realistic infant proportions, affectionate and natural interaction. No text, no letters, no numbers, no logos, no watermark, no subtitles. Infant safety: if the baby is asleep, the baby lies on its back alone in a crib with a firm flat mattress and a fitted sheet, no pillows, blankets, bumpers or toys inside the crib.
SCENE: [descrição do take]
```

### 7.2 Prompt mestre: Bruna (still para animar e dublar)
```
Vertical 9:16 photograph of a Brazilian woman, Bruna, a parenting and infant-sleep content creator. Preserve exactly the face, hair and identity from the reference images. Around 34 years old, dark brown wavy shoulder-length hair, natural light makeup, soft cream knit sweater. Sitting in a cozy living room armchair, window light from the left, warm linen lamp glowing softly in the blurred background, bookshelf with a plant. Chest-up framing at eye level, looking directly into the lens, calm and welcoming expression, mouth gently closed (neutral, ready for lip-sync). Looks like a spontaneous Instagram Reels recording, not a TV studio. Real skin texture. No text, no logos.
```

### 7.3 Prompt mestre: animação do take (image-to-video)
```
Animate this exact image. Keep face, clothes, room and lighting identical. Subtle, natural, slow movements only; [movimento do take]. Handheld smartphone feel with very slight camera drift. 5 seconds, 30 fps. No morphing, no new objects, no text.
```

### 7.4 Prompt negativo (usar em todos)
```
plastic skin, uncanny face, heavy makeup, beauty filter, exaggerated sadness, crying actress, forced smile, malformed hands, extra fingers, extra limbs, distorted baby anatomy, adult-looking baby face, duplicated people, floating objects, changing face, changing clothes, inconsistent room, flickering light, pillows in crib, loose blanket in crib, toys in crib, crib bumper, baby on stomach, adult sleeping with baby, text, letters, numbers, clock digits, subtitles, logos, watermark, cinematic lens flare, oversaturated colors, studio lighting, stock photo look
```

### 7.5 Bruna falando (lip-sync)
1. Gere o still da Bruna (7.2) para cada enquadramento pedido: close, plano médio ou ¾.
2. Gere a narração (voz da Bruna) do trecho.
3. Use uma ferramenta de lip-sync (avatar falante a partir de foto + áudio) com o still e o áudio do trecho.
4. Trechos de **5 a 12 s** por vez. Varie o enquadramento a cada corte (close ↔ plano médio) para disfarçar as emendas.
5. Revise a sincronia labial em "p", "b" e "m". Se não ficar natural, cubra o trecho com uma cena de apoio (B-roll).

---

## 8. Biblioteca de takes (gerar uma vez, usar em vários vídeos)

Cada take tem ~5 s de animação. **Still** é a imagem a gerar (use 7.1 + a descrição). **Movimento** vai no prompt 7.3.

### 8.1 Colo e berço · Carol + Davi (S1, noite)
| ID | Still (cena) | Movimento | Usado em |
|---|---|---|---|
| **L01** | Carol de pé no quarto escuro embalando Davi adormecido no colo, rosto dele encostado no ombro dela, ela de olhos abertos e cansados olhando para o berço. Plano médio, abajur atrás. | Balanço lento de um lado para o outro, respiração dela | A01, B01, G01, F01, E01 |
| **L02** | Carol inclinada sobre o berço, Davi adormecido a meio caminho, os braços dela ainda o segurando, prestes a encostar no colchão. Plano médio lateral. | Ela desce o bebê muito devagar até o colchão | B01, E01, F01 |
| **L03** | Close do rosto do Davi no berço, de barriga para cima, olhos se abrindo, sobrancelhas franzindo. | Os olhos abrem e ele começa a choramingar (sem choro forte) | B01, E01, F01, H02 |
| **L04** | Carol pegando Davi de volta do berço, expressão de cansaço contido, ombros caídos. | Ela levanta o bebê e o encosta no peito, suspira | B01, A01 |
| **L05** | Carol sentada na poltrona de amamentação embalando Davi, olhando para o vazio, cabelo desalinhado. | Balanço leve, ela pisca devagar | B01, C01, H02 |
| **L06** | Carol caminhando devagar pelo quarto com Davi no colo, visto de costas, luz do corredor. | Passos lentos | C01, B03 |

### 8.2 Madrugada · Paula + Theo (S1/S3, noite)
| ID | Still | Movimento | Usado em |
|---|---|---|---|
| **M01** | Theo acordado no berço, sentado segurando a grade, rosto iluminado pela luz fraca. | Ele se mexe e olha para a porta | B03, G01, H02 |
| **M02** | Paula deitada na cama, olhos abertos no escuro, ouvindo. | Ela vira a cabeça e começa a levantar | B03 |
| **M03** | Paula de pé junto ao berço no escuro, mão apoiada na grade, olhando o Theo. | Ela passa a mão nas costas dele (sobre o saco de dormir) | B03, A01 |
| **M04** | Paula sentada na beira da cama, cotovelos no joelho, mãos no rosto, celular aceso ao lado. | Respiração funda | B03, H02 |
| **M05** | Amanhecer na cozinha (S4): Paula segurando caneca de café, olhar cansado pela janela. | Vapor da caneca, ela leva a caneca à boca devagar | B03, C02 |
| **M06** | Celular na mão da Paula no escuro, tela acesa iluminando os dedos (tela **desfocada, sem texto legível**). | Polegar rolando a tela | H02 |
| **M07** | Close do relógio digital no criado-mudo, **tela apagada/sem números** (os números entram na edição). | Luz ambiente pulsa levemente | B03, A01, B01 |

### 8.3 Mamada · Lívia + Sofia (S1-B, noite)
| ID | Still | Movimento | Usado em |
|---|---|---|---|
| **N01** | Lívia na poltrona com Sofia aconchegada junto ao peito, enquadramento de rosto e ombro, olhos da Sofia fechando. | Sofia relaxa e fecha os olhos | B02, G01, F02 |
| **N02** | Sofia acordada no berço, procurando com a mãozinha, boquinha abrindo. | Ela vira o rosto procurando | B02 |
| **N03** | Lívia se levantando da cama no escuro, de novo. | Ela se senta e calça o chinelo | B02 |
| **N04** | Ritual noturno: Lívia lendo um livrinho para Sofia sentada no colo, abajur aceso. | Ela vira a página, Sofia toca o livro | B02, C01, E02 |
| **N05** | Lívia cantando baixinho com a Sofia no colo, testa com testa. | Balanço leve | B02, A03 |

### 8.4 Presença · Renata + Miguel (S1-C, noite)
| ID | Still | Movimento | Usado em |
|---|---|---|---|
| **P01** | Renata sentada na cadeira ao lado do berço, mão sobre a grade, Miguel deitado olhando para ela. | Ela sorri de leve, ele pisca devagar | B04, G01, A03 |
| **P02** | Renata se levantando da cadeira em câmera lenta, olhando o Miguel, vai em direção à porta. | Ela levanta e dá um passo | B04 |
| **P03** | Close da mão dela na maçaneta da porta entreaberta, luz do corredor. | A mão gira a maçaneta devagar | B04 |
| **P04** | Miguel acordando e se levantando no berço, olhando para a porta. | Ele se ergue segurando a grade | B04 |
| **P05** | Renata voltando e se agachando ao lado do berço. | Ela se aproxima e acaricia a mão dele pela grade | B04, A03 |
| **P06** | Variação "dias diferentes": cadeira um pouco mais longe do berço, Renata sentada lendo com luz baixa, Miguel deitado tranquilo. | Ela vira a página | B04, E02 |

### 8.5 Rotina e solução (dia ou noite equilibrada)
| ID | Still | Movimento | Usado em |
|---|---|---|---|
| **R01** | Quarto S1 ao entardecer, mãe fechando a cortina blackout. | A cortina corre | A02, B03, E02 |
| **R02** | Mãe trocando o pijama do bebê no trocador, luz quente. | Bebê esperneia feliz | B01, C02, E02 |
| **R03** | Banho do bebê na banheirinha, mãos da mãe, luz quente. | Água se movendo | C02, E02 |
| **R04** | Mãe colocando o bebê **acordado e calmo** no berço, mão no peito dele. | Ela retira a mão devagar, bebê olha tranquilo | A01, A03, B01, E02, H01 |
| **R05** | Bebê dormindo tranquilo no berço, de barriga para cima, saco de dormir creme, vista de cima. | Respiração do bebê | B01, B04, C02, H01, H02 |
| **R06** | Mãe saindo do quarto e fechando a porta com cuidado, rosto aliviado. | A porta se fecha | A03, C02 |
| **R07** | Mãe de manhã na janela da sala com o bebê no colo, os dois descansados, sorriso leve. | Ela beija a cabeça do bebê | A03, C01, H02 |
| **R08** | Pai (Rafael) colocando o bebê no berço enquanto a mãe observa da porta. | Ele cobre o bebê com o saco de dormir | C01, C02 |
| **R09** | Mãe sentada à mesa com caderno/planner aberto (páginas **sem texto legível**) e caneta, caneca ao lado. | Ela anota algo | A02, C03, E02 |
| **R10** | Família no tapete da sala de manhã, bebê engatinhando, pais sorrindo. | Bebê engatinha | H01, H02 |

### 8.6 Emoção · Carol (C01, C02)
| ID | Still | Movimento | Usado em |
|---|---|---|---|
| **E01** | Carol na janela da sala ao entardecer, céu laranja-lilás, olhar pensativo. | Luz do sol baixando | C01 |
| **E02** | Close de uma caneca de café esquecida na bancada, com a nata formada. | Nada, só uma poeira de luz | C01, C02 |
| **E03** | Carol tentando entrar no banho com a porta entreaberta, ouvindo o bebê. | Ela para e olha para a porta | C02 |
| **E04** | Carol e Rafael no sofá à noite, TV acesa fora de foco, os dois cochilando sentados (**sem bebê**). | Ela encosta a cabeça no ombro dele | C02 |
| **E05** | Carol se deitando na cama, puxando o lençol, e se levantando logo em seguida. | Ela se senta de novo ao ouvir algo | C02 |
| **E06** | Carol e Rafael conversando baixinho na cozinha enquanto ele embala o bebê acordado. | Ela sorri de leve | C01 |

### 8.7 Bruna (S6): stills para lip-sync
| ID | Enquadramento |
|---|---|
| **BR01** | Close (do ombro para cima), olhando para a lente, expressão séria e acolhedora |
| **BR02** | Plano médio (da cintura para cima), mãos visíveis no colo |
| **BR03** | ¾ levemente lateral, olhando para a lente |
| **BR04** | Plano médio contando nos dedos (mão erguida na altura do peito) |
| **BR05** | Close sorriso leve, mais próximo (final de vídeo / CTA) |
| **BR06** | Bruna na mesa com notebook e o PDF aberto no tablet (tela **sem texto**), olhando para a câmera, para o C03 |

### 8.8 UGC · Mari (S5)
| ID | Still |
|---|---|
| **U01** | Selfie com braço estendido, cozinha ao fundo, Mari mostrando 3 dedos, câmera frontal, luz de janela |
| **U02** | Mesma selfie, enquadramento um pouco mais próximo, expressão explicativa |
| **U03** | Mari segurando o celular virado para a câmera (a tela fica **verde chroma** para receber a gravação real do PDF ou do quiz) |
| **U04** | Mari apontando para baixo com o indicador, sorrindo |

---

## 9. Entregáveis, nomes de arquivo e o que NÃO gerar

### 9.1 Nomes de arquivo
- Fichas: `NDS_PERS_BRUNA.png`, `NDS_PERS_CAROL.png`, `NDS_PERS_DAVI.png`, ...
- Cenários: `NDS_CEN_S1_noite.png`, `NDS_CEN_S1_dia.png`, ...
- Takes da biblioteca: `NDS_L01_still.png` e `NDS_L01_anim.mp4`
- Takes exclusivos: `NDS_B03_X1_still.png` e `NDS_B03_X1_anim.mp4`
- Bruna dublada: `NDS_A01_BR_trecho2.mp4`

### 9.2 Especificações
- Still: 9:16, mínimo 1080 × 1920 (ideal 1440 × 2560).
- Animação: 5 s, 30 fps, MP4. Sem áudio, exceto os trechos de lip-sync.

### 9.3 Não gerar por IA (entram na edição, com arquivos reais)
- Legendas, títulos e qualquer texto.
- Números de relógio. O take M07 sai com a tela apagada e os números entram na edição.
- Capas e páginas do produto, preço e selos.
- Interface do quiz.
- Logotipo.

### 9.4 Gravações de tela (edição)
- **Q1 · Quiz:** gravação do site no celular, 1080 × 1920, abertura → 3 perguntas respondidas → barra de progresso. Não mostrar o resultado.
- **Q2 · PDF:** rolagem lenta pelo PDF real (capa, perfis, as 3 transições, um dia do protocolo, checklists).
- **Q3 · Bônus:** as 3 capas reais.

---

## 10. Padrões de edição (valem para todos)

### 10.1 Legendas
**Emocionais, dor e UGC:**
- Nunito SemiBold 58 px, branco, sombra suave (0 2 8 px a 45%).
- 1 a 2 linhas de até ~28 caracteres. A palavra-chave vai em Lavanda forte `#8E86C8` com contorno branco, ou em `#B8B9DB` sobre fundo escuro.
- Entra palavra por palavra em blocos, com fade curto. **Nada de pular ou balançar.**

**Educativos e comerciais:**
- Mesma fonte, dentro de um cartão Azul Noturno `#343B60` a 85% de opacidade, cantos de 24 px. Destaques em Lavanda.

**Geral:** a legenda nunca cobre o rosto. Se o rosto estiver embaixo, a legenda sobe para ~620 px.

### 10.2 Título de abertura (0–3 s)
- Nunito ExtraBold 76–84 px, até 3 linhas.
- Sobre a cena: texto branco com uma palavra em Lavanda. Ou sobre o cartão Creme `#FAF6EF`: texto Azul Noturno com a palavra em Lavanda forte.
- Fica de 0 a 3,2 s e sai com fade.

### 10.3 Cartões gráficos (animação 2D, feita na edição)
- **Ciclo de Dependência (E01, A01):** 4 cartões creme com ícone de linha em Azul Noturno, ligados por setas circulares em Lavanda: "Adormece no colo" → "Vai para o berço" → "Desperta" → "Procura o colo". No centro: "O ciclo se repete".
- **3 Transições (A02, E02, H01, H02):** 7 cartões numerados. Cartões 1–3 Lavanda "Preparar", 4–5 Sálvia "Transferir", 6–7 Areia `#EBDDBF` "Consolidar". Entram um a um.
- **4 Perfis (G01, E01):** 4 cartões com o número grande, o nome do perfil e a miniatura do take (L01, N01, P01, M01).
- **Relógios (B03, B01, A01):** dígitos brancos estilo LED suave sobre o take M07. Sons de tique discreto.

### 10.4 Tela final (últimos 5–8 s)
- Fundo Creme com ondas suaves em Lavanda e Sálvia (como na identidade).
- Logo Noites de Sossego no topo.
- Frase de CTA em Azul Noturno.
- Botão em Verde Sereno `#537D70` com texto branco, por exemplo: "Fazer o teste gratuito →". Selo "2 minutos · gratuito".
- Comerciais: capa do protocolo + 3 capas de bônus em leque, "De R$ 97" riscado (opcional) e **R$ 19,90** em Azul Noturno grande.

### 10.5 Áudio
- Narração a −14 LUFS. Trilha 18–22 dB abaixo da voz, com ducking.
- Sem trilha com letra. Use bibliotecas licenciadas para anúncio (Artlist, Epidemic, Musicbed ou a biblioteca de sons da Meta).
- Efeitos discretos: tique de relógio, maçaneta, respiração, toque de interface.

### 10.6 Ritmo
- Corte a cada 2–5 s.
- Nos primeiros 3 s, mostre a ação principal **imediatamente**, sem vinheta.
- CTA falado e visual nos últimos 5–8 s.

### 10.7 Variações de tamanho
Exporte cada criativo em 9:16 e 4:5 (1:1 opcional). No 4:5:
- título a 140 px do topo;
- legenda a 980 px;
- tela final recomposta, sem cortar botão nem preço.

---
## 11. Fichas dos 20 criativos

Legenda das tabelas:
- **Take:** o ID da biblioteca (seção 8) ou `X#` (take exclusivo, com prompt na própria ficha).
- **Texto na tela:** o que entra na edição, além da legenda da fala.
- A **legenda** acompanha toda a narração, exceto onde estiver indicado.

---

### BLOCO A · Bruna falando direto (autoridade)

#### A01 · O problema não é o bebê acordar
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Autoridade + mecanismo do problema | Quebra de crença | Despertares e dependência | Bruna para a câmera + apoio | 50–55 s | Frio / consciente do problema | Não |

**Título na tela (0–3 s):** Acordar à noite é **normal**. / Entenda o que acontece depois.

**Roteiro (voz da Bruna, dublada nos trechos de câmera):**
> Todo bebê acorda durante a noite. Mas existe uma diferença entre acordar e precisar de ajuda para conseguir dormir novamente. Quando um bebê se acostuma a adormecer sempre no colo, no embalo ou mamando, ele pode procurar essas mesmas condições toda vez que desperta. E é assim que uma única noite acaba se transformando em várias tentativas de fazê-lo dormir. É o que chamamos de Ciclo de Dependência do Sono. A boa notícia é que existem formas graduais de trabalhar essas associações, sem abandonar o bebê chorando e sem precisar interromper a amamentação. Mas o primeiro passo é entender qual é o perfil de sono dele. Toque em Saiba Mais, responda ao teste gratuito e descubra por onde começar.

| Tempo | Take | Câmera / ação | Texto na tela / destaque |
|---|---|---|---|
| 0–5 | BR01 (lip-sync) | Close, Bruna já falando, sem vinheta | Título de abertura |
| 5–10 | L01 | Mãe embalando o bebê | "acordar" ≠ "**precisar de ajuda**" |
| 10–15 | L05 | Poltrona, embalo | colo · embalo · **mamando** |
| 15–20 | M07 + M01 | Relógio + bebê acordado | Relógio "02:47" |
| 20–24 | M03 | Mãe se aproxima do berço | — |
| 24–32 | BR02 (lip-sync) | Plano médio | Cartão: **Ciclo de Dependência do Sono** (mini-animação do ciclo, 4 setas) |
| 32–38 | R04 | Bebê colocado acordado e calmo | "formas **graduais**" |
| 38–44 | N05 | Carinho e canção | sem deixar chorar sozinho · sem desmame |
| 44–55 | BR05 (lip-sync) + tela final | Close com sorriso leve → tela final | "Descubra o **perfil de sono** do seu bebê" · botão "Fazer o teste gratuito" |

**Trilha:** piano minimalista + ambient, 75–85 BPM, entra a 30% e sobe levemente aos 32 s. **SFX:** tique discreto no relógio.
**Hooks alternativos:**
- Existe uma diferença entre um bebê acordar e um bebê não conseguir voltar a dormir.
- Antes de tentar melhorar o sono do seu bebê, entenda isso.
- Por que alguns bebês acordam várias vezes durante a madrugada?

---

#### A02 · O erro de tentar mudar tudo de uma vez
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Apresentar o método | Dicas soltas × plano | Excesso de informação | Reels educativo da Bruna | 50–55 s | Consciente da solução | Não |

**Título (0–3 s):** Dicas de sono **não são** um plano.

**Roteiro:**
> Mudar o horário de dormir, testar um ruído branco, comprar uma cortina blackout, tentar tirar o colo... São tantas dicas sobre sono infantil que muitas mães acabam sem saber por onde começar. O problema é que mudar tudo ao mesmo tempo pode tornar essa adaptação ainda mais difícil. Por isso, o Protocolo Berço em 7 Noites trabalha com três transições. Primeiro, preparar a rotina e o ambiente. Depois, ajudar o bebê a adormecer no berço. E, por último, consolidar esse novo hábito. Uma mudança de cada vez, respeitando a idade e o ritmo da criança. Sem deixar o bebê chorando sozinho. Quer entender qual dessas etapas merece mais atenção na rotina do seu filho? Responda ao teste gratuito clicando em Saiba Mais.

| Tempo | Take | Câmera / ação | Texto na tela |
|---|---|---|---|
| 0–8 | BR04 (lip-sync) | Contando nos dedos, cortes a cada ~2 s (zoom 100→108%) | Pílulas que surgem: horário · ruído branco · blackout · tirar o colo |
| 8–12 | X1 + R01 | Aparelho de ruído branco; cortina fechando | — |
| 12–17 | X2 | Mesa com celular, caderno e 5 abas abertas (sem texto) | "por onde **começar**?" |
| 17–25 | BR02 (lip-sync) | Tom calmo | "mudar tudo ao mesmo tempo" |
| 25–39 | Animação 7 cartões | Preparar → Transferir → Consolidar, com R01/R04/R09 dentro dos cartões | **Método das 3 Transições** |
| 39–48 | BR05 (lip-sync) | Close | "uma mudança **de cada vez**" · "sem deixar chorar sozinho" |
| 48–55 | Tela final | — | "Descubra **qual etapa** começar" · botão |

**Takes exclusivos:**
- **X1:** `SCENE: close-up of a small white noise machine on a wooden nightstand next to a baby crib at dusk, soft warm lamp light, minimal` · Movimento: luz piscando suave.
- **X2:** `SCENE: top-down view of a mother's hands on a kitchen table holding a smartphone with a blurred screen, an open notebook with blurred scribbles, a cup of coffee, morning light` · Movimento: polegar rolando, mão vira a página.

**Trilha:** lo-fi suave, 85–95 BPM. **SFX:** "pop" suave quando cada pílula aparece; "whoosh" leve na entrada dos cartões.
**Hooks alternativos:**
- Uma rotina de sono não se constrói mudando tudo de uma vez.
- Menos dicas soltas. Mais clareza sobre o que fazer.

---

#### A03 · Não é preciso deixar o bebê chorando sozinho
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Quebrar objeção | Acolhimento | Medo do "deixar chorar" | Conversa íntima da Bruna | 45–50 s | Consciente da solução | Não (cita o protocolo) |

**Título:** Ensinar a dormir **não precisa** significar deixar chorar sozinho.

**Roteiro:**
> Muitas mães acreditam que, para ensinar um bebê a dormir no berço, é preciso deixá-lo chorando sozinho até se acostumar. Mas essa não é a única abordagem possível. Existem formas de fazer essa transição gradualmente, permanecendo ao lado do bebê, oferecendo conforto e respeitando as necessidades dele. O objetivo não é acabar com o colo, com o carinho ou com a amamentação. É ampliar, aos poucos, as formas pelas quais ele consegue adormecer. Foi com essa proposta que desenvolvemos o Protocolo Berço em 7 Noites: um plano organizado, com orientações para diferentes idades e perfis de sono. Toque em Saiba Mais e descubra como começar essa transição de uma forma acolhedora.

| Tempo | Take | Câmera / ação | Texto na tela |
|---|---|---|---|
| 0–8 | BR01 (lip-sync) | Close, séria e acolhedora | Título |
| 8–14 | P01 | Mãe sentada ao lado do berço | "**ao lado** do bebê" |
| 14–20 | P05 | Mão pela grade | — |
| 20–26 | N05 | Colo e canção | colo ✓ carinho ✓ amamentação ✓ |
| 26–31 | R04 | Bebê colocado acordado e calmo | "**ampliar**, aos poucos" |
| 31–43 | BR03 (lip-sync) | ¾ | Capa do protocolo pequena no canto inferior esquerdo (real) |
| 43–50 | R07 → tela final | — | "Descubra como **começar**" · botão |

**Trilha:** piano afetivo, 65–75 BPM.
**Hooks alternativos:**
- Dar colo não é um erro.
- Um plano gradual de sono infantil, sem deixar o bebê chorando sozinho.

---

### BLOCO B · Bebês e mães com narração (identificação)

#### B01 · O bebê que acorda quando encosta no berço ⭐ prioridade 1
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Identificação imediata | Gancho visual | Perfil 1 · colo | Cenas + narração feminina | 45–50 s | Frio | Não |

**Título:** No colo ele **dorme**. / No berço ele **acorda**. (a 2ª linha em Lavanda)
**Gancho visual (obrigatório):** a tentativa de colocar no berço aparece **já no 1º segundo**.

**Roteiro (narração, voz da Bruna):**
> No colo, ele dorme profundamente. Mas é só tentar colocá-lo no berço... que os olhinhos se abrem novamente. Lá vai mais uma tentativa. Mais alguns minutos embalando. Mais uma madrugada em que ninguém consegue descansar direito. Essa situação é muito comum entre bebês que associam o sono ao colo e ao movimento. E simplesmente repetir a transferência para o berço pode não resolver essa dificuldade. O caminho pode estar em uma transição gradual, em que o colo continua fazendo parte da rotina, mas deixa de ser a única forma de adormecer. Existe um plano de sono que trabalha exatamente essa adaptação. Toque em Saiba Mais, descubra o perfil de sono do seu bebê e veja por onde começar.

| Tempo | Take | Câmera / ação | Texto na tela |
|---|---|---|---|
| 0–1,5 | L01 (início em movimento) | Plano médio | Título linha 1 |
| 1,5–3 | L02 | Descendo para o berço | — |
| 3–6 | L03 | Close dos olhos abrindo | Título linha 2 |
| 6–10 | L04 | Pega de volta | "mais uma tentativa" |
| 10–13 | L05 | Embalando na poltrona | — |
| 13–17 | M07 | Relógio | "02:47" |
| 17–23 | L01 (variação de ângulo, gerar `L01b` de frente) | — | "associa o sono ao **colo e ao movimento**" |
| 23–30 | R02 + N04 | Rotina tranquila antes de dormir | "transição **gradual**" |
| 30–37 | R04 | Bebê colocado acordado | "o colo continua, mas deixa de ser **a única forma**" |
| 37–42 | P05 (versão com Carol, gerar `P05c`) | Acolhimento junto ao berço | — |
| 42–50 | R05 → tela final | Bebê dormindo de barriga para cima | "Descubra o **perfil de sono** do seu bebê" |

**Trilha:** piano com notas espaçadas até ~25 s, depois mais leve. 70–80 BPM. **SFX:** chorinho curto e baixo no L03 (opcional), tique no relógio.
**Hooks alternativos:**
- Por que alguns bebês acordam assim que encostam no berço?
- Quando a mãe finalmente consegue deitar, o bebê acorda novamente.

---

#### B02 · O bebê que só dorme mamando
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Identificação + objeção do desmame | Acolhimento | Perfil 2 · mamada | Rotina + narração | 45–50 s | Frio | Não |

**Título:** Ele só dorme **mamando**? / Entenda essa associação.

**Roteiro:**
> Ele mama, fecha os olhinhos e adormece. Algum tempo depois, acorda e procura novamente o peito para conseguir dormir. E esse ciclo pode se repetir várias vezes durante a madrugada. Em alguns bebês, a mamada se torna também uma associação de sono. Mas trabalhar essa associação não significa parar de amamentar, nem retirar as mamadas de que o bebê precisa. É possível organizar a rotina e apresentar, gradualmente, outras formas de conforto, sempre respeitando a idade e as necessidades de alimentação. O Método das 3 Transições do Sono ensina como organizar esse processo. Responda ao teste gratuito e descubra qual é o perfil de sono do seu bebê.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–4 | N01 | Título |
| 4–8 | N02 | — |
| 8–12 | M07 + N03 | "01:20" · "03:05" |
| 12–16 | N01 (close do rosto da Sofia, gerar `N01b`) | — |
| 16–25 | N04 | Cartão: **Associação entre mamada e sono** |
| 25–32 | N05 | "**não** significa parar de amamentar" |
| 32–38 | R02 | "outras formas de **conforto**" |
| 38–44 | Animação 3 transições (curta) | **Método das 3 Transições** |
| 44–50 | Tela final | "Descubra o **perfil de sono** do seu bebê" |

**Direção:** amamentação só por rosto, ombro e colo. **Trilha:** instrumental quente, 70–80 BPM.
**Hooks alternativos:**
- Melhorar o sono não significa parar de amamentar.
- Ele mama, dorme… e acorda procurando o peito de novo?

---

#### B03 · Uma madrugada dividida em pequenos pedaços ⭐ prioridade 2
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Dor ampla → quiz | Cronologia da madrugada | Perfil 4 · despertares | Montagem cronológica | 45–50 s | Frio | Não |

**Título:** 23h30. 1h15. 3h40. / Mais uma madrugada.

**Roteiro:**
> Onze e meia da noite. O bebê acorda. Uma e quinze da manhã. Acorda novamente. Três e quarenta. Mais uma tentativa de fazê-lo dormir. Quando amanhece, parece que a noite inteira foi passada em pequenos pedaços de sono. E existem diferentes razões pelas quais um bebê pode despertar tantas vezes. Horários irregulares, sonecas, ambiente e associações de sono são alguns dos fatores que merecem atenção. Por isso, antes de testar outra dica aleatória, vale entender o padrão de sono daquela criança. Criamos um teste gratuito que ajuda a identificar esse perfil e apresenta um caminho para organizar a rotina. São apenas dois minutos. Clique em Saiba Mais.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–1,3 | M07 | **23:30** (grande, centralizado) |
| 1,3–4 | M01 | — |
| 4–5,3 | M07 | **01:15** |
| 5,3–8 | M02 | — |
| 8–9,3 | M07 | **03:40** |
| 9,3–12 | M03 | — |
| 12–19 | M05 | "a noite inteira em **pequenos pedaços**" |
| 19–23 | X1 (sonecas: bebê cochilando no carrinho na sala) | horários · **sonecas** |
| 23–27 | R01 | **ambiente** |
| 27–31 | L01 | **associações** |
| 31–34 | M04 | "antes de outra **dica aleatória**…" |
| 34–43 | Q1 (quiz real no celular) | "Teste gratuito · **2 minutos**" |
| 43–50 | Tela final | "Descubra o **padrão** de sono do seu bebê" |

**Take exclusivo X1:** `SCENE: a 9-month-old baby napping in a stroller in a bright living room, mother folding laundry nearby, daylight, calm` · Movimento: o bebê se mexe e abre os olhos (soneca curta).
**Trilha:** ambient com pulsação de "tempo passando", ~80 BPM. **SFX:** tique de relógio nas 3 primeiras cenas. Os números entram **na edição**.
**Hooks alternativos:**
- Quando amanhece, parece que a noite foi em pedaços.
- Ele acorda 4, 5, 6 vezes por noite?

---

#### B04 · O bebê que só dorme com alguém ao lado
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Identificação | Narrativa visual | Perfil 3 · presença | Narrativa + voz feminina | 45–50 s | Frio | Não |

**Título:** Quando o bebê dorme… mas a mãe **não consegue sair** do quarto.

**Roteiro:**
> O bebê finalmente dormiu. A mãe se levanta devagar, caminha na direção da porta e tenta sair do quarto sem fazer nenhum barulho. Mas basta perceber que ela saiu para ele acordar novamente. Em alguns bebês, a presença de um adulto se torna uma das condições necessárias para adormecer. Isso não significa que seja preciso retirar essa presença de uma hora para outra. Uma transição gradual pode ajudar a criança a desenvolver outras formas de adormecer, preservando a sensação de segurança. O primeiro passo é identificar o perfil de sono e entender qual caminho faz sentido para aquela rotina. Toque em Saiba Mais e faça o teste gratuito do sono infantil.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–6 | P02 | Título |
| 6–11 | P03 | — (**suspensão musical** aqui) |
| 11–16 | P04 → P05 | — |
| 16–23 | P01 | "a **presença** virou condição para dormir" |
| 23–30 | P05 | "não precisa tirar **de uma hora para outra**" |
| 30–42 | P06 (variações: cadeira em 3 distâncias, gerar `P06a`, `P06b`, `P06c`) | "Noite 1 · Noite 3 · Noite 5" (pequeno, no canto) |
| 42–50 | R05 → tela final | "Faça o teste **gratuito** do sono infantil" |

**Trilha:** piano suave, 65–75 BPM, com pausa total de 0,8 s no clique da maçaneta. **SFX:** maçaneta, passos no piso.
**Hooks alternativos:**
- Basta você sair do quarto para ele acordar?
- Ele dorme no berço… só se você ficar do lado?

---

### BLOCO C · Storytelling emocional

#### C01 · A mãe que tinha medo de chegar a hora de dormir
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Transformação emocional | Ansiedade antecipada | Exaustão, casal | Curta narrado pela Bruna | 55–60 s | Frio | Não (cita o protocolo) |

**Título:** Quando chega a noite, **começa tudo de novo**.

**Roteiro:**
> Imagine uma mãe que, todos os dias, começa a ficar preocupada quando o sol se põe. Porque ela sabe que, dentro de algumas horas, começa tudo novamente. O colo. As tentativas de colocar o bebê no berço. Os despertares. A caminhada pelo quarto no meio da madrugada. Ela ama o filho mais do que tudo, mas também sente falta de uma noite tranquila, de conversar com o marido, de simplesmente descansar. E, quando o sono do bebê se torna um desafio, é difícil saber o que fazer primeiro. Por isso, o Protocolo Berço em 7 Noites organiza essa mudança em três etapas graduais, respeitando o ritmo da criança. Um caminho para deixar de improvisar todas as noites. Clique em Saiba Mais e descubra qual é o perfil de sono do seu bebê.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–6 | E01 | Título |
| 6–10 | L01 | o colo |
| 10–14 | L02 → L03 | as tentativas |
| 14–18 | L06 | a caminhada |
| 18–24 | E02 | — |
| 24–29 | L05 | "ela ama o filho mais do que tudo" |
| 29–38 | E06 | "…e sente falta de uma **noite tranquila**" |
| 38–49 | N04 + R08 + animação curta das 3 transições + capa real | **Protocolo Berço em 7 Noites** |
| 49–60 | R07 → BR05 (lip-sync, só o CTA) → tela final | "deixar de **improvisar**" · botão |

**Trilha:** piano cinematográfico intimista, 65–72 BPM, com cordas suaves a partir dos 38 s. **Direção:** cansaço natural, sem desespero.
**Hooks alternativos:**
- Quando o sol se põe, começa a preocupação com a madrugada.
- A hora de dormir não precisa ser uma incógnita todas as noites.

---

#### C02 · A saudade de uma noite normal ⭐ prioridade 5
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Benefício emocional | Pequenos momentos | Falta de tempo para si | Narração intimista, em tom de carta | 45–50 s | Frio | Não |

**Título:** Às vezes, tudo o que uma mãe quer é uma **noite tranquila**.

**Roteiro:**
> Às vezes, tudo o que uma mãe deseja é conseguir terminar uma xícara de café ainda quente. Tomar um banho com calma. Assistir a um filme com o marido. Deitar na cama e não precisar levantar de novo poucos minutos depois. São coisas tão simples, mas que podem fazer muita falta quando as noites são difíceis. Cuidar do sono do bebê também pode significar cuidar do descanso de toda a família. O Método das 3 Transições propõe um caminho gradual para organizar essa rotina, com acolhimento e sem deixar o bebê chorando sozinho. Existe um primeiro passo para começar. Clique em Saiba Mais e descubra o perfil de sono do seu filho.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–5 | E02 | Título |
| 5–10 | E03 | um banho com **calma** |
| 10–16 | E04 | um filme a **dois** |
| 16–23 | E05 | deitar e **não levantar** |
| 23–29 | R08 | "cuidar de **toda a família**" |
| 29–35 | R02 + R03 | — |
| 35–43 | R05 → R06 | **Método das 3 Transições** · sem deixar chorar sozinho |
| 43–50 | M05 (versão "descansada": gerar `M05b`, Carol sorrindo com café quente) → tela final | "Descubra o **perfil de sono** do seu filho" |

**Trilha:** piano nostálgico, 60–70 BPM, terno e sem tristeza. **Legenda:** fonte branca com destaques em Lavanda; sem cartão.
**Hooks alternativos:**
- Uma xícara de café quente. Um banho tranquilo. Uma noite de descanso.
- Pequenos momentos de descanso também importam.

---

#### C03 · A história da Bruna
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Autoridade pela experiência | Relato pessoal | Colo + exaustão | Bruna contando + dramatização | 50–55 s | Morno | Não (cita o protocolo) |

**Atenção (transparência):** a Bruna é uma personagem da marca. Escolha uma das duas versões:
- **(a) Versão dramatizada:** mantenha o roteiro e coloque o selo pequeno "Dramatização" no canto superior das cenas da madrugada.
- **(b) Versão em terceira pessoa:** "Quando a Alice era pequena, ela só dormia no colo…" → "Foi assim com a Alice, filha da Bruna…".

Não use esse vídeo como depoimento de cliente.

**Título:** **14 meses** dormindo só no colo.

**Roteiro:**
> Quando a Alice era pequena, ela só conseguia dormir no meu colo. Foram 14 meses assim. Eu passava madrugadas sentada no sofá, com medo de me mexer, e muitas vezes chorava escondida de tanto cansaço. Eu queria ajudar minha filha a dormir melhor, mas não queria deixá-la chorando sozinha. Foi estudando sobre sono infantil que comecei a entender a importância da ordem em que fazemos as mudanças. Preparar primeiro, transferir o adormecer para o berço depois e, por último, consolidar essa nova rotina. Essa é a proposta do Protocolo Berço em 7 Noites. Se você quer conhecer esse caminho, preparei um teste gratuito para ajudar a identificar o perfil de sono do seu bebê. É só clicar em Saiba Mais.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–7 | BR01 (lip-sync) | Título |
| 7–18 | X1 + X2 (dramatização) | "Dramatização" no canto (versão a) |
| 18–29 | BR03 (lip-sync, pausa emocional curta) | "não queria deixá-la **chorando sozinha**" |
| 29–40 | BR06 + R09 + animação 3 transições | **Preparar · Transferir · Consolidar** |
| 40–48 | Capa real do protocolo (zoom lento) + Q2 (2–3 páginas) | Protocolo Berço em 7 Noites |
| 48–55 | BR05 (lip-sync) → tela final | "Descubra o **perfil de sono** do seu bebê" |

**Takes exclusivos:**
- **X1:** `SCENE: young mother (Bruna, younger look, hair longer and messy) sitting awake on a living room sofa at 3am, holding a sleeping baby girl on her chest, afraid to move, dim warm lamp, she is awake with tired eyes` · Movimento: ela respira fundo e olha para a bebê. **(Adulta acordada.)**
- **X2:** `SCENE: same mother wiping a tear quietly in the dark kitchen, baby monitor light on the counter` · Movimento: ela enxuga o canto do olho, contida.

**Trilha:** piano acústico delicado, 65–75 BPM. **Atuação:** conversa pessoal, sem choro forçado.

---

### BLOCO D · UGC e conteúdo nativo

#### D01 · Três coisas sobre o sono infantil
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Conteúdo útil → quiz | Lista educativa | Geral | Selfie UGC (Mari) | 45–50 s | Frio | Não |

**Título:** 3 coisas que toda mãe deveria saber sobre o **sono do bebê**.

**Roteiro (voz da Mari, **não** a da Bruna: outra voz feminina, mais jovem e casual):**
> Três coisas sobre sono infantil que deveriam ser mais explicadas para as mães. Primeiro: acordar durante a noite faz parte do desenvolvimento do bebê. O importante é entender o que acontece nesses despertares. Segundo: o colo e a mamada podem virar associações de sono. Isso não quer dizer que sejam hábitos ruins. E terceiro: mudar a rotina de sono não precisa começar colocando o bebê no berço e deixando ele chorar. Existe todo um processo de preparação antes disso. Inclusive, existe um teste gratuito que ajuda a identificar quatro perfis diferentes de sono infantil. Ele é bem rapidinho e pode ajudar a entender por onde começar. Vou deixar o acesso aqui embaixo.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–4 | U01 (lip-sync) | Título (estilo texto nativo do Reels: fonte do app, fundo branco arredondado) |
| 4–15 | U02 (lip-sync) | **1** acordar à noite é **normal** |
| 15–25 | U02 com zoom 110% | **2** colo e mamada = **associações** |
| 25–36 | U01 (lip-sync) | **3** não começa com **deixar chorar** |
| 36–44 | U03 (tela verde → Q1) | "teste gratuito · 4 perfis" |
| 44–50 | U04 | Seta para baixo ↓ |

**Produção:** ruído de ambiente leve, luz de casa, pele real, pequenos tremores de mão. **Trilha:** lo-fi bem baixo (90–100 BPM) ou nenhuma. **Sem logo.** Legenda no estilo nativo (branca com contorno preto fino).

---

#### D02 · Mostrando o que tem dentro do protocolo
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Tangibilidade e valor | Unboxing digital | — | Mari mostra o PDF no celular | 45–50 s | Consciente do produto | **R$ 19,90** |

**Título:** Olha o que vem nesse **protocolo de sono**.

**Roteiro (voz da Mari):**
> Olha como funciona esse protocolo de sono infantil. Em vez de trazer um monte de dicas soltas, ele organiza o processo em sete noites, com um objetivo específico para cada uma delas. Aqui você consegue identificar o perfil de sono do bebê, conferir as orientações por idade e entender o que fazer em cada etapa. Ele também vem com um diário para acompanhar as noites, um checklist para preparar o quarto e um mapa do sono por idade. É um material digital que custa R$ 19,90. E antes de acessar a oferta, você pode fazer um teste gratuito para entender melhor o sono do seu filho. É só tocar em Saiba Mais.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–4 | U03 (tela verde → capa real) | Título |
| 4–15 | Q2 em tela cheia (rolagem do PDF real) | "7 noites · 1 objetivo por noite" |
| 15–25 | Q2 (páginas dos perfis e da tabela por idade) | **4 perfis** · orientações **por idade** |
| 25–37 | Q3 (capas reais, uma por vez) | Diário · Checklist · Mapa do Sono |
| 37–43 | U02 (lip-sync) + selo de preço | **R$ 19,90** |
| 43–50 | U03 (tela → Q1) + U04 | "teste gratuito antes" ↓ |

**Regra:** só páginas **reais** do PDF. **Trilha:** acústica leve, 95–105 BPM.

---

### BLOCO E · Explicação visual do mecanismo

#### E01 · O ciclo que se repete na madrugada ⭐ prioridade 7
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Descoberta | Mecanismo do problema | Despertares | Animação 2D + cenas | 45–50 s | Consciente do problema | Não |

**Título:** Observe **esse ciclo**.

**Roteiro (Bruna):**
> Observe esse ciclo. O bebê adormece no colo. Depois, é colocado no berço. Algum tempo depois, acontece um despertar natural do sono. Só que ele pode perceber que as condições em que adormeceu mudaram e procurar novamente o colo. A mãe o embala, ele adormece e o ciclo recomeça. É o chamado Ciclo de Dependência do Sono. Uma maneira de trabalhar essa associação é ajudar o bebê, gradualmente, a adormecer em condições mais parecidas com aquelas que encontrará durante a noite. Mas essa adaptação depende da idade e do perfil de sono. Clique em Saiba Mais e faça o teste gratuito para descobrir qual caminho conhecer primeiro.

| Tempo | Visual | Texto na tela |
|---|---|---|
| 0–5 | Fundo creme, círculo de setas Lavanda se desenhando | Título |
| 5–9 | Cartão 1 com o take L01 dentro (máscara arredondada) | Adormece no **colo** |
| 9–13 | Cartão 2 com L02 | Vai para o **berço** |
| 13–18 | Cartão 3 com L03 | **Desperta** |
| 18–23 | Cartão 4 com L04 | Procura o **colo** de novo |
| 23–28 | O ciclo gira 2× mais rápido | **O ciclo se repete** · Ciclo de Dependência do Sono |
| 28–38 | R04 → R05 (transição colo → berço) | "adormecer em condições **parecidas** com as da noite" |
| 38–45 | 4 cartões dos perfis (L01, N01, P01, M01) | "depende da **idade** e do **perfil**" |
| 45–50 | Tela final | "Descubra **qual caminho** conhecer primeiro" |

**Estilo da animação:** flat, linhas finas Azul Noturno, preenchimentos Lavanda e Sálvia, cantos de 28 px, movimento com easing suave (nada elástico). **Trilha:** instrumental de curiosidade, 90–100 BPM. **SFX:** "tick" suave a cada cartão.

---

#### E02 · As 3 transições em 50 segundos
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Mecanismo da solução | Clareza | Falta de plano | Motion + narração da Bruna | 50–55 s | Consciente da solução | Não (mostra o produto) |

**Título:** E se existisse uma **sequência** para o sono do bebê?

**Roteiro:**
> E se, em vez de tentar mudar o sono do bebê de uma hora para outra, existisse uma sequência organizada para fazer essa transição? É a proposta do Método das 3 Transições do Sono. Nas primeiras três noites, o foco está em preparar a rotina, o ambiente e o ritual de dormir. Na quarta e na quinta noite, o objetivo é trabalhar o adormecer no berço, com a presença e o acolhimento dos pais. Na sexta e na sétima, o foco passa a ser a organização das madrugadas e a consolidação da rotina. Cada etapa pode ser repetida conforme o ritmo da criança. Quer conhecer o plano indicado para o perfil de sono do seu bebê? Clique em Saiba Mais e faça o teste gratuito.

| Tempo | Visual | Texto na tela |
|---|---|---|
| 0–6 | 7 cartões entram em fila (fundo creme) | Título |
| 6–20 | Cartões 1–3 crescem (Lavanda), com R01, R03 e N04 dentro | **Preparar** · rotina, ambiente, ritual |
| 20–33 | Cartões 4–5 (Sálvia), com R04 e P06 | **Transferir** · adormecer no berço, com você ao lado |
| 33–42 | Cartões 6–7 (Areia), com R09 e R05 | **Consolidar** · madrugadas e rotina |
| 42–48 | Capa real do protocolo + "↺ cada etapa pode ser repetida" | Método das 3 Transições do Sono |
| 48–55 | Tela final | "Conheça o plano para o **perfil** do seu bebê" |

**Observação legal:** colocar o rodapé pequeno "As 7 noites são a estrutura inicial; cada bebê tem seu ritmo." **Trilha:** moderna, suave e otimista, 95–105 BPM.

---

### BLOCO F · Caixinhas de perguntas (estética de Stories)

**Padrão visual do bloco:**
- Bruna em BR01/BR02, com a "caixinha" fixa no topo: cartão branco com cantos de 20 px, título "Pergunta frequente" em cinza e a pergunta em preto (Inter Medium 44 px), imitando a figurinha de perguntas do Instagram (sem a marca do Instagram).
- Sem logo.
- Legenda estilo Stories: branca com fundo preto a 60%.
- Sem trilha, ou ambiente quase imperceptível.
- Cortes "jump cut" a cada 6–8 s, alternando zoom 100% e 112%.

#### F01 · "Por que meu bebê dorme no colo, mas acorda assim que coloco no berço?" ⭐ prioridade 6
**Roteiro (Bruna, lip-sync em todo o vídeo):**
> Essa é uma das situações mais comuns quando falamos de associações de sono. O bebê pode se acostumar a adormecer sentindo o calor do corpo, o contato e o movimento do colo. Quando essas condições mudam, ele pode despertar e procurar novamente aquilo que o ajudou a dormir. Mas isso não significa que você precise parar de dar colo. O que podemos trabalhar é uma transição gradual, para que outras formas de conforto também façam parte do adormecer. Inclusive, existe um perfil de sono específico para essa situação. Preparei um teste gratuito para ajudar as mães a identificarem esses perfis. O acesso está aqui embaixo.

| Tempo | Take | Observação |
|---|---|---|
| 0–8 | BR02 + caixinha | A caixinha aparece com um "pop" no 0 s |
| 8–15 | BR02 zoom 112% | — |
| 15–28 | BR01; inserir L02/L03 em janela pequena (picture-in-picture) por 3 s | "calor · contato · movimento" |
| 28–38 | BR03 | "não precisa **parar de dar colo**" |
| 38–45 | BR05 + seta ↓ animada | "Teste gratuito ↓" |

#### F02 · "Preciso desmamar meu bebê para ele conseguir dormir melhor?"
**Roteiro:**
> Não. Amamentar e trabalhar o sono infantil não são coisas incompatíveis. O que pode acontecer é que alguns bebês associam a mamada ao momento de adormecer. E existe uma diferença entre trabalhar essa associação e retirar uma alimentação necessária. A amamentação pode continuar fazendo parte da rotina, enquanto outras formas de conforto são apresentadas gradualmente. As mamadas necessárias para a idade devem ser preservadas, com acompanhamento do pediatra. Por isso, é tão importante entender o perfil de sono do bebê antes de tentar fazer qualquer mudança. Clique aqui embaixo e responda ao teste gratuito que preparei.

| Tempo | Take | Observação |
|---|---|---|
| 0–3 | BR01 + caixinha | O "Não." sai **no primeiro segundo**, firme |
| 3–18 | BR02 / BR03 (jump cuts) | — |
| 18–24 | BR02 + N01 em picture-in-picture | Selo **Sem desmame obrigatório** (cartão Sálvia) |
| 24–38 | BR01 | "com acompanhamento do pediatra" |
| 38–45 | BR05 + seta ↓ | "Teste gratuito ↓" |

---

### BLOCO G · Curiosidade e quiz

#### G01 · Qual dos 4 tipos de sono é o do seu bebê? ⭐ prioridade 3
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Vender o quiz | Curiosidade + personalização | Os 4 perfis | Montagem dinâmica | 40–45 s | Frio | Não (sem produto) |

**Título:** Qual desses **4 perfis** é o do seu bebê?

**Roteiro (Bruna):**
> Existem quatro perfis de sono infantil que ajudam a entender diferentes dificuldades na hora de dormir. O primeiro é o bebê que só consegue adormecer no colo. O segundo é aquele que associa o sono à mamada. O terceiro consegue dormir no berço, mas precisa que alguém permaneça ao lado. E o quarto até consegue adormecer com facilidade, mas desperta várias vezes durante a madrugada. Cada um desses perfis merece uma atenção diferente na hora de organizar a rotina. E muitas crianças apresentam características de mais de um deles. Quer descobrir qual perfil mais se aproxima do sono do seu bebê? Clique em Saiba Mais e responda ao teste gratuito. Leva apenas dois minutos.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–3 | Grade 2×2 com L01, N01, P01, M01 (números 1–4 entrando) | Título |
| 3–10 | L01 em tela cheia | **1** Dependente de **colo** |
| 10–17 | N01 | **2** Associado à **mamada** |
| 17–24 | P01 | **3** Dependente de **presença** |
| 24–31 | M01 → M03 | **4** Sono **fragmentado** |
| 31–38 | Grade 2×2 de novo, com os 4 pulsando | "muitos bebês têm **mais de um**" |
| 38–45 | Q1 (quiz real) → tela final | "Teste gratuito · **2 minutos**" |

**Trilha:** moderna e leve, 100–110 BPM. **SFX:** "tap" a cada número. **Sem produto nem preço.**
**Hooks alternativos:**
- Existem quatro perfis de sono infantil. Qual é o do seu bebê?
- Colo, mamada, presença ou madrugada picada?

---

#### G02 · Antes de tentar melhorar o sono do seu bebê, descubra isso
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Vender o quiz | Orientação personalizada | Geral | Perguntas na tela + quiz | 40–45 s | Frio | Não |

**Título:** Antes de tentar melhorar o sono do seu bebê, **descubra isso**.

**Roteiro:**
> Antes de tentar melhorar o sono do seu bebê, vale responder algumas perguntas. Qual é a idade dele? Quantas vezes costuma acordar durante a madrugada? Ele consegue adormecer no berço ou precisa do colo? Como são as sonecas durante o dia? Essas informações podem ajudar a entender por que uma orientação de sono funciona para algumas famílias, mas não se encaixa na rotina de outras. Por isso, criamos um teste gratuito que considera diferentes características do sono infantil e ajuda a identificar por onde começar. Você responde pelo celular, em apenas dois minutos. Toque em Saiba Mais e descubra o perfil de sono do seu bebê.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–5 | R05 (bebê no berço) | Título |
| 5–9 | M01 | Cartão de pergunta: **Qual a idade dele?** |
| 9–13 | M02 | **Quantas vezes acorda?** |
| 13–17 | L02 | **Berço ou colo?** |
| 17–20 | X1 de B03 (soneca) | **Como são as sonecas?** |
| 20–30 | N04 + P01 + L05 (mães diferentes) | "o que funciona para uma família **não serve para outra**" |
| 30–38 | Q1 (quiz real sendo respondido) | — |
| 38–45 | Tela final | **Teste gratuito · 2 minutos** |

**Cartões de pergunta:** imitam a tela do quiz: fundo creme, opção com borda Lavanda e círculo de seleção. Não revelar o resultado. **Trilha:** clean, 100–110 BPM. **SFX:** toque leve a cada cartão.

---

### BLOCO H · Oferta e demonstração

#### H01 · Um plano completo por R$ 19,90 ⭐ prioridade 8
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Venda direta | Valor alto × preço baixo | — | Comercial com narração | 45–50 s | Consciente do produto | **R$ 19,90** |

**Título:** Um plano de **7 noites** para transformar a rotina de sono.

**Roteiro (Bruna):**
> Conheça o Protocolo Berço em 7 Noites, um guia completo para famílias que desejam melhorar a rotina de sono do bebê. São 55 páginas com orientações sobre sono infantil, identificação de diferentes perfis de sono e um plano organizado em sete noites. Tudo através do Método das 3 Transições: preparar, transferir e consolidar. Você ainda recebe o Diário das 7 Noites, o Checklist do Quarto Perfeito e o Mapa do Sono por Idade. Um material digital para consultar pelo celular e aplicar gradualmente na rotina. Tudo isso por apenas R$ 19,90. Clique em Saiba Mais, faça o teste gratuito e conheça o protocolo completo.

| Tempo | Visual | Texto na tela |
|---|---|---|
| 0–5 | Capa real do protocolo sobre fundo creme, zoom lento, sombra suave | Título |
| 5–15 | Q2: páginas reais, deslizando em leque | **55 páginas** |
| 15–25 | Animação curta das 3 transições | Preparar · Transferir · Consolidar |
| 25–36 | Capas reais dos 3 bônus, uma a uma | Bônus 1 · Bônus 2 · Bônus 3 |
| 36–43 | Composição: protocolo + 3 bônus + celular mostrando o PDF | **R$ 19,90** (grande) |
| 43–50 | Tela final comercial | "Conheça o protocolo" · "Faça o teste gratuito para começar" |

**Tela final:**
- Logo.
- "Protocolo Berço em 7 Noites", "Método das 3 Transições do Sono" e "Protocolo completo + 3 bônus".
- **R$ 19,90**.
- Botão Verde Sereno.

**Trilha:** otimista e aconchegante, 95–110 BPM. **B-roll opcional:** R10 e R05 nos fundos (desfocados).

---

#### H02 · Mais uma noite de improviso ou um plano para começar?
| Objetivo | Ângulo | Dor | Formato | Duração | Consciência | Preço |
|---|---|---|---|---|---|---|
| Venda com contraste | Problema × plano | Improviso | Comercial emocional | 50–55 s | Morno | **R$ 19,90** |

**Título:** Menos improviso. **Mais clareza** sobre o sono infantil.

**Roteiro:**
> Mais uma madrugada tentando descobrir o que fazer para o bebê dormir. Mais uma sequência de dicas encontradas na internet, sem saber qual delas aplicar primeiro. Quando o sono infantil se torna um desafio, ter um caminho organizado pode fazer toda a diferença. O Protocolo Berço em 7 Noites reúne um plano gradual para preparar a rotina, trabalhar o adormecer no berço e organizar as madrugadas. Com orientações por idade, adaptações para quatro perfis de sono e três materiais complementares para acompanhar o processo. Sem a proposta de deixar o bebê chorando sozinho. E o acesso ao material completo custa apenas R$ 19,90. Clique em Saiba Mais, faça o teste gratuito e conheça o plano.

| Tempo | Take | Texto na tela |
|---|---|---|
| 0–7 | M04 + M07 | Título · "03:12" |
| 7–15 | M06 | Pílulas confusas se sobrepondo: "ruído branco?", "tirar o colo?", "mudar o horário?" |
| 15–23 | As pílulas se dissolvem → fundo creme limpo | "um caminho **organizado**" |
| 23–37 | Capa real + 3 transições + Q2 | Preparar · Transferir · Consolidar · 4 perfis · por idade |
| 37–45 | R07 + R10 | sem deixar chorar sozinho |
| 45–55 | Composição de oferta (protocolo + bônus) → tela final | **R$ 19,90** · "Conheça o plano" |

**Trilha:** começa com piano lento (~70 BPM) e, aos 15 s, passa para um instrumental positivo e acolhedor (~100 BPM), com crossfade de 2 s.

---

## 12. Ordem de produção (primeira bateria)

| # | Criativo | Takes a gerar (biblioteca + exclusivos) |
|---|---|---|
| 1 | **B01** | L01, L01b, L02, L03, L04, L05, M07, R02, N04, R04, P05c, R05 |
| 2 | **B03** | M01, M02, M03, M04, M05, M07, R01, L01, X1(B03) + Q1 |
| 3 | **G01** | L01, N01, P01, M01, M03 + Q1 |
| 4 | **A01** | BR01, BR02, BR05, L01, L05, M07, M01, M03, R04, N05 |
| 5 | **C02** | E02, E03, E04, E05, R08, R02, R03, R05, R06, M05b |
| 6 | **F01** | BR01, BR02, BR03, BR05, L02, L03 |
| 7 | **E01** | L01–L04, R04, R05, N01, P01, M01 (+ animação 2D) |
| 8 | **H01** | Materiais reais (capas, PDF) + R10, R05 |

Com essa bateria pronta, quase toda a biblioteca já existe, e os outros 12 vídeos precisam de poucos takes novos.

**Fichas antes de tudo:** Bruna, Carol, Davi, Lívia, Sofia, Renata, Miguel, Paula, Theo, Rafael, Mari. **Cenários:** S1 (dia e noite), S1-B, S1-C, S2, S3, S4, S5, S6, S7.

---

## 13. Checklist de qualidade (cada take e cada vídeo)

**Take:**
- [ ] Rosto, cabelo e roupa iguais à ficha do personagem.
- [ ] Bebê com anatomia e idade corretas; mãos com 5 dedos.
- [ ] Berço seguro: bebê de barriga para cima, nada solto dentro.
- [ ] Nenhum adulto dormindo com bebê.
- [ ] Nenhum texto, número ou logo na imagem.
- [ ] Assunto no terço central vertical (o recorte 4:5 funciona).
- [ ] Luz coerente com o cenário (noite quente e legível; dia natural).
- [ ] Animação sem deformação, sem objeto surgindo, sem tremedeira de luz.

**Vídeo:**
- [ ] Gancho nos primeiros 1–3 s, sem vinheta e sem logo no início.
- [ ] Título de abertura legível e dentro da zona segura.
- [ ] Legenda em toda a fala, sem cobrir rostos, com destaques em Lavanda.
- [ ] Voz da Bruna igual em todos os vídeos (UGC com a voz da Mari).
- [ ] Lip-sync convincente; trechos ruins cobertos por B-roll.
- [ ] Trilha sem letra, 18–22 dB abaixo da voz, licenciada para anúncio.
- [ ] Relógios, capas, páginas, preço e quiz vindos dos arquivos reais.
- [ ] CTA coerente com o destino: "teste gratuito" leva para o quiz.
- [ ] Nenhuma promessa de "dormir a noite toda em 7 dias", nenhum "sem choro garantido", nenhum depoimento inventado como real.
- [ ] Duração entre 40 e 60 s; exportado em 9:16 e 4:5, MP4 H.264, 30 fps.
