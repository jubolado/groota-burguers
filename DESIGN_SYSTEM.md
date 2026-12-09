# Design System — Groota Burguers (`@grootaburgers`)

Documento de especificação visual construído a partir da análise direta dos prints de referência estrutural (`sitereference*.png` — base `burgerandsauce.com`) combinados à identidade visual oficial da **Groota Burguers** (`idref*.png`, `idref09.png`, `idref10.jpeg`, `idref11.png`, Instagram `@grootaburgers` e cardápio `grootaburgers.goomer.app/menu`).

> [!IMPORTANT]
> Este arquivo define os tokens visuais, tipografia, componentes e estrutura de Header/Footer antes da implementação em código. O layout e a arquitetura seguem a referência `sitereference*.png`, enquanto a paleta de cores, logos e dados institucionais seguem rigorosamente os arquivos `idref*`.

---

## 1. Paleta de Cores (Hexadecimal)

Os valores abaixo foram extraídos diretamente de `idref09.png` (paleta oficial da marca) e dos screenshots `sitereference*.png` (estrutura de contraste claro/escuro).

### 1.1 Cores Principais da Marca (Groota Burguers)

| Token | Hex | Uso Principal | Origem |
| :--- | :--- | :--- | :--- |
| `--color-brand-primary` | `#F7901A` | Cor de destaque principal: botões CTA, ícones sociais, títulos de colunas do footer, filetes separadores e setas de dropdown | `idref09.png` / `idref10.jpeg` |
| `--color-brand-primary-hover` | `#DF7E0E` | Estado `hover` / `active` dos botões CTA e links em destaque | Derivação de contraste sobre `#F7901A` |
| `--color-surface-warm` | `#F8EBD6` | Fundo de cards em destaque, faixa de edição limitada / combos especiais e blocos de conteúdo acolhedores | `idref09.png` (substitui o `#F4EBE7` de `sitereference05.png`) |
| `--color-bg-light` | `#F7F7F7` | Fundo de página alternativo / seções neutras claras | `idref09.png` |
| `--color-bg-white` | `#FFFFFF` | Fundo de página principal, Header claro, Footer e coluna de texto editorial (`OUR STORY`) | `sitereference.png` / `sitereference02.png` / `sitereference03.png` |

> **Nota de migração da referência:** Nos prints `sitereference*.png`, a cor de destaque utilizada é `#DC9458` (caramelo/cobre). No projeto **Groota Burguers**, todos os pontos de `#DC9458` devem ser substituídos por `#F7901A` (Laranja Groota), e o fundo `#F4EBE7` (`sitereference05.png`) deve ser substituído por `#F8EBD6`.

### 1.2 Fundos Escuros e Overlays

| Token | Hex | Uso Principal | Origem |
| :--- | :--- | :--- | :--- |
| `--color-bg-dark` | `#000000` | Header na variação escura (sobre hero/vídeo), faixas de alto contraste | `sitereference03.png` |
| `--color-bg-charcoal` | `#0A0D0D` | Fundo de seções fotográficas escuras (ex.: seção de molho artesanal / burgers na chapa) | `sitereference04.png` |
| `--color-overlay-card` | `rgba(0, 0, 0, 0.45)` | Gradiente/overlay sobre os cards fotográficos (`NOSSO CARDÁPIO`, `NOSSA LOJA`, `DELIVERY`) para garantir leitura do texto branco | `sitereference04.png` |

### 1.3 Textos, Bordas e Neutros

| Token | Hex | Uso Principal | Origem |
| :--- | :--- | :--- | :--- |
| `--color-text-primary` | `#000000` | Títulos principais, itens de navegação (em fundo claro), subtítulos em caixa alta e links do footer | `sitereference.png` / `sitereference03.png` |
| `--color-text-secondary` | `#686868` | Parágrafos descritivos e textos corridos em fundo claro | `sitereference03.png` |
| `--color-text-muted` | `#928D8B` | Badges secundários (ex.: `NOVO!`), legendas discretas e rótulos auxiliares | `sitereference05.png` |
| `--color-text-inverse` | `#FFFFFF` | Textos sobre botões `#F7901A`, títulos em seções escuras e sobre cards fotográficos | `sitereference.png` / `sitereference04.png` |
| `--color-text-inverse-soft` | `#E5E5E5` | Parágrafos descritivos sobre fundos escuros (`#0A0D0D`) | `sitereference04.png` |
| `--color-border-subtle` | `#DFDFDF` | Bordas sutis de separação quando não se usa a cor de destaque | `sitereference02.png` |
| `--color-border-muted` | `#BFBFBF` | Contornos leves e divisórias neutras | `sitereference.png` / `sitereference02.png` |

---

## 2. Tipografia

A hierarquia tipográfica reproduz o contraste marcante visto em `sitereference*.png` e reforçado pelas peças do Instagram da Groota (`idref05.png` e `idref10.jpeg`): **títulos condensados pesados em caixa alta** combinados com **corpo de texto sans-serif limpo e legível**.

### 2.1 Famílias de Fonte

| Papel | Estilo Visual Observado | Fontes Recomendadas (Google Fonts) | Fallbacks |
| :--- | :--- | :--- | :--- |
| **Display / Títulos** | Sans-serif condensada, traço firme e verticalizado, alto impacto | `'Barlow Condensed'` ou `'Oswald'` ou `'Bebas Neue'` | `sans-serif` |
| **Corpo / UI** | Sans-serif geométrica/humanista limpa, ótima legibilidade em tamanhos médios | `'Plus Jakarta Sans'` ou `'Inter'` ou `'DM Sans'` | `system-ui, sans-serif` |
| **Script Decorativo** *(opcional)* | Caligráfica fluida para selos de edição limitada / sobremesas (`sitereference05.png`) | `'Satisfy'` ou `'Pacifico'` | `cursive` |

### 2.2 Escala, Pesos, Caixa e Espaçamento entre Letras

| Elemento | Caixa (`text-transform`) | Peso (`font-weight`) | Tamanho Base (Desktop) | `letter-spacing` | `line-height` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero / Seção Principal)** | `uppercase` | `700`–`800` (Bold/ExtraBold) | `48px` – `64px` | `0.02em` | `1.05` |
| **H2 (Título de Seção — ex.: `NOSSA HISTÓRIA`)** | `uppercase` | `700`–`800` | `36px` – `44px` | `0.02em` | `1.10` |
| **H3 (Subtítulo Editorial — ex.: `NOSSO CONCEITO É SIMPLES.`)** | `uppercase` | `700` | `20px` – `24px` | `0.03em` | `1.20` |
| **Título de Card Fotográfico (`NOSSO CARDÁPIO`)** | `uppercase` | `700` | `24px` – `28px` | `0.03em` | `1.15` |
| **Links do Header (`INÍCIO`, `CARDÁPIO`, etc.)** | `uppercase` | `700` | `16px` – `18px` | `0.04em` | `1.0` |
| **Botão CTA (`FAZER PEDIDO`, `VER O CARDÁPIO`)** | `uppercase` | `700` | `14px` – `15px` | `0.06em` | `1.0` |
| **Micro-label / Eyebrow (`FEITO NA HORA...`)** | `uppercase` | `600`–`700` | `11px` – `12px` | `0.10em` | `1.2` |
| **Corpo de Texto (Parágrafos)** | Normal (`none`) | `400` (Regular) | `15px` – `16px` | `0.005em` | `1.65` |
| **Copyright / Rodapé Inferior** | `uppercase` | `400`–`500` | `11px` – `12px` | `0.04em` | `1.4` |

---

## 3. Estilo dos Componentes

### 3.1 Arredondamento de Bordas (`border-radius`)

| Componente | `border-radius` | Observação Visual |
| :--- | :--- | :--- |
| **Botões CTA** (`CLICK & COLLECT`, `SEE WHATS ON THE MENU`) | `4px` | Cantos levemente suavizados (nunca pílula `9999px` nem `0px` seco). |
| **Cards Fotográficos (3 colunas)** (`sitereference04.png`) | `0px` | Cantos retos formando um mosaico estruturado e editorial. |
| **Cards de Produto / Destaque** (`sitereference05.png`) | `0px` a `4px` | Faixas verticais limpas sem bordas arredondadas pesadas. |
| **Badges / Tags** (`NOVO!`) | `4px` | Retângulo compacto com cantos de `4px`. |
| **Logo / Selo Circular (Footer)** | `9999px` (`50%`) | Círculo perfeito (como a foto de perfil em `idref.png` e selo em `sitereference02.png`). |

### 3.2 Espessura de Linhas e Divisórias

| Elemento | Espessura | Cor | Uso |
| :--- | :--- | :--- | :--- |
| **Sublinhado/Sobrelinha de Link Ativo no Header** | `1.5px` sólido | `#000000` (claro) / `#FFFFFF` (escuro) | Envolve o topo e a base do item ativo (`INÍCIO` em `sitereference.png`). |
| **Filete Horizontal de Título de Seção** | `1.5px` – `2px` sólido | `#F7901A` | Abaixo de `H2` (ex.: `NOSSA HISTÓRIA`, largura ~`100px`–`120px`). |
| **Filete Horizontal em Cards Fotográficos** | `1px` sólido | `#FFFFFF` | Linha fina estendendo-se sob o título no rodapé interno do card (`sitereference04.png`). |
| **Filete Vertical de Destaque** | `2px` sólido | `#F7901A` | Barra vertical à esquerda de títulos em seções escuras (`sitereference04.png`). |
| **Divisória Vertical do Footer** | `1px` sólido | `#F7901A` (com `35%` de opacidade) ou `#DFDFDF` | Separa a coluna central de links da coluna direita de redes sociais (`sitereference02.png`). |
| **Filete Divisor Interno no Footer** | `1px` sólido | `#F7901A` | Pequena linha horizontal separando links principais de links legais (`POLÍTICA DE PRIVACIDADE`). |

### 3.3 Sombras (`box-shadow`)

O sistema é predominantemente **flat** (superfícies definidas por contraste de cor e fotografia, sem sombras em cards ou containers). Sombras aparecem apenas nos botões CTA para dar leve elevação tátil:

- **Botão CTA do Header:** `0 2px 6px rgba(0, 0, 0, 0.16)`
- **Botão CTA de Seção (Sobre fundo claro):** `0 4px 12px rgba(0, 0, 0, 0.12)`
- **Cards e Blocos:** `none` (`box-shadow: none`)

### 3.4 Espaçamentos Internos e Grid (`padding` & `gap`)

- **Container Máximo:** `1280px` a `1440px` (com seções split 50/50 e mosaicos de 3 colunas em `100%` ou container amplo com margem lateral mínima).
- **Padding de Botão CTA (Header):** `9px 18px` (`gap: 8px` entre ícone e texto).
- **Padding de Botão CTA (Seção):** `14px 32px`.
- **Padding Interno de Seção Editorial (ex.: `NOSSA HISTÓRIA`):** `64px 80px` no desktop (`40px 24px` no mobile), garantindo respiro visual generoso ao redor do texto.
- **Gap do Mosaico de Cards (`sitereference04.png`):** `12px` a `16px` entre as 3 colunas; `padding` interno do texto sobre a foto: `24px 28px` na base do card.
- **Altura dos Cards Fotográficos:** `~380px` a `420px` no desktop.

---

## 4. Estrutura Exata do Header e do Footer

### 4.1 Header (`sitereference.png` e `sitereference03.png`)

O Header possui **barra única horizontal** (altura fixa de `88px`–`92px` no desktop), com suporte a duas variações de tema conforme o contexto da página:
- **Variação Clara** (`sitereference.png`): fundo `#FFFFFF`, textos em `#000000`, ícones/botão em `#F7901A`.
- **Variação Escura / Transparente sobre Hero** (`sitereference03.png`): fundo `#000000` (ou `rgba(0,0,0,0.92)`), textos em `#FFFFFF`, ícones/botão em `#F7901A`.

**Disposição horizontal dos elementos (da esquerda para a direita):**

1. **Logo da Marca (Extrema Esquerda):**
   - Logo oficial **GROOTA BURGERS** (`idref11.png` em fundo escuro / versão escura ou dentro de badge `#F7901A` em fundo claro).
   - Clicável, direciona para a página inicial (`/`).
2. **Bloco de Chamada + Botão CTA Principal (Centro-Direita):**
   - Texto curto de incentivo em caixa alta e negrito (`PEÇA DIRETO NO NOSSO CARDÁPIO!` + ícone/emoji apontando à direita 👉).
   - Botão sólido `#F7901A` com texto `#FFFFFF`, `border-radius: 4px`, ícone de sacola/pedido à esquerda do rótulo (`FAZER PEDIDO` ou `CARDÁPIO`), linkando para `https://grootaburgers.goomer.app/menu`.
3. **Menu de Navegação Principal (Direita):**
   - Lista horizontal de links em fonte condensada caixa alta, com `gap: 24px`–`28px`:
     - `INÍCIO` *(item ativo recebe linha `1.5px` acima e abaixo do texto)*
     - `CARDÁPIO`
     - `NOSSA HISTÓRIA`
     - `NOSSA LOJA`
     - `CONTATO`
   - Setas de dropdown (`⌄` na cor `#F7901A`) apenas nos itens que possuírem submenu.
4. **Ícones de Redes Sociais (Extrema Direita):**
   - Ícones minimalistas sólidos na cor `#F7901A` (`18px`–`20px`, `gap: 14px`): Instagram (`@grootaburgers`), WhatsApp e Goomer/99Food (ou TikTok se aplicável).
5. **Comportamento Mobile (`< 1024px`):**
   - Logo à esquerda, botão CTA compacto ou ícone de pedido + botão menu hambúrguer à direita abrindo drawer fullscreen/lateral com os links de navegação e redes sociais.

---

### 4.2 Footer (`sitereference02.png`)

O Footer segue exatamente a estrutura de **duas faixas** sobre fundo claro (`#FFFFFF` ou `#F7F7F7`):

#### Faixa 1 — Corpo Principal do Rodapé (`padding: 64px 0 48px`)
Grid assimétrico de **3 zonas principais** (com divisória vertical antes da 3ª zona):

1. **Zona Esquerda (Identidade Visual):**
   - Selo circular da **Groota Burguers** (`~110px–130px` de diâmetro), centralizado na coluna, remetendo ao emblema circular oficial da marca (`idref.png` / `idref10.jpeg`).
2. **Zona Central (Navegação Institucional em 2 Subcolunas):**
   - Cabeçalho da seção em `#F7901A`, caixa alta, fonte condensada: `GROOTA BURGERS`
   - Abaixo, 2 subcolunas paralelas de links em `#000000`, caixa alta, tamanho `13px`–`14px`, espaçamento vertical generoso (`12px`–`16px`):
     - **Subcoluna 1:** `NOSSA HISTÓRIA`, `CARDÁPIO`, `ESPECIAIS`
     - **Subcoluna 2:** `NOSSA LOJA`, `PEDIR ONLINE` → seguido de um **pequeno filete horizontal `#F7901A`** (`~60px` de largura) → `POLÍTICA DE PRIVACIDADE`, `TERMOS DE USO`
3. **Divisória Vertical:**
   - Linha fina (`1px`) separando a Zona Central da Zona Direita.
4. **Zona Direita (Redes Sociais & Canais):**
   - Cabeçalho em `#F7901A`, caixa alta, fonte condensada: `SIGA A GROOTA`
   - Lista vertical com ícone à esquerda em `#F7901A` (`16px`) + rótulo em `#000000` caixa alta:
     - `[Ícone Instagram] INSTAGRAM` (`https://www.instagram.com/grootaburgers/`)
     - `[Ícone Cardápio/Sacola] CARDÁPIO GOOMER` (`https://grootaburgers.goomer.app/menu`)
     - `[Ícone Localização] EST. DO ELENCO, 1679 - GUARULHOS` *(ou WhatsApp / Facebook conforme canais ativos)*

#### Faixa 2 — Barra Inferior de Copyright (`padding: 20px 0`)
- Alinhamento horizontal (`display: flex; justify-content: space-between; align-items: center`).
- **Esquerda:** Texto legal em caixa alta, fonte condensada pequena (`11px`), cor `#000000` / `#686868`:
  `COPYRIGHT © 2026 GROOTA BURGERS. TODOS OS DIREITOS RESERVADOS. EST. DO ELENCO, 1679 - JD. SÃO DOMINGOS - GUARULHOS/SP.`
- **Direita:** Assinatura discreta ou selo da casa (`SINCE 2019`).
