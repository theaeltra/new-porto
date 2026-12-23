"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { profile } from "@/data/profile";
import { safeExternalUrl } from "@/lib/utils";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import {
  CONTAINER_CLASS,
  MONO_LABEL_CLASS,
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
} from "@/lib/ui";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
} from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/icons/BrandIcons";

type CopyState = "idle" | "copied" | "error";

export function Contact() {
  const t = useTranslations("contact");
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setCopyState("idle"), 2000);
  };

  const linkedinUrl = safeExternalUrl(profile.linkedinUrl);
  const whatsappUrl = `https://wa.me/${profile.phoneInternational}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={cn(CONTAINER_CLASS, "py-16 sm:py-24 lg:py-28")}
    >
      <SectionHeader
        id="contact-title"
        index={t("index")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <p className={MONO_LABEL_CLASS}>{t("emailLabel")}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 block break-words font-serif text-[clamp(1.75rem,4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-ink underline decoration-hairline decoration-1 underline-offset-8 transition-colors duration-200 hover:text-accent-text hover:decoration-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              {profile.email}
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={handleCopy} className={SECONDARY_BUTTON_CLASS}>
                {copyState === "copied" ? (
                  <Check className="size-4 text-accent-text" strokeWidth={1.5} aria-hidden="true" />
                ) : copyState === "error" ? (
                  <AlertCircle className="size-4 text-accent-text" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Copy className="size-4" strokeWidth={1.5} aria-hidden="true" />
                )}
                <span aria-live="polite">
                  {copyState === "copied"
                    ? t("copied")
                    : copyState === "error"
                      ? t("copyError")
                      : t("copyEmail")}
                </span>
              </button>

              <a href={profile.cvUrl} download className={PRIMARY_BUTTON_CLASS}>
                <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
                {t("downloadCv")}
                <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">
                  {t("cvFormat")}
                </span>
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <dl className="border-t border-hairline">
              <div className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] items-start gap-4 border-b border-hairline py-4">
                <dt className={MONO_LABEL_CLASS}>{t("phoneLabel")}</dt>
                <dd className="min-w-0">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 transition-colors duration-200 hover:text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    <WhatsAppIcon
                      className="size-4 shrink-0"
                      style={{ color: "var(--brand-whatsapp)" }}
                    />
                    {t("whatsapp")}
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                  <p className="mt-1.5 font-mono text-xs tabular-nums text-muted">
                    {profile.phoneDisplay}
                  </p>
                </dd>
              </div>

              <div className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] items-start gap-4 border-b border-hairline py-4">
                <dt className={MONO_LABEL_CLASS}>{t("github")}</dt>
                <dd className="min-w-0">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 transition-colors duration-200 hover:text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    <GitHubIcon
                      className="size-4 shrink-0"
                      style={{ color: "var(--brand-github)" }}
                    />
                    github.com/{profile.githubUsername}
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </dd>
              </div>

              {linkedinUrl ? (
                <div className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] items-start gap-4 border-b border-hairline py-4">
                  <dt className={MONO_LABEL_CLASS}>{t("linkedin")}</dt>
                  <dd className="min-w-0">
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 break-all text-sm font-medium text-ink underline-offset-4 transition-colors duration-200 hover:text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <LinkedInIcon
                        className="size-4 shrink-0"
                        style={{ color: "var(--brand-linkedin)" }}
                      />
                      {t("linkedin")}
                      <ArrowUpRight
                        className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
