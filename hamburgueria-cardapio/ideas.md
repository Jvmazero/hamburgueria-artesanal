# Ideias de Design - Cardápio Digital Hamburgueria Artesanal

## Abordagem 1: Minimalismo Moderno com Foco em Fotografia Premium
**Design Movement:** Minimalismo Contemporâneo + Food Photography
**Probabilidade:** 0.08

### Core Principles
- Foco absoluto na fotografia dos produtos (imagens grandes e impactantes)
- Paleta neutra com acentos em laranja quente para destacar CTAs
- Espaço em branco generoso para criar elegância
- Tipografia limpa e hierarquizada

### Color Philosophy
- **Fundo:** Branco puro (rgb 255, 255, 255) - deixa as imagens respirarem
- **Texto Principal:** Preto profundo (rgb 20, 20, 20) - legibilidade máxima
- **Acentos:** Laranja vibrante (#FF6B35) - energia e apetite
- **Secundário:** Cinza quente (#8B8B8B) - descrições e detalhes
- **Intenção Emocional:** Sofisticação, foco no produto, confiança

### Layout Paradigm
- Grid assimétrico com cards de produtos em tamanhos variados
- Primeira linha: 1 produto grande (destaque) + 2 pequenos
- Linhas subsequentes: 3 produtos por linha (desktop)
- Mucho espaço vertical entre seções
- Cards com hover effect sutil (elevação + sombra suave)

### Signature Elements
1. **Fotografia em Primeiro Plano:** Cada produto ocupa 70% do card
2. **Badges Minimalistas:** "Destaque", "Novo", "Popular" em tipografia pequena e elegante
3. **Separadores Visuais:** Linhas finas em cinza claro dividindo seções

### Interaction Philosophy
- Cliques suaves e transições de 300ms
- Hover: Card sobe 4px com sombra mais pronunciada
- Modal de detalhes com fundo semi-transparente (backdrop blur)
- Carrinho desliza de cima para baixo com animação fluida

### Animation
- Fade-in ao carregar produtos (200ms staggered)
- Hover nos cards: scale(1.02) + shadow elevation
- Botão "Adicionar ao Carrinho": pulse sutil ao passar mouse
- Transição de página: fade out/in (150ms)

### Typography System
- **Display:** Poppins Bold 48px (títulos principais)
- **Heading:** Poppins SemiBold 28px (nomes de categorias)
- **Subheading:** Poppins Medium 16px (nomes de produtos)
- **Body:** Inter Regular 14px (descrições)
- **Small:** Inter Regular 12px (preços, badges)

---

## Abordagem 2: Estilo Artesanal + Vintage Moderno
**Design Movement:** Retro Futurism + Artisanal Craft
**Probabilidade:** 0.07

### Core Principles
- Sensação de "handmade" com texturas e elementos orgânicos
- Cores quentes e terrosas (ocre, marrom, creme)
- Tipografia com personalidade (serif + sans-serif misturados)
- Ilustrações e padrões geométricos sutis

### Color Philosophy
- **Fundo:** Creme com textura de papel (rgb 250, 245, 235)
- **Acentos Primários:** Marrom chocolate (#6B4423) + Ocre (#D4A574)
- **Acentos Secundários:** Verde musgo (#556B2F)
- **Intenção Emocional:** Autenticidade, tradição, aconchego

### Layout Paradigm
- Cards com bordas arredondadas irregulares (border-radius variável)
- Disposição em "masonry" com elementos ligeiramente desalinhados
- Fundo com padrão geométrico sutil (linhas diagonais)
- Seções separadas por divisores decorativos (ícones de hambúrguer)

### Signature Elements
1. **Padrões Geométricos:** Triângulos e linhas em background
2. **Selos Artesanais:** "Feito à Mão", "Ingredientes Premium" em estilo vintage
3. **Tipografia Mista:** Serif para títulos, sans-serif para corpo

### Interaction Philosophy
- Cliques com feedback visual mais pronunciado
- Hover: Rotação leve (2-3 graus) + mudança de cor de fundo
- Efeito de "stamp" ao adicionar ao carrinho
- Animações mais lúdicas e personalizadas

### Animation
- Entrada com bounce (spring animation)
- Hover: rotate(2deg) + scale(1.05)
- Clique: Feedback tátil com vibração CSS
- Transição: Slide up com easing ease-out

### Typography System
- **Display:** Playfair Display Bold 52px (títulos)
- **Heading:** Playfair Display SemiBold 32px (categorias)
- **Subheading:** Montserrat Bold 18px (produtos)
- **Body:** Lato Regular 15px (descrições)
- **Small:** Lato Regular 13px (preços)

---

## Abordagem 3: Dark Mode Elegante + Neon Accents
**Design Movement:** Cyberpunk Sofisticado + Luxury Dark
**Probabilidade:** 0.06

### Core Principles
- Fundo escuro (dark navy/preto) para destaque máximo dos produtos
- Acentos neon (rosa, ciano, amarelo) para CTAs
- Efeito de "glow" sutil nos elementos interativos
- Tipografia futurista e limpa

### Color Philosophy
- **Fundo:** Navy escuro (#0F1419) - não puro preto para menos fadiga ocular
- **Acentos Primários:** Rosa neon (#FF006E) + Ciano (#00F5FF)
- **Acentos Secundários:** Amarelo elétrico (#FFBE0B)
- **Texto:** Branco com transparência variável
- **Intenção Emocional:** Modernidade, sofisticação, energia

### Layout Paradigm
- Cards com borda neon sutil
- Grid simétrico 3x3 (desktop) com espaçamento uniforme
- Elementos com efeito de "floating" (sombra neon)
- Seções com fundo gradiente sutil (dark → darker)

### Signature Elements
1. **Glow Effects:** Sombra neon ao redor de elementos importantes
2. **Ícones Geométricos:** Formas abstratas em neon como decoração
3. **Tipografia Futurista:** Letras com spacing aumentado

### Interaction Philosophy
- Cliques com feedback visual luminoso
- Hover: Glow mais intenso + mudança de cor neon
- Modal com backdrop blur e efeito de profundidade
- Carrinho com animação de "teleporte"

### Animation
- Entrada com fade + glow gradual (300ms)
- Hover: Intensidade de glow aumenta + cor muda
- Clique: Pulso de cor neon
- Transição: Fade com efeito de distorção leve

### Typography System
- **Display:** Space Mono Bold 48px (títulos)
- **Heading:** Space Mono SemiBold 28px (categorias)
- **Subheading:** Roboto Mono Medium 16px (produtos)
- **Body:** Roboto Regular 14px (descrições)
- **Small:** Roboto Regular 12px (preços)

---

## Decisão Final

**Escolhida: Abordagem 1 - Minimalismo Moderno com Foco em Fotografia Premium**

Esta abordagem oferece:
- ✅ Foco máximo na qualidade dos produtos (fotografia)
- ✅ Elegância e sofisticação (ideal para hamburgueria artesanal)
- ✅ Facilidade de navegação e leitura
- ✅ Performance otimizada (menos animações pesadas)
- ✅ Conversão alta (design clean favorece ação)
- ✅ Responsividade natural (grid flexível)

**Paleta Final:**
- Fundo: Branco (#FFFFFF)
- Texto Principal: Preto (#141414)
- Acentos: Laranja (#FF6B35)
- Secundário: Cinza (#8B8B8B)
- Borders: Cinza Claro (#E5E5E5)

**Tipografia:**
- Títulos: Poppins Bold
- Corpos: Inter Regular
- Fontes: Google Fonts

**Componentes Principais:**
- Hero Section com imagem de fundo
- Grid de Produtos com cards interativos
- Modal de Detalhes do Produto
- Carrinho Flutuante
- Seção de Delivery
- Footer com Contato
