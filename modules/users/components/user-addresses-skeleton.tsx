import BaseSkeleton, {
  SkeletonStatus,
} from "@/components/common/base-skeleton";

export default function UserAddressesSkeleton() {
  return (
    <SkeletonStatus
      label="Loading addresses"
      className="flex min-h-full w-full min-w-0 flex-col overflow-x-hidden"
    >
      <div className="border-b border-border px-3 pt-3 sm:px-4 lg:px-5">
        <div className="flex items-start justify-between gap-3 pb-3">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <BaseSkeleton className="h-3 w-32 max-w-full sm:w-40" />
            <BaseSkeleton className="h-7 w-40 max-w-full sm:w-56" />
          </div>
          <BaseSkeleton className="size-9 rounded-lg sm:h-9 sm:w-28" />
        </div>
      </div>
      <div className="grid min-w-0 md:grid-cols-2 xl:grid-cols-3">
        <BaseSkeleton className="h-44 w-full rounded-none" />
        <BaseSkeleton className="h-44 w-full rounded-none" />
        <BaseSkeleton className="hidden h-44 w-full rounded-none xl:block" />
      </div>
    </SkeletonStatus>
  );
}
