import { sanitizeNextPath } from "./sanitizeNextPath";

export function resolveSafeRedirect(value?: string | null, fallback = "/app") {
  return sanitizeNextPath(value) ?? fallback;
}
