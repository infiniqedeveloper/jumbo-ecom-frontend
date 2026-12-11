import type {
  CreateUnitRequest,
  GetUnitsParams,
  UnitListResponse,
  UnitMutationResponse,
  UnitStatisticsResponse,
} from "@/types/units";

import axiosAuth from "./axios-auth";

export const getUnits = async (
  params?: GetUnitsParams,
  signal?: AbortSignal,
): Promise<UnitListResponse> => {
  const response = await axiosAuth.get<UnitListResponse>("/units", {
    params,
    signal,
  });

  return response.data;
};

export const getUnitStatistics = async (
  signal?: AbortSignal,
): Promise<UnitStatisticsResponse> => {
  const response = await axiosAuth.get<UnitStatisticsResponse>(
    "/units/statistics",
    { signal },
  );

  return response.data;
};

export const createUnit = async (
  payload: CreateUnitRequest,
): Promise<UnitMutationResponse> => {
  const response = await axiosAuth.post<UnitMutationResponse>("/units", payload);

  return response.data;
};

export const updateUnit = async (
  unitId: string,
  payload: CreateUnitRequest,
): Promise<UnitMutationResponse> => {
  const response = await axiosAuth.put<UnitMutationResponse>(
    `/units/${unitId}`,
    payload,
  );

  return response.data;
};

export const deleteUnit = async ({
  id,
}: {
  id: string;
}): Promise<UnitMutationResponse> => {
  const response = await axiosAuth.delete<UnitMutationResponse>(`/units/${id}`);

  return response.data;
};

export const updateUnitStatus = async (
  unitId: string,
): Promise<UnitMutationResponse> => {
  const response = await axiosAuth.put<UnitMutationResponse>(
    `/units/${unitId}/status`,
  );

  return response.data;
};
