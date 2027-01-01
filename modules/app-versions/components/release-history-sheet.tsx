"use client";

import { useState } from "react";

import CommonSheet from "@/components/common/common-sheet";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import { useAuditLogs } from "@/modules/app-versions/hooks/use-audit-logs";
import type { AppVersion } from "@/types/app-versions";
import type { AuditLog } from "@/types/audit-logs";

import AuditLogDetailSheet from "./audit-log-detail-sheet";
import ChangeHistoryTable from "./change-history-table";

interface IProps {
  release: AppVersion;
  setOpen: (open: boolean) => void;
}

export default function ReleaseHistorySheet({ release, setOpen }: IProps) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(env.defaultPageSize);
  const { modal, openModal, setOpen: setDetailOpen, isOpen } = useModal<
    "detail",
    AuditLog
  >();
  const { auditLogs, total, isLoading } = useAuditLogs(
    {
      page,
      limit: pageSize,
      resource: "app-versions",
      resourceId: release.id,
      sortBy: "createdAt",
      sortOrder: "DESC",
    },
    true,
  );

  return (
    <>
      <CommonSheet
        open
        setOpen={setOpen}
        title={`History for ${release.version}`}
        className="data-[side=right]:w-full data-[side=right]:sm:max-w-[640px]"
      >
        <ChangeHistoryTable
          logs={auditLogs}
          loading={isLoading}
          total={total}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
          onSelectLog={(log) => openModal("detail", log)}
        />
      </CommonSheet>
      {isOpen("detail") && modal.data ? (
        <AuditLogDetailSheet
          auditLogId={modal.data.id}
          setOpen={setDetailOpen}
        />
      ) : null}
    </>
  );
}
