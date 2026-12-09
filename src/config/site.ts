export const siteConfig = {
  name: "Groota Burguers",
  goomerUrl: "https://pedido.goomer.app/groota-burguers",
  instagramUrl: "https://instagram.com/grootaburguers",
  whatsappUrl: "https://wa.me/5500000000000",
  mapsUrl: "https://maps.google.com",
  address: "Endereço da Groota Burguers (editar em src/config/site.ts)",
  openingHours: "Ter a Dom: 18h às 23h30",
  navigation: [
    { label: "Início", href: "/" },
    { label: "Cardápio", href: "/menu" },
    { label: "Contato", href: "/contato" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
