"use client";

import { History, MoreHorizontal, Pencil, Power, Trash2 } from "lucide-react";

import ActionButton from "@/components/common/action-button";
import type { AppVersion } from "@/types/app-versions";

interface IProps {
  release: AppVersion;
  onEdit: () => void;
  onActivate: () => void;
  onViewHistory: () => void;
  onDelete: () => void;
}

export default function AppVersionRowActions({
  release,
  onEdit,
  onActivate,
  onViewHistory,
  onDelete,
}: IProps) {
  const isActive = release.status === "ACTIVE";

  return (
    <div
      className="flex w-full items-center justify-end"
      data-stop-row-click
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <ActionButton
        icon={MoreHorizontal}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip={`Actions for ${release.version}`}
        aria-label={`Actions for ${release.version}`}
        className="size-7 cursor-pointer text-foreground"
        iconClassName="size-3.5"
        menuItems={[
          {
            label: "Edit",
            icon: Pencil,
            onClick: onEdit,
          },
          {
            label: isActive ? "Rollback" : "Activate",
            icon: Power,
            disabled: isActive,
            onClick: onActivate,
          },
          {
            label: "View history",
            icon: History,
            onClick: onViewHistory,
          },
          {
            label: "Delete",
            icon: Trash2,
            destructive: true,
            disabled: isActive,
            onClick: onDelete,
          },
        ]}
      />
    </div>
  );
}
