import type { BannerStatusFilter } from "@/types/banners";

export function toBannerIsActive(status: BannerStatusFilter) {
  if (status === "active") return true;
  if (status === "inactive") return false;
  return undefined;
}
