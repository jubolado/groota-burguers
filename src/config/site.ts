export const siteConfig = {
  name: "Groota Burguers",
  goomerUrl: "https://grootaburgers.goomer.app/menu",
  instagramUrl: "https://www.instagram.com/grootaburgers/",
  whatsappUrl:
    "https://api.whatsapp.com/send/?phone=5511994635627&text=Faaala+Groota%2C+me+envia+link+do+card%C3%A1pio+por+favor%3F&type=phone_number&app_absent=0",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Estr.+Elenco,+1679+-+Jardim+Sao+Domingos,+Guarulhos+-+SP,+07142-700",
  address: "Estr. Elenco, 1679 - Jardim São Domingos, Guarulhos - SP, 07142-700",
  openingHours: "Ter a Dom: 18h às 23h30",
  navigation: [
    { label: "Início", href: "/" },
    { label: "Cardápio", href: "/menu" },
    { label: "Contato", href: "/contato" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
