"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface IProps {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
}

export default function CheckboxInput({
  label,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled = false,
  name,
  id,
  className,
}: IProps) {
  return (
    <label
      className={cn(
        "flex items-center gap-2.5 text-sm text-muted-foreground",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <Checkbox
        id={id}
        name={name}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onCheckedChange={onCheckedChange}
        className={cn(
          "border-border",
          "data-checked:border-brand-primary data-checked:bg-brand-primary data-checked:text-white",
        )}
      />
      {label}
    </label>
  );
}
