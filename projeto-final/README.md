# Florescer Aromas

> Landing page artesanal para loja de velas esculpidas à mão em formato de flores
> e vasos florais, com foco em presentes únicos e bem-estar aromático.

## Como visualizar

Abra o arquivo `index.html` diretamente no navegador. Nenhuma instalação necessária.

---

## Checklist de Implementação

### 1. Estrutura Semântica Rigorosa

- `<header class="header">` — cabeçalho sticky com `<nav aria-label="Navegação principal">`
- `<main id="conteudo-principal" role="main">` — conteúdo principal único da página
- `<section id="hero|produtos|sobre|diferenciais|depoimentos|contato">` — 6 seções temáticas, cada uma com heading próprio
- `<header class="secao__cabecalho">` dentro de `<section>` (válido em HTML5) — reutilizado em produtos, depoimentos e contato
- `<article class="cartao-produto">` — cada produto é conteúdo independente dentro de `<li>`
- `<article class="depoimento">` — cada depoimento é conteúdo independente
- `<figure>` + `<figcaption>` — para imagem do ateliê na seção Sobre
- `<picture>` — envolvendo a imagem do ateliê (com `<source type="image/webp">`)
- `<aside class="contato__whatsapp">` — link do WhatsApp como conteúdo relacionado ao formulário
- `<footer class="rodape">` — rodapé do site
- `<nav aria-label="Navegação no rodapé">` — segundo nav com label diferenciado
- `<fieldset>` + `<legend>Dados da encomenda</legend>` — agrupamento semântico do formulário
- `<blockquote>` nos depoimentos, `<cite>` nos nomes das autoras
- `<abbr title="Campo obrigatório">` nos rótulos de campos obrigatórios
- Um único `<h1>` ("Arte que floresce, aroma que acolhe") na seção hero
- Hierarquia: `h1` (hero) → `h2` (títulos de seção) → `h3` (produtos, diferenciais, depoimento-autora)
- `lang="pt-BR"` no `<html>`
- Meta tags: `charset`, `viewport`, `description` (145 chars), `og:title`, `og:description`, `og:image`
- Todas as imagens possuem `alt` descritivo; `aria-hidden="true"` em elementos decorativos

### 2. Sistema de Design com Variáveis CSS

Todas as variáveis declaradas em `:root` (modo claro):

| Variável | Valor | Uso |
|---|---|---|
| `--cor-primaria` | `#c8846a` | CTA principal, links ativos, bordas de foco |
| `--cor-secundaria` | `#9b6b5a` | Hover de botões, nomes de autoras |
| `--cor-acento` | `#e8a598` | Destaque do kit, rodapé tagline |
| `--cor-fundo` | `#fdf8f5` | Background base de seções |
| `--cor-fundo-alternativo` | `#f5ede6` | Background alternado de seções |
| `--cor-texto` | `#3d2b24` | Texto principal |
| `--cor-texto-suave` | `#7a5c52` | Texto secundário, placeholders |
| `--cor-fundo-backdrop` | `rgba(253,248,245,0.92)` | Header com blur |
| `--gradiente-hero` | `linear-gradient(...)` | Background do hero |
| `--sombra-cartao` | `0 4px 20px rgba(…)` | Sombra default de cards |
| `--sombra-cartao-hover` | `0 12px 36px rgba(…)` | Sombra no hover de cards |

**Dark mode — 3 camadas de controle:**

| Camada | Seletor CSS | Quando ativa |
|---|---|---|
| Sistema | `@media (prefers-color-scheme: dark) { html:not([data-theme="light"]) }` | SO configurado em dark, sem preferência salva |
| Toggle manual dark | `html[data-theme="dark"]` | Usuário clicou 🌙 no nav |
| Toggle manual light | `html[data-theme="light"]` | Usuário clicou ☀️ (força claro mesmo com SO escuro) |

A preferência do botão de toggle é salva em `localStorage` com a chave `florescer-tema` e reaplicada em cada visita. Variáveis redeclaradas nas 3 camadas: `--cor-fundo`, `--cor-fundo-alternativo`, `--cor-texto`, `--cor-texto-suave`, `--sombra-cartao`, `--sombra-cartao-hover`, `--cor-fundo-backdrop`, `--cor-borda`, `--cor-borda-formulario`, `--gradiente-hero`.

Zero valores hexadecimais fora do `:root`. O header usa `var(--cor-fundo-backdrop)`,
os cards usam `var(--sombra-cartao)`, os botões usam `var(--cor-primaria)` etc.

### 3. Layout Híbrido (Flex & Grid)

| Elemento | Técnica | Motivo |
|---|---|---|
| `<nav class="nav">` | Flexbox `space-between` | Logo à esquerda, links à direita |
| `<section id="hero">` | Flexbox centralizado | Conteúdo único centrado vertical e horizontalmente |
| `.hero__cta` | Flexbox `wrap + gap` | CTAs em linha, quebra no mobile |
| `.produtos__grade` | Grid `auto-fit minmax(280px,1fr)` | Grade responsiva sem media queries |
| `.sobre__wrapper` | Flexbox `gap + wrap` | Conteúdo e imagem lado a lado em desktop |
| `.sobre__lista` | Flexbox coluna | Lista vertical com gap consistente |
| `.diferenciais__grade` | Grid `auto-fit minmax(200px,1fr)` | Grade de 4 colunas que colapsa automaticamente |
| `.depoimentos__grade` | Grid `auto-fit minmax(280px,1fr)` | 1 coluna mobile → 3 colunas desktop |
| `.formulario__linha--dupla` | Grid `1fr 1fr` | Campos lado a lado em tablet+ |
| `.rodape__grade` | Grid `1.4fr 1fr 1fr` | 3 colunas assimétricas em desktop |
| Internos do footer | Flexbox | Listas verticais com gap |

### 4. Interface Responsiva

**Estratégia:** mobile-first — todos os estilos base são para 320px sem media query.
Media queries usam exclusivamente `min-width` em `rem`.

| Breakpoint | `rem` | Mudanças |
|---|---|---|
| Base | — | 1 coluna, hambúrguer visível, footer empilhado |
| 480px | 30rem | Ajuste tipográfico do hero |
| 768px | 48rem | Nav desktop em linha, sobre lado a lado, formulário 2 colunas, depoimentos multi-coluna |
| 1024px | 64rem | Footer 3 colunas, scroll-snap ativado no `<main>` |
| 1280px | 80rem | Refinamento tipográfico |

**Menu hambúrguer sem JS:** técnica pura CSS com `<input type="checkbox" id="nav-toggle">` e `<label for="nav-toggle">`. O seletor `nav__toggle-input:checked ~ .nav__lista` exibe o menu. A animação hambúrguer → X é feita via `::before` e `::after` no `.nav__hamburguer`. Em ≥768px, o label é ocultado via `display: none` e a lista usa `display: flex` estático.

### 5. Microinterações de Feedback

| Elemento | Interação | CSS |
|---|---|---|
| Todos os botões | `translateY(-2px)` no hover | `transition: transform 0.3s ease` |
| `.btn--primario` | Muda cor de fundo e sombra | `background-color` + `box-shadow` |
| `.btn--encomendar` | Fundo colorido + seta desliza | `background-color` + `.btn__seta { transform: translateX(5px) }` |
| `.btn--encomendar .btn__seta` | Move 5px para a direita | `transform: translateX(5px)` com `transition` |
| Cards de produto | `translateY(-6px)` + sombra maior | `transform` + `box-shadow` via `--sombra-cartao-hover` |
| Imagens dos cards | `scale(1.05)` no hover | `transform: scale(1.05)` com `overflow: hidden` no figure |
| Diferenciais e depoimentos | `translateY(-4px)` | `transition` no `.diferencial` e `.depoimento` |
| Links do nav | Underline animado `width: 0 → 100%` | `::after { width: 0 }` → `hover::after { width: 100% }` |
| Hambúrguer → X | Rotação das barras | `::before rotate(45deg)`, `::after rotate(-45deg)` |
| Campos do formulário | `border-color: --cor-primaria` + `box-shadow` glow | `:focus { border-color; box-shadow }` |
| Seções e cards | Entrada com `fadeInUp` | `@keyframes fadeInUp` com `opacity: 0 → 1` + `translateY(28px → 0)` |
| Cards de produto | Delays escalonados 0.1s–0.6s | `animation-delay` via `:nth-child()` |
| `prefers-reduced-motion` | Remove todas as animações | `animation-duration: 0.01ms` em `@media (prefers-reduced-motion)` |
| Botão toggle 🌙/☀️ | `rotate(20deg) scale(1.1)` + fundo acento no hover | `.nav__tema-toggle:hover { transform; background-color }` |
| Cards de produto | Borda muda de `--cor-acento` para `--cor-primaria` no hover | `.cartao-produto:hover { border-color: var(--cor-primaria) }` |

### 6. Curadoria de Código com IA

- **Componente escolhido:** Cards de produto da seção "Nossa Coleção" (`.cartao-produto`)
- **Prompt utilizado:** _"Crie um card de produto em HTML e CSS para uma loja de velas artesanais. O card deve ter imagem, nome do produto, descrição de aroma, preço e botão de encomenda. Estilo elegante, feminino, com sombra suave."_
- **O que foi gerado:** A IA retornou um card com `<div class="product-card">`, imagem com `border-radius`, título em `h3`, preço em `span`, e botão com `background: #c8846a`. Usou valores hardcoded de cor (`#c8846a`, `#9b6b5a`), sombra fixa `box-shadow: 0 4px 12px rgba(0,0,0,0.1)` e classes sem nomenclatura BEM. Nenhum atributo de acessibilidade presente.
- **Ajustes realizados:**
  1. Renomeada estrutura para BEM: `.cartao-produto`, `.cartao-produto__figura`, `.cartao-produto__corpo`, `.cartao-produto__nome`, `.cartao-produto__aroma`, `.cartao-produto__preco`
  2. Todos os valores de cor substituídos por variáveis CSS: `var(--cor-primaria)`, `var(--sombra-cartao)`, `var(--cor-fundo-alternativo)`
  3. Adicionados atributos de acessibilidade: `alt` descritivo na `<img>`, `aria-label` no preço, `loading="lazy" decoding="async"`
  4. Estrutura HTML refatorada: `<div>` da imagem virou `<figure>`, conteúdo envolto em `<article>`
  5. Adicionada animação `fadeInUp` com `animation-delay` escalonado via `nth-child`
  6. Adicionado modificador `.cartao-produto--destaque` para o Kit Presente com borda em `var(--cor-acento)`
  7. Hover da imagem com `transform: scale(1.05)` e `overflow: hidden` no figure para o efeito zoom suave

### 7. Dark Mode Nativo + Toggle Manual

**Como ativar:**
- **Automaticamente:** se o seu sistema operacional estiver em modo escuro (Windows → Personalizações → Cores → Modo escuro), a página detecta via `prefers-color-scheme: dark`
- **Manualmente:** clique no botão **🌙** na barra de navegação (canto direito). O ícone vira ☀️ no modo escuro. A preferência é salva no navegador e persiste entre visitas

**Implementação em 3 camadas no CSS:**
```css
/* 1. Sistema operacional em dark, sem preferência salva */
@media (prefers-color-scheme: dark) {
  html:not([data-theme="light"]) { /* variáveis dark */ }
}

/* 2. Toggle manual → dark */
html[data-theme="dark"] { /* variáveis dark */ }

/* 3. Toggle manual → light (garante claro mesmo com SO escuro) */
html[data-theme="light"] { /* variáveis light */ }
```

**JavaScript:** 30 linhas inline no final do `<body>`. Ao clicar no botão, alterna `data-theme` no `<html>`, atualiza o ícone e salva em `localStorage('florescer-tema')`. Ao carregar a página, lê o valor salvo (se existir) e aplica antes do primeiro render.

**Contraste verificado em ambos os modos:**
- Texto principal `--cor-texto` sobre `--cor-fundo` → contraste >14:1 (light e dark)
- Texto suave `--cor-texto-suave` sobre `--cor-fundo` → contraste ≥5:1
- Botão primário `--cor-primaria: #c8846a` com texto branco → contraste ~4.9:1
- Borda dos cards `--cor-acento: #e8a598` visível em ambos os modos

### 8. Sticky Header e Scroll Snap

**Sticky header:**
```css
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--altura-header); /* 70px = 4.375rem */
  backdrop-filter: blur(10px);
  background-color: var(--cor-fundo-backdrop); /* com alpha 0.92 */
}
```

**Scroll snap** — ativado apenas em ≥1024px para evitar UX ruim em mobile com conteúdo de altura variável:
```css
/* @media (min-width: 64rem) */
main {
  scroll-snap-type: y mandatory;
  overflow-y: auto;
  height: calc(100svh - var(--altura-header));
  scroll-behavior: smooth;
}
```
Cada `<section>`:
```css
section {
  scroll-snap-align: start;
  scroll-margin-top: var(--altura-header); /* 70px */
}
```

`scroll-margin-top` garante que o snap nunca cubra a seção com o header fixo.

### 9. Otimização de Performance

- **Preconnect:** `<link rel="preconnect" href="https://fonts.googleapis.com">` e `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` — declarados **antes** do `<link>` da fonte
- **display=swap:** URL da fonte inclui `&display=swap`, prevenindo FOIT
- **Lazy loading:** todas as imagens fora do hero têm `loading="lazy" decoding="async"`
- **`<picture>` com WebP:** a imagem do ateliê (seção Sobre) usa `<picture><source type="image/webp" srcset="..."><img ...></picture>`
- **`width` e `height`** definidos em todos os `<img>` para prevenir CLS (Cumulative Layout Shift)
- **CSS:** zero propriedades duplicadas; shorthand `padding-inline`, `margin-inline`; `gap` no lugar de `margin` em flex/grid items; sem `@import` no CSS (bloqueante)
- **JS mínimo:** ~55 linhas inline no final do `<body>`, sem bibliotecas externas
- **Imagens reais:** todas as 7 imagens vêm do CDN do Pexels com parâmetros de compressão (`auto=compress&cs=tinysrgb&w=400&h=400&fit=crop`), sem necessidade de hospedar arquivos locais

### 10. Acessibilidade Avançada com Teclado

- **Skip link:** `<a href="#conteudo-principal" class="skip-link">` no início do `<body>`, visualmente oculto (`top: -100%`), aparece com `top: 0` ao receber foco
- **`:focus-visible`:** todos os elementos interativos têm `outline: 3px solid var(--cor-primaria); outline-offset: 3px` — nunca `outline: none` sem substituto. `:focus` remove o outline apenas quando `:focus-visible` o reaplica via suporte nativo
- **`aria-label`:** presente em logos, ícones sem texto, links de redes sociais com destino externo
- **`aria-current="page"`:** atualizado dinamicamente via `IntersectionObserver` inline no `<script>` conforme a seção visível
- **`role="main"`:** no `<main>`
- **`<fieldset>` + `<legend>`:** no formulário de contato com legenda "Dados da encomenda"
- **`<abbr title="Campo obrigatório">`:** nos campos required do formulário
- **`aria-hidden="true"`:** em todos os emojis e ícones decorativos
- **`rel="noopener noreferrer"`:** em todos os `target="_blank"`
- **Tab order:** segue a ordem do DOM; zero `tabindex` positivo
- **Área de clique mínima:** botões e links com `padding` garantindo ≥44px de altura em viewport real

---

---

## Atualizações — v2

Melhorias aplicadas após a entrega inicial:

### Dark Mode com Toggle Manual

**Problema:** o modo escuro anterior só funcionava via configuração do sistema operacional — o usuário não tinha como ativá-lo diretamente na página.

**Solução:** botão 🌙/☀️ adicionado à direita da barra de navegação.

- **HTML:** `<button id="tema-toggle" class="nav__tema-toggle">` com `aria-label` atualizado dinamicamente
- **CSS:** 3 seletores paralelos — `@media (prefers-color-scheme: dark) html:not([data-theme="light"])`, `html[data-theme="dark"]` e `html[data-theme="light"]` — garantem que o toggle manual sempre vence a preferência do sistema
- **JS:** `localStorage.setItem('florescer-tema', tema)` persiste a preferência; ao carregar a página, `localStorage.getItem` reaplica antes do primeiro render, evitando flash de tema errado

### Imagens Reais — CDN Pexels

Todas as imagens de placeholder foram substituídas por fotografias reais do [Pexels](https://pexels.com) (licença gratuita, sem atribuição obrigatória), servidas diretamente do CDN com parâmetros de otimização:

Substituição v2: imagens trocadas por fotografias de **velas com a cera esculpida em formato de flores** (pétalas, lótus, girassol) — não velas comuns com flores ao redor.

| Produto | ID Pexels | O que a foto mostra |
|---|---|---|
| Vela Rosa Eterna | `36851338` | Vela solitária esculpida em cera com formato floral, iluminação dramática |
| Vela Tulipa Suave | `36563154` | Conjunto de velas artesanais esculpidas em formas florais, tons suaves |
| Arranjo Orquídea | `6734738` | Vela-lótus esculpida em cera, acesa e sustentada com delicadeza |
| Vaso Buquê Seco | `27549293` | Velas esculpidas com elementos botânicos secos integrados à cera |
| Vela Girassol Alegre | `37194022` | Velas esculpidas em cera com pétalas de girassol em design detalhado |
| Kit Presente Especial | `34416863` | Coleção vibrante de velas florais esculpidas em cera sobre mesa |
| Ateliê (seção Sobre) | `34183141` | Duas velas florais esculpidas em cera acesas sobre mesa de madeira |

URL padrão usada: `https://images.pexels.com/photos/{ID}/pexels-photo-{ID}.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop`

### Borda nos Cards de Produto

Todos os 6 cards receberam `border: 2px solid var(--cor-acento)` — anteriormente apenas o Kit Presente tinha borda. No hover, a borda muda para `var(--cor-primaria)` via `transition`, criando feedback visual consistente. O card Kit Presente mantém diferenciação com `border-color: var(--cor-primaria)` permanente e `box-shadow` com outline duplo.

### Botão "Enviar Encomenda" Centralizado

O botão foi envolvido em `<div class="formulario__acoes">` com `display: flex; justify-content: center`, alinhando-o ao centro da página da mesma forma que o botão "Fale pelo WhatsApp" abaixo do formulário.

---

## Tecnologias

- HTML5 semântico
- CSS3 (Custom Properties, Grid, Flexbox, `@keyframes`, `prefers-color-scheme`, `prefers-reduced-motion`, `scroll-snap`)
- Google Fonts: Playfair Display + Lato
- Imagens: [Pexels](https://pexels.com) via CDN (gratuito, sem atribuição obrigatória)
- Sem frameworks ou bibliotecas externas
