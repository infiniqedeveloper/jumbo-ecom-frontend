import BaseSkeleton, { SkeletonStatus } from "@/components/common/base-skeleton";

import SkeletonSidebar from "./skeleton-sidebar";
import SkeletonTopbar from "./skeleton-topbar";

interface IProps {
  isCollapsed: boolean;
}

export default function DashboardLayoutSkeleton({ isCollapsed }: IProps) {
  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <SkeletonTopbar />

      <div className="flex flex-1 flex-row overflow-hidden">
        <SkeletonSidebar isCollapsed={isCollapsed} />

        <div className="relative z-0 flex min-w-0 flex-1 flex-col overflow-hidden">
          <div className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden border-border">
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-card p-4 sm:p-6">
              <SkeletonStatus>
                <BaseSkeleton variant="rect" className="h-32 w-full rounded-xl" />
              </SkeletonStatus>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
