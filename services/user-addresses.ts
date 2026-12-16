import type {
  GetUserAddressesParams,
  SaveUserAddressRequest,
  UserAddressListResponse,
  UserAddressMutationResponse,
} from "@/types/user-addresses";

import axiosAuth from "./axios-auth";

const userAddressPath = (userId: string, addressId?: string) =>
  addressId
    ? `/users/${userId}/user-addresses/${addressId}`
    : `/users/${userId}/user-addresses`;

export const getUserAddresses = async (
  userId: string,
  params?: GetUserAddressesParams,
  signal?: AbortSignal,
): Promise<UserAddressListResponse> => {
  const response = await axiosAuth.get<UserAddressListResponse>(
    userAddressPath(userId),
    { params, signal },
  );

  return response.data;
};

export const createUserAddress = async (
  userId: string,
  payload: SaveUserAddressRequest,
): Promise<UserAddressMutationResponse> => {
  const response = await axiosAuth.post<UserAddressMutationResponse>(
    userAddressPath(userId),
    payload,
  );

  return response.data;
};

export const updateUserAddress = async (
  userId: string,
  addressId: string,
  payload: SaveUserAddressRequest,
): Promise<UserAddressMutationResponse> => {
  const response = await axiosAuth.put<UserAddressMutationResponse>(
    userAddressPath(userId, addressId),
    payload,
  );

  return response.data;
};

export const deleteUserAddress = async ({
  userId,
  id,
}: {
  userId: string;
  id: string;
}): Promise<UserAddressMutationResponse> => {
  const response = await axiosAuth.delete<UserAddressMutationResponse>(
    userAddressPath(userId, id),
  );

  return response.data;
};

export const setDefaultUserAddress = async (
  userId: string,
  addressId: string,
): Promise<UserAddressMutationResponse> => {
  const response = await axiosAuth.put<UserAddressMutationResponse>(
    `${userAddressPath(userId, addressId)}/default`,
  );

  return response.data;
};
