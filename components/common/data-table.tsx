"use client";

import type { AriaAttributes, ComponentType, ReactNode } from "react";
import {
  createColumnHelper,
  rowSortingFeature,
  tableFeatures,
  useTable,
  type ColumnDef,
  type ColumnSort,
  type OnChangeFn,
  type RowData,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export const dataTableFeatures = tableFeatures({
  rowSortingFeature,
});

export type DataTableColumnDef<TData extends RowData> = ColumnDef<
  typeof dataTableFeatures,
  TData
>;

export type DataTableSort = ColumnSort;

export function createDataTableColumnHelper<TData extends RowData>() {
  return createColumnHelper<typeof dataTableFeatures, TData>();
}

const EMPTY_DATA: never[] = [];
const SKELETON_ROW_COUNT = 6;

type ColumnAlign = "left" | "center" | "right";

const COLUMN_JUSTIFY_CLASS: Record<ColumnAlign, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

function getColumnAlign(meta: unknown): ColumnAlign {
  const align = (meta as { align?: ColumnAlign } | undefined)?.align;
  if (align === "center" || align === "right") return align;
  return "left";
}

function getColumnClassName(meta: unknown) {
  return (meta as { className?: string } | undefined)?.className;
}

function isComposeHeader(meta: unknown) {
  return (meta as { composeHeader?: boolean } | undefined)?.composeHeader === true;
}

function getColumnWidth(meta: unknown) {
  return (meta as { width?: string } | undefined)?.width;
}

function isStickyLeftColumn(meta: unknown) {
  return (meta as { sticky?: string } | undefined)?.sticky === "left";
}

function getStickyLeftCellClassName(isHeader: boolean, isEdge: boolean) {
  return cn(
    "overflow-hidden",
    "md:sticky md:isolate md:border-r md:border-border",
    isEdge && "md:shadow-[4px_0_8px_-6px_rgba(15,23,42,0.12)]",
    isHeader
      ? "border-b border-border bg-neutral-50 md:z-30"
      : "bg-card group-hover:bg-neutral-50 md:z-20",
  );
}

function getScrollableCellClassName(isHeader: boolean) {
  return isHeader
    ? "relative bg-neutral-50 md:z-0"
    : "relative bg-card group-hover:bg-neutral-50 md:z-0";
}

function getColumnWidthPx(width?: string) {
  const match = width?.trim().match(/^(\d+(?:\.\d+)?)px$/);
  return match ? Number(match[1]) : null;
}

function toFlexibleColumnWidth(width: string | undefined, tableWidthPx?: number) {
  const px = getColumnWidthPx(width);

  if (px == null || !tableWidthPx) return width;

  return `${(px / tableWidthPx) * 100}%`;
}

interface IProps<TData extends RowData> {
  columns: DataTableColumnDef<TData>[];
  data: TData[];
  loading?: boolean;
  NoData?: ReactNode | ComponentType;
  rowClick?: (row: TData) => void;
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
  footer?: ReactNode;
  tableClassName?: string;
  getRowClassName?: (row: TData) => string | undefined;
}

function renderNoData(NoData?: ReactNode | ComponentType) {
  if (NoData == null) {
    return (
      <div className="flex flex-col items-center justify-center gap-1 py-10 text-center">
        <p className="text-sm font-medium text-foreground">No data found</p>
        <p className="text-xs text-muted-foreground">
          There are no records to display.
        </p>
      </div>
    );
  }

  if (typeof NoData === "function") {
    const Component = NoData;
    return <Component />;
  }

  return NoData;
}

function getAriaSort(
  sorted: false | "asc" | "desc",
): AriaAttributes["aria-sort"] {
  if (sorted === "asc") return "ascending";
  if (sorted === "desc") return "descending";
  return "none";
}

export default function DataTable<TData extends RowData>({
  columns,
  data,
  loading = false,
  NoData,
  rowClick,
  sorting,
  onSortingChange,
  footer,
  tableClassName,
  getRowClassName,
}: IProps<TData>) {
  const isSortingEnabled = sorting !== undefined;

  const table = useTable({
    features: dataTableFeatures,
    columns,
    data: data ?? EMPTY_DATA,
    manualSorting: true,
    sortDescFirst: false,
    ...(isSortingEnabled ? { state: { sorting } } : {}),
    ...(isSortingEnabled && onSortingChange ? { onSortingChange } : {}),
  });

  const leafColumnCount =
    table.getHeaderGroups().at(-1)?.headers.length ?? columns.length;
  const rows = table.getRowModel().rows;
  const showEmptyState = !loading && rows.length === 0;

  const headerGroup = table.getHeaderGroups().at(-1);
  const columnWidths = headerGroup?.headers.map((header) =>
    getColumnWidth(header.column.columnDef.meta),
  );
  const columnWidthPx = columnWidths?.map((width) => getColumnWidthPx(width));
  const tableWidthPx =
    columnWidthPx &&
    columnWidthPx.length > 0 &&
    columnWidthPx.every((width) => width != null)
      ? columnWidthPx.reduce((sum, width) => sum + (width ?? 0), 0)
      : undefined;
  let stickyOffset = 0;
  const stickyLeftOffsets = headerGroup?.headers.map((header) => {
    if (!isStickyLeftColumn(header.column.columnDef.meta)) return null;

    const left = stickyOffset;
    stickyOffset +=
      getColumnWidthPx(getColumnWidth(header.column.columnDef.meta)) ?? 0;
    return left;
  });
  const stickyColumnCount =
    stickyLeftOffsets?.filter((offset) => offset != null).length ?? 0;
  const lastStickyIndex =
    stickyLeftOffsets?.findLastIndex((offset) => offset != null) ?? -1;
  const stickyWidthPx = stickyOffset;
  const flexibleWidthPx =
    tableWidthPx != null ? tableWidthPx - stickyWidthPx : undefined;
  const resolvedColumnWidths = columnWidths?.map((width, index) => {
    const isSticky = stickyLeftOffsets?.[index] != null;

    if (stickyColumnCount > 1 && isSticky) return width;

    if (
      stickyColumnCount > 1 &&
      !isSticky &&
      flexibleWidthPx &&
      stickyWidthPx > 0
    ) {
      const px = getColumnWidthPx(width);
      if (px == null) return width;

      return `calc(${px} / ${flexibleWidthPx} * (100% - ${stickyWidthPx}px))`;
    }

    return toFlexibleColumnWidth(width, tableWidthPx);
  });
  const hasStickyLeftColumn = stickyColumnCount > 0;

  return (
    <div className="min-w-0 isolate overflow-hidden rounded-md border border-border bg-card">
      <div className="min-w-0 max-w-full overflow-x-auto">
        <Table
          unwrapped
          className={cn(
            "w-full",
            tableWidthPx && "table-fixed",
            hasStickyLeftColumn && "md:border-separate md:border-spacing-0",
            tableClassName,
          )}
          style={tableWidthPx ? { minWidth: tableWidthPx } : undefined}
        >
        {resolvedColumnWidths?.some(Boolean) ? (
          <colgroup>
            {resolvedColumnWidths.map((width, index) => (
              <col
                key={headerGroup?.headers[index]?.id ?? index}
                style={{ width }}
              />
            ))}
          </colgroup>
        ) : null}
        <TableHeader
          className={
            hasStickyLeftColumn ? "[&_th]:border-b [&_th]:border-border" : undefined
          }
        >
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id} className="hover:bg-transparent">
            {headerGroup.headers.map((header, headerIndex) => {
              const canSort = isSortingEnabled && header.column.getCanSort();
              const sorted = header.column.getIsSorted();
              const align = getColumnAlign(header.column.columnDef.meta);
              const stickyLeft = stickyLeftOffsets?.[headerIndex] ?? null;
              const columnWidth = resolvedColumnWidths?.[headerIndex];
              const nonSortHeaderJustify =
                align === "right"
                  ? "justify-end"
                  : align === "left"
                    ? "justify-start"
                    : "justify-center";
              const headerLabelClassName = cn(
                "inline-flex w-full items-center gap-1.5 text-xs font-semibold uppercase",
                canSort ? COLUMN_JUSTIFY_CLASS[align] : nonSortHeaderJustify,
              );
              const composeHeader = isComposeHeader(
                header.column.columnDef.meta,
              );
              const headerLabel = header.isPlaceholder ? null : (
                <>
                  <table.FlexRender header={header} />
                  {canSort && !composeHeader ? (
                    <span
                      className="inline-flex size-3.5 shrink-0 items-center justify-center"
                      aria-hidden
                    >
                      {sorted === "asc" ? (
                        <ArrowUp className="size-3.5 text-brand-primary" />
                      ) : sorted === "desc" ? (
                        <ArrowDown className="size-3.5 text-brand-primary" />
                      ) : (
                        <ArrowUpDown className="size-3.5 text-muted-foreground" />
                      )}
                    </span>
                  ) : null}
                </>
              );

              return (
                <TableHead
                  key={header.id}
                  colSpan={header.colSpan}
                  aria-sort={canSort ? getAriaSort(sorted) : undefined}
                  style={{
                    ...(columnWidth ? { width: columnWidth } : {}),
                    ...(stickyLeft != null ? { left: stickyLeft } : {}),
                  }}
                  className={cn(
                    "h-8 text-xs font-semibold uppercase",
                    !canSort &&
                      (align === "right"
                        ? "text-right"
                        : align === "left"
                          ? "text-left"
                          : "text-center"),
                    columnWidth && "overflow-hidden",
                    getColumnClassName(header.column.columnDef.meta),
                    stickyLeft != null
                      ? getStickyLeftCellClassName(
                          true,
                          headerIndex === lastStickyIndex,
                        )
                      : hasStickyLeftColumn &&
                        getScrollableCellClassName(true),
                  )}
                >
                  {header.isPlaceholder ? null : composeHeader ? (
                    <div className="flex w-full min-w-0 items-center">
                      {headerLabel}
                    </div>
                  ) : canSort ? (
                    <button
                      type="button"
                      className={cn(
                        headerLabelClassName,
                        columnWidth && "truncate",
                        "cursor-pointer",
                      )}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {headerLabel}
                    </button>
                  ) : (
                    <div className={cn("flex w-full", nonSortHeaderJustify)}>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 text-xs font-semibold uppercase",
                          columnWidth && "truncate",
                        )}
                      >
                        {headerLabel}
                      </span>
                    </div>
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        ))}
      </TableHeader>

      <TableBody>
        {loading
          ? Array.from({ length: SKELETON_ROW_COUNT }, (_, rowIndex) => (
              <TableRow
                key={`skeleton-${rowIndex}`}
                className={cn(
                  "hover:bg-transparent",
                  hasStickyLeftColumn && "md:group",
                )}
              >
                {Array.from({ length: leafColumnCount }, (_, cellIndex) => {
                  const columnWidth = resolvedColumnWidths?.[cellIndex];
                  const stickyLeft = stickyLeftOffsets?.[cellIndex] ?? null;

                  return (
                    <TableCell
                      key={`skeleton-${rowIndex}-${cellIndex}`}
                      style={{
                        ...(columnWidth ? { width: columnWidth } : {}),
                        ...(stickyLeft != null ? { left: stickyLeft } : {}),
                      }}
                      className={cn(
                        columnWidth && "overflow-hidden",
                        stickyLeft != null
                          ? getStickyLeftCellClassName(
                              false,
                              cellIndex === lastStickyIndex,
                            )
                          : hasStickyLeftColumn &&
                            getScrollableCellClassName(false),
                      )}
                    >
                      <Skeleton className="h-4 w-full max-w-40" />
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          : null}

        {!loading && !showEmptyState
          ? rows.map((row) => {
              const rowClassName = getRowClassName?.(row.original);

              return (
              <TableRow
                key={row.id}
                className={cn(
                  "group",
                  hasStickyLeftColumn && "md:hover:bg-transparent",
                  rowClick && "cursor-pointer [&_td]:cursor-pointer",
                  rowClassName,
                )}
                onClick={(event) => {
                  if (!rowClick) return;

                  const target = event.target as HTMLElement;
                  if (
                    target.closest(
                      "button, a, input, textarea, select, [role='menuitem'], [data-stop-row-click], [data-slot='popover-content']",
                    )
                  ) {
                    return;
                  }

                  rowClick(row.original);
                }}
              >
                {row.getAllCells().map((cell, cellIndex) => {
                  const align = getColumnAlign(cell.column.columnDef.meta);
                  const stickyLeft = stickyLeftOffsets?.[cellIndex] ?? null;
                  const columnWidth = resolvedColumnWidths?.[cellIndex];

                  return (
                    <TableCell
                      key={cell.id}
                      style={{
                        ...(columnWidth ? { width: columnWidth } : {}),
                        ...(stickyLeft != null ? { left: stickyLeft } : {}),
                      }}
                      className={cn(
                        align === "center" && "text-center",
                        align === "right" && "text-right",
                        columnWidth && "overflow-hidden",
                        stickyLeft != null
                          ? getStickyLeftCellClassName(
                              false,
                              cellIndex === lastStickyIndex,
                            )
                          : hasStickyLeftColumn &&
                            getScrollableCellClassName(false),
                        getColumnClassName(cell.column.columnDef.meta),
                        rowClassName,
                      )}
                    >
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  );
                })}
              </TableRow>
              );
            })
          : null}
      </TableBody>
      {footer && !showEmptyState ? (
        <tfoot>
          <tr>
            <td colSpan={leafColumnCount} className="p-0 whitespace-normal">
              {footer}
            </td>
          </tr>
        </tfoot>
      ) : null}
        </Table>
      </div>
      {showEmptyState ? (
        <div className="w-full min-w-0">{renderNoData(NoData)}</div>
      ) : null}
    </div>
  );
}
