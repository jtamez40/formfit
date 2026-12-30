import { execFileSync } from "node:child_process";

/**
 * Return the last git commit date for the given paths.
 * Falls back to a known content date instead of the current build time.
 */
export function lastModifiedFor(paths: string[], fallbackIsoDate: string): Date {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (iso) {
      const parsed = new Date(iso);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed;
      }
    }
  } catch {
    // Git may be unavailable in some build environments.
  }

  return new Date(`${fallbackIsoDate}T00:00:00.000Z`);
}
