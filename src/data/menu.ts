export type MenuCategory =
  | "os-mais-mais"
  | "burgers"
  | "acompanhamentos"
  | "bebidas";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price?: string;
  image: string;
  featured: boolean;
  badge?: string;
}

export interface MenuCategoryInfo {
  id: MenuCategory;
  label: string;
  shortLabel: string;
}

export const menuCategories: MenuCategoryInfo[] = [
  {
    id: "os-mais-mais",
    label: "Os Mais Mais",
    shortLabel: "OS MAIS MAIS",
  },
  {
    id: "burgers",
    label: "Clássicos & Especiais Groota",
    shortLabel: "CLÁSSICOS",
  },
  {
    id: "acompanhamentos",
    label: "Acompanhamentos & Extras",
    shortLabel: "ACOMPANHAMENTOS",
  },
  {
    id: "bebidas",
    label: "Bebidas Geladas",
    shortLabel: "BEBIDAS",
  },
];

export const menuItems: MenuItem[] = [
  // 1. OS MAIS MAIS (featured: true -> exibidos no carrossel da Home)
  {
    id: "supremo",
    name: "Supremo",
    category: "os-mais-mais",
    description:
      "Pão brioche selado na manteiga, 2 suculentos burgers artesanais de 180g, queijo cheddar derretido, fatias de bacon crocante, alface fresca, cebola roxa e maionese especial da casa.",
    price: "R$ 53,00",
    image: "/images/burgers/supremo.jpg",
    featured: true,
    badge: "QUERIDINHO",
  },
  {
    id: "triplo-smash",
    name: "Triplo Smash",
    category: "os-mais-mais",
    description:
      "Pão brioche macio, 3 burgers Smash de 70g prensados na chapa quente (total de 210g de carne fresca), camadas de queijo cheddar derretido e maionese especial da casa.",
    price: "R$ 38,00",
    image: "/images/burgers/triplo-smash.jpg",
    featured: true,
    badge: "MAIS PEDIDO",
  },
  {
    id: "onion-23",
    name: "Onion 23",
    category: "os-mais-mais",
    description:
      "Pão australiano levemente adocicado, suculento Burger Artesanal 180g, queijo cheddar, bacon crocante, onion rings douradas, molho barbecue, cebola caramelizada e maionese especial da casa.",
    price: "R$ 39,00",
    image: "/images/burgers/onion-23.jpg",
    featured: true,
    badge: "ESPECIAL",
  },
  {
    id: "americano",
    name: "Americano",
    category: "os-mais-mais",
    description:
      "Pão brioche dourado, suculento blend da casa de 180g grelhado na hora, mussarela bem derretida, alface americana, tomate fresco, cebola roxa e maionese especial da casa.",
    price: "R$ 38,00",
    image: "/images/burgers/americano.jpg",
    featured: true,
    badge: "CLÁSSICO",
  },
  {
    id: "frangroo",
    name: "FranGroo",
    category: "os-mais-mais",
    description:
      "Pão brioche com gergelim mesclado, filé de frango empanado super crocante, queijo cheddar, generosas fatias de bacon, alface, molho especial levemente picante, cebola crispy e maionese da casa.",
    price: "R$ 38,00",
    image: "/images/burgers/frangroo.jpg",
    featured: true,
    badge: "CROCANTE",
  },

  // 2. CLÁSSICOS & ESPECIAIS GROOTA (featured: true -> exibidos no carrossel da Home)
  {
    id: "baconturbo",
    name: "Baconturbo",
    category: "burgers",
    description:
      "Pão brioche com gergelim mesclado, suculento Burger artesanal de 180g, muito cheddar cremoso, farofa de bacon crocante, fatias inteiras de bacon defumado e maionese especial da casa.",
    price: "R$ 39,00",
    image: "/images/burgers/baconturbo.jpg",
    featured: true,
    badge: "TURBO BACON",
  },
  {
    id: "mcb",
    name: "MCB",
    category: "burgers",
    description:
      "Pão brioche, suculenta carne artesanal de 180g, cheddar cremoso, bacon crocante e maionese da casa. No delivery, o cheddar cremoso e o bacon vão à parte para você aquecer e mergulhar o lanche!",
    price: "R$ 39,00",
    image: "/images/burgers/mcb.jpg",
    featured: true,
    badge: "NOVO",
  },
  {
    id: "essencial",
    name: "Essencial",
    category: "burgers",
    description:
      "A pureza do hambúrguer artesanal bem feito: pão brioche selado na manteiga, suculento blend da casa de 180g, queijo mussarela bem derretido e a clássica maionese especial da casa.",
    price: "R$ 32,00",
    image: "/images/burgers/essencial.jpg",
    featured: true,
    badge: "ARTESANAL",
  },
  {
    id: "franguito",
    name: "Franguito",
    category: "burgers",
    description:
      "Frango empanado crocante, queijo cheddar derretido, cebola caramelizada, bacon triturado, molho barbecue defumado e a deliciosa maionese da casa servidos no pão australiano.",
    price: "R$ 37,00",
    image: "/images/burgers/franguito.jpg",
    featured: true,
    badge: "NOVO",
  },

  // 3. ACOMPANHAMENTOS & EXTRAS (featured: false -> exclusivos da página /menu)
  {
    id: "batata-cheddar-bacon",
    name: "Batata Cheddar e Bacon",
    category: "acompanhamentos",
    description:
      "Combinação perfeita: porção generosa de batata frita quentinha acompanhada de 120g de delicioso cheddar cremoso da casa e 30g de bacon crocante triturado.",
    price: "R$ 32,00",
    image: "/images/menu-real/batata-cheddar-bacon.jpg",
    featured: false,
    badge: "MAIS PEDIDO",
  },
  {
    id: "chicken-supreme",
    name: "Chicken Supreme",
    category: "acompanhamentos",
    description:
      "Porção com 8 unidades de pedaços de frango empanados super crocantes por fora e macios por dentro, fritos na hora.",
    price: "R$ 16,50",
    image: "/images/menu-real/chicken-supreme.jpg",
    featured: false,
  },
  {
    id: "batata-frita-tradicional",
    name: "Batata Frita Tradicional",
    category: "acompanhamentos",
    description:
      "Batatas de corte tradicional fritas na hora até ficarem douradas e sequinhas. Disponível nos tamanhos Pequena (150g — R$ 12,00) e Grande (280g — R$ 18,00).",
    price: "A partir de R$ 12,00",
    image: "/images/menu-real/batata-frita-grande.jpg",
    featured: false,
  },
  {
    id: "onion-rings",
    name: "Onion Rings",
    category: "acompanhamentos",
    description:
      "Anéis de cebola empanados e super crocantes, perfeitos para abrir o apetite ou acompanhar seu burger. Tamanhos Pequena (R$ 14,00) e Grande (R$ 20,00).",
    price: "A partir de R$ 14,00",
    image: "/images/menu-real/onion-rings.jpg",
    featured: false,
  },
  {
    id: "pote-cheddar-bacon",
    name: "Pote Cheddar + Bacon",
    category: "acompanhamentos",
    description:
      "Pote extra com 125g do nosso creme de cheddar artesanal quentinho + 40g de bacon em cubos crocantes para mergulhar seu burger ou batata.",
    price: "A partir de R$ 8,00",
    image: "/images/menu-real/pote-cheddar-bacon.jpg",
    featured: false,
  },
  {
    id: "maionese-groota",
    name: "Maionese Groota",
    category: "acompanhamentos",
    description:
      "Potinho extra (30g) da famosa maionese artesanal temperada da Groota Burguers, preparada diariamente na casa.",
    price: "R$ 4,00",
    image: "/images/menu-real/maionese-groota.jpg",
    featured: false,
    badge: "DA CASA",
  },
  {
    id: "cookiezao-smores",
    name: "Cookiezão de S'mores",
    category: "acompanhamentos",
    description:
      "Sobremesa artesanal recheada: massa de chocolate 100% cacau com gotas de chocolate meio amargo, recheio generoso de Nutella e marshmallow americano tostado.",
    price: "R$ 22,00",
    image: "/images/menu-real/cookie-smores.jpg",
    featured: false,
    badge: "NOVIDADE",
  },

  // 4. BEBIDAS GELADAS (featured: false -> exclusivas da página /menu)
  {
    id: "coca-cola-600ml",
    name: "Coca-Cola 600ml",
    category: "bebidas",
    description:
      "Garrafa de Coca-Cola Original 600ml servida trincando de gelada, ideal para acompanhar qualquer lanche da casa.",
    price: "R$ 10,50",
    image: "/images/menu-real/coca-600ml.jpg",
    featured: false,
  },
  {
    id: "coca-cola-310ml",
    name: "Coca-Cola Lata 310ml",
    category: "bebidas",
    description:
      "Refrigerante Coca-Cola Original em lata de 310ml, entregue bem gelado.",
    price: "R$ 8,50",
    image: "/images/menu-real/coca-310ml.jpg",
    featured: false,
  },
  {
    id: "coca-cola-zero-310ml",
    name: "Coca-Cola Zero 310ml",
    category: "bebidas",
    description:
      "Todo o sabor de Coca-Cola sem açúcar em lata gelada de 310ml.",
    price: "R$ 8,50",
    image: "/images/menu-real/coca-zero-310ml.jpg",
    featured: false,
  },
  {
    id: "guarana-antarctica-310ml",
    name: "Guaraná Antarctica 310ml",
    category: "bebidas",
    description:
      "Guaraná Antarctica em lata 310ml (disponível nas versões Tradicional e Zero Açúcar no cardápio Goomer).",
    price: "R$ 8,50",
    image: "/images/menu-real/guarana-310ml.jpg",
    featured: false,
  },
  {
    id: "suco-uva-del-valle",
    name: "Suco de Uva Del Valle",
    category: "bebidas",
    description:
      "Néctar de Uva Del Valle em lata de 290ml, refrescante e gelado.",
    price: "R$ 8,50",
    image: "/images/menu-real/suco-uva.jpg",
    featured: false,
  },
  {
    id: "agua-crystal-500ml",
    name: "Água Mineral Crystal",
    category: "bebidas",
    description:
      "Garrafa de Água Mineral Crystal 500ml gelada — disponível nas opções Sem Gás (R$ 4,00) e Com Gás (R$ 4,50).",
    price: "A partir de R$ 4,00",
    image: "/images/menu-real/agua-crystal.jpg",
    featured: false,
  },
];

export const featuredMenuItems = menuItems.filter((item) => item.featured);
