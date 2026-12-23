"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent,
} from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "@/components/layout/ThemeProvider";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { profile } from "@/data/profile";
import { DURATION, EDITORIAL_EASE } from "@/components/motion/constants";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import {
  Briefcase,
  Check,
  Copy,
  FileDown,
  FlaskConical,
  CodeXml,
  Home,
  Layers,
  Languages,
  Mail,
  Moon,
  Search,
  Sun,
  Wrench,
} from "lucide-react";

interface CommandPaletteProps {
  onClose: () => void;
}

type GroupKey = "navigate" | "appearance" | "actions" | "language";

type CommandIcon = ComponentType<{
  className?: string;
  strokeWidth?: number;
  "aria-hidden"?: boolean | "true" | "false";
}>;

interface CommandItem {
  id: string;
  group: GroupKey;
  label: string;
  icon: CommandIcon;
  active?: boolean;
  run: () => void;
}

const GROUP_ORDER: GroupKey[] = ["navigate", "appearance", "actions", "language"];

export function CommandPalette({ onClose }: CommandPaletteProps) {
  const t = useTranslations("command");
  const tLocales = useTranslations("locales");
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const goToSection = (hash: string) => {
    onClose();
    if (pathname === "/") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document
        .getElementById(hash)
        ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    } else {
      router.push(`/#${hash}`);
    }
  };

  const copyEmail = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(profile.email)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => undefined);
  };

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: "nav-home", group: "navigate", label: t("items.home"), icon: Home, run: () => { onClose(); router.push("/"); } },
      { id: "nav-work", group: "navigate", label: t("items.work"), icon: Layers, run: () => goToSection("work") },
      { id: "nav-repos", group: "navigate", label: t("items.repos"), icon: CodeXml, run: () => goToSection("repos") },
      { id: "nav-experience", group: "navigate", label: t("items.experience"), icon: Briefcase, run: () => goToSection("experience") },
      { id: "nav-thesis", group: "navigate", label: t("items.thesis"), icon: FlaskConical, run: () => goToSection("thesis") },
      { id: "nav-skills", group: "navigate", label: t("items.skills"), icon: Wrench, run: () => goToSection("skills") },
      { id: "nav-contact", group: "navigate", label: t("items.contact"), icon: Mail, run: () => goToSection("contact") },
    ];

    const appearanceItems: CommandItem[] = [
      {
        id: "theme-light",
        group: "appearance",
        label: t("items.themeLight"),
        icon: Sun,
        active: theme === "light",
        run: () => { setTheme("light"); onClose(); },
      },
      {
        id: "theme-dark",
        group: "appearance",
        label: t("items.themeDark"),
        icon: Moon,
        active: theme === "dark",
        run: () => { setTheme("dark"); onClose(); },
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-email",
        group: "actions",
        label: copied ? t("items.emailCopied") : t("items.copyEmail"),
        icon: copied ? Check : Copy,
        run: copyEmail,
      },
      {
        id: "action-github",
        group: "actions",
        label: t("items.openGithub"),
        icon: GitHubIcon,
        run: () => { window.open(profile.githubUrl, "_blank", "noopener,noreferrer"); onClose(); },
      },
      {
        id: "action-cv",
        group: "actions",
        label: t("items.downloadCv"),
        icon: FileDown,
        run: () => {
          const link = document.createElement("a");
          link.href = profile.cvUrl;
          link.rel = "noopener noreferrer";
          link.click();
          onClose();
        },
      },
    ];

    const languageItems: CommandItem[] = routing.locales.map((item) => ({
      id: `lang-${item}`,
      group: "language",
      label: tLocales(item),
      icon: Languages,
      active: item === locale,
      run: () => {
        onClose();
        router.replace(pathname, { locale: item, scroll: false });
      },
    }));

    return [...navItems, ...appearanceItems, ...actionItems, ...languageItems];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, tLocales, copied, theme, locale, pathname, onClose, router]);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      items.filter((item) =>
        normalizedQuery.length === 0
          ? true
          : item.label.toLowerCase().includes(normalizedQuery),
      ),
    [items, normalizedQuery],
  );

  const safeActiveIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const runItem = (item: CommandItem | undefined) => {
    if (!item) return;
    item.run();
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (filtered.length === 0 ? 0 : (current + 1) % filtered.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        filtered.length === 0 ? 0 : (current - 1 + filtered.length) % filtered.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      runItem(filtered[safeActiveIndex]);
    } else if (event.key === "Tab") {
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  const grouped = GROUP_ORDER.map((group) => ({
    group,
    items: filtered.filter((item) => item.group === group),
  })).filter((entry) => entry.items.length > 0);

  let optionIndex = -1;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-[var(--overlay)] px-4 pt-[10vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: DURATION.micro }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t("title")}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.state, ease: EDITORIAL_EASE }}
        className="w-full max-w-xl overflow-hidden rounded-md border border-hairline bg-surface-elevated shadow-none"
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4">
          <Search className="size-4 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={
              filtered[safeActiveIndex] ? `command-${filtered[safeActiveIndex].id}` : undefined
            }
            aria-label={t("placeholder")}
            placeholder={t("placeholder")}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            className="h-13 w-full min-w-0 bg-transparent py-4 text-[15px] text-ink outline-none placeholder:text-muted"
          />
          <kbd className="hidden shrink-0 rounded-sm border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline-block">
            Esc
          </kbd>
        </div>

        <div
          id="command-list"
          role="listbox"
          aria-label={t("title")}
          className="max-h-[min(26rem,60vh)] overflow-y-auto p-2"
        >
          {grouped.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted">{t("empty")}</p>
          ) : (
            grouped.map(({ group, items: groupItems }) => (
              <div key={group} className="mb-1 last:mb-0">
                <p className="px-3 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {t(`groups.${group}`)}
                </p>
                <ul>
                  {groupItems.map((item) => {
                    optionIndex += 1;
                    const index = optionIndex;
                    const Icon = item.icon;
                    const isActive = index === safeActiveIndex;
                    return (
                      <li key={item.id}>
                        <button
                          id={`command-${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => runItem(item)}
                          className={`flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                            isActive ? "bg-surface text-ink" : "text-muted hover:text-ink"
                          }`}
                        >
                          <Icon
                            className={`size-4 shrink-0 ${isActive ? "text-accent-text" : "text-muted"}`}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="min-w-0 flex-1 break-words">{item.label}</span>
                          {item.active ? (
                            <Check className="size-3.5 shrink-0 text-accent-text" strokeWidth={1.5} aria-hidden="true" />
                          ) : null}
                          {isActive ? (
                            <span className="hidden shrink-0 font-mono text-[10px] text-muted sm:inline-block">↵</span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-hairline px-4 py-2 font-mono text-[10px] text-muted">
          <span>{t("hintNavigate")}</span>
          <span>{t("hintOpen")}</span>
          <span>{t("hintClose")}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
