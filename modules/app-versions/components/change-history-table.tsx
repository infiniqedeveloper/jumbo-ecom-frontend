"use client";

import { useMemo } from "react";

import DataTable, {
  createDataTableColumnHelper,
} from "@/components/common/data-table";
import EmptyValue from "@/components/common/empty-value";
import NoData from "@/components/common/no-data";
import TablePagination from "@/components/common/table-pagination";
import { formatIstDateTime } from "@/modules/app-versions/helpers/ist-datetime";
import type { AuditLog } from "@/types/audit-logs";

const columnHelper = createDataTableColumnHelper<AuditLog>();

interface IProps {
  logs: AuditLog[];
  loading?: boolean;
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onSelectLog: (log: AuditLog) => void;
}

export default function ChangeHistoryTable({
  logs,
  loading = false,
  total,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  onSelectLog,
}: IProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("createdAt", {
          header: "Time",
          enableSorting: false,
          meta: { width: "180px" },
          cell: ({ getValue }) => (
            <EmptyValue
              value={formatIstDateTime(getValue())}
              emptyLabel="No time"
            />
          ),
        }),
        columnHelper.accessor("action", {
          header: "Action",
          enableSorting: false,
          meta: { width: "110px" },
          cell: ({ getValue }) => (
            <EmptyValue value={getValue()} emptyLabel="No action" />
          ),
        }),
        columnHelper.accessor("summary", {
          header: "Summary",
          enableSorting: false,
          meta: { width: "280px", className: "whitespace-normal" },
          cell: ({ getValue }) => (
            <EmptyValue value={getValue()} emptyLabel="No summary" />
          ),
        }),
        columnHelper.accessor("actorId", {
          header: "Actor",
          enableSorting: false,
          meta: { width: "220px" },
          cell: ({ getValue }) => (
            <EmptyValue value={getValue()} emptyLabel="No actor" />
          ),
        }),
      ]),
    [],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={columns}
        data={logs}
        loading={loading}
        rowClick={onSelectLog}
        tableClassName="[&_thead_th]:px-4 [&_tbody_td]:px-4 [&_tbody_td]:py-3"
        NoData={<NoData title="No change history" description="" />}
      />
      {total > 0 ? (
        <TablePagination
          page={page}
          pageSize={pageSize}
          totalCount={total}
          isLoading={loading}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      ) : null}
    </div>
  );
}
