import type {
  AuditLogListResponse,
  AuditLogMutationResponse,
  GetAuditLogsParams,
} from "@/types/audit-logs";

import axiosAuth from "./axios-auth";

export const getAuditLogs = async (
  params?: GetAuditLogsParams,
  signal?: AbortSignal,
): Promise<AuditLogListResponse> => {
  const response = await axiosAuth.get<AuditLogListResponse>("/audit-logs", {
    params,
    signal,
  });

  return response.data;
};

export const getAuditLog = async (
  auditLogId: string,
  signal?: AbortSignal,
): Promise<AuditLogMutationResponse> => {
  const response = await axiosAuth.get<AuditLogMutationResponse>(
    `/audit-logs/${auditLogId}`,
    { signal },
  );

  return response.data;
};
