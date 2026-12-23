"use client";

import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { DURATION, EDITORIAL_EASE } from "@/components/motion/constants";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  idPrefix?: string;
  full?: boolean;
  className?: string;
  onSelect?: () => void;
}

export function LanguageSwitcher({
  idPrefix = "header",
  full = false,
  className,
  onSelect,
}: LanguageSwitcherProps) {
  const t = useTranslations("nav");
  const tLocales = useTranslations("locales");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();

  return (
    <nav aria-label={t("languageLabel")} className={cn("flex items-center gap-1", className)}>
      {routing.locales.map((item) => {
        const active = item === locale;
        const label = full ? tLocales(item) : tLocales(`short.${item}`);
        return (
          <Link
            key={item}
            href={pathname}
            locale={item}
            scroll={false}
            onClick={onSelect}
            aria-current={active ? "true" : undefined}
            className={cn(
              "relative inline-flex items-center px-2 py-2 font-mono text-[11px] leading-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
              active ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            {label}
            {active ? (
              <motion.span
                layoutId={`${idPrefix}-active-locale`}
                className="absolute inset-x-1.5 -bottom-0.5 h-0.5 bg-accent"
                transition={{ duration: DURATION.state, ease: EDITORIAL_EASE }}
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
