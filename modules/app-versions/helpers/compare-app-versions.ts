const VERSION_PATTERN = /^\d+\.\d+\.\d+$/;

export function isStrictAppVersion(value: string) {
  return VERSION_PATTERN.test(value.trim());
}

export function parseAppVersion(value: string) {
  const trimmed = value.trim();

  if (!isStrictAppVersion(trimmed)) return null;

  const [major, minor, patch] = trimmed.split(".").map(Number);

  return { major, minor, patch };
}

export function compareAppVersions(left: string, right: string) {
  const parsedLeft = parseAppVersion(left);
  const parsedRight = parseAppVersion(right);

  if (!parsedLeft || !parsedRight) return null;

  if (parsedLeft.major !== parsedRight.major) {
    return parsedLeft.major - parsedRight.major;
  }

  if (parsedLeft.minor !== parsedRight.minor) {
    return parsedLeft.minor - parsedRight.minor;
  }

  return parsedLeft.patch - parsedRight.patch;
}

export function isAppVersionLessThan(left: string, right: string) {
  const comparison = compareAppVersions(left, right);

  return comparison !== null && comparison < 0;
}

export function isAppVersionGreaterThan(left: string, right: string) {
  const comparison = compareAppVersions(left, right);

  return comparison !== null && comparison > 0;
}
