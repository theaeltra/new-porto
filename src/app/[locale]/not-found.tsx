import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MonoIndex } from "@/components/ui/MonoIndex";
import { SECONDARY_BUTTON_CLASS } from "@/lib/ui";

export default async function LocaleNotFound() {
  const t = await getTranslations("notFound");

  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl px-5 py-24 sm:px-8 sm:py-32">
      <MonoIndex>{t("eyebrow")}</MonoIndex>
      <h1 className="mt-4 font-serif text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] tracking-[-0.02em] text-ink">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-muted">
        {t("description")}
      </p>
      <div className="mt-8">
        <Link href="/" className={SECONDARY_BUTTON_CLASS}>
          {t("home")}
        </Link>
      </div>
    </main>
  );
}
