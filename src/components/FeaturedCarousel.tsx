"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { ArrowUpRight, ChevronLeft, ChevronRight, Utensils } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { siteConfig } from "@/config/site";

interface FeaturedCarouselProps {
  items: MenuItem[];
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

export function FeaturedCarousel({ items }: FeaturedCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    duration: 35,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const cardBgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);

  const applyTweenStyles = useCallback(
    (api: EmblaCarouselType) => {
      const engine = api.internalEngine();
      const scrollProgress = api.scrollProgress();
      const snapList = api.scrollSnapList();
      const totalSnaps = snapList.length || 1;

      snapList.forEach((scrollSnap, snapIndex) => {
        let diffToTarget = scrollSnap - scrollProgress;
        const slidesInSnap = engine.slideRegistry[snapIndex];

        slidesInSnap.forEach((slideIndex) => {
          if (engine.options.loop) {
            engine.slideLooper.loopPoints.forEach((loopItem) => {
              const target = loopItem.target();
              if (slideIndex === loopItem.index && target !== 0) {
                const sign = Math.sign(target);
                if (sign === -1) {
                  diffToTarget = scrollSnap - (1 + scrollProgress);
                }
                if (sign === 1) {
                  diffToTarget = scrollSnap + (1 - scrollProgress);
                }
              }
            });
          }

          // Distância normalizada ao centro: 0 = centro exato, 1 = slide vizinho
          const normalizedDistance = Math.abs(diffToTarget) * totalSnaps;
          const rawProgress = clamp(1 - normalizedDistance, 0, 1);
          const eased = smoothstep(rawProgress);

          const cardBg = cardBgRefs.current[slideIndex];
          if (cardBg) {
            cardBg.style.opacity = `${eased.toFixed(3)}`;
            cardBg.style.transform = `scale(${(0.96 + 0.04 * eased).toFixed(4)})`;
          }

          const headerEl = headerRefs.current[slideIndex];
          if (headerEl) {
            headerEl.style.opacity = `${eased.toFixed(3)}`;
            headerEl.style.transform = `translate3d(0, ${((1 - eased) * 10).toFixed(2)}px, 0)`;
          }

          const imageWrap = imageWrapRefs.current[slideIndex];
          if (imageWrap) {
            const scale = 0.9 + 0.1 * eased;
            const opacity = 0.4 + 0.6 * eased;
            const grayscale = (1 - eased) * 100;
            imageWrap.style.transform = `scale(${scale.toFixed(4)})`;
            imageWrap.style.opacity = `${opacity.toFixed(3)}`;
            imageWrap.style.filter = `grayscale(${grayscale.toFixed(1)}%)`;
          }

          const titleEl = titleRefs.current[slideIndex];
          if (titleEl) {
            const titleOpacity = 0.35 + 0.65 * eased;
            titleEl.style.opacity = `${titleOpacity.toFixed(3)}`;
            titleEl.style.transform = `translate3d(0, ${((1 - eased) * 6).toFixed(2)}px, 0)`;
          }
        });
      });
    },
    []
  );

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    applyTweenStyles(emblaApi);

    const handleScroll = () => applyTweenStyles(emblaApi);
    const handleSelect = () => onSelect(emblaApi);
    const handleReInit = () => {
      onSelect(emblaApi);
      applyTweenStyles(emblaApi);
    };

    emblaApi.on("scroll", handleScroll);
    emblaApi.on("slideFocus", handleScroll);
    emblaApi.on("select", handleSelect);
    emblaApi.on("reInit", handleReInit);

    return () => {
      emblaApi.off("scroll", handleScroll);
      emblaApi.off("slideFocus", handleScroll);
      emblaApi.off("select", handleSelect);
      emblaApi.off("reInit", handleReInit);
    };
  }, [emblaApi, onSelect, applyTweenStyles]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  if (items.length === 0) return null;

  return (
    <div className="w-full bg-surface-white">
      {/* Seção Principal do Carrossel com Escala Ampliada e Estética Delicada */}
      <div className="relative flex min-h-[78vh] w-full flex-col justify-center bg-surface-white py-16 md:min-h-[85vh] md:py-24">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y items-stretch">
            {items.map((item, index) => {
              const isSelected = index === selectedIndex;

              return (
                <div
                  key={item.id}
                  className="relative min-w-0 flex-[0_0_86%] px-2.5 sm:flex-[0_0_60%] sm:px-3.5 lg:flex-[0_0_40%] xl:flex-[0_0_34%]"
                >
                  <a
                    href={siteConfig.goomerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      isSelected
                        ? `Pedir ${item.name} no Goomer`
                        : `Destacar ${item.name}`
                    }
                    onClick={(event) => {
                      if (!isSelected) {
                        event.preventDefault();
                        scrollTo(index);
                      }
                    }}
                    className="group relative mx-auto flex h-full w-full max-w-[490px] cursor-pointer flex-col items-center justify-between rounded-3xl px-5 py-10 text-center sm:px-7 sm:py-12 md:py-14"
                  >
                    {/* Fundo Creme Suave (#F6EFE6) com Borda Sutil e Sombra Delicada (sincronizado ao scroll) */}
                    <div
                      ref={(el) => {
                        cardBgRefs.current[index] = el;
                      }}
                      aria-hidden="true"
                      style={{ opacity: isSelected ? 1 : 0 }}
                      className="pointer-events-none absolute inset-0 rounded-3xl border border-[#1A1A1A]/5 bg-[#F6EFE6] shadow-sm transition-shadow duration-500 group-hover:shadow-md"
                    />

                    {/* Topo do Slide: Kicker + Subtítulo Manuscrito Maior */}
                    <div
                      ref={(el) => {
                        headerRefs.current[index] = el;
                      }}
                      style={{ opacity: isSelected ? 1 : 0 }}
                      className="relative z-10 flex flex-col items-center will-change-transform"
                    >
                      <span className="inline-block rounded-full border border-[#1A1A1A]/20 px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] md:text-sm">
                        {siteConfig.name}
                      </span>
                      <span className="mt-1 font-script text-3xl leading-tight text-[#1A1A1A]/80 md:text-5xl">
                        Os Mais Mais
                      </span>
                    </div>

                    {/* Foto Protagonista do Hambúrguer (88–90% da largura interna, rounded-2xl) */}
                    <div
                      ref={(el) => {
                        imageWrapRefs.current[index] = el;
                      }}
                      style={{
                        opacity: isSelected ? 1 : 0.4,
                        transform: isSelected ? "scale(1)" : "scale(0.9)",
                        filter: isSelected ? "grayscale(0%)" : "grayscale(100%)",
                      }}
                      className="relative z-10 my-7 aspect-[4/4.35] w-[88%] max-w-[390px] overflow-hidden rounded-2xl will-change-transform sm:w-[88%] md:my-9 md:w-[90%] md:max-w-[420px]"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 52vw, 420px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Base do Slide: Título Imponente + Pílula Arredondada (rounded-full) */}
                    <div className="relative z-10 flex flex-col items-center">
                      <h3
                        ref={(el) => {
                          titleRefs.current[index] = el;
                        }}
                        style={{ opacity: isSelected ? 1 : 0.35 }}
                        className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-[#1A1A1A] will-change-transform sm:text-5xl md:text-6xl"
                      >
                        {item.name}
                      </h3>

                      <div className="mt-4 flex h-10 items-center justify-center md:mt-5">
                        <span
                          className={`inline-flex items-center justify-center rounded-full border border-[#1A1A1A]/30 px-5 py-1.5 font-display text-xs font-bold uppercase leading-none tracking-[0.14em] text-[#1A1A1A] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-ink-inverse md:text-sm ${
                            isSelected
                              ? "translate-y-0 scale-100 opacity-100"
                              : "pointer-events-none translate-y-2 scale-95 opacity-0"
                          }`}
                        >
                          {item.badge ?? "DESTAQUE"}
                        </span>
                      </div>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* Setas Laterais Minimalistas */}
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Hambúrguer anterior"
          className="absolute left-1.5 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-[#1A1A1A]/65 transition-all duration-300 hover:scale-110 hover:text-brand-primary sm:left-5 lg:left-8"
        >
          <ChevronLeft className="h-8 w-8 md:h-9 md:w-9" strokeWidth={1.4} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={scrollNext}
          aria-label="Próximo hambúrguer"
          className="absolute right-1.5 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-[#1A1A1A]/65 transition-all duration-300 hover:scale-110 hover:text-brand-primary sm:right-5 lg:right-8"
        >
          <ChevronRight className="h-8 w-8 md:h-9 md:w-9" strokeWidth={1.4} aria-hidden="true" />
        </button>
      </div>

      {/* Barra Fina Horizontal Estilo Ticker Institucional */}
      <div className="w-full border-y border-line-subtle bg-surface-white">
        <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-2.5 px-5 py-3.5 text-center sm:px-8 md:flex-row lg:px-10">
          <p className="font-display text-[13px] font-bold uppercase tracking-[0.06em] text-ink-primary sm:text-[14px]">
            Aberto:{" "}
            <span className="underline decoration-ink-primary/60 underline-offset-4">
              {siteConfig.openingHours}
            </span>
          </p>

          <p className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-ink-secondary sm:text-[14px]">
            Hambúrgueres artesanais feitos na hora todos os dias
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/menu"
              className="inline-flex min-h-[32px] items-center gap-1.5 py-1 font-display text-[13px] font-bold uppercase tracking-[0.06em] text-ink-primary transition-colors hover:text-brand-primary sm:text-[14px]"
            >
              <span>Ver Cardápio</span>
              <Utensils className="h-3.5 w-3.5 text-brand-primary" strokeWidth={2} aria-hidden="true" />
            </Link>

            <span className="h-4 w-[1px] bg-line-subtle" aria-hidden="true" />

            <a
              href={siteConfig.goomerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[32px] items-center gap-1 py-1 font-display text-[13px] font-bold uppercase tracking-[0.06em] text-ink-primary underline decoration-brand-primary underline-offset-4 transition-colors hover:text-brand-primary sm:text-[14px]"
            >
              <span>Pedir no Goomer</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-brand-primary" strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
