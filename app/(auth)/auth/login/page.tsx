"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { sanitizeNextPath } from "@/lib/routing/sanitizeNextPath";

const formSchema = z.object({
  email: z.string().email({ message: "请输入有效邮箱" }),
});

type LoginFormValues = z.infer<typeof formSchema>;

export default function LoginPage() {
  const searchParams = useSearchParams();
  const nextParam = sanitizeNextPath(searchParams?.get("next"));
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [formMessage, setFormMessage] = useState<string | null>(null);
  const supabase = createBrowserSupabaseClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  });

  const buildRedirectUrl = () => {
    try {
      const base = new URL("/auth/callback", process.env.NEXT_PUBLIC_APP_URL);
      if (nextParam) {
        base.searchParams.set("next", nextParam);
      }
      return base.toString();
    } catch {
      return `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`;
    }
  };

  const onSubmit = async (values: LoginFormValues) => {
    setStatus("loading");
    setFormMessage(null);
    const callbackUrl = buildRedirectUrl();
    const { error } = await supabase.auth.signInWithOtp({
      email: values.email,
      options: {
        emailRedirectTo: callbackUrl,
      },
    });

    if (error) {
      setStatus("idle");
      setFormMessage(error.message ?? "发送登录链接失败");
      toast.error(error.message ?? "发送登录链接失败");
      return;
    }

    setStatus("success");
    setFormMessage("请查收邮箱中的登录链接，几秒内会收到。");
    toast.success("请查收邮箱中的登录链接");
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} aria-label="Magic link form">
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          邮箱
        </label>
        <Input
          type="email"
          placeholder="you@company.com"
          {...register("email")}
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p className="text-xs text-destructive">{errors.email.message}</p>
        )}
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Linear 风格体验</span>
        <Link href="/" className="underline-offset-4 hover:underline">
          了解更多
        </Link>
      </div>
      <Button type="submit" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? "发送中…" : "发送登录链接"}
      </Button>
      {formMessage && (
        <p
          className={`text-xs ${
            status === "success" ? "text-muted-foreground" : "text-destructive"
          }`}
        >
          {formMessage}
        </p>
      )}
    </form>
  );
}
