"use client";

import { useTheme } from "@/components/layout/ThemeProvider";
import { useTranslations } from "next-intl";
import { Moon, Sun } from "lucide-react";
import { ICON_BUTTON_CLASS } from "@/lib/ui";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("nav");
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t("themeToLight") : t("themeToDark")}
      className={cn(ICON_BUTTON_CLASS, className)}
    >
      <span className="relative inline-flex size-4 items-center justify-center" aria-hidden="true">
        <Sun
          strokeWidth={1.5}
          className="absolute size-4 rotate-0 opacity-100 transition-[transform,opacity] duration-200 dark:rotate-90 dark:opacity-0"
        />
        <Moon
          strokeWidth={1.5}
          className="absolute size-4 rotate-90 opacity-0 transition-[transform,opacity] duration-200 dark:rotate-0 dark:opacity-100"
        />
      </span>
    </button>
  );
}
