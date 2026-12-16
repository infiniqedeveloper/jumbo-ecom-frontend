import { BadgeX } from "lucide-react";

import EmptyValue from "@/components/common/empty-value";
import IconTooltip from "@/components/common/icon-tooltip";
import type { User } from "@/types/users";

interface IProps {
  user: User;
}

export default function UserNameCell({ user }: IProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      <EmptyValue value={user.name} emptyLabel="No name" className="font-medium" />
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
