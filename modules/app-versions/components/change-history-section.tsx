"use client";

import { useState } from "react";

import SectionWrapper from "@/components/common/section-wrapper";
import { useModal } from "@/hooks/use-modal";
import { env } from "@/lib/config";
import { useAuditLogs } from "@/modules/app-versions/hooks/use-audit-logs";
import type { AuditLog } from "@/types/audit-logs";

import AuditLogDetailSheet from "./audit-log-detail-sheet";
import ChangeHistoryTable from "./change-history-table";

interface IProps {
  resource: "app-platform-configs" | "app-versions";
  resourceId?: string | null;
  enabled: boolean;
}

export default function ChangeHistorySection({
  resource,
  resourceId,
  enabled,
}: IProps) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(env.defaultPageSize);
  const { modal, openModal, setOpen, isOpen } = useModal<"detail", AuditLog>();
  const params = {
    page,
    limit: pageSize,
    resource,
    sortBy: "createdAt" as const,
    sortOrder: "DESC" as const,
    ...(resourceId ? { resourceId } : {}),
  };
  const { auditLogs, total, isLoading } = useAuditLogs(
    params,
    enabled && Boolean(resourceId),
  );

  return (
    <>
      <SectionWrapper title="Change History">
        <div className="p-4">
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
        </div>
      </SectionWrapper>
      {isOpen("detail") && modal.data ? (
        <AuditLogDetailSheet auditLogId={modal.data.id} setOpen={setOpen} />
      ) : null}
    </>
  );
}
