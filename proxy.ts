import { NextRequest, NextResponse } from "next/server";
import { createSupabaseMiddlewareClient } from "@/lib/supabase/middleware";
import { resolveSafeRedirect } from "@/lib/routing/safeRedirect";
import { sanitizeNextPath } from "@/lib/routing/sanitizeNextPath";

export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const pathWithSearch = `${pathname}${search}`;

  const response = NextResponse.next();
  const supabase = createSupabaseMiddlewareClient({ req, res: response });
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const isAuthenticated = Boolean(session);

  if (!isAuthenticated && pathname.startsWith("/app")) {
    const redirectUrl = req.nextUrl.clone();
    redirectUrl.pathname = "/auth/login";
    const safeTarget = sanitizeNextPath(pathWithSearch);
    if (safeTarget) {
      redirectUrl.searchParams.set("next", safeTarget);
    }
    return NextResponse.redirect(redirectUrl);
  }

  if (isAuthenticated && pathname === "/auth/login") {
    return NextResponse.redirect(
      new URL(resolveSafeRedirect(req.nextUrl.searchParams.get("next")), req.url)
    );
  }

  return response;
}

export const config = {
  matcher: ["/app/:path*", "/auth/login", "/auth/callback"],
};
