const required = (key: string, value: string | undefined) => {
  if (!value?.length) {
    throw new Error(`[env] ${key} is required to run the app`);
  }
  return value;
};

export const env = {
  get NEXT_PUBLIC_SUPABASE_URL() {
    return required("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL);
  },
  get NEXT_PUBLIC_SUPABASE_ANON_KEY() {
    return required("NEXT_PUBLIC_SUPABASE_ANON_KEY", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  },
  get NEXT_PUBLIC_APP_URL() {
    return required("NEXT_PUBLIC_APP_URL", process.env.NEXT_PUBLIC_APP_URL);
  },
  get SUPABASE_SERVICE_ROLE_KEY() {
    return process.env.SUPABASE_SERVICE_ROLE_KEY;
  },
  get DIRECT_URL() {
    return process.env.DIRECT_URL;
  },
  get DATABASE_URL() {
    return required("DATABASE_URL", process.env.DATABASE_URL);
  },
};

export function getDatabaseUrl() {
  return env.DATABASE_URL;
}
