import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-border/70 bg-card/80 px-6 py-8 shadow-sm">
        <header className="mb-6 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Secure sign in
          </p>
          <h1 className="text-2xl font-semibold text-foreground">欢迎回到 Biji</h1>
          <p className="text-sm text-muted-foreground">
            使用邮箱密码登录，或选择后续扩展的 OAuth。
          </p>
        </header>
        {children}
      </div>
    </div>
  );
}
