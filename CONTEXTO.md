# Contexto do Projeto — Groota Burguers

## 1. Identidade e Objetivo Comercial
- **Cliente:** Groota Burguers (hamburgueria artesanal real).
- **Natureza do Site:** Vitrine institucional e exposição detalhada do cardápio (fotos, nomes e ingredientes dos lanches). **Não** é um e-commerce/marketplace (não deve ter carrinho de compras interno nem checkout).
- **Conversão Principal:** Direcionar o visitante para fazer o pedido no aplicativo externo **Goomer**.
- **Conversões Secundárias:** Acesso rápido às redes sociais da hamburgueria e localização/mapa.

## 2. Stack Tecnológica Travada
- **Framework:** Next.js (App Router) com TypeScript.
- **Estilização:** Tailwind CSS (seguindo rigorosamente as cores, fontes e espaçamentos do `DESIGN_SYSTEM.md`).
- **Animações:** Framer Motion (replicando as animações suaves de entrada e rolagem da referência, sem uso de 3D).
- **Carrossel:** Embla Carousel (para o slider horizontal de destaque dos lanches).
- **Restrição:** Proibido instalar bibliotecas 3D (Three.js/R3F), jQuery ou frameworks externos de UI.

## 3. Mapa de Rotas e Estrutura
- `/` (Home): Seção de impacto (Hero), vitrine/carrossel de lanches em destaque, diferenciais da casa, localização resumida e CTAs diretos para o Goomer.
- `/menu` (Cardápio): Exibição organizada de todos os lanches, acompanhamentos e bebidas com descrição completa dos ingredientes e botão de ação para o Goomer.
- `/contato` (Contato): Endereço completo, integração/link para mapa, horários de funcionamento e links para redes sociais.
- *Nota de Arquitetura:* Manter componentes globais (`Header`, `Footer`, `BurgerCard`, `GoomerButton`) desacoplados para facilitar a adição de novas páginas no futuro.

## 4. Regras de Execução e Placeholders
- Sempre consultar `@DESIGN_SYSTEM.md` e `@CONTEXTO.md` antes de gerar qualquer código.
- Utilizar constantes centralizadas (ex: `src/config/site.ts`) para os links do Goomer, Instagram, WhatsApp e endereço, facilitando a atualização posterior.
- Prioridade total para responsividade mobile-first e performance.

## 5. Checklist de Construção
- [x] Documentação do Design System (`DESIGN_SYSTEM.md`)
- [x] Documentação de Contexto e Escopo (`CONTEXTO.md`)
- [x] Bloco 1: Setup do projeto + `src/config/site.ts` + Header e Footer globais
- [x] Bloco 2: Página Inicial (`/`)
- [x] Bloco 3: Página de Cardápio (`/menu`)
- [x] Bloco 4: Página de Contato (`/contato`)
- [ ] Bloco 5: Polimento das animações (Framer Motion) e revisão mobile
