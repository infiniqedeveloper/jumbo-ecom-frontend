"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import type { Role } from "@/types/roles";

import { useToggleRoleStatus } from "../hooks/use-toggle-role-status";

interface IProps {
  role: Role;
}

export default function RoleStatusCell({ role }: IProps) {
  const { isLoading, toggleRoleStatus } = useToggleRoleStatus();
  const serverIsActive = Boolean(role.isActive);
  const [optimisticStatus, setOptimisticStatus] = useState<{
    id: string;
    serverValue: boolean;
    value: boolean;
  } | null>(null);
  const isActive =
    optimisticStatus?.id === role.id &&
    optimisticStatus.serverValue === serverIsActive
      ? optimisticStatus.value
      : serverIsActive;

  const handleStatusChange = async () => {
    if (isLoading) return;

    const nextIsActive = !isActive;
    setOptimisticStatus({
      id: role.id,
      serverValue: serverIsActive,
      value: nextIsActive,
    });

    try {
      const response = await toggleRoleStatus(role.id);

      if (!response?.status) {
        setOptimisticStatus(null);
        return;
      }

      setOptimisticStatus({
        id: role.id,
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
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${role.name}`}
        className="cursor-pointer"
      />
    </div>
  );
}
