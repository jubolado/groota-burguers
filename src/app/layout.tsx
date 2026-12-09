import type { Metadata } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans, Satisfy } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const satisfy = Satisfy({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Hamburgueria Artesanal`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Hamburgueria artesanal desde 2019. Conheça nosso cardápio completo e faça seu pedido direto pelo Goomer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable} ${satisfy.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-surface-white font-sans text-ink-primary antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
