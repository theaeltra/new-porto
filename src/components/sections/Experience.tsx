"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { type AppLocale } from "@/i18n/routing";
import { toIntlLocale } from "@/lib/locale";
import { education, experienceMeta, productLinks } from "@/data/profile";
import { formatGpa, safeExternalUrl } from "@/lib/utils";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AndroidIcon, AppleIcon } from "@/components/icons/BrandIcons";
import { CONTAINER_CLASS, MONO_LABEL_CLASS } from "@/lib/ui";
import { cn } from "@/lib/utils";

type WorkId = "ideKreatif" | "kpu";

const WORK_IDS: WorkId[] = ["ideKreatif", "kpu"];

export function Experience() {
  const t = useTranslations("experience");
  const locale = useLocale() as AppLocale;
  const intlLocale = toIntlLocale(locale);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 40%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.4,
  });

  const gpa = formatGpa(education.gpa, intlLocale);
  const gpaMax = formatGpa(education.gpaMax, intlLocale);
  const sakuSultanIos = safeExternalUrl(productLinks.sakuSultanIos);
  const sakuSultanAndroid = safeExternalUrl(productLinks.sakuSultanAndroid);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className={cn(CONTAINER_CLASS, "py-16 sm:py-24 lg:py-28")}
    >
      <SectionHeader
        id="experience-title"
        index={t("index")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <div ref={containerRef} className="relative mt-10">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 top-0 w-px bg-hairline md:left-1/4"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent md:left-1/4"
        />

        <div className="relative space-y-12">
          <div>
            <h3 className={cn(MONO_LABEL_CLASS, "mb-4 pl-5 md:pl-[calc(25%+2rem)]")}>
              {t("workTitle")}
            </h3>
            <ol>
              {WORK_IDS.map((id) => {
                const bullets = t.raw(`items.${id}.bullets`) as string[];
                const period = experienceMeta[id].period;
                return (
                  <li
                    key={id}
                    className="grid gap-2 border-t border-hairline py-7 pl-5 md:grid-cols-12 md:gap-6 md:pl-0"
                  >
                    <div className="md:col-span-3">
                      <span className="font-mono text-xs tabular-nums text-muted">
                        {period ?? "—"}
                      </span>
                    </div>
                    <div className="min-w-0 md:col-span-9 md:pl-8">
                      <h4 className="break-words font-serif text-[1.65rem] leading-[1.15] tracking-[-0.01em] text-ink">
                        {t(`items.${id}.role`)}
                      </h4>
                      <p className="mt-1.5 text-sm text-muted">
                        {t(`items.${id}.org`)}
                      </p>
                      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                        {bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-[0.6em] h-px w-3 shrink-0 bg-accent"
                            />
                            <span className="min-w-0 break-words">{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {id === "ideKreatif" && (sakuSultanIos || sakuSultanAndroid) ? (
                        <div className="mt-5 border-t border-hairline pt-4">
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                            {t("productLabel")}
                          </p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-2">
                            {sakuSultanIos ? (
                              <a
                                href={sakuSultanIos}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t("openProduct", {
                                  store: t("items.ideKreatif.links.ios"),
                                })}
                                className="group inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:border-accent hover:bg-surface-elevated hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                              >
                                <AppleIcon
                                  className="size-4 shrink-0"
                                  style={{ color: "var(--brand-apple)" }}
                                />
                                <span>{t("items.ideKreatif.links.ios")}</span>
                                <ArrowUpRight
                                  className="size-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </a>
                            ) : null}
                            {sakuSultanAndroid ? (
                              <a
                                href={sakuSultanAndroid}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t("openProduct", {
                                  store: t("items.ideKreatif.links.android"),
                                })}
                                className="group inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:border-accent hover:bg-surface-elevated hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                              >
                                <AndroidIcon
                                  className="size-4 shrink-0"
                                  style={{ color: "var(--brand-android)" }}
                                />
                                <span>{t("items.ideKreatif.links.android")}</span>
                                <ArrowUpRight
                                  className="size-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </a>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div>
            <h3 className={cn(MONO_LABEL_CLASS, "mb-4 pl-5 md:pl-[calc(25%+2rem)]")}>
              {t("academicTitle")}
            </h3>
            <ol>
              <li className="grid gap-2 border-t border-hairline py-7 pl-5 md:grid-cols-12 md:gap-6 md:pl-0">
                <div className="md:col-span-3">
                  <span className="font-mono text-xs text-muted">—</span>
                </div>
                <div className="min-w-0 md:col-span-9 md:pl-8">
                  <h4 className="break-words font-serif text-[1.65rem] leading-[1.15] tracking-[-0.01em] text-ink">
                    {t("items.labAssistant.role")}
                  </h4>
                  <p className="mt-1.5 text-sm text-muted">
                    {t("items.labAssistant.org")}
                  </p>
                  <p className="mt-1 text-[13px] text-muted">
                    {t("items.labAssistant.context")}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                    {(t.raw("items.labAssistant.bullets") as string[]).map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.6em] h-px w-3 shrink-0 bg-accent"
                        />
                        <span className="min-w-0 break-words">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ol>
          </div>

          <div>
            <h3 className={cn(MONO_LABEL_CLASS, "mb-4 pl-5 md:pl-[calc(25%+2rem)]")}>
              {t("educationTitle")}
            </h3>
            <ol>
              <li className="grid gap-2 border-t border-hairline py-7 pl-5 md:grid-cols-12 md:gap-6 md:pl-0">
                <div className="md:col-span-3">
                  <span className="font-mono text-xs tabular-nums text-muted">
                    {experienceMeta.education.period}
                  </span>
                </div>
                <div className="min-w-0 md:col-span-9 md:pl-8">
                  <h4 className="break-words font-serif text-[1.65rem] leading-[1.15] tracking-[-0.01em] text-ink">
                    {t("items.education.degree")}
                  </h4>
                  <p className="mt-1.5 text-sm text-muted">
                    {t("items.education.org")}
                  </p>
                  <p className="mt-4 inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 border border-hairline bg-surface px-3 py-2 font-mono text-xs text-muted">
                    <span className="uppercase tracking-[0.12em]">{t("gpaLabel")}</span>
                    <span className="text-sm tabular-nums text-ink">
                      {gpa} / {gpaMax}
                    </span>
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
