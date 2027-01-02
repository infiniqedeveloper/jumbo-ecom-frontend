import Chip from "@/components/common/chip";
import type { AppVersionUpdateType } from "@/types/app-versions";

interface IProps {
  updateType: AppVersionUpdateType;
}

export default function AppVersionUpdateTypeChip({ updateType }: IProps) {
  const isForce = updateType === "force";

  return (
    <Chip
      label={isForce ? "Force" : "Normal"}
      toneIndex={isForce ? 1 : 0}
      className="px-2 py-0.5 text-xs"
    />
  );
}
