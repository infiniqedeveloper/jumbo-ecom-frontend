import BaseSkeleton, {
  SkeletonStatus,
} from "@/components/common/base-skeleton";

export default function ProductDetailSkeleton() {
  return (
    <SkeletonStatus
      label="Loading product"
      className="flex min-h-full w-full min-w-0 flex-col gap-3 px-3 pt-3 sm:px-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <BaseSkeleton className="h-3 w-32 max-w-full sm:w-40" />
          <BaseSkeleton className="h-7 w-40 max-w-full sm:w-56" />
        </div>
        <BaseSkeleton className="size-9 rounded-lg sm:h-9 sm:w-28" />
      </div>
      <BaseSkeleton className="h-10 w-full rounded-xl" />
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(220px,320px)_minmax(0,1fr)] xl:grid-cols-[minmax(280px,400px)_minmax(0,1fr)]">
        <BaseSkeleton className="mx-auto aspect-square w-full max-w-[min(100%,22rem)] sm:max-w-md lg:max-w-none" />
        <div className="flex min-w-0 flex-col gap-4">
          <BaseSkeleton className="h-40 w-full sm:h-56" />
          <BaseSkeleton className="h-28 w-full sm:h-36" />
        </div>
      </div>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <BaseSkeleton className="h-32 w-full" />
        <BaseSkeleton className="h-32 w-full" />
      </div>
    </SkeletonStatus>
  );
}
