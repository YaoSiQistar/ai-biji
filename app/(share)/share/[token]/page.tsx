import Link from "next/link";
import { KeyRound } from "lucide-react";

interface SharePageProps {
  params: {
    token: string;
  };
}

export default function SharePage({ params }: SharePageProps) {
  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-6 px-6 py-10 text-center">
      <div className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card/70 px-6 py-4">
        <KeyRound className="h-5 w-5 text-primary" />
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">只读分享</span>
      </div>
      <div className="space-y-4 rounded-2xl border border-border/70 bg-background/70 px-8 py-6 shadow-sm">
        <p className="text-sm text-muted-foreground">Token</p>
        <p className="text-sm font-mono text-foreground">{params.token}</p>
      </div>
      <p className="max-w-sm text-sm leading-6 text-muted-foreground">
        该页面用于只读分享预览。若文档失效，会在此展示明确提示 + CTA 返回 App。
      </p>
      <Link
        href="/"
        className="rounded-full border border-border/80 px-4 py-2 text-sm font-semibold text-foreground transition hover:border-foreground"
      >
        返回 landing
      </Link>
    </div>
  );
}
