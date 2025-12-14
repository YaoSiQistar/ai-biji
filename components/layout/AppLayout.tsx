import Link from "next/link";
import { FileText, Folder, Star } from "lucide-react";

interface AppLayoutProps {
  children: React.ReactNode;
}

const menu = [
  { label: "Recent", icon: FileText },
  { label: "Favorites", icon: Star },
  { label: "Libraries", icon: Folder },
];

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="hidden w-72 flex-col border-r border-border/60 bg-card/80 px-4 py-6 text-sm text-muted-foreground md:flex">
        <div className="mb-6 flex items-center justify-between px-1">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Workspace
          </span>
          <Link
            href="/app/personal/home"
            className="text-xs font-semibold text-primary transition hover:text-primary/80"
          >
            最新
          </Link>
        </div>
        <div className="space-y-4">
          {menu.map((item) => (
            <button
              key={item.label}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-foreground transition hover:bg-accent/20 hover:text-foreground"
              type="button"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-auto space-y-2 text-xs">
          <p className="font-semibold text-muted-foreground">Home mode</p>
          <p>Sidebar will switch per IA in next modules.</p>
        </div>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border/60 bg-background/60 px-6 py-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span>App Header</span>
          <button
            type="button"
            className="rounded-full border border-border/70 px-3 py-1 text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground transition hover:border-foreground hover:text-foreground"
            aria-label="Command palette placeholder"
          >
            ⌘K command
          </button>
        </header>
        <main className="flex-1 overflow-y-auto px-6 py-6">{children}</main>
      </div>
    </div>
  );
}
