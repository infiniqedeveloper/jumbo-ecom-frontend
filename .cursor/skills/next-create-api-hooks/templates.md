# API hook templates (Jumbo / next)

Replace `{Entity}`, `{Entities}`, `{entity}`, `{entityKey}`, `{Resource}`, and
service/type imports for the target module. Paths use `@/` (jumbo-main).

Always add `"use client"` at the top of hook files that call React Query.

New hook **files** are kebab-case (`use-create-employee.ts`). Exports stay
camelCase (`useCreateEmployee`). If a camelCase file already exists, update it
in place — do not create a kebab-case duplicate.

---

## Prerequisites (create once if missing)

### `lib/error.ts`

```ts
export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string => {
  if (!error || typeof error !== "object") {
    return fallback;
  }

  const maybeAxios = error as {
    response?: { data?: { message?: string } };
    message?: string;
  };

  return (
    maybeAxios.response?.data?.message ||
    maybeAxios.message ||
    fallback
  );
};
```

### `lib/query.ts`

```ts
import type { QueryClient, QueryKey } from "@tanstack/react-query";

export const invalidateQueries = ({
  queryClient,
  queryKeys,
}: {
  queryClient: QueryClient;
  queryKeys: ReadonlyArray<QueryKey>;
}) => {
  queryKeys.forEach((queryKey) => {
    void queryClient.invalidateQueries({ queryKey });
  });
};
```

### `lib/query-keys.ts` (seed)

```ts
export const queryKeys = Object.freeze({
  // feature blocks merged by /next-create-api-hooks
});
```

### Packages / provider

If missing from `package.json`, install:

- `@tanstack/react-query`
- `sonner`

Ensure a client `QueryClientProvider` (and usually `Toaster` from `sonner`) is
wired under `providers/` and used from the root layout. Do not invent Infico
provider names.

---

## Query keys snippet

```ts
import type { QueryKey } from "@tanstack/react-query";
import type {
  Get{Entities}Params,
  Get{Entity}CustomFieldsFormSchemaParams,
} from "@/types/{entityKey}";

// inside queryKeys object:
{entityKey}: {
  all: [["{entityKey}"]] as QueryKey[],
  list: (params: Get{Entities}Params) => ["{entityKey}", params] as const,
  infinite: (params: Omit<Get{Entities}Params, "offset">) =>
    ["{entityKey}-infinite", params] as const,
  detail: (id: string) => ["{entityKey}", id] as const,
  customFieldsFormSchema: (params: Get{Entity}CustomFieldsFormSchemaParams) =>
    ["{entityKey}-custom-fields-form-schema", params] as const,
},
```

Add one factory per parametric/secondary get. Mutations only need `all` for
invalidation.

---

## 1. Create — `use-create-{entity}.ts`

```ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateQueries } from "@/lib/query";
import { queryKeys } from "@/lib/query-keys";
import { create{Entity} } from "@/services/{entityKey}";

export const useCreate{Entity} = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: create{Entity},

    onSuccess: (response) => {
      if (response?.status) {
        toast.success("{Entity} Created", {
          description: "{Entity} details have been added.",
        });
        onSuccess?.();
        invalidateQueries({
          queryClient,
          queryKeys: queryKeys.{entityKey}.all,
        });
      } else {
        toast.error("Failed to Create {Entity}", {
          description: response?.message || "Please try again.",
        });
      }
    },

    onError: (error) => {
      toast.error("Failed to Create {Entity}", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    create{Entity}: mutateAsync,
  };
};
```

---

## 2. Edit — `use-edit-{entity}.ts`

```ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateQueries } from "@/lib/query";
import { queryKeys } from "@/lib/query-keys";
import { update{Entity} } from "@/services/{entityKey}";

export const useEdit{Entity} = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: update{Entity},

    onSuccess: (response) => {
      if (response?.status) {
        toast.success("{Entity} Updated", {
          description: "{Entity} details have been saved.",
        });
        onSuccess?.();
        invalidateQueries({
          queryClient,
          queryKeys: queryKeys.{entityKey}.all,
        });
      } else {
        toast.error("Failed to Update {Entity}", {
          description: response?.message || "Please try again.",
        });
      }
    },

    onError: (error) => {
      toast.error("Error While Updating {Entity}", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    edit{Entity}: mutateAsync,
  };
};
```

---

## 3. Delete entity — `use-delete-{entity}.ts`

```ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateQueries } from "@/lib/query";
import { queryKeys } from "@/lib/query-keys";
import { delete{Entity} } from "@/services/{entityKey}";

export const useDelete{Entity} = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: delete{Entity},

    onSuccess: (response) => {
      if (response?.status) {
        toast.success("{Entity} Deleted", {
          description: "{Entity} has been removed.",
        });
        onSuccess?.();
        invalidateQueries({
          queryClient,
          queryKeys: queryKeys.{entityKey}.all,
        });
      } else {
        toast.error("Failed to Delete {Entity}", {
          description: response?.message || "Please try again.",
        });
      }
    },

    onError: (error) => {
      toast.error("Error While Deleting {Entity}", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    delete{Entity}: mutateAsync,
  };
};
```

---

## 4. Detail — `use-{entity}.ts` (`enabled` required)

Jumbo detail wrapper: `data.data.{entity}` (e.g. `employee`).

```ts
"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { get{Entity} } from "@/services/{entityKey}";

export const use{Entity} = (id: string, enabled: boolean) => {
  const { data, isFetching, isLoading, isPending, refetch } = useQuery({
    queryKey: queryKeys.{entityKey}.detail(id),
    queryFn: ({ signal }) => get{Entity}(id, signal),
    enabled: enabled && Boolean(id),
  });

  return {
    isLoading: enabled ? isFetching || isLoading || isPending : false,
    {entity}: data?.data?.{entity} ?? null,
    refetch,
  };
};
```

---

## 5. List — `use-{entityKey}.ts` (`enabled` required)

Jumbo list wrapper: `data.data.{entityKey}` (e.g. `employees`). Meta stays on
`ApiResponse` (`data.meta`).

```ts
"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { get{Entities} } from "@/services/{entityKey}";
import type { Get{Entities}Params } from "@/types/{entityKey}";

export const use{Entities} = (
  params: Get{Entities}Params,
  enabled: boolean,
) => {
  const { data, isFetching, isLoading, isPending, refetch } = useQuery({
    queryKey: queryKeys.{entityKey}.list(params),
    queryFn: ({ signal }) => get{Entities}(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching || isLoading || isPending : false,
    {entityKey}: data?.data?.{entityKey} ?? [],
    total: data?.meta?.total ?? 0,
    totalPages: data?.meta?.totalPages ?? 0,
    refetch,
  };
};
```

---

## 6. Infinite — `use-infinite-{entityKey}.ts` (`enabled` required)

Jumbo `BaseParams` uses **offset/limit** (not `page`).

```ts
"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { env } from "@/lib/config";
import { queryKeys } from "@/lib/query-keys";
import { get{Entities} } from "@/services/{entityKey}";
import type { Get{Entities}Params } from "@/types/{entityKey}";

export const useInfinite{Entities} = (
  params: Get{Entities}Params,
  enabled: boolean,
) => {
  const { offset: _offset, ...otherParams } = params;
  const limit = otherParams.limit ?? env.defaultPageSize;

  const {
    data,
    isFetching,
    isLoading,
    isPending,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: queryKeys.{entityKey}.infinite(otherParams),
    queryFn: ({ signal, pageParam = 0 }) =>
      get{Entities}(
        {
          ...otherParams,
          limit,
          offset: pageParam as number,
        },
        signal,
      ),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const offset = Number(lastPage?.meta?.offset);
      const pageLimit = Number(lastPage?.meta?.limit ?? limit);
      const total = Number(lastPage?.meta?.total);

      if (
        !Number.isNaN(offset) &&
        !Number.isNaN(pageLimit) &&
        !Number.isNaN(total) &&
        offset + pageLimit < total
      ) {
        return offset + pageLimit;
      }

      return undefined;
    },
    enabled,
  });

  const {entityKey} =
    data?.pages.flatMap((entry) => entry?.data?.{entityKey} || []) ?? [];
  const total = data?.pages[0]?.meta?.total ?? 0;
  const totalPages = data?.pages[0]?.meta?.totalPages ?? 0;

  return {
    isLoading: enabled ? isFetching || isLoading || isPending : false,
    {entityKey},
    total,
    totalPages,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
};
```

---

## 7. Toggle / status — `use-toggle-{entity}-status.ts`

Prefer the real service name (`toggle{Entity}ActiveInactive`,
`update{Entity}Status`, …). Adapt the active check to the payload or response.

```ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateQueries } from "@/lib/query";
import { queryKeys } from "@/lib/query-keys";
import { toggle{Entity}ActiveInactive } from "@/services/{entityKey}";

export const useToggle{Entity}Status = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: toggle{Entity}ActiveInactive,

    onSuccess: (response) => {
      if (response?.status) {
        const isActive = Boolean(response.data?.{entity}?.isActive);

        toast.success(
          isActive
            ? "{Entity} marked as active"
            : "{Entity} marked as inactive",
          {
            description:
              response.message ||
              (isActive
                ? "{Entity} access has been restored."
                : "{Entity} access has been removed."),
          },
        );
        onSuccess?.();
        invalidateQueries({
          queryClient,
          queryKeys: queryKeys.{entityKey}.all,
        });
      } else {
        toast.error("Failed to Update {Entity} Status", {
          description: response?.message || "Please try again.",
        });
      }
    },

    onError: (error) => {
      toast.error("Error While Updating {Entity} Status", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    toggle{Entity}Status: mutateAsync,
  };
};
```

---

## 8. Upload — `use-upload-{entity}-{resource}.ts`

Example resource: `ProfilePhoto` → `use-upload-employee-profile-photo.ts`

```ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateQueries } from "@/lib/query";
import { queryKeys } from "@/lib/query-keys";
import { upload{Entity}{Resource} } from "@/services/{entityKey}";

export const useUpload{Entity}{Resource} = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: upload{Entity}{Resource},

    onSuccess: (response) => {
      if (response?.status) {
        invalidateQueries({
          queryClient,
          queryKeys: queryKeys.{entityKey}.all,
        });
      } else {
        toast.error("Failed to Upload {Resource}", {
          description: response?.message || "Please try again.",
        });
      }
    },

    onError: (error) => {
      toast.error("Failed to Upload {Resource}", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    upload{Resource}: mutateAsync,
  };
};
```

---

## 9. Delete sub-resource — `use-delete-{entity}-{resource}.ts`

Example: `use-delete-employee-profile-photo.ts`

```ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { invalidateQueries } from "@/lib/query";
import { queryKeys } from "@/lib/query-keys";
import { delete{Entity}{Resource} } from "@/services/{entityKey}";

export const useDelete{Entity}{Resource} = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: delete{Entity}{Resource},

    onSuccess: (response) => {
      if (response?.status) {
        invalidateQueries({
          queryClient,
          queryKeys: queryKeys.{entityKey}.all,
        });
      } else {
        toast.error("Failed to Remove {Resource}", {
          description: response?.message || "Please try again.",
        });
      }
    },

    onError: (error) => {
      toast.error("Failed to Remove {Resource}", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    delete{Resource}: mutateAsync,
  };
};
```

---

## 10. Parametric query — `use-{entity}-{resource}.ts` (`enabled` required)

Example: `use-employee-custom-fields-form-schema.ts`

```ts
"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { get{Entity}{Resource} } from "@/services/{entityKey}";
import type { Get{Entity}{Resource}Params } from "@/types/{entityKey}";

export const use{Entity}{Resource} = (
  params: Get{Entity}{Resource}Params,
  enabled: boolean,
) => {
  // Destructure fields needed for enabled guards
  const { companyId, roleIds } = params;

  const { data, isFetching, isLoading, isPending, refetch } = useQuery({
    queryKey: queryKeys.{entityKey}.{resourceCamel}(params),
    queryFn: ({ signal }) => get{Entity}{Resource}(params, signal),
    enabled: enabled && Boolean(companyId) && Boolean(roleIds),
  });

  return {
    isLoading: enabled ? isFetching || isLoading || isPending : false,
    // Adapt return shape to response.data
    fields: data?.data?.fields ?? [],
    refetch,
  };
};
```

Always register a dedicated query-key factory for this get. Guard `enabled`
with every required param.

---

## 11. Profile / me — `use-me.ts` (`enabled` required)

Import `getMe` from the real Jumbo service (`@/services/dashboard`,
`@/services/auth`, or `@/services/profile` — match the project).

```ts
"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getMe } from "@/services/dashboard";

export const useMe = (enabled: boolean) => {
  const { data, refetch, isLoading } = useQuery({
    queryKey: queryKeys.me.profile(),
    queryFn: ({ signal }) => getMe(signal),
    enabled,
  });

  return {
    profile: data?.data ?? null,
    isLoading: enabled ? isLoading : false,
    refetchProfile: refetch,
  };
};
```

Register under query keys:

```ts
me: {
  all: [["me"]] as QueryKey[],
  profile: () => ["me", "profile"] as const,
},
```

---

## 12. Auth / side-effect mutation — `use-send-otp.ts`

No query-key registration. Example matches Jumbo `services/auth.ts` +
`axiosBase` send-otp.

```ts
"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import { sendOtp } from "@/services/auth";

export const useSendOtp = (onSuccess?: () => void) => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: sendOtp,

    onSuccess: (response) => {
      if (response?.status) {
        toast.success("OTP Sent", {
          description: response.message || "OTP sent successfully.",
        });
        onSuccess?.();
      } else {
        toast.error("Failed to Send OTP", {
          description: response?.message || "Please try again.",
        });
      }
    },

    onError: (error) => {
      toast.error("Failed to Send OTP", {
        description: getErrorMessage(
          error,
          "Something went wrong. Please try again.",
        ),
      });
    },
  });

  return {
    isLoading: isPending,
    sendOtp: mutateAsync,
  };
};
```

---

## Example map: `employees` service → hooks

| Service fn | Case | Hook file | Export |
|------------|------|-----------|--------|
| `createEmployee` | Create | `use-create-employee.ts` | `useCreateEmployee` |
| `updateEmployee` | Edit | `use-edit-employee.ts` | `useEditEmployee` |
| `deleteEmployee` | Delete | `use-delete-employee.ts` | `useDeleteEmployee` |
| `getEmployee` | Detail | `use-employee.ts` | `useEmployee` |
| `getEmployees` | List + Infinite | `use-employees.ts`, `use-infinite-employees.ts` | `useEmployees`, `useInfiniteEmployees` |
| `toggleEmployeeActiveInactive` | Toggle | `use-toggle-employee-status.ts` | `useToggleEmployeeStatus` |
| `uploadEmployeeProfilePhoto` | Upload | `use-upload-employee-profile-photo.ts` | `useUploadEmployeeProfilePhoto` |
| `deleteEmployeeProfilePhoto` | Delete sub-resource | `use-delete-employee-profile-photo.ts` | `useDeleteEmployeeProfilePhoto` |
| `getEmployeeCustomFieldsFormSchema` | Parametric | `use-employee-custom-fields-form-schema.ts` | `useEmployeeCustomFieldsFormSchema` |

## Example map: `auth` service → hooks

| Service fn | Case | Hook file | Export |
|------------|------|-----------|--------|
| `sendOtp` | Auth / side-effect | `use-send-otp.ts` | `useSendOtp` |
| `verifyOtp` / `login` / `refreshToken` | Auth / side-effect | `use-verify-otp.ts` / `use-login.ts` / … | `useVerifyOtp` / `useLogin` / … |
