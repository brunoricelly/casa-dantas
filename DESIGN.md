# Casa Dantas — DESIGN.md (rebrand evolutivo, 2026)

Princípio: modernizar sem perder a origem (desde 1973, Quixadá). Mantém o monograma "D" em órbita azul/vermelho e o slogan "Seus pés sempre na moda".

## Diagnóstico do baseline (site atual)
- Logo: PNG embutido em SVG (927 KB, com credencial C2PA de IA). Sem versão vetorial, sem wordmark. Pesado e não escala.
- Tipografia: só Inter, peso 900 em tudo, sem hierarquia nem personalidade.
- Cor: azul #0B3A8D + vermelho #D71920 + dourado, usados chapados. Hero em gradiente azul→vermelho com emojis como "imagem".
- Padrões genéricos: cards idênticos, emojis como ícones de categoria, pílulas "eyebrow" em toda seção, sombras grandes.
- Vitrine sem foto na dobra inicial: o produto real (R2 `catalogo/`) não aparece no hero.
- PWA: manifest aponta para SVG pesado; og-casa-dantas.png referenciado, verificar existência.

## Direção
Editorial de varejo familiar: calor + confiança, produto como protagonista.
- **Paleta** (evolução, mesmo DNA): Azul Dantas profundo `#0B3A8D` (ação/marca), Tinta `#0A1A3A` (texto/rodapé), Vermelho `#D71920` só como acento e preço/CTA de conversão, Creme `#FBF6EE` (fundo base, substitui branco puro), Areia `#EADFCB` (bordas/divisores), Ouro `#C9962B` apenas em selo "Desde 1973".
- **Tipografia**: título em serifa de display contemporânea (Fraunces, auto-hospedada WOFF2) para ligar à tradição; corpo e UI em Inter/Geist (peso 400–600). Fim do peso 900 universal.
- **Logo**: redesenhar o "D" em órbita como SVG vetorial limpo (traço único, 2 cores), + wordmark "Casa Dantas" e selo "Desde 1973". Versões: horizontal, ícone, monocromática.
- **Layout**: hero com foto real de produto em grade assimétrica; categorias como lista tipográfica com contagem (sem emoji); vitrine com foto grande 4:5, referência e tamanhos discretos; faixa "50 anos" com timeline curta; WhatsApp como CTA primário por produto.
- **Movimento** (emil-design-eng): ease-out `cubic-bezier(.23,1,.32,1)`, 150–250 ms, press `scale(.97)`, reveal de imagem com clip-path, stagger 30–80 ms, `prefers-reduced-motion`, hover só com `(hover:hover)`.
- **Evitar**: gradiente azul→vermelho, glassmorphism, cards iguais, emoji como ícone, texto sem contraste.

## Escopo (classificação)
- A (visual): global.css, componentes, layouts, logo, favicons, manifest theme/background.
- B (contratos): rotas, `/api/image`, admin, JSON-LD, URLs de produto, número de WhatsApp. NÃO alterar.
- C (técnicos): DB, bucket R2, envs, Dockerfile.

## Gates de entrega
Build `astro check && astro build`; preview em staging separado; Playwright 1440 e 390 px sem overflow/erro de console; axe-core; Lighthouse mobile ≥ 95 em build de produção; fotos reais carregando; admin e catálogo intactos. Preview ≠ staging ≠ produção.

## Correção após ver o logo original (Instagram @casadantasquixada, via Apify)
Logo oficial: "D" itálico indigo + elipse aberta indigo/coral; wordmark CASA DANTAS em caixa-alta, sans humanista bold (tipo Optima), tracking aberto; slogan SEUS PÉS SEMPRE NA MODA em light, tracking largo, terracota. Letreiro da fachada: azul royal com letras brancas.
Cores reais amostradas: indigo ~#3B3B98, coral ~#E8404A, terracota ~#B5483F (o site usava #0B3A8D/#D71920, mais frios e saturados).
Decisão: base da paleta passa a ser indigo #3B3B98 + coral #E8404A + terracota #B5483F; manter azul royal só no letreiro/footer. Tipografia: humanista (ex.: Optima-like via Marcellus/Cormorant para títulos? avaliar) em vez de Fraunces; slogan sempre em caixa-alta com tracking largo.
Fotografia: UGC/bastidor real da loja (vendedoras, cartazes de preço à mão). Preservar esse calor; sem banco de imagem.
Fontes locais: brand/source/. Instagram 45,9 mil seguidores; Facebook 7,6 mil; fundada em maio/1973.
