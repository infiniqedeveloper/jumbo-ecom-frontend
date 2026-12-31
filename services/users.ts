import type {
  CreateUserRequest,
  GetUsersParams,
  PatchUserRequest,
  UpdateUserRequest,
  UserListResponse,
  UserMutationResponse,
} from "@/types/users";

import axiosAuth from "./axios-auth";

export const getUsers = async (
  params?: GetUsersParams,
  signal?: AbortSignal,
): Promise<UserListResponse> => {
  const response = await axiosAuth.get<UserListResponse>("/users", {
    params,
    signal,
  });

  return response.data;
};

export const getUser = async (
  userId: string,
  signal?: AbortSignal,
): Promise<UserMutationResponse> => {
  const response = await axiosAuth.get<UserMutationResponse>(
    `/users/${userId}`,
    { signal },
  );

  return response.data;
};

export const createUser = async (
  payload: CreateUserRequest | FormData,
): Promise<UserMutationResponse> => {
  const response = await axiosAuth.post<UserMutationResponse>(
    "/users",
    payload,
  );

  return response.data;
};

export const updateUser = async (
  userId: string,
  payload: UpdateUserRequest | FormData,
): Promise<UserMutationResponse> => {
  const response = await axiosAuth.put<UserMutationResponse>(
    `/users/${userId}`,
    payload,
  );

  return response.data;
};

export const patchUser = async (
  userId: string,
  payload: PatchUserRequest,
): Promise<UserMutationResponse> => {
  const response = await axiosAuth.patch<UserMutationResponse>(
    `/users/${userId}`,
    payload,
  );

  return response.data;
};

export const deleteUser = async ({
  id,
}: {
  id: string;
}): Promise<UserMutationResponse> => {
  const response = await axiosAuth.delete<UserMutationResponse>(
    `/users/${id}`,
  );

  return response.data;
};

export const updateUserStatus = async (
  userId: string,
): Promise<UserMutationResponse> => {
  const response = await axiosAuth.put<UserMutationResponse>(
    `/users/${userId}/status`,
  );

  return response.data;
};
