"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getAuditLog } from "@/services/audit-logs";

export function useAuditLog(auditLogId: string, enabled: boolean) {
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.auditLogs.detail(auditLogId),
    queryFn: ({ signal }) => getAuditLog(auditLogId, signal),
    enabled: enabled && Boolean(auditLogId),
  });

  return {
    isLoading: enabled ? isFetching || isPending : false,
    auditLog: data?.data ?? null,
  };
}
