"use client";

import { Pencil, Trash2 } from "lucide-react";

import ActionButton from "@/components/common/action-button";

interface IProps {
  unitName: string;
  onEdit: () => void;
  onDelete: () => void;
}

export default function UnitRowActions({ unitName, onEdit, onDelete }: IProps) {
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
        tooltip={`Edit ${unitName}`}
        aria-label={`Edit ${unitName}`}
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
        tooltip={`Delete ${unitName}`}
        aria-label={`Delete ${unitName}`}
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
