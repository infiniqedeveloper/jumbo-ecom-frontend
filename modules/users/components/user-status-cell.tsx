"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import type { User } from "@/types/users";

import { useToggleUserStatus } from "../hooks/use-toggle-user-status";

interface IProps {
  user: User;
}

export default function UserStatusCell({ user }: IProps) {
  const { isLoading, toggleUserStatus } = useToggleUserStatus();
  const serverIsActive = Boolean(user.isActive);
  const [optimisticStatus, setOptimisticStatus] = useState<{
    id: string;
    serverValue: boolean;
    value: boolean;
  } | null>(null);
  const isActive =
    optimisticStatus?.id === user.id &&
    optimisticStatus.serverValue === serverIsActive
      ? optimisticStatus.value
      : serverIsActive;

  const handleStatusChange = async () => {
    if (isLoading) return;

    const nextIsActive = !isActive;
    setOptimisticStatus({
      id: user.id,
      serverValue: serverIsActive,
      value: nextIsActive,
    });

    try {
      const response = await toggleUserStatus(user.id);

      if (!response?.status) {
        setOptimisticStatus(null);
        return;
      }

      setOptimisticStatus({
        id: user.id,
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
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${user.name}`}
        className="cursor-pointer"
      />
    </div>
  );
}
