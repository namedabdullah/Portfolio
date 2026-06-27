import { cn } from "@/lib/utils";

/**
 * Subtle glassmorphism surface: translucent fill, soft border, blur, soft shadow.
 */
export function GlassCard({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface/60 shadow-soft backdrop-blur-xl",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
