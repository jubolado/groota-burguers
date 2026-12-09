"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, ExternalLink, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GoomerButton } from "@/components/GoomerButton";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Estr.%20Elenco,%201679%20-%20Jardim%20Sao%20Domingos,%20Guarulhos%20-%20SP,%2007142-700&t=&z=16&ie=UTF8&iwloc=&output=embed";

function InstagramIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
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

function WhatsAppIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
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

export default function ContatoPage() {
  return (
    <div className="w-full overflow-x-hidden bg-surface-white">
      {/* 1. BANNER TOPO ESCURO */}
      <section className="relative isolate flex h-[240px] w-full items-center justify-center overflow-hidden bg-surface-dark sm:h-[290px] lg:h-[340px]">
        <Image
          src="/images/brand/fachada-noite.jpg"
          alt={`Fachada noturna da ${siteConfig.name}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/80"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="relative z-10 mx-auto max-w-[780px] px-5 text-center"
        >
          <h1 className="font-display text-[46px] font-extrabold uppercase leading-none tracking-[0.03em] text-white sm:text-[66px] lg:text-[82px]">
            Contato &amp; Localização
          </h1>
          <div className="mx-auto my-4 h-[2px] w-24 bg-brand-primary" aria-hidden="true" />
          <p className="mx-auto max-w-[56ch] text-[15px] leading-[1.6] text-ink-inverse-soft sm:text-[17px]">
            Venha saborear seu burger artesanal quentinho na nossa loja em Guarulhos ou peça
            direto pelo delivery no Goomer.
          </p>
        </motion.div>
      </section>

      {/* 2. CARDS DE ATENDIMENTO, LOCALIZAÇÃO & MAPA INTERATIVO */}
      <section
        aria-labelledby="atendimento-heading"
        className="w-full bg-surface-white py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-container grid-cols-1 items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          {/* Coluna Esquerda: Informações + Canais de Atendimento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between gap-8 rounded-2xl border border-black/5 bg-[#F6EFE6] p-6 sm:p-8 lg:col-span-5 lg:p-10"
          >
            <div>
              <p className="font-script text-[26px] leading-tight text-brand-primary sm:text-[30px]">
                Esperamos por você
              </p>
              <h2
                id="atendimento-heading"
                className="mt-1 font-display text-[34px] font-extrabold uppercase leading-[1.05] tracking-[0.02em] text-[#1A1A1A] sm:text-[42px]"
              >
                Nossa Casa &amp; Atendimento
              </h2>
              <div className="my-5 h-[2px] w-20 bg-brand-primary" aria-hidden="true" />

              {/* Blocos de Endereço e Horário */}
              <div className="mt-6 space-y-5">
                <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-cta bg-brand-primary/15 text-brand-primary">
                      <MapPin className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-bold uppercase tracking-[0.04em] text-[#1A1A1A]">
                        Endereço da Loja
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.6] text-ink-secondary sm:text-[15px]">
                        {siteConfig.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-cta bg-brand-primary/15 text-brand-primary">
                      <Clock className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-bold uppercase tracking-[0.04em] text-[#1A1A1A]">
                        Horário de Funcionamento
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.6] text-ink-secondary sm:text-[15px]">
                        {siteConfig.openingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Botões de Ação e Redes Sociais */}
            <div className="space-y-3 pt-2">
              <GoomerButton
                label="PEDIR NO GOOMER"
                size="section"
                className="w-full justify-center"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-cta bg-[#111111] px-5 py-3 font-display text-[14px] font-bold uppercase leading-none tracking-[0.06em] text-white transition-colors duration-200 hover:bg-brand-primary"
                >
                  <WhatsAppIcon className="h-[17px] w-[17px] shrink-0" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-cta bg-[#111111] px-5 py-3 font-display text-[14px] font-bold uppercase leading-none tracking-[0.06em] text-white transition-colors duration-200 hover:bg-brand-primary"
                >
                  <InstagramIcon className="h-[17px] w-[17px] shrink-0" />
                  <span>Instagram</span>
                </a>
              </div>

              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-cta border-[1.5px] border-[#1A1A1A] bg-transparent px-6 py-3 font-display text-[14px] font-bold uppercase leading-none tracking-[0.06em] text-[#1A1A1A] transition-colors duration-200 hover:border-brand-primary hover:bg-brand-primary hover:text-white"
              >
                <MapPin className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Coluna Direita: Mapa Interativo da Loja */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="flex flex-col lg:col-span-7"
          >
            <div className="relative min-h-[380px] w-full flex-1 overflow-hidden rounded-2xl border border-black/10 bg-surface-light shadow-lg sm:min-h-[460px] lg:min-h-[560px]">
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                title={`Mapa de localização da ${siteConfig.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[380px] w-full border-0 sm:min-h-[460px] lg:min-h-[560px]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FAIXA ESCURA FINAL DE CONVITE (Contraste limpo antes do Footer claro) */}
      <section
        aria-labelledby="delivery-cta-heading"
        className="relative isolate w-full overflow-hidden bg-[#141414] py-16 text-white md:py-20"
      >
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-[0.14] mix-blend-luminosity"
          style={{ backgroundImage: "url('/images/brand/letreiro-neon.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#141414] via-[#141414]/92 to-[#141414]/80"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="mx-auto flex max-w-container flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-10"
        >
          <div className="border-l-2 border-brand-primary pl-5 sm:pl-7">
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-white/80">
              Delivery ou Retirada em Guarulhos
            </p>
            <h2
              id="delivery-cta-heading"
              className="mt-1.5 font-display text-[34px] font-extrabold uppercase leading-[1.04] tracking-[0.02em] text-white sm:text-[44px]"
            >
              Prefere pedir direto de casa?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <GoomerButton label="PEDIR NO GOOMER" size="section" />
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-cta border border-white/80 px-7 py-3.5 font-display text-[15px] font-bold uppercase leading-none tracking-[0.06em] text-white transition-colors duration-200 hover:border-brand-primary hover:text-brand-primary"
            >
              <span>Ver Cardápio</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
