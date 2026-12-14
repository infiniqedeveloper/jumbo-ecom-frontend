"use client";

import { Switch } from "@/components/ui/switch";

interface IProps {
  checked: boolean;
  disabled?: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export default function CategoryComingSoonField({
  checked,
  disabled = false,
  onCheckedChange,
}: IProps) {
  return (
    <div className="flex items-center gap-2.5">
      <Switch
        checked={checked}
        disabled={disabled}
        onCheckedChange={(next) => onCheckedChange(Boolean(next))}
        aria-label="Coming soon"
      />
      <span className="text-sm text-muted-foreground">
        {checked ? "Shown as coming soon" : "Available in catalog"}
      </span>
    </div>
  );
}
