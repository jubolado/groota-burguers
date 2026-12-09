"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GoomerButton } from "@/components/GoomerButton";

function InstagramIcon({ className = "h-[19px] w-[19px]" }: { className?: string }) {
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

function WhatsAppIcon({ className = "h-[19px] w-[19px]" }: { className?: string }) {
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

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const savedScrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo({ top: savedScrollY, behavior: "instant" });
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ease-in-out ${
          isScrolled
            ? "border-white/10 bg-[#0A0A0A] shadow-md"
            : "border-line-subtle/70 bg-white"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-container items-center justify-between px-4 sm:px-6 lg:h-[90px] lg:px-10">
          {/* Brand Logo (Left) */}
          <Link
            href="/"
            aria-label={`${siteConfig.name} — Página inicial`}
            className="group relative inline-flex shrink-0 items-center py-1"
          >
            <Image
              src={isScrolled ? "/images/logo-white.png" : "/images/logo-black.png"}
              alt={siteConfig.name}
              width={176}
              height={112}
              priority
              className="h-[44px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] lg:h-[54px]"
            />
          </Link>

          {/* Desktop Action Cluster + Navigation + Socials (Right, matching sitereference.png) */}
          <div className="hidden items-center gap-7 lg:flex xl:gap-9">
            {/* Direct Order Callout + Goomer CTA */}
            <div className="flex items-center gap-3.5">
              <span
                className={`hidden items-center gap-1.5 font-display text-[14px] font-bold uppercase tracking-[0.04em] transition-colors duration-300 ease-in-out xl:inline-flex ${
                  isScrolled ? "text-white" : "text-[#1A1A1A]"
                }`}
              >
                <span>Peça direto no nosso cardápio!</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <GoomerButton label="Pedir no Goomer" size="header" />
            </div>

            {/* Main Navigation Links */}
            <nav aria-label="Navegação principal" className="flex items-center gap-6 xl:gap-7">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`border-y-[1.5px] py-2.5 font-display text-[17px] font-bold uppercase leading-none tracking-[0.04em] transition-colors duration-300 ease-in-out ${
                      isActive
                        ? isScrolled
                          ? "border-white text-white"
                          : "border-[#1A1A1A] text-[#1A1A1A]"
                        : isScrolled
                          ? "border-transparent text-white hover:text-brand-primary"
                          : "border-transparent text-[#1A1A1A] hover:text-brand-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Social & Map Icons (Far Right) */}
            <div className="flex items-center gap-3.5 pl-1">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Groota Burguers"
                className="text-brand-primary transition-colors duration-150 hover:text-brand-hover"
              >
                <InstagramIcon />
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Groota Burguers"
                className="text-brand-primary transition-colors duration-150 hover:text-brand-hover"
              >
                <WhatsAppIcon />
              </a>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Localização no Google Maps"
                className="text-brand-primary transition-colors duration-150 hover:text-brand-hover"
              >
                <MapPin className="h-[19px] w-[19px]" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Mobile Controls (< lg) */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <GoomerButton
              label="Pedir no Goomer"
              size="header"
              className="px-3.5 py-2 text-[13px]"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Abrir menu de navegação"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-cta border transition-colors duration-300 ease-in-out hover:border-brand-primary hover:text-brand-primary ${
                isScrolled
                  ? "border-white/20 text-white"
                  : "border-line-subtle text-[#1A1A1A]"
              }`}
            >
              <Menu className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="fixed inset-0 z-50 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 touch-none bg-surface-dark/60"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 flex h-dvh w-[min(86vw,360px)] flex-col justify-between overflow-y-auto overscroll-contain bg-surface-white shadow-2xl"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex h-[76px] items-center justify-between border-b border-line-subtle px-5">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    aria-label={`${siteConfig.name} — Página inicial`}
                    className="inline-flex items-center"
                  >
                    <Image
                      src="/images/logo-black.png"
                      alt={siteConfig.name}
                      width={132}
                      height={84}
                      className="h-[40px] w-auto object-contain"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Fechar menu de navegação"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-cta border border-line-subtle text-ink-primary transition-colors hover:border-brand-primary hover:text-brand-primary"
                  >
                    <X className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </div>

                {/* Drawer Links */}
                <nav aria-label="Navegação mobile" className="flex flex-col px-6 py-6">
                  {siteConfig.navigation.map((item) => {
                    const isActive =
                      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-between border-b border-line-subtle/70 py-4 font-display text-[22px] font-bold uppercase tracking-[0.04em] transition-colors ${
                          isActive
                            ? "text-brand-primary"
                            : "text-ink-primary hover:text-brand-primary"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          className={`h-4 w-4 ${
                            isActive ? "text-brand-primary" : "text-ink-muted"
                          }`}
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </nav>

                {/* Primary CTA in Drawer */}
                <div className="px-6 pt-2">
                  <GoomerButton
                    label="Pedir no Goomer"
                    size="section"
                    className="w-full justify-center"
                  />
                </div>
              </div>

              {/* Drawer Footer Info */}
              <div className="border-t border-line-subtle bg-surface-light px-6 py-6">
                <div className="space-y-3 text-[13px] text-ink-secondary">
                  <div className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{siteConfig.openingHours}</span>
                  </div>
                  <a
                    href={siteConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 transition-colors hover:text-ink-primary"
                  >
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{siteConfig.address}</span>
                  </a>
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-line-subtle pt-4">
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-2 py-1.5 font-display text-[14px] font-bold uppercase tracking-[0.04em] text-ink-primary transition-colors hover:text-brand-primary"
                  >
                    <InstagramIcon className="h-4 w-4 text-brand-primary" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-2 py-1.5 font-display text-[14px] font-bold uppercase tracking-[0.04em] text-ink-primary transition-colors hover:text-brand-primary"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-brand-primary" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
