"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MONO_LABEL_CLASS } from "@/lib/ui";
import { CONTAINER_CLASS } from "@/lib/ui";
import { cn } from "@/lib/utils";

interface Step {
  title: string;
  description: string;
}

interface MetaItem {
  label: string;
  value: string;
}

export function ThesisStepper() {
  const t = useTranslations("thesis");
  const steps = t.raw("steps") as Step[];
  const meta = t.raw("meta") as MetaItem[];
  const stack = t.raw("stack") as string[];
  const keywords = t.raw("keywords") as string[];
  const [active, setActive] = useState(0);
  const currentStep = steps[active];

  return (
    <section
      id="thesis"
      aria-labelledby="thesis-title"
      className={cn(CONTAINER_CLASS, "py-16 sm:py-24 lg:py-28")}
    >
      <SectionHeader
        id="thesis-title"
        index={t("index")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-5">
          <p className={MONO_LABEL_CLASS}>{t("originalLabel")}</p>
          <blockquote className="mt-3 border-l-2 border-accent pl-4">
            <p className="break-words font-serif text-xl leading-[1.35] tracking-[-0.01em] text-ink">
              {t("originalTitle")}
            </p>
          </blockquote>

          <div className="mt-7 border-t border-hairline pt-5">
            <p className={MONO_LABEL_CLASS}>{t("focusLabel")}</p>
            <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-[15px]">
              {t("focus")}
            </p>
          </div>

          {meta.length > 0 ? (
            <div className="mt-7 border-t border-hairline pt-5">
              <p className={MONO_LABEL_CLASS}>{t("metaLabel")}</p>
              <dl className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                {meta.map((item, index) => (
                  <div
                    key={item.label}
                    className={cn(
                      "min-w-0",
                      (index === 3 || index === 4) && "sm:col-span-2",
                    )}
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-1 break-words text-[13px] leading-relaxed text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className={MONO_LABEL_CLASS}>{t("stepsLabel")}</p>
            <p className="text-[13px] text-muted">{t("instruction")}</p>
          </div>

          <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-5">
            {steps.map((step, index) => {
              const isActive = index === active;
              return (
                <li key={step.title} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={isActive}
                    aria-controls="thesis-panel"
                    className={cn(
                      "relative flex h-full w-full flex-col items-start gap-2 rounded-sm border p-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                      isActive
                        ? "border-accent bg-surface-elevated"
                        : "border-hairline bg-surface hover:border-muted",
                    )}
                  >
                    <span className="font-mono text-[10px] tabular-nums text-accent-text">
                      0{index + 1}
                    </span>
                    <span className="min-w-0 break-words text-[13px] font-medium leading-snug text-ink">
                      {step.title}
                    </span>
                    {isActive ? (
                      <motion.span
                        layoutId="rag-active-step"
                        className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>

          <div
            id="thesis-panel"
            role="region"
            aria-live="polite"
            aria-label={t("stepOf", { current: active + 1, total: steps.length })}
            className="mt-5 min-h-[10.5rem] rounded-md border border-hairline bg-surface p-5 sm:p-6"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {t("stepOf", { current: active + 1, total: steps.length })}
                </p>
                <h3 className="mt-2.5 break-words font-serif text-2xl leading-tight tracking-[-0.01em] text-ink">
                  {currentStep.title}
                </h3>
                <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-muted sm:text-[15px]">
                  {currentStep.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-12">
        <div className="min-w-0 rounded-md border border-hairline bg-surface p-5 sm:p-6 lg:col-span-7">
          <p className={MONO_LABEL_CLASS}>{t("findingLabel")}</p>
          <p className="mt-3 max-w-[62ch] font-serif text-xl leading-[1.4] tracking-[-0.01em] text-ink">
            {t("finding")}
          </p>
        </div>

        <div className="min-w-0 rounded-md border border-hairline bg-surface p-5 sm:p-6 lg:col-span-5">
          <p className={MONO_LABEL_CLASS}>{t("stackLabel")}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {stack.map((item) => (
              <li
                key={item}
                className="inline-flex items-center rounded-sm border border-hairline bg-bg px-2.5 py-1.5 font-mono text-[10px] leading-none tracking-[0.03em] text-ink transition-colors duration-200 hover:border-accent"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className={cn(MONO_LABEL_CLASS, "mt-5")}>{t("keywordsLabel")}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {keywords.map((item) => (
              <li
                key={item}
                className="rounded-sm border border-hairline bg-bg px-2.5 py-1.5 text-[11px] leading-none text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
