import { getTranslations } from "next-intl/server";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { MonoIndex } from "@/components/ui/MonoIndex";
import { profile } from "@/data/profile";
import { CONTAINER_CLASS, INLINE_LINK_CLASS, MONO_LABEL_CLASS, PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS, CARD_CLASS } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

export async function Hero() {
  const t = await getTranslations("hero");
  const roles = t.raw("roles") as string[];

  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className={cn(CONTAINER_CLASS, "pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24")}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <MonoIndex>00</MonoIndex>
              <span className="h-px w-8 bg-hairline" aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {t("eyebrow")}
              </p>
            </div>

            <h1
              id="hero-title"
              className="mt-6 font-serif text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.05] tracking-[-0.03em] text-ink"
            >
              <span className="block">{t("headlineTop")}</span>
              <span className="block text-accent-text">{t("headlineBottom")}</span>
            </h1>

            <p className="mt-6 max-w-[64ch] text-base leading-[1.65] text-muted sm:text-lg">
              {t("summary")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className={PRIMARY_BUTTON_CLASS}>
                {t("ctaPrimary")}
                <ArrowDown className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={profile.cvUrl}
                download
                className={SECONDARY_BUTTON_CLASS}
              >
                <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
                {t("ctaSecondary")}
              </a>
              <a href="#contact" className={cn(INLINE_LINK_CLASS, "px-2 py-2 text-sm")}>
                {t("ctaTertiary")}
              </a>
            </div>
          </div>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-4">
            <aside className={cn(CARD_CLASS, "p-5 hover:border-hairline sm:p-6")}>
              <p className={MONO_LABEL_CLASS}>{t("rolesLabel")}</p>
              <ul className="mt-4 space-y-2.5">
                {roles.map((role, index) => (
                  <li key={role} className="flex items-start gap-3 text-sm leading-snug text-ink">
                    <span className="mt-0.5 font-mono text-[10px] tabular-nums text-accent-text">
                      0{index + 1}
                    </span>
                    <span className="min-w-0 break-words">{role}</span>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 space-y-4 border-t border-hairline pt-5">
                <div>
                  <dt className={MONO_LABEL_CLASS}>{t("metaLocationLabel")}</dt>
                  <dd className="mt-1.5 flex items-center gap-1.5 text-sm text-ink">
                    <MapPin className="size-3.5 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
                    {t("metaLocation")}
                  </dd>
                </div>
                <div>
                  <dt className={MONO_LABEL_CLASS}>{t("metaFocusLabel")}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted">{t("metaFocus")}</dd>
                </div>
                <div>
                  <dt className={MONO_LABEL_CLASS}>{t("metaGithubLabel")}</dt>
                  <dd className="mt-1.5">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-ink underline-offset-4 transition-colors duration-200 hover:text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      {t("metaGithub")}
                      <GitHubIcon
                        className="size-3.5 shrink-0"
                        style={{ color: "var(--brand-github)" }}
                      />
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="mt-5 border-t border-hairline pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {t("scrollHint")}
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
