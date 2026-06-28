import { cn } from "@/lib/utils";

/**
 * Wraps content in a subtle gradient hairline border.
 * Uses a padded gradient layer with an inner surface — works on any background.
 */
export function GradientBorder({
  className,
  innerClassName,
  children,
}: {
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-gradient-to-br from-accent/40 via-foreground/10 to-accent-cyan/30 p-px",
        className,
      )}
    >
      <div className={cn("rounded-2xl bg-surface", innerClassName)}>
        {children}
      </div>
    </div>
  );
}
