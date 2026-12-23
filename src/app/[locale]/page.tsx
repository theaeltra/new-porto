import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/site";
import { getGitHubData } from "@/lib/github";
import { Hero } from "@/components/sections/Hero";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ReposSection } from "@/components/sections/ReposSection";
import { Experience } from "@/components/sections/Experience";
import { ThesisStepper } from "@/components/sections/ThesisStepper";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });

  return buildPageMetadata({
    locale: locale as AppLocale,
    title: t("title"),
    description: t("description"),
    path: "/",
    absoluteTitle: true,
  });
}

export default async function HomePage() {
  const data = await getGitHubData();

  return (
    <main id="main-content">
      <Hero />
      <FeaturedWork />
      <ReposSection data={data} />
      <Experience />
      <ThesisStepper />
      <Skills />
      <Contact />
    </main>
  );
}
