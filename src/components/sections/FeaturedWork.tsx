import type { ComponentType, CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Cloud, Smartphone, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { featuredProjects } from "@/data/featured-projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MonoIndex } from "@/components/ui/MonoIndex";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import { CARD_CLASS, CONTAINER_CLASS } from "@/lib/ui";
import { cn } from "@/lib/utils";

type IconComponent = ComponentType<{
  className?: string;
  strokeWidth?: number;
  style?: CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
}>;

const PROJECT_ICONS: Record<string, { Icon: IconComponent; color: string }> = {
  "saku-sultan": { Icon: Smartphone, color: "var(--brand-android)" },
  "surat-cloud": { Icon: Cloud, color: "var(--brand-cisco)" },
  "orchestrated-rag": { Icon: Sparkles, color: "var(--brand-linkedin)" },
};

export async function FeaturedWork() {
  const t = await getTranslations("featured");

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className={cn(CONTAINER_CLASS, "py-16 sm:py-24 lg:py-28")}
    >
      <SectionHeader
        id="work-title"
        index={t("index")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {featuredProjects.map((project, index) => {
          const tags = t.raw(`items.${project.slug}.tags`) as string[];
          const projectIcon = PROJECT_ICONS[project.slug];
          return (
            <Reveal key={project.slug} delay={index * 0.06} className="h-full">
              <Link
                href={`/projects/${project.slug}`}
                className={cn(
                  CARD_CLASS,
                  "group flex h-full flex-col p-6 hover:border-accent hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {projectIcon ? (
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-sm border border-hairline bg-bg transition-colors duration-200 group-hover:border-accent">
                        <projectIcon.Icon
                          className="size-4"
                          style={{ color: projectIcon.color }}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </span>
                    ) : null}
                    <MonoIndex>{project.index}</MonoIndex>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-muted">
                    {t(`items.${project.slug}.period`)}
                  </span>
                </div>

                <h3 className="mt-5 break-words font-serif text-[1.65rem] leading-[1.12] tracking-[-0.02em] text-ink">
                  {t(`items.${project.slug}.title`)}
                </h3>
                <p className="mt-2 text-[13px] leading-snug text-muted">
                  {t(`items.${project.slug}.organization`)}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {t(`items.${project.slug}.summary`)}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {tags.slice(0, 3).map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between gap-3 border-t border-hairline pt-5 text-sm text-ink">
                    <span className="text-[13px] font-medium">{t("viewCase")}</span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-accent-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
