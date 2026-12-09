import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GoomerButton } from "@/components/GoomerButton";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-line-subtle bg-surface-white text-ink-primary">
      {/* Faixa 1 — Corpo Principal do Rodapé (replicando sitereference02.png) */}
      <div className="mx-auto max-w-container px-5 pb-12 pt-14 sm:px-8 lg:px-10 lg:pb-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Zona 1 (Esquerda): Selo Circular Oficial da Marca */}
          <div className="flex items-start justify-center lg:col-span-4 lg:justify-center">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — Voltar ao início`}
              className="group flex h-[124px] w-[124px] items-center justify-center rounded-full bg-brand-primary p-4 transition-transform duration-200 hover:scale-[1.03] lg:h-[136px] lg:w-[136px]"
            >
              <Image
                src="/images/logo-white.png"
                alt={siteConfig.name}
                width={136}
                height={86}
                className="h-auto w-full object-contain"
              />
            </Link>
          </div>

          {/* Zona 2 (Centro): Navegação Institucional + Horários e Endereço em 2 subcolunas */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[17px] font-bold uppercase tracking-[0.04em] text-brand-primary">
              {siteConfig.name}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
              {/* Subcoluna 1: Links Rápidos + CTA Goomer */}
              <div className="flex flex-col items-start">
                <ul className="space-y-3.5">
                  {siteConfig.navigation.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="font-display text-[15px] font-bold uppercase tracking-[0.04em] text-ink-primary transition-colors duration-150 hover:text-brand-primary"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <GoomerButton label="Pedir no Goomer" size="header" />
                </div>
              </div>

              {/* Subcoluna 2: Pedido Online, Filete Laranja, Horários e Endereço */}
              <div className="flex flex-col items-start">
                <ul className="space-y-3.5">
                  <li>
                    <a
                      href={siteConfig.goomerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-[15px] font-bold uppercase tracking-[0.04em] text-ink-primary transition-colors duration-150 hover:text-brand-primary"
                    >
                      Pedir Online
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-[15px] font-bold uppercase tracking-[0.04em] text-ink-primary transition-colors duration-150 hover:text-brand-primary"
                    >
                      Nossa Loja / Mapa
                    </a>
                  </li>
                </ul>

                {/* Filete horizontal característico da referência (sitereference02.png) */}
                <div className="my-4 h-[1px] w-16 bg-brand-primary" aria-hidden="true" />

                <div className="space-y-3 text-[13px] leading-relaxed text-ink-secondary">
                  <div className="flex items-start gap-2">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-display text-[13px] font-bold uppercase tracking-[0.04em] text-ink-primary">
                        Horário de Funcionamento
                      </span>
                      <span>{siteConfig.openingHours}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-display text-[13px] font-bold uppercase tracking-[0.04em] text-ink-primary">
                        Endereço
                      </span>
                      <a
                        href={siteConfig.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-brand-primary"
                      >
                        {siteConfig.address}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Zona 3 (Direita): Divisória Vertical + Redes Sociais e Canais */}
          <div className="border-t border-brand-primary/30 pt-8 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <h2 className="font-display text-[17px] font-bold uppercase tracking-[0.04em] text-brand-primary">
              Siga a Groota
            </h2>

            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 font-display text-[15px] font-bold uppercase tracking-[0.04em] text-ink-primary transition-colors duration-150 hover:text-brand-primary"
                >
                  <InstagramIcon className="h-[17px] w-[17px] shrink-0 text-brand-primary transition-transform duration-150 group-hover:scale-110" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 font-display text-[15px] font-bold uppercase tracking-[0.04em] text-ink-primary transition-colors duration-150 hover:text-brand-primary"
                >
                  <WhatsAppIcon className="h-[17px] w-[17px] shrink-0 text-brand-primary transition-transform duration-150 group-hover:scale-110" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.goomerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 font-display text-[15px] font-bold uppercase tracking-[0.04em] text-ink-primary transition-colors duration-150 hover:text-brand-primary"
                >
                  <ShoppingBag
                    className="h-[17px] w-[17px] shrink-0 text-brand-primary transition-transform duration-150 group-hover:scale-110"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Cardápio Goomer</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 font-display text-[15px] font-bold uppercase tracking-[0.04em] text-ink-primary transition-colors duration-150 hover:text-brand-primary"
                >
                  <MapPin
                    className="h-[17px] w-[17px] shrink-0 text-brand-primary transition-transform duration-150 group-hover:scale-110"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Como Chegar</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Faixa 2 — Barra Inferior de Copyright */}
      <div className="mx-auto max-w-container px-5 pb-7 pt-4 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-2 border-t border-line-subtle/60 pt-5 sm:flex-row sm:items-center">
          <p className="font-display text-[12px] uppercase tracking-[0.04em] text-ink-secondary">
            Copyright © {currentYear} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <span className="font-display text-[13px] font-bold uppercase tracking-[0.06em] text-ink-primary">
            {siteConfig.name} • Desde 2019
          </span>
        </div>
      </div>
    </footer>
  );
}
