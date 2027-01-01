import { BadgeX } from "lucide-react";

import CoolImage from "@/components/common/cool-image";
import EmptyValue from "@/components/common/empty-value";
import IconTooltip from "@/components/common/icon-tooltip";
import type { User } from "@/types/users";

interface IProps {
  user: User;
}

export default function UserNameCell({ user }: IProps) {
  const gstBusinessName = user.gstBusinessName?.trim() ?? "";

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      <div className="relative size-8 shrink-0 overflow-hidden rounded-full">
        <CoolImage
          src={user.profileImage}
          alt={user.name || "User"}
          fill
          sizes="32px"
          fallback="user"
          className="rounded-full object-cover"
        />
      </div>
      <div className="min-w-0">
        {gstBusinessName ? (
          <>
            <EmptyValue
              value={gstBusinessName}
              emptyLabel="No GST business name"
              className="block font-medium"
            />
            <EmptyValue
              value={user.name}
              emptyLabel="No name"
              className="mt-0.5 block text-xs whitespace-normal text-muted-foreground"
            />
          </>
        ) : (
          <EmptyValue
            value={user.name}
            emptyLabel="No name"
            className="font-medium"
          />
        )}
      </div>
      {user.isProfileComplete ? null : (
        <IconTooltip
          icon={BadgeX}
          label="Incomplete Profile"
          tooltip="Incomplete Profile"
          className="size-4"
          iconClassName="size-4 text-brand-accent"
        />
      )}
    </div>
  );
}
