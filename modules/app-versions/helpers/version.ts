export const APP_VERSION_PATTERN =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

export type AppVersionBump = "major" | "minor" | "patch";

export const APP_VERSION_BUMP_OPTIONS: {
  value: AppVersionBump;
  label: string;
}[] = [
  { value: "major", label: "Major" },
  { value: "minor", label: "Minor" },
  { value: "patch", label: "Patch" },
];

export function parseAppVersion(
  version: string | null | undefined,
): [number, number, number] | null {
  const trimmed = version?.trim() ?? "";

  if (!APP_VERSION_PATTERN.test(trimmed)) return null;

  const [major, minor, patch] = trimmed.split(".").map(Number);

  return [major, minor, patch];
}

export function bumpAppVersion(
  version: string | null | undefined,
  bump: AppVersionBump,
): string {
  const parsed = parseAppVersion(version);

  if (!parsed) return "1.0.0";

  const [major, minor, patch] = parsed;

  if (bump === "major") return `${major + 1}.0.0`;
  if (bump === "minor") return `${major}.${minor + 1}.0`;

  return `${major}.${minor}.${patch + 1}`;
}

export function sanitizeAppVersionInput(value: string): string {
  const cleaned = value
    .replace(/[^\d.]/g, "")
    .replace(/^\.+/, "")
    .replace(/\.{2,}/g, ".");

  return cleaned.split(".").slice(0, 3).join(".");
}
