import { HairlineRule } from "@/components/motion/HairlineRule";
import { Reveal } from "@/components/motion/Reveal";
import { MonoIndex } from "@/components/ui/MonoIndex";

interface SectionHeaderProps {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ id, index, title, subtitle }: SectionHeaderProps) {
  return (
    <div>
      <HairlineRule />
      <Reveal>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
          <MonoIndex className="shrink-0">{index}</MonoIndex>
          <div className="min-w-0">
            <h2
              id={id}
              className="font-serif text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-ink"
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-muted sm:text-base">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
