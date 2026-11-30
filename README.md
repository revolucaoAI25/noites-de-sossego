# Noites de Sossego · Funil do Protocolo Berço em 7 Noites

Quiz → diagnóstico personalizado → página de oferta, num único endereço (Next.js, pronto para a Vercel).

## Como funciona

| Etapa | O que acontece |
|---|---|
| Quiz (19 telas) | 14 perguntas + 5 telas de transição: prova social com a especialista, "estou no limite", "imagine sua noite", Ciclo de Dependência do Sono (gráfico com a muleta do perfil dela) e Método das 3 Transições. Avança sozinho nas perguntas de uma resposta; nas de múltipla escolha tem botão. Botão voltar do celular volta uma etapa. |
| Análise | 3,7 s, com as etapas sendo "conferidas" e a especialista. |
| Diagnóstico | Uma única página: perfil (Colo, Alimentação, Presença ou Fragmentado), medidor sempre na faixa vermelha (Alto ou Crítico, conforme o índice do briefing), pontos identificados a partir das respostas reais, quanto as noites já custaram (noites, despertares e horas ninando, calculados das respostas), "se nada mudar", plano recomendado, gráfico hoje → noite 7, resposta ao medo dela e alerta de saúde quando for o caso. |
| Oferta | Personalizada pelo perfil (headline, "por que esse plano", trilha) e pelo medo (primeira objeção). Kit com capas, antes e depois, as 7 noites, plano por dentro, para quem é, entregáveis com valor de referência, depoimentos em conversa, especialista, objeções, oferta final, garantia, FAQ e barra fixa com preço. |

Nenhum dado é pedido. As respostas ficam só no navegador (sessionStorage) e **nunca** vão para o Pixel.

## Variáveis (Vercel → Settings → Environment Variables)

```
NEXT_PUBLIC_CHECKOUT=          # link do checkout da Kiwify
NEXT_PUBLIC_UTMIFY_PIXEL_ID=   # pixel da Utmify (ou NEXT_PUBLIC_META_PIXEL_ID, não os dois)
NEXT_PUBLIC_SITE_URL=          # endereço público
NEXT_PUBLIC_SUPORTE_EMAIL=
```

## Utmify (InitiateCheckout)

Todos os botões de compra têm a palavra **"garantir"** e nenhum outro botão do funil tem. Regra: **o texto do botão contém "garantir"**.

## Eventos

- `PageView` (ao abrir)
- `QuizInicio` (primeira resposta)
- `QuizEtapa` com o número da etapa (sem nenhuma resposta)
- `QuizConcluido` (ao ver o diagnóstico)
- `ViewContent` (ao abrir a oferta)
- `InitiateCheckout` (botão de compra)

`Purchase` e os order bumps vêm da Kiwify/Utmify.

## Onde editar

- `src/config/oferta.ts`: preço, checkout, especialista, números da prova social, depoimentos e fotos.
- `src/lib/quiz.ts`: perguntas, perfis, pontuação e todos os textos do diagnóstico.
- Imagens: veja `docs/IMAGENS.md`. Campo de imagem vazio = ilustração da marca no lugar, nada quebra.

## Antes de rodar tráfego

- Troque os depoimentos de exemplo por prints reais autorizados e mude `depoimentosTeste` para `false` em `src/config/oferta.ts`.
- Ajuste os números de `prova` (mães, nota, avaliações) para os reais.
- Se houver uma profissional revisora, preencha `revisora`.
