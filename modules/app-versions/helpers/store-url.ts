import type { AppVersionPlatform } from "@/types/app-versions";

const ANDROID_STORE_HOST = "play.google.com";
const IOS_STORE_HOSTS = new Set(["apps.apple.com", "itunes.apple.com"]);

export function getStoreUrlHostError(
  storeUrl: string,
  platform: AppVersionPlatform,
) {
  try {
    const parsed = new URL(storeUrl);

    if (parsed.protocol !== "https:") {
      return "Store URL must use HTTPS.";
    }

    if (platform === "android" && parsed.hostname !== ANDROID_STORE_HOST) {
      return "Android Store URL must use play.google.com.";
    }

    if (platform === "ios" && !IOS_STORE_HOSTS.has(parsed.hostname)) {
      return "iOS Store URL must use apps.apple.com or itunes.apple.com.";
    }

    return null;
  } catch {
    return "Enter a valid HTTPS store URL.";
  }
}
