import type {
  AppVersionStatus,
  AppVersionStatusFilter,
} from "@/types/app-versions";

export function toAppVersionStatus(
  status: AppVersionStatusFilter,
): AppVersionStatus | undefined {
  if (status === "all") return undefined;

  return status;
}
