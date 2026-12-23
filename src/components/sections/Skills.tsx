import type { ComponentType, CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import {
  Blocks,
  ClipboardList,
  Cloud,
  Database,
  FileSpreadsheet,
  Gauge,
  Layers,
  LifeBuoy,
  Network,
  PenTool,
  Router,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Wifi,
} from "lucide-react";
import {
  AndroidIcon,
  AppleIcon,
  FigmaIcon,
  GitHubIcon,
  GoogleDriveIcon,
  NodeJsIcon,
  TypeScriptIcon,
} from "@/components/icons/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MonoIndex } from "@/components/ui/MonoIndex";
import { Reveal } from "@/components/motion/Reveal";
import { CARD_CLASS, CONTAINER_CLASS, MONO_LABEL_CLASS } from "@/lib/ui";
import { cn } from "@/lib/utils";

type IconComponent = ComponentType<{
  className?: string;
  strokeWidth?: number;
  style?: CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
}>;

interface IconSpec {
  Icon: IconComponent;
  color?: string;
}

// Urutan ikon mengikuti urutan item di `messages/*.json` pada namespace `skills`.
const TECHNICAL_ICONS: IconSpec[] = [
  { Icon: Smartphone },
  { Icon: Wifi },
  { Icon: LifeBuoy },
  { Icon: Blocks },
  { Icon: Database },
  { Icon: Cloud },
  { Icon: ClipboardList },
  { Icon: Gauge },
  { Icon: Layers },
];

const TOOL_ICONS: IconSpec[] = [
  { Icon: FileSpreadsheet, color: "var(--brand-microsoft)" },
  { Icon: Terminal, color: "var(--brand-linux)" },
  { Icon: FigmaIcon },
  { Icon: PenTool, color: "var(--brand-corel)" },
];

const STACK_ICONS: IconSpec[] = [
  { Icon: TypeScriptIcon },
  { Icon: NodeJsIcon, color: "var(--brand-node)" },
  { Icon: GitHubIcon, color: "var(--brand-github)" },
  { Icon: AndroidIcon, color: "var(--brand-android)" },
  { Icon: AppleIcon, color: "var(--brand-apple)" },
  { Icon: GoogleDriveIcon },
  { Icon: Terminal, color: "var(--brand-linux)" },
  { Icon: FigmaIcon },
  { Icon: Network, color: "var(--brand-cisco)" },
  { Icon: Router, color: "var(--brand-mikrotik)" },
  { Icon: Server, color: "var(--brand-redhat)" },
];

const CERTIFICATION_ICONS: IconSpec[] = [
  { Icon: Network, color: "var(--brand-cisco)" },
  { Icon: Router, color: "var(--brand-mikrotik)" },
  { Icon: Server, color: "var(--brand-redhat)" },
  { Icon: Terminal, color: "var(--brand-linux)" },
  { Icon: ShieldCheck },
];

function Glyph({ spec, className }: { spec: IconSpec; className?: string }) {
  const { Icon, color } = spec;
  return (
    <Icon
      className={cn(className, !color && "text-accent-text")}
      style={color ? { color } : undefined}
      strokeWidth={1.6}
      aria-hidden="true"
    />
  );
}

function SkillGrid({
  items,
  icons,
  className,
}: {
  items: string[];
  icons?: IconSpec[];
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item, index) => {
        const spec = icons?.[index];
        return (
          <li
            key={item}
            className="flex items-start gap-2.5 rounded-sm border border-hairline bg-bg px-3 py-2.5 text-[13px] leading-snug text-ink transition-colors duration-200 hover:border-accent"
          >
            {spec ? (
              <Glyph spec={spec} className="mt-0.5 size-4 shrink-0" />
            ) : (
              <span
                aria-hidden="true"
                className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-accent"
              />
            )}
            <span className="min-w-0 break-words">{item}</span>
          </li>
        );
      })}
    </ul>
  );
}

export async function Skills() {
  const t = await getTranslations("skills");
  const technical = t.raw("technicalItems") as string[];
  const tools = t.raw("toolsItems") as string[];
  const stack = t.raw("stackItems") as string[];
  const soft = t.raw("softItems") as string[];
  const certifications = t.raw("certifications") as string[];

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className={cn(CONTAINER_CLASS, "py-16 sm:py-24 lg:py-28")}
    >
      <SectionHeader
        id="skills-title"
        index={t("index")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <Reveal delay={0.04}>
        <div className={cn(CARD_CLASS, "mt-8 p-5 hover:border-hairline sm:p-6")}>
          <h3 className={MONO_LABEL_CLASS}>{t("stackTitle")}</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {stack.map((item, index) => {
              const spec = STACK_ICONS[index];
              return (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-sm border border-hairline bg-bg px-3 py-2.5 font-mono text-[11px] leading-snug tracking-[0.02em] text-ink transition-colors duration-200 hover:border-accent"
                >
                  {spec ? <Glyph spec={spec} className="size-4 shrink-0" /> : null}
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>

      <div className="mt-10 space-y-10">
        <Reveal>
          <div>
            <h3 className={MONO_LABEL_CLASS}>{t("technical")}</h3>
            <SkillGrid
              items={technical}
              icons={TECHNICAL_ICONS}
              className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-3"
            />
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="min-w-0 space-y-9 lg:col-span-7">
            <div>
              <h3 className={MONO_LABEL_CLASS}>{t("tools")}</h3>
              <SkillGrid
                items={tools}
                icons={TOOL_ICONS}
                className="mt-4 grid grid-cols-2 gap-2"
              />
            </div>
            <div>
              <h3 className={MONO_LABEL_CLASS}>{t("soft")}</h3>
              <SkillGrid
                items={soft}
                className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
            <div className={cn(CARD_CLASS, "p-5 hover:border-hairline sm:p-6")}>
              <h3 className={MONO_LABEL_CLASS}>{t("certificationsTitle")}</h3>
              <ol className="mt-4">
                {certifications.map((certification, index) => {
                  const spec = CERTIFICATION_ICONS[index];
                  return (
                    <li
                      key={certification}
                      className="flex items-start gap-4 border-t border-hairline py-4 first:border-t-0 first:pt-0 last:pb-0"
                    >
                      <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-sm border border-hairline bg-bg">
                        {spec ? (
                          <Glyph spec={spec} className="size-4" />
                        ) : null}
                      </span>
                      <div className="min-w-0">
                        <MonoIndex className="text-[10px]">0{index + 1}</MonoIndex>
                        <span className="mt-1 block break-words text-sm font-medium leading-snug text-ink">
                          {certification}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
