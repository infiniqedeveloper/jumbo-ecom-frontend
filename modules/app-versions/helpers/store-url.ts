import type { AppPlatform } from "@/types/app-platform-configs";

const PLAY_STORE_HOSTS = new Set(["play.google.com"]);
const APP_STORE_HOSTS = new Set(["apps.apple.com", "itunes.apple.com"]);

export function getStoreUrlError(platform: AppPlatform, value?: string | null) {
  const trimmed = value?.trim() ?? "";

  if (!trimmed) {
    return "Store URL is required.";
  }

  let parsed: URL;

  try {
    parsed = new URL(trimmed);
  } catch {
    return "Enter a valid HTTPS store URL.";
  }

  if (parsed.protocol !== "https:") {
    return "Store URL must use HTTPS.";
  }

  if (platform === "android" && !PLAY_STORE_HOSTS.has(parsed.hostname)) {
    return "Android store URL must be a Google Play HTTPS link.";
  }

  if (platform === "ios" && !APP_STORE_HOSTS.has(parsed.hostname)) {
    return "iOS store URL must be an App Store HTTPS link.";
  }

  return null;
}

export function isValidStoreUrl(platform: AppPlatform, value?: string | null) {
  return getStoreUrlError(platform, value) === null;
}
