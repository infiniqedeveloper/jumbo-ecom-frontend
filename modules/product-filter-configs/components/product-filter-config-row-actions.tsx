"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

import ActionButton from "@/components/common/action-button";

interface IProps {
  scopeName: string;
  onPreview: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ProductFilterConfigRowActions({
  scopeName,
  onPreview,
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
        icon={Eye}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip={`Preview ${scopeName} filters`}
        aria-label={`Preview ${scopeName} filters`}
        onClick={(event) => {
          event.stopPropagation();
          onPreview();
        }}
        className="size-7 cursor-pointer text-foreground"
        iconClassName="size-3.5"
      />
      <ActionButton
        icon={Pencil}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip={`Edit ${scopeName}`}
        aria-label={`Edit ${scopeName}`}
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
        tooltip={`Delete ${scopeName}`}
        aria-label={`Delete ${scopeName}`}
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
