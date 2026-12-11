import type { UnitStatusFilter } from "@/types/units";

export function toUnitIsActive(status: UnitStatusFilter) {
  if (status === "active") return true;
  if (status === "inactive") return false;
  return undefined;
}
