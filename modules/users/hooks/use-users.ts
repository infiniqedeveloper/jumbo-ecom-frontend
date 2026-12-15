"use client";

import { useIsMutating, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getUsers } from "@/services/users";
import type { GetUsersParams } from "@/types/users";

import { USER_STATUS_MUTATION_KEY } from "./use-toggle-user-status";

export function useUsers(params: GetUsersParams, enabled: boolean) {
  const isStatusUpdating =
    useIsMutating({ mutationKey: USER_STATUS_MUTATION_KEY }) > 0;
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.users.list(params),
    queryFn: ({ signal }) => getUsers(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching && !isStatusUpdating : false,
    isPending,
    users: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
