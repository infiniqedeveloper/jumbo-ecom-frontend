import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, ReactNode } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const baseSkeletonVariants = cva("bg-muted", {
  variants: {
    variant: {
      text: "h-4 w-full rounded-md",
      heading: "h-6 w-2/5 rounded-md",
      circle: "size-10 rounded-full",
      rect: "h-24 w-full rounded-md",
      button: "h-9 w-24 rounded-md",
    },
  },
  defaultVariants: {
    variant: "text",
  },
});

interface IProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof baseSkeletonVariants> {
  /** Render this many stacked lines; the last line is shortened. */
  lines?: number;
  /** Width class for the shortened last line when lines > 1. */
  lastLineClassName?: string;
}

export default function BaseSkeleton({
  variant,
  lines = 1,
  lastLineClassName = "w-2/3",
  className,
  ...props
}: IProps) {
  if (lines <= 1) {
    return (
      <Skeleton
        aria-hidden="true"
        className={cn(baseSkeletonVariants({ variant }), className)}
        {...props}
      />
    );
  }

  return (
    <div aria-hidden="true" className="flex w-full flex-col gap-2" {...props}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={cn(
            baseSkeletonVariants({ variant }),
            className,
            index === lines - 1 && lastLineClassName,
          )}
        />
      ))}
    </div>
  );
}

interface ISkeletonStatusProps {
  label?: string;
  className?: string;
  children: ReactNode;
}

export function SkeletonStatus({
  label = "Loading...",
  className,
  children,
}: ISkeletonStatusProps) {
  return (
    <div role="status" aria-live="polite" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

interface ISkeletonTextProps {
  lines?: number;
  label?: string;
  className?: string;
}

export function SkeletonText({
  lines = 3,
  label,
  className,
}: ISkeletonTextProps) {
  return (
    <SkeletonStatus label={label} className={className}>
      <BaseSkeleton variant="text" lines={lines} />
    </SkeletonStatus>
  );
}

const avatarSizeClasses = {
  sm: "size-8",
  md: "size-10",
  lg: "size-14",
} as const;

interface IAvatarBlockProps {
  size?: keyof typeof avatarSizeClasses;
  withText?: boolean;
  className?: string;
}

function AvatarBlock({
  size = "md",
  withText = false,
  className,
}: IAvatarBlockProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-3", className)}
    >
      <BaseSkeleton
        variant="circle"
        className={cn("shrink-0", avatarSizeClasses[size])}
      />
      {withText ? (
        <div className="flex flex-col gap-1.5">
          <BaseSkeleton className="h-3.5 w-24" />
          <BaseSkeleton className="h-3 w-16" />
        </div>
      ) : null}
    </div>
  );
}

interface ISkeletonAvatarProps extends IAvatarBlockProps {
  /** Show two short text lines beside the circle (name + subtitle). */
  withText?: boolean;
  label?: string;
}

export function SkeletonAvatar({
  size = "md",
  withText = false,
  label,
  className,
}: ISkeletonAvatarProps) {
  return (
    <SkeletonStatus label={label}>
      <AvatarBlock size={size} withText={withText} className={className} />
    </SkeletonStatus>
  );
}

interface ISkeletonFieldRowProps {
  className?: string;
}

export function SkeletonFieldRow({ className }: ISkeletonFieldRowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center justify-between gap-4 border-b border-border py-4 last:border-b-0",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <BaseSkeleton variant="circle" className="size-4 shrink-0" />
        <BaseSkeleton className="w-24" />
      </div>

      <BaseSkeleton className="w-32 shrink-0" />
    </div>
  );
}

interface ISkeletonListRowsProps {
  rows?: number;
  label?: string;
  className?: string;
  rowClassName?: string;
}

export function SkeletonListRows({
  rows = 5,
  label,
  className,
  rowClassName,
}: ISkeletonListRowsProps) {
  return (
    <SkeletonStatus
      label={label}
      className={cn("flex flex-col gap-4 p-4", className)}
    >
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className={cn("flex items-center gap-3", rowClassName)}
        >
          <BaseSkeleton variant="circle" className="size-8 shrink-0" />
          <BaseSkeleton className="flex-1" />
        </div>
      ))}
    </SkeletonStatus>
  );
}

interface ISkeletonListPageProps {
  /** Number of table body rows. */
  rows?: number;
  /** Number of table columns; the first gets an avatar, the last is a short action bar. */
  columns?: number;
  /** Show the top bar with search input and action button placeholders. */
  withToolbar?: boolean;
  label?: string;
  className?: string;
}

export function SkeletonListPage({
  rows = 8,
  columns = 3,
  withToolbar = true,
  label,
  className,
}: ISkeletonListPageProps) {
  return (
    <SkeletonStatus
      label={label}
      className={cn("flex h-full min-h-0 flex-col overflow-hidden", className)}
    >
      {withToolbar ? (
        <div
          aria-hidden="true"
          className="flex w-full shrink-0 items-center gap-3 border-b border-border px-4 py-3 sm:gap-4 sm:px-5"
        >
          <BaseSkeleton className="h-10 w-64 rounded-md sm:w-72 md:w-80" />
          <BaseSkeleton className="ml-auto h-10 w-10 shrink-0 rounded-xl md:w-28" />
        </div>
      ) : null}

      <div aria-hidden="true" className="min-h-0 flex-1 overflow-hidden">
        <div className="flex items-center gap-4 border-b border-border bg-muted px-4 py-3 sm:px-5">
          {Array.from({ length: columns }, (_, index) => (
            <BaseSkeleton
              key={index}
              className={cn(
                "h-3 w-20",
                index > 0 && "max-w-24 flex-1",
                index === columns - 1 && "ml-auto w-8 flex-none",
              )}
            />
          ))}
        </div>

        {Array.from({ length: rows }, (_, rowIndex) => (
          <div
            key={rowIndex}
            className="flex items-center gap-4 border-b border-border px-4 py-3.5 sm:px-5"
          >
            <div className="flex w-1/3 min-w-0 items-center gap-3">
              <BaseSkeleton variant="circle" className="size-8 shrink-0" />
              <BaseSkeleton className="w-3/5" />
            </div>

            {Array.from(
              { length: Math.max(columns - 2, 0) },
              (_, cellIndex) => (
                <BaseSkeleton key={cellIndex} className="w-1/5" />
              ),
            )}

            <BaseSkeleton className="ml-auto h-4 w-6 shrink-0" />
          </div>
        ))}
      </div>
    </SkeletonStatus>
  );
}

interface ISkeletonProfileProps {
  fields?: number;
  label?: string;
  className?: string;
}

export function SkeletonProfile({
  fields = 4,
  label,
  className,
}: ISkeletonProfileProps) {
  return (
    <SkeletonStatus label={label} className={className}>
      <AvatarBlock size="lg" withText />

      <div aria-hidden="true" className="mt-4">
        {Array.from({ length: fields }, (_, index) => (
          <SkeletonFieldRow key={index} />
        ))}
      </div>
    </SkeletonStatus>
  );
}

interface ISkeletonHeaderProps {
  label?: string;
  className?: string;
}

export function SkeletonHeader({ label, className }: ISkeletonHeaderProps) {
  return (
    <SkeletonStatus
      label={label}
      className={cn("flex items-center justify-between gap-4", className)}
    >
      <BaseSkeleton variant="heading" />
      <AvatarBlock withText />
    </SkeletonStatus>
  );
}

interface ISkeletonFooterProps {
  buttons?: number;
  label?: string;
  className?: string;
}

export function SkeletonFooter({
  buttons = 2,
  label,
  className,
}: ISkeletonFooterProps) {
  return (
    <SkeletonStatus
      label={label}
      className={cn("flex items-center justify-end gap-3", className)}
    >
      {Array.from({ length: buttons }, (_, index) => (
        <BaseSkeleton key={index} variant="button" />
      ))}
    </SkeletonStatus>
  );
}

export { baseSkeletonVariants };
