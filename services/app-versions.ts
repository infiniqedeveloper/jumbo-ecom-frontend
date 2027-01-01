import type {
  AppVersionListResponse,
  AppVersionMutationResponse,
  CreateAppVersionRequest,
  GetAppVersionsParams,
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
  appVersionId: string,
  signal?: AbortSignal,
): Promise<AppVersionMutationResponse> => {
  const response = await axiosAuth.get<AppVersionMutationResponse>(
    `/app-versions/${appVersionId}`,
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

export const updateAppVersion = async (
  appVersionId: string,
  payload: UpdateAppVersionRequest,
): Promise<AppVersionMutationResponse> => {
  const response = await axiosAuth.patch<AppVersionMutationResponse>(
    `/app-versions/${appVersionId}`,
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

export const activateAppVersion = async (
  appVersionId: string,
): Promise<AppVersionMutationResponse> => {
  const response = await axiosAuth.put<AppVersionMutationResponse>(
    `/app-versions/${appVersionId}/activate`,
  );

  return response.data;
};
