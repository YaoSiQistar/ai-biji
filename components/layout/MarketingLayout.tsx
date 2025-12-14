import Link from "next/link";
import { ReactNode } from "react";
import { Sparkles } from "lucide-react";

const navLinks = [
  { label: "Pricing", href: "/pricing" },
  { label: "Templates", href: "/templates" },
  { label: "Changelog", href: "/changelog" },
];

interface MarketingLayoutProps {
  children: ReactNode;
}

export function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight"
          >
            <Sparkles className="h-5 w-5 text-primary" />
            Biji Knowledge
          </Link>
          <div className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Log in
            </Link>
            <Link
              href="/auth/login"
              className="rounded-full border border-border/70 px-4 py-2 text-sm font-semibold transition hover:border-primary hover:text-primary"
            >
              Start free
            </Link>
          </div>
        </div>
      </div>
      <main>{children}</main>
      <footer className="border-t border-border/60 bg-background/80 px-6 py-8 text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Biji Knowledge. All rights reserved.</span>
          <div className="flex flex-wrap gap-4">
            <Link className="hover:text-foreground" href="/pricing">
              Pricing
            </Link>
            <Link className="hover:text-foreground" href="/templates">
              Templates
            </Link>
            <Link className="hover:text-foreground" href="/changelog">
              Changelog
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
