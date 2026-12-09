import type { BrandStatusFilter } from "@/types/brands";

export function toBrandIsActive(status: BrandStatusFilter) {
  if (status === "active") return true;
  if (status === "inactive") return false;
  return undefined;
}
