import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { sanitizeNextPath } from "@/lib/routing/sanitizeNextPath";

const redirectToLoginWithError = (message: string, req: NextRequest) => {
  const loginUrl = new URL("/auth/login", req.url);
  loginUrl.searchParams.set("error", message);
  return NextResponse.redirect(loginUrl);
};

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const redirectTarget = sanitizeNextPath(searchParams.get("next")) ?? "/app";
  const response = NextResponse.redirect(new URL(redirectTarget, req.url));
  const supabase = createSupabaseServerClient(req, response);

  if (searchParams.has("error")) {
    return redirectToLoginWithError(searchParams.get("error") ?? "登录失败", req);
  }

  if (searchParams.has("code")) {
    const { error } = await supabase.auth.exchangeCodeForSession(
      searchParams.get("code") ?? ""
    );

    if (error) {
      return redirectToLoginWithError(error.message, req);
    }

    return response;
  }

  const accessToken = searchParams.get("access_token");
  const refreshToken = searchParams.get("refresh_token");

  if (accessToken && refreshToken) {
    const { error } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });

    if (error) {
      return redirectToLoginWithError(error.message, req);
    }

    return response;
  }

  return redirectToLoginWithError("缺少登录凭证", req);
}
