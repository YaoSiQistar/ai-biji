import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  tabs?: ReactNode;
}

export function PageHeader({ title, subtitle, actions, tabs }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-3">
      <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            {subtitle ?? "Workspace"}
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">{title}</h1>
        </div>
        {actions && (
          <div className="flex flex-wrap gap-2 text-sm font-semibold text-foreground">
            {actions}
          </div>
        )}
      </div>
      {tabs && <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">{tabs}</div>}
    </div>
  );
}
