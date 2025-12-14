"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AppIndexPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/app/personal/home");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-sm text-muted-foreground">正在准备工作区，稍等…</p>
    </div>
  );
}
