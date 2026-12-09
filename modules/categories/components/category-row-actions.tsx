"use client";

import { MoreVertical, Pencil } from "lucide-react";

import ActionButton from "@/components/common/action-button";

interface IProps {
  categoryName: string;
  onEdit: () => void;
}

export default function CategoryRowActions({ categoryName, onEdit }: IProps) {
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
        tooltip={`Edit ${categoryName}`}
        aria-label={`Edit ${categoryName}`}
        onClick={(event) => {
          event.stopPropagation();
          onEdit();
        }}
        className="size-7 text-foreground"
        iconClassName="size-3.5"
      />
      <ActionButton
        icon={MoreVertical}
        shape="rounded"
        variant="ghost"
        size="sm"
        tooltip={`More actions for ${categoryName}`}
        aria-label={`More actions for ${categoryName}`}
        className="size-7 text-foreground"
        iconClassName="size-3.5"
      />
    </div>
  );
}
