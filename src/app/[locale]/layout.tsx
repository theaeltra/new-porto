import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { routing } from "@/i18n/routing";
import { OG_LOCALE, toHtmlLang } from "@/lib/locale";
import { SITE_URL } from "@/lib/site";
import { buildPersonJsonLd } from "@/lib/schema";
import { profile } from "@/data/profile";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { LenisProvider } from "@/components/motion/LenisProvider";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-ui",
  display: "swap",
});

const CJK_FONT_HREFS: Partial<Record<string, string>> = {
  zh: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&display=swap",
  ja: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500&display=swap",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: t("titleTemplate"),
    },
    description: t("description"),
    applicationName: profile.name,
    authors: [{ name: profile.name, url: profile.githubUrl }],
    creator: profile.name,
    openGraph: {
      type: "website",
      siteName: profile.name,
      title: t("title"),
      description: t("description"),
      locale: OG_LOCALE[locale],
    },
    twitter: {
      card: "summary",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const tA11y = await getTranslations({ locale, namespace: "a11y" });
  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const htmlLang = toHtmlLang(locale);
  const cjkFontHref = CJK_FONT_HREFS[locale];
  const jsonLd = buildPersonJsonLd(locale, tMeta("jobTitle"));

  return (
    <html
      lang={htmlLang}
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="text/javascript; charset=utf-8"
          dangerouslySetInnerHTML={{
            __html: `(()=>{try{const t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});const d=t==="dark";document.documentElement.classList.toggle("dark",d);document.documentElement.style.colorScheme=d?"dark":"light"}catch(e){}})()`,
          }}
        />
        {cjkFontHref ? (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link rel="stylesheet" href={cjkFontHref} />
          </>
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen bg-bg font-sans text-ink antialiased">
        <ThemeProvider>
          <NextIntlClientProvider>
            <MotionProvider>
              <LenisProvider>
                <a href="#main-content" className="skip-link">
                  {tA11y("skipToContent")}
                </a>
                <div className="flex min-h-screen flex-col">
                  <Navbar />
                  <div className="flex-1">{children}</div>
                  <Footer />
                </div>
              </LenisProvider>
            </MotionProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
