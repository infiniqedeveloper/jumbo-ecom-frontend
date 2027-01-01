"use client";

import BaseSkeleton from "@/components/common/base-skeleton";
import CommonSheet from "@/components/common/common-sheet";
import EmptyValue from "@/components/common/empty-value";
import { formatAuditJson } from "@/modules/app-versions/helpers/format-audit-json";
import { formatIstDateTime } from "@/modules/app-versions/helpers/ist-datetime";
import { useAuditLog } from "@/modules/app-versions/hooks/use-audit-log";

interface IProps {
  auditLogId: string;
  setOpen: (open: boolean) => void;
}

export default function AuditLogDetailSheet({ auditLogId, setOpen }: IProps) {
  const { auditLog, isLoading } = useAuditLog(auditLogId, true);
  const beforeJson = formatAuditJson(auditLog?.before ?? null);
  const afterJson = formatAuditJson(auditLog?.after ?? null);

  return (
    <CommonSheet
      open
      setOpen={setOpen}
      title="Change details"
      className="data-[side=right]:w-full data-[side=right]:sm:max-w-[480px]"
    >
      {isLoading ? (
        <BaseSkeleton variant="rect" className="h-40" />
      ) : (
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Time</p>
            <EmptyValue
              value={formatIstDateTime(auditLog?.createdAt)}
              emptyLabel="No time"
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Action</p>
            <EmptyValue value={auditLog?.action} emptyLabel="No action" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Summary</p>
            <EmptyValue value={auditLog?.summary} emptyLabel="No summary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Actor</p>
            <EmptyValue value={auditLog?.actorId} emptyLabel="No actor" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Before</p>
            {beforeJson ? (
              <pre className="mt-1 overflow-x-auto rounded-lg bg-muted p-3 text-xs text-foreground">
                {beforeJson}
              </pre>
            ) : (
              <EmptyValue emptyLabel="No before snapshot" />
            )}
          </div>
          <div>
            <p className="text-xs text-muted-foreground">After</p>
            {afterJson ? (
              <pre className="mt-1 overflow-x-auto rounded-lg bg-muted p-3 text-xs text-foreground">
                {afterJson}
              </pre>
            ) : (
              <EmptyValue emptyLabel="No after snapshot" />
            )}
          </div>
        </div>
      )}
    </CommonSheet>
  );
}
