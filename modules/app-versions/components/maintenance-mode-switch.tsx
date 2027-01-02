"use client";

import { Switch } from "@/components/ui/switch";

interface IProps {
  checked: boolean;
  disabled?: boolean;
  onToggle: (nextValue: boolean) => void;
}

export default function MaintenanceModeSwitch({
  checked,
  disabled = false,
  onToggle,
}: IProps) {
  return (
    <label className="flex cursor-pointer items-center gap-2">
      <span className="text-sm font-medium text-foreground">
        Global Maintenance Mode
      </span>
      <Switch
        checked={checked}
        disabled={disabled}
        onCheckedChange={(nextValue) => {
          onToggle(Boolean(nextValue));
        }}
        aria-label="Global Maintenance Mode"
        className="cursor-pointer"
      />
    </label>
  );
}
