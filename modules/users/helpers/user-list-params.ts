import type { UserStatusFilter } from "@/types/users";

export function toUserIsActive(status: UserStatusFilter) {
  if (status === "active") return true;
  if (status === "inactive") return false;
  return undefined;
}
