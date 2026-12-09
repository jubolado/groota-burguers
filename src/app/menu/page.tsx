"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CupSoda,
  Flame,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { menuCategories, menuItems, type MenuCategory } from "@/data/menu";
import { GoomerButton } from "@/components/GoomerButton";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("os-mais-mais");

  useEffect(() => {
    const handleScrollSpy = () => {
      const triggerLine = window.innerHeight * 0.36;
      let current: MenuCategory = menuCategories[0].id;

      for (const cat of menuCategories) {
        const sectionEl = document.getElementById(cat.id);
        if (sectionEl) {
          const rect = sectionEl.getBoundingClientRect();
          if (rect.top <= triggerLine) {
            current = cat.id;
          }
        }
      }

      setActiveCategory(current);
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    window.addEventListener("resize", handleScrollSpy);
    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
      window.removeEventListener("resize", handleScrollSpy);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative w-full overflow-x-clip bg-surface-white">
      {/* 1A. HERO BANNER MACRO ESCURO */}
      <section className="relative isolate flex h-[230px] w-full items-center justify-center overflow-hidden bg-surface-dark sm:h-[270px] lg:h-[320px]">
        <Image
          src="/images/menu/groota-salad-duplo.jpg"
          alt="Hambúrguer artesanal da Groota Burguers em close macro"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="relative z-10 px-5 text-center"
        >
          <h1 className="font-display text-[54px] font-extrabold uppercase leading-none tracking-[0.03em] text-white sm:text-[72px] lg:text-[88px]">
            Nosso Cardápio
          </h1>
        </motion.div>
      </section>

      {/* 1B. BARRA DE AÇÕES RÁPIDAS (fiel aos botões retangulares pretos da referência) */}
      <section
        aria-label="Atalhos rápidos do cardápio"
        className="w-full border-b border-line-subtle/70 bg-surface-white px-5 py-8 sm:px-8 sm:py-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="mx-auto flex max-w-[980px] flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection("os-mais-mais")}
            className="group inline-flex w-full max-w-[290px] items-center justify-between gap-4 bg-[#111111] p-1 text-white transition-colors duration-200 hover:bg-brand-primary sm:w-auto sm:max-w-none sm:min-w-[175px]"
          >
            <span className="flex w-full items-center justify-between gap-3 border border-white/25 px-4 py-2.5">
              <span className="font-display text-[14px] font-bold uppercase tracking-[0.06em]">
                Hambúrgueres
              </span>
              <Flame className="h-4 w-4 shrink-0 stroke-[1.6]" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("acompanhamentos")}
            className="group inline-flex w-full max-w-[290px] items-center justify-between gap-4 bg-[#111111] p-1 text-white transition-colors duration-200 hover:bg-brand-primary sm:w-auto sm:max-w-none sm:min-w-[185px]"
          >
            <span className="flex w-full items-center justify-between gap-3 border border-white/25 px-4 py-2.5">
              <span className="font-display text-[14px] font-bold uppercase tracking-[0.06em]">
                Acompanhamentos
              </span>
              <UtensilsCrossed className="h-4 w-4 shrink-0 stroke-[1.6]" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("bebidas")}
            className="group inline-flex w-full max-w-[290px] items-center justify-between gap-4 bg-[#111111] p-1 text-white transition-colors duration-200 hover:bg-brand-primary sm:w-auto sm:max-w-none sm:min-w-[155px]"
          >
            <span className="flex w-full items-center justify-between gap-3 border border-white/25 px-4 py-2.5">
              <span className="font-display text-[14px] font-bold uppercase tracking-[0.06em]">
                Bebidas
              </span>
              <CupSoda className="h-4 w-4 shrink-0 stroke-[1.6]" aria-hidden="true" />
            </span>
          </button>

          <a
            href={siteConfig.goomerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full max-w-[290px] items-center justify-between gap-4 bg-[#111111] p-1 text-white ring-1 ring-brand-primary transition-colors duration-200 hover:bg-brand-primary sm:w-auto sm:max-w-none sm:min-w-[190px]"
          >
            <span className="flex w-full items-center justify-between gap-3 border border-brand-primary/70 px-4 py-2.5 group-hover:border-white/40">
              <span className="font-display text-[14px] font-bold uppercase tracking-[0.06em] text-brand-primary transition-colors group-hover:text-white">
                Pedir no Goomer
              </span>
              <ShoppingBag
                className="h-4 w-4 shrink-0 stroke-[1.7] text-brand-primary transition-colors group-hover:text-white"
                aria-hidden="true"
              />
            </span>
          </a>
        </motion.div>
      </section>

      {/* 3. NAVEGAÇÃO FLUTUANTE LATERAL (Desktop xl) */}
      <nav
        aria-label="Índice rápido de categorias"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {menuCategories.map((cat) => {
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => scrollToSection(cat.id)}
              aria-current={isActive ? "location" : undefined}
              className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
            >
              <span
                className={`rounded-[3px] bg-brand-primary px-2.5 py-1 font-display text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-white shadow-sm transition-all duration-200 ${
                  isActive
                    ? "translate-x-0 opacity-100"
                    : "pointer-events-none translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {cat.shortLabel}
              </span>
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? "scale-125 bg-brand-primary"
                    : "bg-[#D5CEC4] group-hover:scale-110 group-hover:bg-brand-primary"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* 2. SEÇÕES POR CATEGORIA COM LINHAS HORIZONTAIS INTERATIVAS (Hover Pop-out) */}
      <div className="mx-auto max-w-[1140px] space-y-16 px-4 py-14 sm:px-8 md:space-y-24 md:py-20 lg:px-12">
        {menuCategories.map((category) => {
          const categoryItems = menuItems.filter(
            (item) => item.category === category.id
          );

          if (categoryItems.length === 0) return null;

          return (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`heading-${category.id}`}
              className="scroll-mt-28"
            >
              {/* Título da Categoria Centralizado */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                className="mb-8 text-center md:mb-10"
              >
                <h2
                  id={`heading-${category.id}`}
                  className="font-display text-[34px] font-extrabold uppercase leading-[1.05] tracking-[0.03em] text-[#111111] sm:text-[42px]"
                >
                  {category.label}
                </h2>
                <div
                  className="mx-auto mt-3 h-[2px] w-20 bg-brand-primary"
                  aria-hidden="true"
                />
              </motion.div>

              {/* Bloco Creme Suave (#F6EFE6) com Hover Pop-out nas Linhas */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="group/list mx-auto max-w-[1000px] rounded-2xl bg-[#F6EFE6] p-4 md:p-8"
              >
                <div className="flex flex-col">
                  {categoryItems.map((item) => (
                    <a
                      key={item.id}
                      href={siteConfig.goomerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Pedir ${item.name} no Goomer`}
                      className="group/row relative z-0 block border-b border-[#1A1A1A]/[0.08] px-4 py-6 transition-all duration-300 ease-out last:border-b-0 group-hover/list:opacity-65 hover:!opacity-100 hover:z-10 hover:scale-[1.02] hover:rounded-xl hover:border-transparent hover:bg-white hover:shadow-xl focus-visible:!opacity-100 focus-visible:z-10 focus-visible:scale-[1.02] focus-visible:rounded-xl focus-visible:border-transparent focus-visible:bg-white focus-visible:shadow-xl md:px-7 md:py-7 md:hover:-mx-6 lg:hover:-mx-10"
                    >
                      <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12 md:gap-8">
                        {/* Coluna 1 (Esquerda): Foto do Produto */}
                        <div className="flex justify-center md:col-span-3 md:justify-start">
                          <div className="relative aspect-square w-[144px] shrink-0 overflow-hidden rounded-xl bg-white shadow-sm sm:w-[158px] md:w-[164px]">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="(max-width: 768px) 158px, 170px"
                              className="object-cover transition-transform duration-500 ease-out group-hover/row:scale-105"
                            />
                          </div>
                        </div>

                        {/* Coluna 2 (Centro): Nome em Display Grande + Selo/Tag + Preço */}
                        <div className="flex flex-col items-center text-center md:col-span-4">
                          {item.badge && (
                            <span className="mb-2 inline-flex items-center rounded-cta bg-brand-primary px-2.5 py-0.5 font-display text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-white">
                              {item.badge}
                            </span>
                          )}

                          <h3 className="font-display text-[32px] font-extrabold uppercase leading-[0.98] tracking-tight text-[#1A1A1A] transition-colors duration-200 group-hover/row:text-ink-primary sm:text-[38px]">
                            {item.name}
                          </h3>

                          {item.price && (
                            <span className="mt-2 font-display text-[18px] font-bold uppercase tracking-[0.04em] text-brand-primary">
                              {item.price}
                            </span>
                          )}
                        </div>

                        {/* Coluna 3 (Direita): Lista Completa dos Ingredientes + Ação Goomer */}
                        <div className="flex flex-col items-center text-center md:col-span-5 md:items-start md:text-left">
                          <p className="text-[14px] leading-[1.68] text-[#686868] sm:text-[15px]">
                            {item.description}
                          </p>

                          <span className="mt-3.5 inline-flex items-center gap-1.5 font-display text-[13px] font-bold uppercase tracking-[0.06em] text-[#1A1A1A]/70 transition-colors duration-200 group-hover/row:text-brand-primary">
                            <span>Pedir no Goomer</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5"
                              strokeWidth={2.2}
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>
            </section>
          );
        })}

        {/* Atalho discreto para voltar ao topo em cardápios longos */}
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:text-brand-primary"
          >
            <ArrowDown className="h-3.5 w-3.5 rotate-180 text-brand-primary" strokeWidth={2.2} aria-hidden="true" />
            <span>Voltar ao topo do cardápio</span>
          </button>
        </div>
      </div>

      {/* 4A. FAIXA INSTITUCIONAL ESCURA (fiel ao final da página /menu da referência) */}
      <section
        aria-labelledby="qualidade-menu-heading"
        className="relative isolate w-full overflow-hidden bg-surface-dark text-white"
      >
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/burgers/baconturbo.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/75 to-black/65"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-container px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="max-w-[680px]"
          >
            <div className="border-l-2 border-brand-primary pl-5 sm:pl-7">
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-white/85 sm:text-[13px]">
                Sempre fresco • Nunca congelado
              </p>
              <h2
                id="qualidade-menu-heading"
                className="mt-2 font-display text-[38px] font-extrabold uppercase leading-[1.03] tracking-[0.02em] text-white sm:text-[50px] lg:text-[58px]"
              >
                Todos os nossos burgers e porções são feitos na hora.
              </h2>
            </div>

            <p className="mt-6 max-w-[56ch] text-[15px] leading-[1.7] text-ink-inverse-soft sm:pl-7 sm:text-[16px]">
              Nossos blends artesanais são moldados diariamente com carne fresca selecionada e vão
              para a chapa somente após o seu pedido — acompanhados de pão brioche selado na
              manteiga, acompanhamentos crocantes e a autêntica maionese da casa.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:pl-7">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center rounded-cta bg-brand-primary px-8 py-3.5 font-display text-[15px] font-bold uppercase leading-none tracking-[0.06em] text-white shadow-cta-section transition-colors duration-200 hover:bg-brand-hover"
              >
                Visitar Nossa Loja
              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-cta border border-white px-8 py-3.5 font-display text-[15px] font-bold uppercase leading-none tracking-[0.06em] text-white transition-colors duration-200 hover:border-brand-primary hover:bg-brand-primary"
              >
                Nossa História
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4B. FAIXA CLARA LIMPA COM CHAMADA E CTA FINAL ANTES DO FOOTER */}
      <section
        aria-label="Fazer pedido online no Goomer"
        className="w-full border-t border-line-subtle bg-[#F9F6F0]"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mx-auto flex max-w-[1000px] flex-col items-center justify-between gap-6 px-5 py-14 text-center sm:px-8 sm:py-16 md:flex-row md:text-left"
        >
          <div>
            <h2 className="font-display text-[30px] font-extrabold uppercase leading-none tracking-[0.02em] text-brand-primary sm:text-[38px]">
              Escolheu o seu Groota favorito?
            </h2>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.6] text-ink-secondary">
              Clique ao lado para abrir nosso cardápio digital no Goomer e finalizar seu pedido
              para delivery ou retirada.
            </p>
          </div>

          <div className="shrink-0">
            <GoomerButton label="PEDIR AGORA NO GOOMER" size="section" />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
