import { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface StateLayoutProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actions?: ReactNode;
}

export function StateLayout({ icon: Icon, title, description, actions }: StateLayoutProps) {
  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl border border-border/70 bg-card/70 px-6 py-8 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      {actions && <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm">{actions}</div>}
    </div>
  );
}
