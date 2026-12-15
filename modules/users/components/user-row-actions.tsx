"use client";

import { MapPin, Pencil, Trash2 } from "lucide-react";

import ActionButton from "@/components/common/action-button";

interface IProps {
  userName: string;
  onEdit: () => void;
  onAddresses: () => void;
  onDelete: () => void;
}

export default function UserRowActions({
  userName,
  onEdit,
  onAddresses,
  onDelete,
}: IProps) {
  return (
    <div
      className="flex w-full items-center justify-end"
      data-stop-row-click
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <ActionButton
        icon={MapPin}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip={`Addresses for ${userName}`}
        aria-label={`Addresses for ${userName}`}
        onClick={(event) => {
          event.stopPropagation();
          onAddresses();
        }}
        className="size-7 cursor-pointer text-foreground"
        iconClassName="size-3.5"
      />
      <ActionButton
        icon={Pencil}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip={`Edit ${userName}`}
        aria-label={`Edit ${userName}`}
        onClick={(event) => {
          event.stopPropagation();
          onEdit();
        }}
        className="size-7 cursor-pointer text-foreground"
        iconClassName="size-3.5"
      />
      <ActionButton
        icon={Trash2}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip={`Delete ${userName}`}
        aria-label={`Delete ${userName}`}
        onClick={(event) => {
          event.stopPropagation();
          onDelete();
        }}
        className="size-7 cursor-pointer text-destructive hover:bg-destructive/10"
        iconClassName="size-3.5"
      />
    </div>
  );
}
