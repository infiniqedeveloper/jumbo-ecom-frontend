import type {
  GetUserAddressesParams,
  SaveUserAddressRequest,
  UserAddressListResponse,
  UserAddressMutationResponse,
} from "@/types/user-addresses";

import axiosAuth from "./axios-auth";

export const getUserAddresses = async (
  params?: GetUserAddressesParams,
  signal?: AbortSignal,
): Promise<UserAddressListResponse> => {
  const response = await axiosAuth.get<UserAddressListResponse>(
    "/user-addresses",
    { params, signal },
  );

  return response.data;
};

export const createUserAddress = async (
  payload: SaveUserAddressRequest,
): Promise<UserAddressMutationResponse> => {
  const response = await axiosAuth.post<UserAddressMutationResponse>(
    "/user-addresses",
    payload,
  );

  return response.data;
};

export const updateUserAddress = async (
  addressId: string,
  payload: SaveUserAddressRequest,
): Promise<UserAddressMutationResponse> => {
  const response = await axiosAuth.put<UserAddressMutationResponse>(
    `/user-addresses/${addressId}`,
    payload,
  );

  return response.data;
};

export const deleteUserAddress = async ({
  id,
}: {
  id: string;
}): Promise<UserAddressMutationResponse> => {
  const response = await axiosAuth.delete<UserAddressMutationResponse>(
    `/user-addresses/${id}`,
  );

  return response.data;
};

export const setDefaultUserAddress = async (
  addressId: string,
): Promise<UserAddressMutationResponse> => {
  const response = await axiosAuth.put<UserAddressMutationResponse>(
    `/user-addresses/${addressId}/default`,
  );

  return response.data;
};
