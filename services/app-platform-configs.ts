import type { AppPlatform } from "@/types/app-platform-configs";
import type {
  AppPlatformConfigResponse,
  UpdateAppPlatformConfigRequest,
} from "@/types/app-platform-configs";

import axiosAuth from "./axios-auth";

export const getAppPlatformConfig = async (
  platform: AppPlatform,
  signal?: AbortSignal,
): Promise<AppPlatformConfigResponse> => {
  const response = await axiosAuth.get<AppPlatformConfigResponse>(
    `/app-platform-configs/${platform}`,
    { signal },
  );

  return response.data;
};

export const updateAppPlatformConfig = async (
  platform: AppPlatform,
  payload: UpdateAppPlatformConfigRequest,
): Promise<AppPlatformConfigResponse> => {
  const response = await axiosAuth.patch<AppPlatformConfigResponse>(
    `/app-platform-configs/${platform}`,
    payload,
  );

  return response.data;
};

export const toggleAppPlatformMaintenance = async (
  platform: AppPlatform,
): Promise<AppPlatformConfigResponse> => {
  const response = await axiosAuth.put<AppPlatformConfigResponse>(
    `/app-platform-configs/${platform}/maintenance`,
  );

  return response.data;
};
