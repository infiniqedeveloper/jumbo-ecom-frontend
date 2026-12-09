import BaseSkeleton, { SkeletonStatus } from "@/components/common/base-skeleton";
import { cn } from "@/lib/utils";

interface IProps {
  isCollapsed?: boolean;
  rows?: number;
  label?: string;
}

export default function SkeletonSidebar({
  isCollapsed = false,
  rows = 7,
  label,
}: IProps) {
  return (
    <SkeletonStatus
      label={label}
      className={cn(
        "relative z-20 hidden h-full w-16 shrink-0 flex-col overflow-hidden border-r border-border bg-card transition-all duration-300 md:flex",
        isCollapsed ? "md:w-16 lg:w-20" : "md:w-52 lg:w-60",
      )}
    >
      <nav className="flex-1 overflow-y-auto p-2 md:p-4 md:pl-1.5">
        <ul className="space-y-1">
          {Array.from({ length: rows }, (_, index) => (
            <li key={index}>
              <div className="flex items-center gap-3 rounded-md px-2.5 py-2">
                <BaseSkeleton variant="circle" className="size-5 shrink-0" />
                {!isCollapsed ? (
                  <BaseSkeleton className="hidden h-3.5 w-24 md:block" />
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </SkeletonStatus>
  );
}
