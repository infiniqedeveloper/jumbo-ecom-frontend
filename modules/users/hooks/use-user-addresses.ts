"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getUserAddresses } from "@/services/user-addresses";
import type { GetUserAddressesParams } from "@/types/user-addresses";

export function useUserAddresses(
  userId: string,
  params: GetUserAddressesParams,
  enabled: boolean,
) {
  const { data, isFetching } = useQuery({
    queryKey: queryKeys.userAddresses.list(userId, params),
    queryFn: ({ signal }) => getUserAddresses(userId, params, signal),
    enabled: enabled && Boolean(userId),
  });

  return {
    isLoading: enabled ? isFetching : false,
    addresses: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
