"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, ExternalLink, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { featuredMenuItems } from "@/data/menu";
import { GoomerButton } from "@/components/GoomerButton";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden bg-surface-white">
      {/* 1. HERO SECTION */}
      <section className="relative isolate flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-surface-charcoal py-8 text-ink-inverse lg:py-12">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/burgers/supremo.jpg"
            alt="Supremo — Hambúrguer artesanal duplo 180g da Groota Burguers"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35 lg:object-[72%_center] lg:opacity-45"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-charcoal/95 to-surface-charcoal/55"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-surface-charcoal via-transparent to-surface-dark/50"
            aria-hidden="true"
          />
        </div>

        <div className="mx-auto grid w-full max-w-container grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6"
          >
            <p className="font-script text-[22px] text-brand-primary sm:text-[28px] lg:text-[30px]">
              Desde 2019 fazendo história na chapa
            </p>

            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-[0.02em] text-ink-inverse sm:text-5xl lg:text-[64px] xl:text-[70px]">
              Hambúrguer artesanal de verdade, suculento até a última mordida.
            </h1>

            <div className="my-4 h-[2px] w-24 bg-brand-primary sm:my-6 sm:w-28" aria-hidden="true" />

            <p className="max-w-[56ch] text-[15px] leading-[1.6] text-ink-inverse-soft sm:text-[17px] sm:leading-[1.65]">
              Blends frescos de 180g e smash selados na hora na chapa quente, pão brioche dourado
              na manteiga, bacon crocante, muito cheddar e a maionese especial que virou assinatura
              da <strong className="font-semibold text-ink-inverse">{siteConfig.name}</strong>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
              <GoomerButton label="Pedir no Goomer" size="section" />

              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-cta border-[1.5px] border-ink-inverse/80 px-7 py-3.5 font-display text-[15px] font-bold uppercase leading-none tracking-[0.06em] text-ink-inverse transition-colors duration-200 hover:border-brand-primary hover:text-brand-primary"
              >
                <span>Ver Cardápio Completo</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="relative mx-auto w-full max-w-[320px] lg:col-span-6 lg:max-w-[530px] xl:max-w-[570px]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ink-inverse/15 bg-surface-dark lg:aspect-[4/4.6]">
              <video
                src="/videos/hero-burger.mp4"
                poster="/images/burgers/supremo.jpg"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full scale-[1.06] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface-dark/90 via-surface-dark/45 to-transparent p-5 sm:p-6">
                <span className="inline-block rounded-cta bg-brand-primary px-2.5 py-1 font-display text-[12px] font-bold uppercase leading-none tracking-[0.06em] text-ink-inverse">
                  Queridinho da Galera
                </span>
                <p className="mt-2 font-display text-[26px] font-extrabold uppercase leading-tight tracking-[0.02em] text-ink-inverse sm:text-[30px]">
                  Supremo • 2x 180g
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. VITRINE / CARROSSEL DE DESTAQUES + BARRA TICKER INSTITUCIONAL */}
      <section aria-label="Destaques do cardápio Groota Burguers" className="w-full bg-surface-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <FeaturedCarousel items={featuredMenuItems} />
        </motion.div>
      </section>

      {/* 3. FAIXA FULL-BLEED DE 3 BANNERS (100% viewport width, gap-[2px], logo após o carrossel) */}
      <section aria-label="Acesso rápido às áreas da Groota Burguers" className="w-full bg-surface-white">
        <div className="grid w-full grid-cols-1 gap-[2px] md:grid-cols-3">
          {/* Banner 1: Nosso Cardápio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          >
            <Link
              href="/menu"
              className="group relative block h-[320px] w-full overflow-hidden rounded-none bg-surface-dark sm:h-[380px] lg:h-[430px]"
            >
              <Image
                src="/images/brand/cliente-burger.jpg"
                alt="Conferir nosso cardápio completo"
                fill
                sizes="(max-width: 768px) 100vw, 33.33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="block font-display text-[26px] font-bold uppercase leading-[1.1] tracking-[0.03em] text-ink-inverse transition-colors duration-200 group-hover:text-brand-primary sm:text-[30px]">
                  Nosso Cardápio
                </span>
                <div className="mt-3 h-[1px] w-full bg-ink-inverse/85 transition-colors duration-200 group-hover:bg-brand-primary" />
              </div>
            </Link>
          </motion.div>

          {/* Banner 2: Nossa Loja */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
          >
            <Link
              href="/contato"
              className="group relative block h-[320px] w-full overflow-hidden rounded-none bg-surface-dark sm:h-[380px] lg:h-[430px]"
            >
              <Image
                src="/images/brand/fachada-noite.jpg"
                alt="Fachada da loja física Groota Burguers"
                fill
                sizes="(max-width: 768px) 100vw, 33.33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="block font-display text-[26px] font-bold uppercase leading-[1.1] tracking-[0.03em] text-ink-inverse transition-colors duration-200 group-hover:text-brand-primary sm:text-[30px]">
                  Nossa Loja
                </span>
                <div className="mt-3 h-[1px] w-full bg-ink-inverse/85 transition-colors duration-200 group-hover:bg-brand-primary" />
              </div>
            </Link>
          </motion.div>

          {/* Banner 3: Delivery */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
          >
            <a
              href={siteConfig.goomerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block h-[320px] w-full overflow-hidden rounded-none bg-surface-dark sm:h-[380px] lg:h-[430px]"
            >
              <Image
                src="/images/brand/equipe-atendimento.jpg"
                alt="Pedir delivery direto no Goomer"
                fill
                sizes="(max-width: 768px) 100vw, 33.33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="block font-display text-[26px] font-bold uppercase leading-[1.1] tracking-[0.03em] text-ink-inverse transition-colors duration-200 group-hover:text-brand-primary sm:text-[30px]">
                  Delivery
                </span>
                <div className="mt-3 h-[1px] w-full bg-ink-inverse/85 transition-colors duration-200 group-hover:bg-brand-primary" />
              </div>
            </a>
          </motion.div>
        </div>
      </section>

      {/* 4. SEÇÃO "NOSSO PADRÃO ARTESANAL" COM FUNDO FOTOGRÁFICO MACRO ESCURO */}
      <section
        aria-labelledby="padrao-artesanal-heading"
        className="relative isolate mt-[2px] flex min-h-[85vh] w-full items-center overflow-hidden bg-surface-dark py-20 text-ink-inverse lg:py-24"
      >
        {/* Fotografia Macro cobrindo 100% do fundo + Overlay Escuro bg-black/70 */}
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/menu/groota-salad-duplo.jpg')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-black/70" aria-hidden="true" />

        <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="max-w-[660px]"
          >
            {/* Filete vertical laranja #F7901A ao lado do kicker e do título grande em branco */}
            <div className="border-l-2 border-brand-primary pl-5 sm:pl-7">
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-ink-inverse/85 sm:text-[13px]">
                Sempre fresco • Feito na chapa na hora
              </p>
              <h2
                id="padrao-artesanal-heading"
                className="mt-2 font-display text-[40px] font-extrabold uppercase leading-[1.02] tracking-[0.02em] text-ink-inverse sm:text-[54px] lg:text-[62px]"
              >
                Nosso padrão artesanal é a estrela da casa.
              </h2>
            </div>

            <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.7] text-ink-inverse-soft sm:pl-7 sm:text-[16px]">
              Carne fresca moída diariamente e nunca congelada, pão brioche selado na manteiga,
              bacon crocante e nossa maionese especial preparada na própria cozinha para elevar
              cada hambúrguer a outro nível.
            </p>

            {/* 2 Botões Retangulares: Laranja #F7901A (Goomer) + Secundário Borda Branca (/menu) */}
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:pl-7">
              <GoomerButton label="Pedir no Goomer" size="section" />

              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-cta border border-ink-inverse px-8 py-3.5 font-display text-[15px] font-bold uppercase leading-none tracking-[0.06em] text-ink-inverse transition-colors duration-200 hover:border-brand-primary hover:bg-brand-primary hover:text-ink-inverse"
              >
                Ver Nosso Cardápio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. SEÇÃO EDITORIAL SPLIT 50/50 — NOSSA HISTÓRIA */}
      <section aria-labelledby="historia-heading" className="flex min-h-[85vh] w-full items-center bg-surface-white py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-container grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <h2
              id="historia-heading"
              className="font-display text-[38px] font-extrabold uppercase leading-[1.08] tracking-[0.02em] text-ink-primary sm:text-[44px]"
            >
              Nossa História
            </h2>

            <div className="my-5 h-[2px] w-[116px] bg-brand-primary" aria-hidden="true" />

            <h3 className="font-display text-[21px] font-bold uppercase leading-[1.2] tracking-[0.03em] text-ink-primary sm:text-[24px]">
              Nosso conceito é muito simples.
            </h3>

            <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.7] text-ink-secondary sm:text-[16px]">
              Entregar um hambúrguer artesanal que acerta em tudo: do sabor intenso à qualidade de
              cada ingrediente. Um grande burger não precisa de complicação — precisa de blend
              fresco prensado na chapa quente, queijo derretendo de verdade e receitas criadas para
              quem leva hambúrguer a sério desde 2019.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-cta bg-brand-primary px-8 py-3.5 font-display text-[15px] font-bold uppercase leading-none tracking-[0.06em] text-ink-inverse shadow-cta-section transition-colors duration-200 hover:bg-brand-hover"
              >
                Ver o que tem no cardápio
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/menu/groota-melt-vulcao.jpg"
                alt="Hambúrguer artesanal servido na tábua oficial da Groota Burguers"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. SEÇÃO FINAL DE ALTO CONTRASTE (#141414) — ONDE ENCONTRAR A GROOTA BURGUERS */}
      <section
        aria-labelledby="localizacao-heading"
        className="relative isolate flex min-h-[85vh] w-full items-center overflow-hidden bg-[#141414] py-20 text-ink-inverse lg:py-24"
      >
        {/* Textura/Imagem sutil escura sobre o fundo #141414 */}
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-[0.14] mix-blend-luminosity"
          style={{ backgroundImage: "url('/images/brand/letreiro-neon.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#141414] via-[#141414]/92 to-[#141414]/80"
          aria-hidden="true"
        />

        <div className="mx-auto grid w-full max-w-container grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <p className="font-script text-[26px] text-brand-primary sm:text-[30px]">
              Venha nos visitar ou peça em casa
            </p>

            <h2
              id="localizacao-heading"
              className="mt-1 font-display text-[40px] font-extrabold uppercase leading-[1.04] tracking-[0.02em] text-ink-inverse sm:text-[50px]"
            >
              Onde encontrar a {siteConfig.name}
            </h2>

            <div className="my-5 h-[2px] w-24 bg-brand-primary" aria-hidden="true" />

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="border-t border-ink-inverse/15 pt-4">
                <div className="flex items-center gap-2 font-display text-[18px] font-bold uppercase tracking-[0.03em] text-ink-inverse">
                  <MapPin className="h-5 w-5 text-brand-primary" strokeWidth={2.2} aria-hidden="true" />
                  <span>Endereço</span>
                </div>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-inverse-soft">
                  {siteConfig.address}
                </p>
              </div>

              <div className="border-t border-ink-inverse/15 pt-4">
                <div className="flex items-center gap-2 font-display text-[18px] font-bold uppercase tracking-[0.03em] text-ink-inverse">
                  <Clock className="h-5 w-5 text-brand-primary" strokeWidth={2.2} aria-hidden="true" />
                  <span>Horário de Funcionamento</span>
                </div>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-inverse-soft">
                  {siteConfig.openingHours}
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <GoomerButton label="Pedir no Goomer" size="section" />

              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-cta border border-ink-inverse/80 px-7 py-3.5 font-display text-[15px] font-bold uppercase leading-none tracking-[0.06em] text-ink-inverse transition-colors duration-200 hover:border-brand-primary hover:text-brand-primary"
              >
                <MapPin className="h-4 w-4 text-brand-primary" strokeWidth={2.2} aria-hidden="true" />
                <span>Abrir no Mapa</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[520px] overflow-hidden rounded-2xl border border-ink-inverse/15 bg-surface-dark shadow-xl">
              <Image
                src="/images/brand/letreiro-neon.jpg"
                alt={`Ambiente e letreiro neon da ${siteConfig.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
