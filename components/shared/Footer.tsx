import Link from "next/link";
import { navLinks, siteConfig } from "@/constants/site";
import { Container } from "./Container";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-border bg-surface/30">
      <Container className="flex flex-col gap-10 py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Link href="#home" className="text-lg font-bold tracking-tight">
            {siteConfig.name.split(" ")[0]}
            <span className="text-accent-cyan">.</span>
          </Link>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <SocialLinks />
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Designed &amp; Built by {siteConfig.name}.</p>
        </div>
      </Container>
    </footer>
  );
}
