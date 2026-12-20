import { SkeletonStatus } from "@/components/common/base-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function AuthSkeleton() {
  return (
    <SkeletonStatus
      label="Loading"
      className="mx-auto flex w-full min-w-0 max-w-[420px] flex-col"
    >
      <div className="mb-6 flex flex-col items-center gap-2 sm:mb-8">
        <Skeleton className="h-7 w-52 sm:h-8 sm:w-60" />
        <Skeleton className="h-4 w-64 max-w-full" />
      </div>

      <Skeleton className="mb-2 h-4 w-28" />
      <Skeleton className="h-10 w-full rounded-md sm:h-11" />
      <Skeleton className="mt-4 h-10 w-full rounded-[10px] sm:mt-5" />
    </SkeletonStatus>
  );
}
