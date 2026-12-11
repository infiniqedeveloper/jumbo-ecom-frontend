"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import type { Unit } from "@/types/units";

import { useToggleUnitStatus } from "../hooks/use-toggle-unit-status";

interface IProps {
  unit: Unit;
}

export default function UnitStatusCell({ unit }: IProps) {
  const { isLoading, toggleUnitStatus } = useToggleUnitStatus();
  const serverIsActive = Boolean(unit.isActive);
  const [optimisticStatus, setOptimisticStatus] = useState<{
    id: string;
    serverValue: boolean;
    value: boolean;
  } | null>(null);
  const isActive =
    optimisticStatus?.id === unit.id &&
    optimisticStatus.serverValue === serverIsActive
      ? optimisticStatus.value
      : serverIsActive;

  const handleStatusChange = async () => {
    if (isLoading) return;

    const nextIsActive = !isActive;
    setOptimisticStatus({
      id: unit.id,
      serverValue: serverIsActive,
      value: nextIsActive,
    });

    try {
      const response = await toggleUnitStatus(unit.id);

      if (!response?.status) {
        setOptimisticStatus(null);
        return;
      }

      setOptimisticStatus({
        id: unit.id,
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
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${unit.name}`}
        className="cursor-pointer"
      />
    </div>
  );
}
