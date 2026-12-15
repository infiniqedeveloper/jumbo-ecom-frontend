"use client";

import { Pencil, Trash2 } from "lucide-react";

import ActionButton from "@/components/common/action-button";

interface IProps {
  addressName: string;
  onEdit: () => void;
  onDelete: () => void;
}

export default function UserAddressRowActions({
  addressName,
  onEdit,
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
        icon={Pencil}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip={`Edit ${addressName}`}
        aria-label={`Edit ${addressName}`}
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
        tooltip={`Delete ${addressName}`}
        aria-label={`Delete ${addressName}`}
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
