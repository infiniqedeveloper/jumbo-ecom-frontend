"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import ActionButton from "@/components/common/action-button";
import CustomSelect from "@/components/common/custom-select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import { env } from "@/lib/config";
import { cn } from "@/lib/utils";

const PAGE_SIZE_OPTIONS = [10, 20, 30, 50, 100] as const;

export function useTablePagination() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(env.defaultPageSize);

  return { page, setPage, pageSize, setPageSize };
}

interface IProps {
  page: number;
  pageSize?: number;
  totalCount: number;
  isLoading?: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: readonly number[];
  className?: string;
}

export default function TablePagination({
  page,
  pageSize: pageSizeProp,
  totalCount,
  isLoading = false,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  className,
}: IProps) {
  const [uncontrolledPageSize, setUncontrolledPageSize] = useState(
    env.defaultPageSize,
  );
  const pageSize = pageSizeProp ?? uncontrolledPageSize;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize) || 1);
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;
  const visibleCount =
    totalCount === 0
      ? 0
      : Math.min(pageSize, totalCount - (currentPage - 1) * pageSize);

  const handlePageSizeChange = (size: number) => {
    if (pageSizeProp === undefined) {
      setUncontrolledPageSize(size);
    }
    onPageSizeChange?.(size);
    onPageChange(1);
  };

  const pageButtonClassName = "size-7 sm:size-8";
  const pageIconClassName = "size-3.5 sm:size-4";

  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3",
        className,
      )}
    >
      <p className="shrink-0 text-xs text-muted-foreground sm:text-sm">
        {isLoading ? "Loading..." : `${visibleCount} of ${totalCount} row(s).`}
      </p>

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:justify-end sm:gap-3 md:gap-4">
        <label className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-foreground sm:gap-2 sm:text-sm">
          <span className="sr-only sm:not-sr-only sm:inline">
            Rows per page
          </span>
          <CustomSelect
            options={pageSizeOptions.map((size) => ({
              label: String(size),
              value: String(size),
            }))}
            value={String(pageSize)}
            size="sm"
            onValueChange={(next) => {
              if (!next) return;
              handlePageSizeChange(Number(next));
            }}
            className="h-7 min-h-7 w-16 text-xs data-[size=sm]:h-7 sm:h-8 sm:min-h-8 sm:w-[4.75rem] sm:text-sm sm:data-[size=sm]:h-8"
          />
        </label>

        <p className="whitespace-nowrap text-xs font-medium text-foreground sm:text-sm">
          Page {currentPage} of {totalPages}
        </p>

        <Pagination className="mx-0 w-auto">
          <PaginationContent className="gap-1">
            <PaginationItem className="hidden md:list-item">
              <ActionButton
                icon={ChevronsLeft}
                shape="rounded"
                variant="outline"
                size="sm"
                className={pageButtonClassName}
                iconClassName={pageIconClassName}
                disabled={!canGoPrevious}
                onClick={() => onPageChange(1)}
                aria-label="Go to first page"
                title="First page"
              />
            </PaginationItem>
            <PaginationItem>
              <ActionButton
                icon={ChevronLeft}
                shape="rounded"
                variant="outline"
                size="sm"
                className={pageButtonClassName}
                iconClassName={pageIconClassName}
                disabled={!canGoPrevious}
                onClick={() => onPageChange(currentPage - 1)}
                aria-label="Go to previous page"
                title="Previous page"
              />
            </PaginationItem>
            <PaginationItem>
              <ActionButton
                icon={ChevronRight}
                shape="rounded"
                variant="outline"
                size="sm"
                className={pageButtonClassName}
                iconClassName={pageIconClassName}
                disabled={!canGoNext}
                onClick={() => onPageChange(currentPage + 1)}
                aria-label="Go to next page"
                title="Next page"
              />
            </PaginationItem>
            <PaginationItem className="hidden md:list-item">
              <ActionButton
                icon={ChevronsRight}
                shape="rounded"
                variant="outline"
                size="sm"
                className={pageButtonClassName}
                iconClassName={pageIconClassName}
                disabled={!canGoNext}
                onClick={() => onPageChange(totalPages)}
                aria-label="Go to last page"
                title="Last page"
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

export { PAGE_SIZE_OPTIONS };
