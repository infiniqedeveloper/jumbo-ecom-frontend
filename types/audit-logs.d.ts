import type { SortOrder } from "@/types/base";

export type AuditLogAction = "CREATE" | "UPDATE" | "DELETE" | "STATUS";

export type AuditLogSortBy =
  | "createdAt"
  | "updatedAt"
  | "action"
  | "resource"
  | "isActive";

export interface AuditLog {
  id: string;
  actorId: string | null;
  action: AuditLogAction;
  resource: string;
  resourceId: string | null;
  source: string;
  platform: string;
  ipAddress: string | null;
  summary: string;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  meta: Record<string, unknown> | null;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GetAuditLogsParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: AuditLogSortBy;
  sortOrder?: SortOrder;
  resource?: string;
  action?: AuditLogAction;
  actorId?: string;
  resourceId?: string;
}

export interface AuditLogListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface AuditLogListResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: AuditLog[];
  meta?: AuditLogListMeta;
  cached?: boolean;
}

export interface AuditLogMutationResponse {
  statusCode: number;
  status: boolean;
  message: string;
  data: AuditLog;
}

export interface AuditLogListingState {
  [key: string]: unknown;
  currentPage: number;
  pageSize: number;
}
