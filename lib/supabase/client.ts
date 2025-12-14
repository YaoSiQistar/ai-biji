"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;

const ensureClientEnv = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error("Supabase client requires NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }

  return { url, key };
};

export function createBrowserSupabaseClient() {
  if (!browserClient) {
    const { url, key } = ensureClientEnv();
    browserClient = createBrowserClient(url, key, {
      cookieOptions: {
        name: "sb",
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      },
      isSingleton: true,
    });
  }

  return browserClient;
}
