# Next Setup Project — Templates

Canonical templates for:

`.cursor/skills/next-setup-project/SKILL.md`

Use these templates exactly when creating missing foundation files.

Do not overwrite existing non-empty implementations.

Do not add feature-specific logic to these templates.

---

# Environment

## `.env`

```env
NEXT_PUBLIC_DEFAULT_PAGE_SIZE=10
```

## `.env.example`

```env
NEXT_PUBLIC_DEFAULT_PAGE_SIZE=10
```

---

# Gitignore

Required environment rules:

```gitignore
# env files
.env*
!.env.example
```

Do not ignore:

```text
package-lock.json
```

---

# Config

## `lib/config.ts`

```ts
export const env = {
  // App Config
  defaultPageSize: Number(process.env.NEXT_PUBLIC_DEFAULT_PAGE_SIZE) || 10,
} as const;
```

---

# Global CSS

## `app/globals.css`

Default version when the user does not provide custom brand colors:

```css
@import "tailwindcss";

@theme inline {
  /* Brand */
  --color-brand-primary: #e1251b;
  --color-brand-primary-hover: #c91d15;
  --color-brand-primary-light: #fce9e8;

  --color-brand-secondary: #1f2937;
  --color-brand-secondary-light: #4b5563;

  --color-brand-accent: #f2b61d;
  --color-brand-accent-light: #fce9b2;
}

html,
body {
  overscroll-behavior: none;
}

@layer utilities {
  /* Hide scrollbar for Chrome, Safari and Opera */
  ::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  * {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
}

input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type="number"] {
  -moz-appearance: textfield;
}
```

## Brand Color Rules

Always define all seven variables:

```css
--color-brand-primary
--color-brand-primary-hover
--color-brand-primary-light
--color-brand-secondary
--color-brand-secondary-light
--color-brand-accent
--color-brand-accent-light
```

Default values:

```text
Primary: #e1251b
Primary Hover: #c91d15
Primary Light: #fce9e8

Secondary: #1f2937
Secondary Light: #4b5563

Accent: #f2b61d
Accent Light: #fce9b2
```

If the user provides all seven colors, replace all seven default values.

If the user provides only the three base colors:

```text
Primary
Secondary
Accent
```

replace only:

```css
--color-brand-primary
--color-brand-secondary
--color-brand-accent
```

Keep the default values for:

```css
--color-brand-primary-hover
--color-brand-primary-light
--color-brand-secondary-light
--color-brand-accent-light
```

Do not add additional brand color variables.

Do not remove any of the seven variables.

---

# Routes

## `constants/routes.ts`

```ts
export const ROUTES = {
  AUTH: {
    SEND_OTP: "/send-otp",
    VERIFY_OTP: "/verify-otp",
  },
  DASHBOARD: "/",
} as const;
```

Add feature-specific routes only when the corresponding feature is created.

---

# Base Types

## `types/base.d.ts`

```ts
export interface ApiResponse<TData> {
  statusCode: number;

  status: boolean;

  message: string;

  data: TData;

  meta: Meta;
}

export interface Meta {
  total: number;

  page: number;

  limit: number;

  offset: number;

  totalPages: number;
}

export type SortOrder = "ASC" | "DESC";

export interface BaseParams {
  offset?: number;

  limit?: number;

  search?: string;

  searchText?: string;

  isActive?: boolean;

  sortBy?: string;

  sortOrder?: SortOrder;
}
```

---

# Auth Types

## `types/auth.d.ts`

```ts
export interface SendOtpRequest {
  contactNo: string;
}

export interface VerifyOtpRequest {
  contactNo: string;

  otp: string;
}

export interface CompanyEmployeeRole {
  id: string;

  name: string;

  slug: string;
}

export interface AuthUser {
  id: string;

  firstName: string;

  lastName: string;

  email: string;

  contactNo: string;

  companyEmployeeRole: CompanyEmployeeRole;
}

export interface MeResponse {
  user: AuthUser;
}

export interface AuthContextType {
  contactNo: string;

  setContactNo: (value: string) => void;

  hasToken: boolean;

  isAuthenticated: boolean;

  user: AuthUser | null;

  userRole: CompanyEmployeeRole["slug"] | null;

  setAuthProfile: (profile: MeResponse | null) => void;

  handleLogin: (token: string, refreshToken: string) => void;

  handleLogout: () => void;
}
```

Do not add future Auth fields unless an actual feature requires them.

---

# Dashboard Types

## `types/dashboard.d.ts`

Leave empty.

---

# Services

## `services/auth.ts`

Leave empty.

## `services/dashboard.ts`

Leave empty.

---

# Common Hook — Collapsible

## `hooks/use-collapsible.ts`

```ts
"use client";

import { useState } from "react";

export function useCollapsible(defaultCollapsed = false) {
  const [isCollapsed, setCollapsed] = useState(defaultCollapsed);

  return { isCollapsed, setCollapsed };
}
```

---

# Common Hook — Listing Search

## `hooks/use-listing-search.ts`

```ts
import { useCallback } from "react";

type UseListingSearchOptions = {
  search?: string;

  updateListing: (
    key: "search" | "currentPage",
    value: string | number,
  ) => void;
};

export function useListingSearch({
  search = "",
  updateListing,
}: UseListingSearchOptions) {
  const handleSearchChange = useCallback(
    (value: string) => {
      const nextTrimmed = value.trim();

      const prevTrimmed = search.trim();

      updateListing("search", value);

      if (nextTrimmed !== prevTrimmed) {
        updateListing("currentPage", 1);
      }
    },
    [search, updateListing],
  );

  return { handleSearchChange };
}
```

---

# Common Hook — Modal

## `hooks/use-modal.ts`

```ts
import { useCallback, useState } from "react";

export type ModalState<TType extends string, TData> = {
  type: TType | null;

  data: TData | null;
};

const closedModalState = <TType extends string, TData>(): ModalState<
  TType,
  TData
> => ({
  type: null,

  data: null,
});

export function useModal<TType extends string, TData = void>() {
  const [modal, setModal] =
    useState<ModalState<TType, TData>>(closedModalState);

  const openModal = useCallback((type: TType, data?: TData) => {
    setModal({
      type,

      data: (data ?? null) as TData | null,
    });
  }, []);

  const closeModal = useCallback(() => {
    setModal(closedModalState);
  }, []);

  const setOpen = useCallback(
    (open: boolean) => {
      if (!open) closeModal();
    },
    [closeModal],
  );

  const isOpen = useCallback(
    (type: TType) => modal.type === type,
    [modal.type],
  );

  return {
    modal,

    openModal,

    closeModal,

    setOpen,

    isOpen,

    isAnyOpen: modal.type !== null,
  };
}
```

---

# Common Hook — Pagination Params

## `hooks/use-pagination-params.ts`

```ts
import { useMemo } from "react";

import { env } from "@/lib/config";

import type { SortOrder } from "@/types/base";

type UsePaginationParamsOptions<TStatus extends string = string> = {
  currentPage: number;

  pageSize?: number;

  search?: string;

  sortBy?: string;

  sortOrder?: SortOrder;

  status?: TStatus;
};

export function usePaginationParams<TStatus extends string = string>({
  currentPage,

  pageSize = env.defaultPageSize,

  search,

  sortBy,

  sortOrder,

  status,
}: UsePaginationParamsOptions<TStatus>) {
  const trimmedSearch = search?.trim();

  return useMemo(
    () => ({
      offset: (currentPage - 1) * pageSize,

      limit: pageSize,

      ...(trimmedSearch ? { search: trimmedSearch } : {}),

      ...(sortBy && sortOrder ? { sortBy, sortOrder } : {}),

      ...(status ? { status } : {}),
    }),
    [
      currentPage,
      pageSize,
      trimmedSearch,
      sortBy,
      sortOrder,
      status,
    ],
  );
}
```

---

# Common Hook — Table Sorting

## `hooks/use-table-sorting.ts`

```ts
import {
  useCallback,
  useMemo,
  type SetStateAction,
} from "react";

import type { DataTableSort } from "@/components/common/data-table";

import type { SortOrder } from "@/types/base";

type UseTableSortingOptions = {
  sortBy?: string;

  orderBy?: SortOrder;

  updateListing: (
    key: "sortBy" | "orderBy" | "currentPage",
    value: string | SortOrder | undefined | number,
  ) => void;

  columnToApiSort?: Record<string, string>;
};

export function useTableSorting({
  sortBy,

  orderBy,

  updateListing,

  columnToApiSort = {},
}: UseTableSortingOptions) {
  const toApiSortBy = useCallback(
    (columnId: string) =>
      columnToApiSort[columnId] ?? columnId,
    [columnToApiSort],
  );

  const toColumnSortId = useCallback(
    (apiSortBy: string) => {
      const match = Object.entries(columnToApiSort).find(
        ([, apiField]) => apiField === apiSortBy,
      );

      return match?.[0] ?? apiSortBy;
    },
    [columnToApiSort],
  );

  const sorting = useMemo((): DataTableSort[] => {
    if (!sortBy || !orderBy) {
      return [];
    }

    return [
      {
        id: toColumnSortId(sortBy),
        desc: orderBy === "DESC",
      },
    ];
  }, [sortBy, orderBy, toColumnSortId]);

  const setSorting = useCallback(
    (updater: SetStateAction<DataTableSort[]>) => {
      const next =
        typeof updater === "function"
          ? updater(sorting)
          : updater;

      const active = next[0];

      if (!active) {
        updateListing("sortBy", undefined);

        updateListing("orderBy", undefined);
      } else {
        updateListing(
          "sortBy",
          toApiSortBy(active.id),
        );

        updateListing(
          "orderBy",
          (active.desc ? "DESC" : "ASC") as SortOrder,
        );
      }

      updateListing("currentPage", 1);
    },
    [sorting, updateListing, toApiSortBy],
  );

  return {
    sorting,

    setSorting,
  };
}
```

Do not create a fake DataTable component only to satisfy this hook.

---

# Listing Context

## `contexts/listing-context.tsx`

```tsx
"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type ListingStore = Record<string, unknown>;

interface ListingContextValue {
  setModuleState: (
    module: string,
    newState: unknown,
  ) => void;

  consumeModuleState: <T>(
    module: string,
  ) => T | null;

  peekModuleState: <T>(
    module: string,
  ) => T | null;
}

const ListingContext = createContext<
  ListingContextValue | undefined
>(undefined);

export const ListingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [listingState, setListingState] =
    useState<ListingStore>({});

  const listingStateRef =
    useRef<ListingStore>({});

  useEffect(() => {
    listingStateRef.current = listingState;
  }, [listingState]);

  const setModuleState = useCallback(
    (module: string, newState: unknown) => {
      setListingState((prev) => {
        const next = {
          ...prev,

          [module]: newState,
        };

        listingStateRef.current = next;

        return next;
      });
    },
    [],
  );

  const consumeModuleState = useCallback(
    <T,>(module: string): T | null => {
      const state =
        listingStateRef.current[module] as
          | T
          | undefined;

      if (!state) return null;

      setListingState((prev) => {
        const copy = { ...prev };

        delete copy[module];

        listingStateRef.current = copy;

        return copy;
      });

      return state;
    },
    [],
  );

  const peekModuleState = useCallback(
    <T,>(module: string): T | null => {
      return (
        (listingStateRef.current[module] as
          | T
          | undefined) ?? null
      );
    },
    [],
  );

  return (
    <ListingContext.Provider
      value={{
        setModuleState,

        consumeModuleState,

        peekModuleState,
      }}
    >
      {children}
    </ListingContext.Provider>
  );
};

export const useListing = () => {
  const ctx = useContext(ListingContext);

  if (!ctx) {
    throw new Error(
      "useListing must be used inside a ListingProvider",
    );
  }

  return ctx;
};

export const useListingState = <
  T extends Record<string, unknown>,
>(
  module: string,

  defaults: T,
): [
  T,

  () => void,

  <K extends keyof T>(
    key: K,
    value: T[K],
  ) => void,

  React.Dispatch<React.SetStateAction<T>>,
] => {
  const {
    setModuleState,

    consumeModuleState,

    peekModuleState,
  } = useListing();

  const [state, setState] = useState<T>(() => {
    const saved =
      peekModuleState<Partial<T>>(module);

    return saved
      ? ({ ...defaults, ...saved } as T)
      : defaults;
  });

  const stateRef = useRef<T>(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    consumeModuleState(module);
  }, [consumeModuleState, module]);

  const saveState = useCallback(() => {
    setModuleState(module, stateRef.current);
  }, [module, setModuleState]);

  const updateListing = useCallback(
    <K extends keyof T>(
      key: K,
      value: T[K],
    ) => {
      setState((prev) => ({
        ...prev,

        [key]: value,
      }));
    },
    [],
  );

  return [
    state,

    saveState,

    updateListing,

    setState,
  ];
};
```

---

# Auth Provider

## `providers/auth-provider.tsx`

```tsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import { useQueryClient } from "@tanstack/react-query";

import {
  deleteCookie,
  getCookie,
  setCookie,
} from "cookies-next";

import type {
  AuthContextType,
  AuthUser,
  CompanyEmployeeRole,
  MeResponse,
} from "@/types/auth";

const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const router = useRouter();

  const queryClient = useQueryClient();

  const getCookieSafeOptions = () => {
    const isSecure =
      typeof window !== "undefined" &&
      window.location.protocol === "https:";

    return {
      path: "/",

      secure: isSecure,

      sameSite: "lax" as const,
    };
  };

  const [contactNo, setContactNo] =
    useState<string>("");

  const [hasToken, setHasToken] =
    useState(false);

  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  const [user, setUser] =
    useState<AuthUser | null>(null);

  const [userRole, setUserRole] =
    useState<CompanyEmployeeRole["slug"] | null>(
      null,
    );

  useEffect(() => {
    setHasToken(
      Boolean(getCookie("accessToken")),
    );
  }, []);

  const setAuthProfile = useCallback(
    (profile: MeResponse | null) => {
      const nextUser =
        profile?.user ?? null;

      setUser(nextUser);

      setUserRole(
        nextUser?.companyEmployeeRole?.slug ??
          null,
      );

      setIsAuthenticated(
        Boolean(nextUser),
      );
    },
    [],
  );

  const handleLogin = useCallback(
    (
      token: string,
      refreshToken: string,
    ) => {
      const cookieBaseOptions =
        getCookieSafeOptions();

      setCookie(
        "accessToken",
        token,
        {
          maxAge: 60 * 60 * 24 * 7,

          ...cookieBaseOptions,
        },
      );

      setCookie(
        "refreshToken",
        refreshToken,
        {
          maxAge: 60 * 60 * 24 * 7,

          ...cookieBaseOptions,
        },
      );

      setHasToken(true);

      router.push("/");
    },
    [router],
  );

  const handleLogout = useCallback(() => {
    deleteCookie("accessToken");

    deleteCookie("refreshToken");

    setHasToken(false);

    setIsAuthenticated(false);

    setContactNo("");

    setUser(null);

    setUserRole(null);

    queryClient.clear();

    router.push("/send-otp");
  }, [queryClient, router]);

  return (
    <AuthContext.Provider
      value={{
        contactNo,

        setContactNo,

        hasToken,

        isAuthenticated,

        user,

        userRole,

        setAuthProfile,

        handleLogin,

        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error(
      "useAuth must be used inside an AuthProvider",
    );
  }

  return ctx;
};
```

---

# Dashboard Module

## `modules/dashboard/index.tsx`

```tsx
export default function Dashboard() {
  return <div>Dashboard</div>;
}
```

---

# Auth Layout

## `app/(auth)/layout.tsx`

```tsx
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
```

---

# Send OTP Page

## `app/(auth)/send-otp/page.tsx`

```tsx
export default function SendOtpPage() {
  return <div>Send OTP</div>;
}
```

---

# Verify OTP Page

## `app/(auth)/verify-otp/page.tsx`

```tsx
export default function VerifyOtpPage() {
  return <div>Verify OTP</div>;
}
```

---

# Protected Layout

## `app/(protected)/layout.tsx`

```tsx
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
```

---

# Protected Dashboard Page

## `app/(protected)/page.tsx`

```tsx
import Dashboard from "@/modules/dashboard";

export default function DashboardPage() {
  return <Dashboard />;
}
```

---

# Root Layout

## `app/layout.tsx`

Use only when a root layout does not already exist.

```tsx
import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Jumbo",
  description: "Jumbo application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

Do not overwrite an existing root layout.

---

# Loading

Always create these two files. Do not wrap `page.tsx` in `Suspense`. Do not add a `loading.tsx` next to each feature page.

## `app/(protected)/loading.tsx`

```tsx
import DashboardSkeleton from "@/modules/dashboard/components/dashboard-skeleton";

export default function Loading() {
  return <DashboardSkeleton shouldLayoutExclude />;
}
```

## `app/(auth)/loading.tsx`

```tsx
import AuthSkeleton from "@/modules/auth/components/auth-skeleton";

export default function Loading() {
  return <AuthSkeleton />;
}
```

---

# Error

## `error.tsx`

Only create when route-level error handling is actually required.

```tsx
"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };

  reset: () => void;
}) {
  return (
    <div>
      <p>Something went wrong.</p>

      <button onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
```

---

# Not Found

## `not-found.tsx`

Only create when custom not-found handling is actually required.

```tsx
export default function NotFound() {
  return <div>Not Found</div>;
}
```

---

# Public Directories

Create:

```text
public/
├── images/
└── icons/
```

No placeholder files are required.

---

# Template Rules

- Preserve existing non-empty implementations.
- Use exact templates for missing foundation files.
- Do not add feature-specific logic.
- Do not add API calls.
- Do not add validation.
- Do not add business logic.
- Do not add speculative Auth state.
- Use `contactNo`, not `mobileNumber`.
- Keep services empty.
- Keep dashboard minimal.
- Keep auth module folders empty.
- Keep common hooks generic.
- Do not create `middleware.ts` during initial setup.
- Always create `app/(protected)/loading.tsx` and `app/(auth)/loading.tsx`.
- Do not wrap `page.tsx` in `Suspense`.
- Do not automatically create `error.tsx` or `not-found.tsx`.
- Do not create placeholder assets.
- Always define all seven brand color variables.
- Use user-provided brand colors when available.
- If only three base colors are provided, use defaults for missing variants.
- If no brand colors are provided, use the default Jumbo colors.
- Do not add additional brand color variables unless explicitly requested.
- Do not add component-specific styles to `globals.css`.