import { cn } from "@/lib/utils";

export function MonoIndex({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono text-xs tracking-[0.18em] text-accent-text tabular-nums",
        className,
      )}
    >
      {children}
    </span>
  );
}
