import React from "react";
import { ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";

interface GoomerButtonProps {
  label?: string;
  size?: "header" | "section";
  className?: string;
  showIcon?: boolean;
}

export function GoomerButton({
  label = "Pedir no Goomer",
  size = "header",
  className = "",
  showIcon = true,
}: GoomerButtonProps) {
  const sizeClasses =
    size === "section"
      ? "px-8 py-3.5 text-[15px] shadow-cta-section"
      : "px-[18px] py-[9px] text-[14px] shadow-cta-header";

  return (
    <a
      href={siteConfig.goomerUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-cta bg-brand-primary font-display font-bold uppercase leading-none tracking-[0.06em] text-ink-inverse transition-colors duration-200 hover:bg-brand-hover active:translate-y-[0.5px] ${sizeClasses} ${className}`}
    >
      {showIcon && (
        <ShoppingBag className="h-[16px] w-[16px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
      )}
      <span>{label}</span>
    </a>
  );
}
