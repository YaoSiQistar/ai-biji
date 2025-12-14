import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { env } from "@/lib/env";

const COOKIE_OPTIONS = {
  name: "sb",
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

const createCookieReader = (req: NextRequest) => {
  return () =>
    req.cookies.getAll().map((cookie) => ({
      name: cookie.name,
      value: cookie.value,
    }));
};

const createCookieWriter = (res: NextResponse) => {
  return (cookies: { name: string; value: string; options: Record<string, unknown> }[]) => {
    cookies.forEach((cookie) => {
      res.cookies.set(cookie.name, cookie.value ?? "", {
        path: (cookie.options?.["path"] as string) ?? COOKIE_OPTIONS.path,
        maxAge: cookie.options?.["maxAge"] as number | undefined,
        secure:
          (cookie.options?.["secure"] as boolean | undefined) ??
          COOKIE_OPTIONS.secure,
        httpOnly: cookie.options?.["httpOnly"] as boolean | undefined,
        sameSite: (cookie.options?.["sameSite"] as "lax" | "strict" | "none") ?? COOKIE_OPTIONS.sameSite,
        expires: cookie.options?.["expires"] as Date | undefined,
      });
    });
  };
};

export function createSupabaseServerClient(req: NextRequest, res: NextResponse) {
  return createServerClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll: createCookieReader(req),
      setAll: createCookieWriter(res),
    },
    cookieOptions: COOKIE_OPTIONS,
  });
}
