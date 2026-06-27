import { cn } from "@/lib/utils";

/** Small pill used for tech tags and interests. */
export function Chip({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium text-muted backdrop-blur-sm transition-colors hover:border-border-strong hover:text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
