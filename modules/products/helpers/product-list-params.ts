import type { ProductStatusFilter } from "@/types/products";

export function toProductIsActive(status: ProductStatusFilter) {
  if (status === "active") return true;
  if (status === "inactive") return false;
  return undefined;
}
