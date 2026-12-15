import type {
  CreateRoleRequest,
  GetRolesParams,
  RoleListResponse,
  RoleMutationResponse,
} from "@/types/roles";

import axiosAuth from "./axios-auth";

export const getRoles = async (
  params?: GetRolesParams,
  signal?: AbortSignal,
): Promise<RoleListResponse> => {
  const response = await axiosAuth.get<RoleListResponse>("/roles", {
    params,
    signal,
  });

  return response.data;
};

export const createRole = async (
  payload: CreateRoleRequest,
): Promise<RoleMutationResponse> => {
  const response = await axiosAuth.post<RoleMutationResponse>("/roles", payload);

  return response.data;
};

export const updateRole = async (
  roleId: string,
  payload: CreateRoleRequest,
): Promise<RoleMutationResponse> => {
  const response = await axiosAuth.put<RoleMutationResponse>(
    `/roles/${roleId}`,
    payload,
  );

  return response.data;
};

export const deleteRole = async ({
  id,
}: {
  id: string;
}): Promise<RoleMutationResponse> => {
  const response = await axiosAuth.delete<RoleMutationResponse>(`/roles/${id}`);

  return response.data;
};

export const updateRoleStatus = async (
  roleId: string,
): Promise<RoleMutationResponse> => {
  const response = await axiosAuth.put<RoleMutationResponse>(
    `/roles/${roleId}/status`,
  );

  return response.data;
};
