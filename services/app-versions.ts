import type {
  AppMaintenanceResponse,
  AppVersionHistoryListResponse,
  AppVersionListResponse,
  AppVersionMutationResponse,
  CreateAppVersionRequest,
  GetAppVersionHistoryParams,
  GetAppVersionsParams,
  UpdateAppMaintenanceRequest,
  UpdateAppVersionRequest,
} from "@/types/app-versions";

import axiosAuth from "./axios-auth";

export const getAppVersions = async (
  params?: GetAppVersionsParams,
  signal?: AbortSignal,
): Promise<AppVersionListResponse> => {
  const response = await axiosAuth.get<AppVersionListResponse>("/app-versions", {
    params,
    signal,
  });

  return response.data;
};

export const getAppVersion = async (
  id: string,
  signal?: AbortSignal,
): Promise<AppVersionMutationResponse> => {
  const response = await axiosAuth.get<AppVersionMutationResponse>(
    `/app-versions/${id}`,
    { signal },
  );

  return response.data;
};

export const createAppVersion = async (
  payload: CreateAppVersionRequest,
): Promise<AppVersionMutationResponse> => {
  const response = await axiosAuth.post<AppVersionMutationResponse>(
    "/app-versions",
    payload,
  );

  return response.data;
};

export const updateAppVersion = async ({
  id,
  payload,
}: {
  id: string;
  payload: UpdateAppVersionRequest;
}): Promise<AppVersionMutationResponse> => {
  const response = await axiosAuth.patch<AppVersionMutationResponse>(
    `/app-versions/${id}`,
    payload,
  );

  return response.data;
};

export const deleteAppVersion = async ({
  id,
}: {
  id: string;
}): Promise<AppVersionMutationResponse> => {
  const response = await axiosAuth.delete<AppVersionMutationResponse>(
    `/app-versions/${id}`,
  );

  return response.data;
};

export const updateAppVersionStatus = async (
  id: string,
): Promise<AppVersionMutationResponse> => {
  const response = await axiosAuth.put<AppVersionMutationResponse>(
    `/app-versions/${id}/status`,
  );

  return response.data;
};

export const getAppMaintenance = async (
  signal?: AbortSignal,
): Promise<AppMaintenanceResponse> => {
  const response = await axiosAuth.get<AppMaintenanceResponse>(
    "/app-versions/maintenance",
    { signal },
  );

  return response.data;
};

export const updateAppMaintenance = async (
  payload: UpdateAppMaintenanceRequest,
): Promise<AppMaintenanceResponse> => {
  const response = await axiosAuth.put<AppMaintenanceResponse>(
    "/app-versions/maintenance",
    payload,
  );

  return response.data;
};

export const getAppVersionHistory = async (
  params?: GetAppVersionHistoryParams,
  signal?: AbortSignal,
): Promise<AppVersionHistoryListResponse> => {
  const response = await axiosAuth.get<AppVersionHistoryListResponse>(
    "/app-versions/history",
    {
      params,
      signal,
    },
  );

  return response.data;
};
