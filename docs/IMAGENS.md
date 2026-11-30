# Imagens do funil

A página já funciona sem nenhuma foto: cada espaço mostra uma ilustração da marca. As fotos deixam o quiz mais emocional e a especialista mais real. Coloque os arquivos em `public/img/...` e preencha o caminho em `src/config/oferta.ts`.

**Formato:** WebP ou JPG, até 200 KB cada. Use o mesmo estilo em todas: luz natural quente, tons creme, lavanda e verde-sálvia, fundo limpo, nada de aparência de banco de imagem genérico.

## 1. Especialista: Helena Prado (gerar)

Personagem: brasileira, 38 anos, mãe de 3 (Theo 7, Alice 4, Bento 2). Bonita e acolhedora, mas real: pele com textura, poucas rugas de expressão, cabelo castanho ondulado na altura do ombro, maquiagem leve.

| Arquivo | Campo | Prompt |
|---|---|---|
| `especialista/retrato.webp` (1:1) | `especialista.foto` | `Photorealistic portrait of a Brazilian woman, 38 years old, warm genuine smile, shoulder-length wavy brown hair, light natural makeup, realistic skin texture, wearing a soft lavender knit sweater, sitting in a bright cozy living room with plants, soft window light, shallow depth of field, shot on 50mm, editorial lifestyle photo, square crop` |
| `especialista/com-bebe.webp` (4:3) | `especialista.fotoFamilia` | `Photorealistic lifestyle photo of the same Brazilian woman (38, wavy brown hair) sitting on a cream sofa holding a sleeping 1-year-old baby on her chest, a 4-year-old girl leaning on her shoulder, warm evening lamp light, cream and lavender tones, calm happy mood, realistic skin, 35mm, horizontal 4:3` |

Gere primeiro o retrato. Depois use-o como referência para a segunda foto, para manter o mesmo rosto.

## 2. Cartões de idade (banco de imagens ou gerar)

Campo `imagens.idade` (5:4, horizontal). Bancos sugeridos: Pexels, Unsplash (licença livre), Freepik (com licença).

| Chave | Busca no banco | Prompt (se for gerar) |
|---|---|---|
| `ate3m` | newborn sleeping mother | `Newborn baby sleeping swaddled in a cream blanket in mother's arms, soft daylight, cream and lavender tones, close-up, photorealistic` |
| `m4a5` | baby 4 months smiling | `4-month-old baby lying on a lavender blanket, smiling, soft natural light, top view, photorealistic` |
| `m6a12` | baby sitting crib | `9-month-old baby sitting in a white wooden crib holding a soft bunny toy, warm evening light, photorealistic` |
| `a1a2` | toddler pajamas bed | `1.5-year-old toddler in pajamas hugging a teddy bear on a bed, cozy bedroom, warm lamp light, photorealistic` |
| `a2a3` | toddler sleeping bed | `2.5-year-old child sleeping peacefully in a small bed with lavender bedding, night light glow, photorealistic` |
| `mais3` | child bedtime story | `4-year-old child in bed listening to a bedtime story from mom, only mom's hands and book visible, warm light, photorealistic` |

## 3. Telas emocionais (banco ou gerar)

| Arquivo | Campo | Prompt |
|---|---|---|
| `fotos/noite.webp` (vertical) | `imagens.noite` | `Exhausted mother sitting on the edge of the bed at 3 a.m. holding a crying baby, dim warm lamp light, blue night tones, phone clock glowing, realistic, emotional, photorealistic` |
| `fotos/descanso.webp` (vertical) | `imagens.descanso` | `Relaxed woman in a bathrobe reading a book on a cozy armchair at night, cup of tea, baby monitor showing a sleeping baby on the side table, warm calm light, photorealistic` |
| `fotos/hero-mae.webp` (4:5) | `imagens.heroMae` | `Mother gently placing her sleeping baby in a white crib, nursery with lavender and sage tones, soft evening light, peaceful, photorealistic` |

## 4. Depoimentos

Os balões já estão na página como exemplo de aplicação, com o aviso "mensagens ilustrativas". Quando houver relatos reais, troque o texto em `depoimentos` (pode manter o formato de conversa) e mude `depoimentosTeste` para `false`. O aviso some.
