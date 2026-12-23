"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { type AppLocale } from "@/i18n/routing";
import { localizedPath } from "@/lib/site";
import { profile } from "@/data/profile";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { DURATION, EDITORIAL_EASE } from "@/components/motion/constants";
import { CONTAINER_CLASS, ICON_BUTTON_CLASS } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { Menu, Search, X } from "lucide-react";

const CommandPalette = dynamic(
  () =>
    import("@/components/interactive/CommandPalette").then(
      (mod) => mod.CommandPalette,
    ),
  { ssr: false },
);

const NAV_LINKS = [
  { key: "work", hash: "work" },
  { key: "repos", hash: "repos" },
  { key: "experience", hash: "experience" },
  { key: "skills", hash: "skills" },
  { key: "contact", hash: "contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const tA11y = useTranslations("a11y");
  const locale = useLocale() as AppLocale;

  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const commandButtonRef = useRef<HTMLButtonElement>(null);

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
    window.requestAnimationFrame(() => commandButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (paletteOpen) {
          closePalette();
        } else {
          setMenuOpen(false);
          setPaletteOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, closePalette]);

  useEffect(() => {
    if (!menuOpen) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => element.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-bg">
      <div className={cn(CONTAINER_CLASS, "flex h-16 items-center justify-between gap-2")}>
        <Link
          href="/"
          className="inline-flex min-w-0 shrink items-center py-2 font-serif text-lg tracking-[-0.02em] text-ink transition-colors duration-200 hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:text-xl"
        >
          <span className="truncate">{profile.name}</span>
          <span aria-hidden="true" className="ml-0.5 text-accent-text">
            .
          </span>
        </Link>

        <nav aria-label={tA11y("primaryNav")} className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.key}
              href={localizedPath(locale, `/#${link.hash}`)}
              className="whitespace-nowrap text-[13px] text-muted underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <button
            ref={commandButtonRef}
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label={t("commandPalette")}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-transparent px-2.5 text-muted transition-colors duration-200 hover:border-hairline hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] active:scale-[0.97]"
          >
            <Search className="size-4" strokeWidth={1.5} aria-hidden="true" />
            <kbd className="hidden font-mono text-[10px] tracking-wide lg:inline-block">
              {t("commandShortcut")}
            </kbd>
          </button>

          <LanguageSwitcher className="hidden md:flex" />

          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t("openMenu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={cn(ICON_BUTTON_CLASS, "lg:hidden")}
          >
            <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ScrollProgress />

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.state }}
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label={t("closeMenu")}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-[var(--overlay)]"
            />
            <motion.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label={t("menuTitle")}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: DURATION.state, ease: EDITORIAL_EASE }}
              className="absolute right-0 top-0 flex h-full w-[min(20rem,88vw)] flex-col overflow-y-auto border-l border-hairline bg-bg p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {t("menuTitle")}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label={t("closeMenu")}
                  className={ICON_BUTTON_CLASS}
                >
                  <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label={tA11y("primaryNav")}
                className="mt-6 flex flex-col border-y border-hairline"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.key}
                    href={localizedPath(locale, `/#${link.hash}`)}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-hairline py-4 font-serif text-2xl leading-none tracking-[-0.01em] text-ink transition-colors duration-200 last:border-b-0 hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    {t(link.key)}
                  </a>
                ))}
              </nav>

              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {t("languageLabel")}
                </p>
                <LanguageSwitcher
                  idPrefix="mobile"
                  full
                  className="mt-2 flex-wrap gap-x-2 gap-y-1"
                  onSelect={() => setMenuOpen(false)}
                />
              </div>

              <div className="mt-auto pt-8">
                <ThemeToggle />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {paletteOpen ? <CommandPalette onClose={closePalette} /> : null}
    </header>
  );
}
