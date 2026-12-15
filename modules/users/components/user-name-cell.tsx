import { BadgeX } from "lucide-react";

import EmptyValue from "@/components/common/empty-value";
import type { User } from "@/types/users";

interface IProps {
  user: User;
}

export default function UserNameCell({ user }: IProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      <EmptyValue value={user.name} emptyLabel="No name" className="font-medium" />
      {user.isProfileComplete ? null : (
        <span title="Incomplete" className="inline-flex shrink-0">
          <BadgeX
            className="size-4 text-brand-accent"
            aria-label="Incomplete"
          />
        </span>
      )}
    </div>
  );
}
