import type { RoleStatusFilter } from "@/types/roles";

export function toRoleIsActive(status: RoleStatusFilter) {
  if (status === "active") return true;
  if (status === "inactive") return false;
  return undefined;
}
