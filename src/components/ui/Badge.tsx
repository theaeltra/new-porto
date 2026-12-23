import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] leading-none tracking-[0.06em] text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
