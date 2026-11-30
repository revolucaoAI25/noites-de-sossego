# Instruções para gerar as imagens do Noites de Sossego

> **Para o agente que vai executar.** Siga os passos na ordem. Não pule a etapa 2: é ela que mantém o rosto da Helena igual em todas as fotos.

## 0. Objetivo

Gerar **19 imagens** para o site de um produto digital sobre sono infantil (marca "Noites de Sossego"):

- 4 fotos da especialista **Helena Prado**, sempre com o **mesmo rosto**;
- 6 fotos para os cartões de idade;
- 1 foto emocional;
- 4 capas de e-book;
- 4 imagens dos order bumps.

**Estilo geral (vale para todas as fotos):**
- Têm que parecer **fotografias reais**, de revista de estilo de vida, e não "imagem de IA" nem banco de imagens genérico.
- Luz natural e quente, pele com textura real, cenários de casa brasileira de classe média, limpos e aconchegantes.
- Paleta da marca presente nas roupas, mantas e objetos: azul-noite `#343B60`, lavanda `#B8B9DB`, verde-sálvia `#9BB7A7`, creme `#FAF6EF`, verde-escuro `#537D70`.
- **Proibido:** texto, logotipos, marcas d'água, mãos ou dedos deformados, bebês em posição de sono insegura (de bruços, com travesseiro, protetor de berço, bichos de pelúcia grandes ou cobertores soltos perto do rosto **dentro do berço**).

## 1. Preparação

1. Entre na conta Google do usuário (Gmail) já conectada no navegador.
2. Abra **Gemini** (`gemini.google.com`) e use o modelo de imagem (Nano Banana / "Criar imagem"). Ele aceita **imagem de referência**, o que é essencial para a Helena.
   - Alternativa, se o Gemini não estiver disponível: ChatGPT (geração de imagem) com upload da referência.
3. No Google Drive da mesma conta, crie a pasta **`Noites de Sossego - Imagens`** com as subpastas `especialista`, `idade`, `fotos`, `capas` e `bumps`.
4. Para cada imagem: gere, escolha a melhor variação, **baixe em PNG na maior resolução** e envie para a subpasta indicada, com **exatamente** o nome de arquivo da tabela.

**Regra de qualidade:** se a imagem tiver mãos estranhas, rosto diferente, texto errado ou aparência artificial, gere de novo (até 4 tentativas). Na dúvida entre duas, prefira a mais natural e menos "perfeita".

## 2. Helena Prado: a personagem (consistência)

**Ficha fixa. Cole este bloco no início de TODO prompt da Helena:**

```
HELENA (same woman in every image): Brazilian woman, 36 years old, warm light-tan skin with natural texture and a few faint freckles on the nose, oval face, warm brown eyes, natural thick eyebrows, shoulder-length dark brown wavy hair with soft layers and a slight side part, small mole above the right corner of her lips, genuine closed-lip or soft smile, light natural makeup (tinted lip balm, mascara), thin gold hoop earrings and a delicate gold necklace, slim-average build. Attractive but real: not a model, not retouched, visible pores, tiny expression lines around the eyes.
```

**Família (aparece em algumas fotos):** Theo, 7 anos (cabelo castanho liso); Alice, 4 anos (cabelo castanho cacheado); Bento, 2 anos (cabelo claro e fino).

### Passo 2.1: gere a foto-mestre primeiro

| # | Arquivo | Proporção | Prompt (depois do bloco HELENA) |
|---|---|---|---|
| H1 | `especialista/helena-retrato.png` | 1:1 | `Photorealistic close-up portrait of HELENA looking at the camera with a warm, confident and welcoming expression, head and shoulders, wearing a soft lavender knit sweater, sitting in a bright cozy living room with plants and cream linen curtains blurred behind her, soft window light from the left, shot on Canon R5 85mm f/1.8, shallow depth of field, natural color grading, editorial lifestyle photography. No text.` |

Gere 4 variações e **escolha a mais real e bonita**. Ela é a **foto-mestre**: salve-a e não troque mais.

### Passo 2.2: as demais fotos da Helena (sempre com a foto-mestre anexada)

Em cada prompt abaixo: **anexe a `helena-retrato.png`** e comece com: `Use the attached photo as the exact face and hair reference. Same woman, same face, same hair. ` + bloco HELENA + prompt.

| # | Arquivo | Proporção | Prompt |
|---|---|---|---|
| H2 | `especialista/helena-familia.png` | 4:3 horizontal | `Photorealistic lifestyle photo: HELENA sitting on a cream linen sofa in the evening, holding her sleeping 2-year-old son Bento on her chest, her 4-year-old curly-haired daughter Alice leaning on her shoulder, warm lamp light, sage green throw blanket, lavender cushions, calm and happy, candid moment, 35mm f/2, natural skin. No text.` |
| H3 | `especialista/helena-berco.png` | 4:5 vertical | `Photorealistic photo: HELENA gently laying her sleeping 9-month-old baby on his back in a white wooden crib with a fitted sheet only (safe sleep: nothing else in the crib), nursery with lavender walls, sage curtains, warm dim night light, tender expression, seen from the side, 35mm, cinematic but natural. No text.` |
| H4 | `especialista/helena-notebook.png` | 4:3 horizontal | `Photorealistic photo: HELENA at a wooden kitchen table at night writing in a notebook next to an open laptop and a cup of tea, baby monitor on the table showing a sleeping baby, warm pendant light, focused and calm, slight smile, 50mm f/2. No text on screens.` |

**Verificação:** coloque H1 ao lado de cada uma. Se o rosto parecer de outra pessoa (formato do rosto, olhos, pinta, cabelo), gere de novo.

## 3. Cartões de idade (6 fotos, `idade/`)

Proporção **5:4 horizontal**. O bebê/criança deve estar bem centralizado, com fundo limpo (a parte de baixo do cartão leva o texto, então deixe respiro). Ilustrativas: não precisam ser a família da Helena.

| Arquivo | Prompt |
|---|---|
| `idade/ate3m.png` | `Photorealistic photo of a 2-month-old newborn sleeping swaddled in a cream muslin blanket, held in a mother's arms (only arms visible), soft daylight, cream and lavender tones, close-up, gentle, shallow depth of field. No text.` |
| `idade/m4a5.png` | `Photorealistic photo of a smiling 4-month-old baby lying on his back on a soft lavender blanket, looking up, top-down view, soft natural light, cream background. No text.` |
| `idade/m6a12.png` | `Photorealistic photo of a happy 9-month-old baby sitting in a white wooden crib holding the crib rail, wearing a sage green onesie, warm evening light, cozy nursery softly blurred. No text.` |
| `idade/a1a2.png` | `Photorealistic photo of a 18-month-old toddler in lavender pajamas hugging a small plush bunny, sitting on a bed with cream bedding, warm lamp light, sleepy sweet expression. No text.` |
| `idade/a2a3.png` | `Photorealistic photo of a 2-and-a-half-year-old child sleeping peacefully in a small toddler bed with sage and lavender bedding, soft star night light glow, calm night atmosphere. No text.` |
| `idade/mais3.png` | `Photorealistic photo of a 4-year-old child in bed listening to a bedtime story, only the mother's hands holding a children's book visible, warm lamp light, cozy and calm. No readable text on the book.` |

## 4. Foto emocional (`fotos/`)

| Arquivo | Proporção | Prompt |
|---|---|---|
| `fotos/madrugada.png` | 4:5 vertical | `Photorealistic photo: exhausted young mother sitting on the edge of her bed at 3 a.m. holding a crying baby, dim warm bedside lamp, deep blue night tones in the room, messy hair, tired eyes, phone on the nightstand glowing, emotional and real, documentary style, 35mm, film grain. No text, no visible clock numbers.` |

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

1. Confira se a pasta tem os **19 arquivos**, com os nomes exatos:
   - especialista: 4;
   - idade: 6;
   - fotos: 1;
   - capas: 4 (+ as versões `-sem-texto`, se houver);
   - bumps: 4.
2. Compartilhe a pasta `Noites de Sossego - Imagens` como "Qualquer pessoa com o link pode ver".
3. Responda com o link da pasta e uma lista de quais imagens precisaram da versão sem texto.

---

### Para quem mantém o site (depois de receber as imagens)

Converter para WebP (até 200 KB cada) e colocar em `public/img/` mantendo as subpastas. Depois preencher em `src/config/oferta.ts`:

| Imagem | Campo |
|---|---|
| `especialista/helena-retrato` | `especialista.foto` |
| `especialista/helena-familia` | `especialista.fotoFamilia` |
| `idade/*` | `imagens.idade.<chave>` |
| `fotos/madrugada` | `imagens.noite` |
| `capas/*` | `capas.<chave>` |

`helena-berco`, `helena-notebook` e `bumps/*` servem para anúncios e para o checkout da Kiwify.
