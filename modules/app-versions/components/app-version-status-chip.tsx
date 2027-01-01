import Chip from "@/components/common/chip";
import type { AppVersionStatus } from "@/types/app-versions";

interface IProps {
  status: AppVersionStatus;
}

export default function AppVersionStatusChip({ status }: IProps) {
  return (
    <Chip
      label={status === "ACTIVE" ? "Active" : "Inactive"}
      toneIndex={status === "ACTIVE" ? 3 : 2}
      className="px-2 py-0.5 text-xs"
    />
  );
}
