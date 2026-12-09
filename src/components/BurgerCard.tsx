import React from "react";
import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import { GoomerButton } from "@/components/GoomerButton";

interface BurgerCardProps {
  item: MenuItem;
}

export function BurgerCard({ item }: BurgerCardProps) {
  return (
    <article className="group flex h-full flex-col bg-surface-white border border-line-subtle transition-colors duration-200 hover:border-brand-primary">
      <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-surface-light">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.badge && (
          <span className="absolute left-3 top-3 rounded-cta bg-ink-primary px-2.5 py-1 font-display text-[12px] font-bold uppercase tracking-[0.06em] text-ink-inverse">
            {item.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-[24px] font-bold uppercase leading-[1.1] tracking-[0.02em] text-ink-primary">
              {item.name}
            </h3>
            {item.price && (
              <span className="shrink-0 font-display text-[20px] font-bold uppercase tracking-[0.02em] text-brand-primary">
                {item.price}
              </span>
            )}
          </div>
          <div className="mt-2.5 h-[1.5px] w-12 bg-brand-primary" aria-hidden="true" />
          <p className="mt-3.5 text-[14px] leading-[1.65] text-ink-secondary">
            {item.description}
          </p>
        </div>

        <div className="mt-6 pt-2">
          <GoomerButton
            label="Pedir no Goomer"
            size="header"
            className="w-full justify-center py-3"
          />
        </div>
      </div>
    </article>
  );
}
