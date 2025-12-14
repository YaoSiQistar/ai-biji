import { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { env } from "@/lib/env";
import type { User } from "@supabase/supabase-js";
import { ErrorCode } from "@/lib/api/errors";

const COOKIE_OPTIONS = {
  name: "sb",
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

class AuthRequiredError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: ErrorCode,
    message: string
  ) {
    super(message);
    this.name = "AuthRequiredError";
  }
}

const createCookieReader =
  (req: NextRequest) =>
  () =>
    req.cookies.getAll().map((cookie) => ({
      name: cookie.name,
      value: cookie.value,
    }));

export async function getUserOrNull(req: NextRequest): Promise<User | null> {
  const supabase = createServerClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll: createCookieReader(req),
    },
    cookieOptions: COOKIE_OPTIONS,
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}

export async function requireUser(req: NextRequest): Promise<User> {
  const user = await getUserOrNull(req);
  if (!user) {
    throw new AuthRequiredError(401, ErrorCode.UNAUTHENTICATED, "请先登录");
  }
  return user;
}

export { AuthRequiredError };
