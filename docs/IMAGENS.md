# Instruções para gerar as imagens do Noites de Sossego

> **Para o agente que vai executar.** Siga os passos na ordem. Não pule a etapa 2: é ela que mantém o rosto da Bruna igual em todas as fotos.

## 0. Objetivo

Gerar **20 imagens** para o site de um produto digital sobre sono infantil (marca "Noites de Sossego"):

- 5 fotos da especialista **Bruna Monteiro**, sempre com o **mesmo rosto**;
- 4 fotos para os cartões de idade;
- 3 fotos ilustrativas para as telas de conteúdo do teste;
- 4 capas de e-book;
- 4 imagens dos order bumps.

**Estilo geral das fotos:**
- Têm que parecer **fotos reais, tiradas de celular** (iPhone), e não "imagem de IA", estúdio ou banco de imagens.
- Luz natural da casa, pele com textura real, cenários de casa brasileira de classe média, arrumados mas vividos.
- Paleta da marca nas roupas, mantas e objetos: azul-noite `#343B60`, lavanda `#B8B9DB`, verde-sálvia `#9BB7A7`, creme `#FAF6EF`, verde-escuro `#537D70`.
- **Proibido:**
  - texto, logotipos e marcas d'água;
  - mãos ou dedos deformados;
  - pele lisa de plástico e olhar de modelo;
  - bebês em posição de sono insegura: de bruços, ou com travesseiro, protetor de berço, pelúcias grandes ou cobertores soltos perto do rosto **dentro do berço**.

**Bloco de realismo (cole no FINAL de todo prompt de foto):**

```
REALISM: candid photo taken with an iPhone 15 Pro main camera, natural indoor light, slight natural grain, true-to-life colors, realistic skin texture with visible pores and small imperfections, natural hair flyaways, no retouching, no beauty filter, no studio lighting, not AI-looking, not stock-photo-looking, authentic everyday moment. No text, no watermark.
```

## 1. Preparação

1. Entre na conta Google do usuário (Gmail) já conectada no navegador.
2. Abra o **Gemini** (`gemini.google.com`) e use a geração de imagem (Nano Banana / "Criar imagem"). Ele aceita **imagem de referência**, o que é essencial para a Bruna.
   - Se o Gemini não estiver disponível, use o ChatGPT (geração de imagem) com upload da referência.
3. No Google Drive da mesma conta, crie a pasta **`Noites de Sossego - Imagens`** com as subpastas `especialista`, `idade`, `fotos`, `capas` e `bumps`.
4. Para cada imagem: gere, escolha a melhor variação, **baixe em PNG na maior resolução** e envie para a subpasta indicada, com **exatamente** o nome de arquivo da tabela.

**Regra de qualidade:** se a imagem tiver mãos estranhas, rosto diferente, texto errado ou aparência artificial, gere de novo (até 4 tentativas). Na dúvida entre duas, escolha a mais natural, a que mais parece uma foto que uma mãe postaria.

## 2. Bruna Monteiro: a personagem (consistência)

**Quem é:** brasileira, 36 anos, mãe de 3, criadora do método. Bonita, mas real: passa confiança e acolhimento, como uma mãe que você seguiria no Instagram.

**Ficha fixa. Cole este bloco no início de TODO prompt da Bruna:**

```
BRUNA (same woman in every image): Brazilian woman, 36 years old, warm light-tan skin with natural texture and a few faint freckles on the nose, oval face, warm brown eyes, natural thick eyebrows, shoulder-length dark brown wavy hair with soft layers and a slight side part, small mole above the right corner of her lips, genuine warm smile, light natural makeup (tinted lip balm, mascara), thin gold hoop earrings and a delicate gold necklace, slim-average build. Attractive but real: not a model, visible pores, tiny expression lines around the eyes.
```

**Família (aparece em algumas fotos):** Theo, 7 anos (cabelo castanho liso); Alice, 4 anos (cabelo castanho cacheado); Bento, 2 anos (cabelo claro e fino).

### Passo 2.1: gere a foto-mestre primeiro

| # | Arquivo | Proporção | Prompt (BRUNA + prompt + REALISM) |
|---|---|---|---|
| B1 | `especialista/bruna-retrato.png` | 1:1 | `Close-up portrait of BRUNA looking at the camera with a warm, confident and welcoming smile, head and shoulders, wearing a soft lavender knit sweater, sitting by a window in her living room with plants and cream linen curtains softly blurred behind her, soft daylight from the side, phone portrait mode.` |

Gere 4 variações e **escolha a mais real e bonita**. Ela é a **foto-mestre**: salve-a e não troque mais.

### Passo 2.2: as demais fotos da Bruna (sempre com a foto-mestre anexada)

Em cada prompt abaixo, **anexe a `bruna-retrato.png`** e comece com:

```
Use the attached photo as the exact face and hair reference. Same woman, same face, same hair.
```

Depois vêm o bloco BRUNA, o prompt da tabela e o bloco REALISM.

| # | Arquivo | Proporção | Prompt |
|---|---|---|---|
| B2 | `especialista/bruna-destaque.png` | 4:5 vertical | `Half-body photo of BRUNA standing in a bright, cozy nursery holding her 2-year-old son Bento on her hip, both relaxed, she smiles at the camera, white wooden crib and sage curtains in the background, soft afternoon window light. Looks like a photo taken by her husband with an iPhone. This is the main photo of her page: she must look trustworthy, warm and beautiful.` |
| B3 | `especialista/bruna-familia.png` | 4:3 horizontal | `BRUNA sitting on a cream linen sofa in the evening, holding her sleeping 2-year-old son Bento on her chest, her 4-year-old curly-haired daughter Alice leaning on her shoulder, warm lamp light, sage green throw blanket, lavender cushions, calm and happy, candid moment.` |
| B4 | `especialista/bruna-berco.png` | 4:5 vertical | `BRUNA gently laying her sleeping 9-month-old baby on his back in a white wooden crib with only a fitted sheet (safe sleep: nothing else in the crib), nursery with lavender walls and sage curtains, warm dim night light, tender expression, seen from the side.` |
| B5 | `especialista/bruna-notebook.png` | 4:3 horizontal | `BRUNA at a wooden kitchen table at night writing in a notebook next to an open laptop and a cup of tea, baby monitor on the table, warm pendant light, focused and calm, slight smile. No readable text on screens or paper.` |

**Verificação:** coloque a B1 ao lado de cada uma. Se o rosto parecer de outra pessoa (formato do rosto, olhos, pinta, cabelo), gere de novo.

## 3. Cartões de idade (4 fotos, `idade/`)

Proporção **4:3 horizontal**. O bebê ou a criança deve estar no centro, com fundo limpo. Use o bloco REALISM. São ilustrativas: não precisam ser da família da Bruna.

| Arquivo | Prompt |
|---|---|
| `idade/m0a5.png` | `A 3-month-old baby sleeping swaddled in a cream muslin blanket in his mother's arms (only arms visible), soft daylight, cream and lavender tones, close-up.` |
| `idade/m6a12.png` | `A happy 9-month-old baby sitting in a white wooden crib holding the rail, sage green onesie, warm evening light, cozy nursery softly blurred.` |
| `idade/a1a2.png` | `An 18-month-old toddler in lavender pajamas hugging a small plush bunny, sitting on a bed with cream bedding, warm lamp light, sleepy sweet expression.` |
| `idade/a2mais.png` | `A 3-year-old child sleeping peacefully in a small toddler bed with sage and lavender bedding, soft star night-light glow, calm night atmosphere.` |

## 4. Fotos das telas de conteúdo (`fotos/`)

Aparecem entre as perguntas do teste para deixar a experiência mais visual. Use o bloco REALISM.

| Arquivo | Proporção | Onde aparece | Prompt |
|---|---|---|---|
| `fotos/madrugada.png` | 4:5 vertical | Tela "Estou no limite" (fica escurecida, com texto por cima) | `Exhausted young mother sitting on the edge of her bed at 3 a.m. holding a fussy baby, dim warm bedside lamp, deep blue night tones in the room, messy hair, tired eyes, emotional and real.` |
| `fotos/descanso.png` | 16:10 horizontal | Tela "Imagine uma noite assim" | `A relaxed mother in comfortable pajamas on the sofa at night with a cup of tea and a book, smiling softly, baby monitor on the side table showing a sleeping baby, warm lamp light, calm and cozy.` |
| `fotos/berco.png` | 16:10 horizontal | Tela do método (as 3 transições) | `A 10-month-old baby sleeping peacefully on his back in a white wooden crib with only a fitted sheet, soft lavender night light, calm nursery, seen from above the crib rail.` |

## 5. Capas dos e-books (`capas/`)

**Somente a capa, de frente, chapada**: sem livro em 3D, sem mesa, sem sombra (o site monta o mockup). Proporção **3:4 vertical**.

**Identidade visual (cole em todas as capas):**

```
BRAND STYLE: premium, calm and welcoming children's sleep brand "Noites de Sossego". Flat front book cover, no 3D mockup, no background scene. Color palette: night blue #343B60, soft lavender #B8B9DB, sage green #9BB7A7, warm cream #FAF6EF, deep sage #537D70, small touches of warm amber #F0B04A. Rounded geometric sans-serif typography similar to Nunito Black for titles. Soft hand-drawn crescent moon and tiny four-point stars as motifs, gentle organic shapes like rolling hills. Generous white space, elegant, modern, not childish, not cluttered.
```

| Arquivo | Prompt (depois do BRAND STYLE) |
|---|---|
| `capas/protocolo.png` | `Main ebook cover. Cream background, at the bottom soft overlapping lavender and sage rolling hills, a sleeping baby curled on a crescent moon illustration in the center-bottom, tiny stars. Top small text: "NOITES DE SOSSEGO". Big title in night blue, three lines: "Protocolo" (in lavender #8E86C8) / "Berço em" / "7 Noites". Below the title a small sage pill label: "Método das 3 Transições do Sono".` |
| `capas/diario.png` | `Bonus cover. Soft lavender gradient background, an open notebook with a crescent moon on the page, small stars. Small text at top: "BÔNUS". Title in night blue: "Diário das 7 Noites".` |
| `capas/checklist.png` | `Bonus cover. Sage green gradient background, minimal illustration of a calm nursery: white crib with only a fitted sheet, soft night lamp, window with moon. Small text at top: "BÔNUS". Title in night blue: "Checklist do Quarto Perfeito".` |
| `capas/mapa.png` | `Bonus cover. Warm cream to soft amber gradient background, a gentle illustrated path with small milestones (baby, crawling baby, toddler) under a crescent moon. Small text at top: "BÔNUS". Title in night blue: "Mapa do Sono por Idade".` |

**Atenção ao texto:** confira letra por letra (acentos: "Berço", "Diário", "BÔNUS", "Transições"). Se depois de 4 tentativas o texto continuar errado, gere **a mesma capa sem nenhum texto** (troque o trecho do título por `no text at all`) e salve com o sufixo `-sem-texto` (ex.: `capas/protocolo-sem-texto.png`). O texto é colocado depois.

## 6. Order bumps no checkout (`bumps/`)

Proporção **1:1**, mesmo BRAND STYLE, capa chapada.

| Arquivo | Prompt (depois do BRAND STYLE) |
|---|---|
| `bumps/sos.png` | `Square cover. Night blue background with soft stars, a glowing crescent moon and a small lavender life-ring shape. Title in cream: "SOS Bebê Acordou". Subtitle small in lavender: "O que fazer para ele voltar a dormir".` |
| `bumps/sonecas.png` | `Square cover. Warm cream background with a soft sun partly behind a cloud, sage hills. Title in night blue: "Sonecas Longas". Subtitle small in sage: "Janelas de sono e rotinas prontas".` |
| `bumps/kit.png` | `Square cover. Lavender background, illustrated storybook open with tiny stars and musical notes floating out, crescent moon. Title in night blue: "Kit Dorme Mais Rápido". Subtitle small: "Histórias, músicas e rituais".` |
| `bumps/combo.png` | `Square image showing the three covers above side by side on a cream background, flat, slightly overlapping, soft shadow. No extra text.` |

## 7. Entrega

1. Confira se a pasta tem os **20 arquivos**, com os nomes exatos:
   - especialista: 5;
   - idade: 4;
   - fotos: 3;
   - capas: 4 (+ as versões `-sem-texto`, se houver);
   - bumps: 4.
2. Compartilhe a pasta `Noites de Sossego - Imagens` como "Qualquer pessoa com o link pode ver".
3. Responda com o link da pasta e uma lista de quais imagens precisaram da versão sem texto.

---

### Para quem mantém o site (depois de receber as imagens)

Converter para WebP (até 200 KB cada) e colocar em `public/img/` mantendo as subpastas. Depois preencher em `src/config/oferta.ts`:

| Imagem | Campo |
|---|---|
| `especialista/bruna-retrato` | `especialista.foto` |
| `especialista/bruna-destaque` | `especialista.fotoDestaque` |
| `especialista/bruna-familia` | `especialista.fotoFamilia` |
| `idade/*` | `imagens.idade.<chave>` |
| `fotos/madrugada`, `descanso`, `berco` | `imagens.noite`, `imagens.descanso`, `imagens.berco` |
| `capas/*` | `capas.<chave>` |
| Prints das telas do protocolo (9:16) | `telas` (carrossel "Por dentro do plano") |
| Prints de depoimentos | `depoimentosPrints` (carrossel automático) |

`bruna-berco`, `bruna-notebook` e `bumps/*` servem para anúncios e para o checkout da Kiwify.
