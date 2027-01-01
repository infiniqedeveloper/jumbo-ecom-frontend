import Chip from "@/components/common/chip";
import type { MaintenanceState } from "@/types/app-platform-configs";

interface IProps {
  state: MaintenanceState;
}

const STATE_LABEL: Record<MaintenanceState, string> = {
  OFF: "Off",
  SCHEDULED: "Scheduled",
  ACTIVE: "Active",
};

const STATE_TONE: Record<MaintenanceState, number> = {
  OFF: 2,
  SCHEDULED: 0,
  ACTIVE: 1,
};

export default function MaintenanceStateChip({ state }: IProps) {
  return (
    <Chip
      label={STATE_LABEL[state]}
      toneIndex={STATE_TONE[state]}
      className="px-2 py-0.5 text-xs"
    />
  );
}
