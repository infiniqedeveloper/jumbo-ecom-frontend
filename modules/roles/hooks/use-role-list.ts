"use client";

import { useIsMutating, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getRoles } from "@/services/roles";
import type { GetRolesParams } from "@/types/roles";

import { ROLE_STATUS_MUTATION_KEY } from "./use-toggle-role-status";

export function useRoleList(params: GetRolesParams, enabled: boolean) {
  const isStatusUpdating =
    useIsMutating({ mutationKey: ROLE_STATUS_MUTATION_KEY }) > 0;
  const { data, isFetching } = useQuery({
    queryKey: queryKeys.roles.list(params),
    queryFn: ({ signal }) => getRoles(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching && !isStatusUpdating : false,
    roles: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
