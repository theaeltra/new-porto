import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { type AppLocale } from "@/i18n/routing";
import { profile } from "@/data/profile";
import { localizedPath } from "@/lib/site";
import { CONTAINER_CLASS } from "@/lib/ui";
import { getCurrentYear } from "@/lib/date";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { BackToTop } from "@/components/layout/BackToTop";

const FOOTER_LINKS = [
  { key: "work", hash: "work" },
  { key: "repos", hash: "repos" },
  { key: "experience", hash: "experience" },
  { key: "skills", hash: "skills" },
  { key: "contact", hash: "contact" },
] as const;

export async function Footer() {
  const locale = (await getLocale()) as AppLocale;
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tA11y = await getTranslations("a11y");
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-hairline">
      <div className={cn(CONTAINER_CLASS, "py-10 sm:py-12")}>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-baseline font-serif text-xl tracking-[-0.02em] text-ink transition-colors duration-200 hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {profile.name}
              <span aria-hidden="true" className="ml-0.5 text-accent-text">
                .
              </span>
            </Link>
            <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-muted">
              {t("tagline")}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {profile.location}
            </p>
          </div>

          <nav
            aria-label={tA11y("footerNav")}
            className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm sm:grid-cols-3 md:text-right"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.key}
                href={localizedPath(locale, `/#${link.hash}`)}
                className="text-muted underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
              >
                {tNav(link.key)}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-wide text-muted">
            {t("rights", { year })}
          </p>
          <div className="flex flex-wrap items-center gap-1 sm:gap-2">
            <LanguageSwitcher idPrefix="footer" />
            <ThemeToggle />
            <BackToTop label={t("backToTop")} />
          </div>
        </div>
      </div>
    </footer>
  );
}
