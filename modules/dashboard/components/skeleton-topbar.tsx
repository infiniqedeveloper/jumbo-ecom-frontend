import BaseSkeleton, { SkeletonStatus } from "@/components/common/base-skeleton";

interface IProps {
  label?: string;
}

export default function SkeletonTopbar({ label }: IProps) {
  return (
    <SkeletonStatus
      label={label}
      className="z-30 shrink-0 border-b border-border bg-background px-4 py-3 sm:px-6 md:px-8 lg:px-10"
    >
      <div className="flex w-full min-w-0 items-center justify-between gap-3 sm:gap-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <BaseSkeleton className="h-10 w-12 shrink-0 rounded-lg sm:h-12" />
        </div>

        <div className="flex min-w-0 flex-1 basis-0 items-center justify-end gap-3 sm:gap-4 md:gap-6">
          <BaseSkeleton className="h-10 w-32 rounded-md md:w-48 lg:w-64" />

          <BaseSkeleton variant="circle" className="size-9 shrink-0" />
        </div>
      </div>
    </SkeletonStatus>
  );
}
