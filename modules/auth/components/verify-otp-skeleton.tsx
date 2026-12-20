import { SkeletonStatus } from "@/components/common/base-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

const OTP_SLOT_CLASS =
  "size-8 rounded-lg sm:size-11 md:size-12";

export default function VerifyOtpSkeleton() {
  return (
    <SkeletonStatus
      label="Loading verification"
      className="flex w-full min-w-0 flex-col"
    >
      <div className="mb-6 flex flex-col items-center gap-2 sm:mb-8">
        <Skeleton className="h-7 w-56 sm:h-8 sm:w-64" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>

      <div className="flex items-center justify-center gap-1 sm:gap-2">
        <Skeleton className={OTP_SLOT_CLASS} />
        <Skeleton className={OTP_SLOT_CLASS} />
        <Skeleton className="h-1 w-2 rounded-full" />
        <Skeleton className={OTP_SLOT_CLASS} />
        <Skeleton className={OTP_SLOT_CLASS} />
        <Skeleton className="h-1 w-2 rounded-full" />
        <Skeleton className={OTP_SLOT_CLASS} />
        <Skeleton className={OTP_SLOT_CLASS} />
      </div>

      <Skeleton className="mx-auto mt-5 h-4 w-48 sm:mt-6" />
      <Skeleton className="mt-6 h-11 w-full rounded-[10px] sm:mt-8 sm:h-[50px]" />
    </SkeletonStatus>
  );
}
