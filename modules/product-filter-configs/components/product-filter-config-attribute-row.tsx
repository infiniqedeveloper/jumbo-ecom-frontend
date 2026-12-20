"use client";

import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";

import ActionButton from "@/components/common/action-button";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

interface IProps {
  attributeName: string;
  isActive: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onToggle: (isActive: boolean) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
}

export default function ProductFilterConfigAttributeRow({
  attributeName,
  isActive,
  canMoveUp,
  canMoveDown,
  onToggle,
  onMoveUp,
  onMoveDown,
  onRemove,
}: IProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {attributeName}
        </p>
      </div>
      <Switch
        checked={isActive}
        onCheckedChange={onToggle}
        aria-label={`${isActive ? "Disable" : "Enable"} ${attributeName}`}
        className="cursor-pointer"
      />
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled={!canMoveUp}
        aria-label={`Move ${attributeName} up`}
        onClick={onMoveUp}
        className="size-8"
      >
        <ChevronUp className="size-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled={!canMoveDown}
        aria-label={`Move ${attributeName} down`}
        onClick={onMoveDown}
        className="size-8"
      >
        <ChevronDown className="size-4" />
      </Button>
      <ActionButton
        icon={Trash2}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip={`Remove ${attributeName}`}
        aria-label={`Remove ${attributeName}`}
        onClick={onRemove}
        className="size-7 cursor-pointer text-destructive hover:bg-destructive/10"
        iconClassName="size-3.5"
      />
    </div>
  );
}
