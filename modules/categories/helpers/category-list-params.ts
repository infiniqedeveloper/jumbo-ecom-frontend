import type { CategoryStatusFilter } from "@/types/categories";

export function toCategoryIsActive(status: CategoryStatusFilter) {
  if (status === "active") return true;
  if (status === "inactive") return false;
  return undefined;
}
