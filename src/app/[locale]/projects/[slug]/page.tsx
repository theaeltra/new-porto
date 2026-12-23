import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import {
  FEATURED_PROJECT_SLUGS,
  featuredProjects,
  isFeaturedProjectSlug,
} from "@/data/featured-projects";
import { buildPageMetadata } from "@/lib/site";
import { MonoIndex } from "@/components/ui/MonoIndex";
import { Badge } from "@/components/ui/Badge";
import {
  CARD_CLASS,
  CONTAINER_CLASS,
  MONO_LABEL_CLASS,
} from "@/lib/ui";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return FEATURED_PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isFeaturedProjectSlug(slug)) {
    return {};
  }
  const tFeatured = await getTranslations({ locale, namespace: "featured" });

  return buildPageMetadata({
    locale: locale as AppLocale,
    title: tFeatured(`items.${slug}.title`),
    description: tFeatured(`items.${slug}.summary`),
    path: `/projects/${slug}`,
    type: "article",
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isFeaturedProjectSlug(slug)) {
    notFound();
  }

  const tPage = await getTranslations({ locale, namespace: "projectPage" });
  const tFeatured = await getTranslations({ locale, namespace: "featured" });

  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const title = tFeatured(`items.${slug}.title`);
  const organization = tFeatured(`items.${slug}.organization`);
  const role = tFeatured(`items.${slug}.role`);
  const period = tFeatured(`items.${slug}.period`);
  const summary = tFeatured(`items.${slug}.summary`);
  const context = tFeatured(`items.${slug}.context`);
  const approach = tFeatured.raw(`items.${slug}.approach`) as string[];
  const components = tFeatured.raw(`items.${slug}.components`) as string[];
  const tags = tFeatured.raw(`items.${slug}.tags`) as string[];
  const otherProjects = featuredProjects.filter((item) => item.slug !== slug);

  return (
    <main id="main-content">
      <article className={cn(CONTAINER_CLASS, "py-12 sm:py-16 lg:py-20")}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            {tPage("back")}
          </Link>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {tPage("caseLabel")} {project.index}
          </p>
        </div>

        <header className="mt-8 border-b border-hairline pb-8">
          <MonoIndex>{project.index}</MonoIndex>
          <h1 className="mt-4 break-words font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] tracking-[-0.03em] text-ink">
            {title}
          </h1>
          <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-muted sm:text-lg">
            {summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 space-y-10 lg:col-span-7">
            <section>
              <h2 className="font-serif text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-[1.75rem]">
                {tPage("overview")}
              </h2>
              <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-muted sm:text-base">
                {context}
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-[1.75rem]">
                {tPage("approach")}
              </h2>
              <ol className="mt-4">
                {approach.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-4 border-t border-hairline py-4 last:border-b"
                  >
                    <MonoIndex className="mt-0.5 shrink-0 text-[11px]">
                      0{index + 1}
                    </MonoIndex>
                    <span className="min-w-0 break-words text-sm leading-relaxed text-muted sm:text-[15px]">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="min-w-0 lg:col-span-5">
            <div className={cn(CARD_CLASS, "p-5 hover:border-hairline sm:p-6")}>
              <dl className="space-y-4">
                <div>
                  <dt className={MONO_LABEL_CLASS}>{tPage("role")}</dt>
                  <dd className="mt-1 text-sm text-ink">{role}</dd>
                </div>
                <div>
                  <dt className={MONO_LABEL_CLASS}>{tPage("organization")}</dt>
                  <dd className="mt-1 break-words text-sm text-ink">{organization}</dd>
                </div>
                <div>
                  <dt className={MONO_LABEL_CLASS}>{tPage("period")}</dt>
                  <dd className="mt-1 font-mono text-xs tabular-nums text-ink">{period}</dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-hairline pt-5">
                <h2 className={MONO_LABEL_CLASS}>{tPage("components")}</h2>
                <ul className="mt-3 space-y-2.5">
                  {components.map((component) => (
                    <li key={component} className="flex gap-2.5 text-sm leading-snug text-ink">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] h-px w-2.5 shrink-0 bg-accent"
                      />
                      <span className="min-w-0 break-words">{component}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-16 border-t border-hairline pt-8">
          <h2 className={MONO_LABEL_CLASS}>{tPage("otherProjects")}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className={cn(
                  CARD_CLASS,
                  "group flex items-center justify-between gap-4 p-4 hover:border-accent hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                )}
              >
                <span className="min-w-0">
                  <MonoIndex className="text-[11px]">{other.index}</MonoIndex>
                  <span className="mt-1 block break-words font-serif text-xl leading-tight tracking-[-0.01em] text-ink">
                    {tFeatured(`items.${other.slug}.title`)}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-accent-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
