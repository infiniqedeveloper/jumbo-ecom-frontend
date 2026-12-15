"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getUserAddresses } from "@/services/user-addresses";
import type { GetUserAddressesParams } from "@/types/user-addresses";

export function useUserAddresses(
  params: GetUserAddressesParams,
  enabled: boolean,
) {
  const { data, isFetching } = useQuery({
    queryKey: queryKeys.userAddresses.list(params),
    queryFn: ({ signal }) => getUserAddresses(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching : false,
    addresses: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
