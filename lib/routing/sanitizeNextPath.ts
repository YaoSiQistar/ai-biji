const forbiddenSubstrings = ["http:", "https:", "//", "\\"];

export function sanitizeNextPath(next: string | null): string | null {
  if (!next) {
    return null;
  }

  const trimmed = next.trim();
  if (!trimmed.startsWith("/")) {
    return null;
  }

  if (trimmed === "/app" || trimmed === "/app/") {
    return "/app";
  }

  if (!trimmed.startsWith("/app/")) {
    return null;
  }

  if (trimmed.startsWith("/auth") || trimmed.startsWith("/share")) {
    return null;
  }

  for (const substring of forbiddenSubstrings) {
    if (trimmed.includes(substring)) {
      return null;
    }
  }

  return trimmed;
}
