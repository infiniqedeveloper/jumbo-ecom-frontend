# Worked Example: Employees (reference module)

Canonical Jumbo shape (same family as jumbo-authorized-admin):

- `services/employees.ts`
- `types/employees.d.ts`
- `types/base.d.ts` — shared `ApiResponse` / `Meta` / `BaseParams` / `SortOrder`
- `services/axios-auth.ts` — `axiosAuth` (Bearer cookie + 401 refresh) for
  protected modules like employees
- `services/axios-base.ts` — `axiosBase` (Basic `clientId:clientSecret`) for
  public / auth flows (not used in the employees example below)

## User prompt

```text
/next-create-service employees
Swagger: https://api.example.com/docs-json
```

## Operations covered (all verbs — not list-only)

| Method | Path | Service fn |
|---|---|---|
| GET | `/authorized/employees` | `getEmployees` |
| GET | `/authorized/employee-roles` | `getEmployeeRoles` |
| POST | `/authorized/employees` | `createEmployee` |
| PUT | `/authorized/employees/{id}` | `updateEmployee` |
| DELETE | `/authorized/employees/{id}` | `deleteEmployee` |
| PUT | `/authorized/employees/{id}/active-inactive` | `toggleEmployeeActiveInactive` |

Envelope on success responses uses shared `ApiResponse` / `Meta` from
`types/base.d.ts`. Feature types model only `data` (+ request bodies / params).

## Existing-file behavior

| Situation | Action |
|---|---|
| Files do not exist | Create `services/employees.ts` and `types/employees.d.ts` |
| Files already exist | Update those same files — add/change ops and interfaces from Swagger |
| Never | Create `employees.service.ts` or a second types file |

## Types excerpt (`types/employees.d.ts`)

```ts
import type { BaseParams, SortOrder } from "./base";

export interface EmployeeRole {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface Employee {
  id: string;
  isActive: boolean;
  firstName: string;
  lastName: string;
  fullName: string;
  contactNo: string;
  email: string;
  image: string | null;
  authorizedDealerEmployeeRoleId?: string;
  authorizedDealerEmployeeRole?: EmployeeRole;
  createdAt: string;
  updatedAt: string | null;
}

export interface CreateEmployeeRequest {
  firstName: string;
  lastName: string;
  contactNo: string;
  email?: string;
  image?: string;
  authorizedDealerEmployeeRoleId: string;
}

export type UpdateEmployeeRequest = Partial<CreateEmployeeRequest>;

export interface EmployeeResponse {
  employee: Employee;
}

export interface EmployeesResponse {
  employees: Employee[];
}

export interface GetEmployeesParams extends BaseParams {}

export interface EmployeeRolesResponse {
  roles: EmployeeRole[];
}

export interface GetEmployeeRolesParams extends BaseParams {}

export type EmployeesListingState = {
  currentPage: number;
  search?: string;
  sortBy?: string;
  sortOrder?: SortOrder;
};
```

## Service excerpt (`services/employees.ts`)

```ts
import { ApiResponse } from "@/types/base";
import {
  CreateEmployeeRequest,
  EmployeeResponse,
  EmployeeRolesResponse,
  EmployeesResponse,
  GetEmployeeRolesParams,
  GetEmployeesParams,
  UpdateEmployeeRequest,
} from "@/types/employees";
import axiosAuth from "./axios-auth";

export const getEmployees = async (
  params?: GetEmployeesParams,
  signal?: AbortSignal,
): Promise<ApiResponse<EmployeesResponse>> => {
  const response = await axiosAuth.get("/authorized/employees", {
    params,
    signal,
  });
  return response.data;
};

export const getEmployeeRoles = async (
  params?: GetEmployeeRolesParams,
  signal?: AbortSignal,
): Promise<ApiResponse<EmployeeRolesResponse>> => {
  const response = await axiosAuth.get("/authorized/employee-roles", {
    params,
    signal,
  });
  return response.data;
};

export const createEmployee = async (
  payload: CreateEmployeeRequest,
): Promise<ApiResponse<EmployeeResponse>> => {
  const response = await axiosAuth.post("/authorized/employees", payload);
  return response.data;
};

export const updateEmployee = async ({
  id,
  payload,
}: {
  id: string;
  payload: UpdateEmployeeRequest;
}): Promise<ApiResponse<EmployeeResponse>> => {
  const response = await axiosAuth.put(`/authorized/employees/${id}`, payload);
  return response.data;
};

export const deleteEmployee = async (
  id: string,
): Promise<ApiResponse<void>> => {
  const response = await axiosAuth.delete(`/authorized/employees/${id}`);
  return response.data;
};

export const toggleEmployeeActiveInactive = async (
  id: string,
): Promise<ApiResponse<EmployeeResponse>> => {
  const response = await axiosAuth.put(
    `/authorized/employees/${id}/active-inactive`,
  );
  return response.data;
};
```

## Decisions illustrated

- Full module surface: GET / POST / PUT / DELETE / secondary GET — not listing only
- Update-in-place when `services/employees.ts` or `types/employees.d.ts`
  already exists
- Envelope reused via `ApiResponse<T>`; feature file models `data` wrappers +
  requests (`EmployeesResponse`, `EmployeeResponse`)
- Protected module uses default import `axiosAuth` from `./axios-auth` (Bearer +
  refresh). Public/auth modules would use `axiosBase` from `./axios-base`
  (Basic client credentials) instead — never invent other clients
- Service does not set `Authorization` or touch cookies/`env`; the axios client
  owns that
- Transport-only service returns `response.data`

## Auth / public module note (`axiosBase`)

For login, OTP, refresh-token, and similar unauthenticated endpoints:

```ts
import { ApiResponse } from "@/types/base";
import { SendOtpRequest, SendOtpResponse } from "@/types/auth";
import axiosBase from "./axios-base";

export const sendOtp = async (
  payload: SendOtpRequest,
): Promise<ApiResponse<SendOtpResponse>> => {
  const response = await axiosBase.post("/auth/send-otp", payload);
  return response.data;
};
```
