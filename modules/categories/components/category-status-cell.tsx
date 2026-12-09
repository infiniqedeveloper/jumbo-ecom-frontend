"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import type { Category } from "@/types/categories";

import { useToggleCategoryStatus } from "../hooks/use-toggle-category-status";

interface IProps {
  category: Category;
}

export default function CategoryStatusCell({ category }: IProps) {
  const { isLoading, toggleCategoryStatus } = useToggleCategoryStatus();
  const serverIsActive = Boolean(category.isActive);
  const [optimisticStatus, setOptimisticStatus] = useState<{
    id: string;
    serverValue: boolean;
    value: boolean;
  } | null>(null);
  const isActive =
    optimisticStatus?.id === category.id &&
    optimisticStatus.serverValue === serverIsActive
      ? optimisticStatus.value
      : serverIsActive;

  const handleStatusChange = async () => {
    if (isLoading) return;

    const nextIsActive = !isActive;
    setOptimisticStatus({
      id: category.id,
      serverValue: serverIsActive,
      value: nextIsActive,
    });

    try {
      const response = await toggleCategoryStatus(category.id);

      if (!response?.status) {
        setOptimisticStatus(null);
        return;
      }

      setOptimisticStatus({
        id: category.id,
        serverValue: serverIsActive,
        value:
          typeof response.data?.isActive === "boolean"
            ? response.data.isActive
            : nextIsActive,
      });
    } catch {
      setOptimisticStatus(null);
    }
  };

  return (
    <div
      data-stop-row-click
      className="flex justify-center"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <Switch
        checked={isActive}
        onCheckedChange={() => {
          void handleStatusChange();
        }}
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${category.name}`}
      />
    </div>
  );
}
