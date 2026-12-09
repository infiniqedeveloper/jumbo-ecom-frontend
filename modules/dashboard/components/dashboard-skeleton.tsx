import { Skeleton } from "@/components/ui/skeleton";

import DashboardLayoutSkeleton from "./dashboard-layout-skeleton";

interface IProps {
  shouldLayoutExclude?: boolean;
}

export default function DashboardSkeleton({
  shouldLayoutExclude = false,
}: IProps) {
  if (shouldLayoutExclude) {
    return (
      <div className="flex min-h-full flex-col gap-4 p-4 sm:p-6">
        <Skeleton className="h-8 w-48 rounded-md" />
        <Skeleton className="h-full min-h-96 w-full rounded-xl" />
      </div>
    );
  }

  return <DashboardLayoutSkeleton isCollapsed={false} />;
}
