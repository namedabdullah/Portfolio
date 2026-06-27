import { socialLinks } from "@/constants/socials";
import { cn } from "@/lib/utils";

/** Row of social icon links (GitHub, LinkedIn, Email). */
export function SocialLinks({
  className,
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
}) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={label}
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/50 text-muted backdrop-blur-xl transition-colors hover:border-border-strong hover:text-foreground"
          >
            <Icon
              className={cn(
                "h-[18px] w-[18px] transition-transform group-hover:scale-110",
                iconClassName,
              )}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
