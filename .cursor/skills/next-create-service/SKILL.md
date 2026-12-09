---
name: next-create-service
description: >-
  Create or update a full module API service under services/ and data
  interfaces under types/ from a module name plus Swagger/OpenAPI. Covers GET,
  POST, PUT, PATCH, DELETE, upload, and related ops — not list-only. Reuses
  ApiResponse/Meta/BaseParams/SortOrder from types/base.d.ts and updates
  existing files in place. Use for /next-create-service or when asked to
  create/update a module service from Swagger.
---

# Create Service (from Module + Swagger)

Create or **update** a transport-only module service in `services/` and matching
data interfaces in `types/`.

Reference shape (Jumbo admin family):

- `services/employees.ts`
- `types/employees.d.ts`
- Shared envelope: `types/base.d.ts` (`ApiResponse`, `Meta`, `BaseParams`, `SortOrder`)
- Axios clients (both exist — use these only):
  - `services/axios-auth.ts` → default export `axiosAuth` (Bearer + refresh)
  - `services/axios-base.ts` → default export `axiosBase` (Basic client credentials)

The user supplies the **module name** and a **Swagger/OpenAPI link** (or pasted
OpenAPI JSON).

## Scope — all HTTP methods

This skill is **not** list-only. Generate every selected operation from Swagger:

| Method | Typical service fn |
|---|---|
| `GET` (collection) | `get{Entities}` |
| `GET` (by id / detail) | `get{Entity}` / `get{Entity}ById` |
| `POST` (create / upload) | `create{Entity}` / `upload{Entity}{Resource}` |
| `PUT` | `update{Entity}` / action endpoints (`accept{Entity}`, `toggle…`) |
| `PATCH` | `update{Entity}` / `update{Entity}Status` (when Swagger uses PATCH) |
| `DELETE` | `delete{Entity}` / `delete{Entity}{Resource}` |

Also include secondary GETs (roles, options, config) when present in the spec
for that module.

## Prompt shape

- `/next-create-service employees`
- `create service for transporters from this swagger: <url>`
- `update orders service — swagger: <url>`

If the module name is missing, ask for it before writing files.

## Workflow (do not skip)

```
Task Progress:
- [ ] 1. Normalize module name (plural kebab-case)
- [ ] 2. Check whether services/<module>.ts and types/<module>.d.ts already exist
- [ ] 3. Ask for Swagger/OpenAPI URL (or pasted spec) if not provided
- [ ] 4. Fetch/parse the spec; collect ALL methods for that module (GET/POST/PUT/PATCH/DELETE/…)
- [ ] 5. Confirm axios client (`axiosAuth` vs `axiosBase` per §3b) + endpoint set if ambiguous
- [ ] 6. Create OR update types/<module>.d.ts (data payloads + request bodies only)
- [ ] 7. Create OR update services/<module>.ts (transport-only, all ops)
- [ ] 8. Verify imports/lints; summarize created vs updated
```

### 1. Module naming

Always plural kebab-case for both service and type files (same as next-create-module).

| Input | Files |
|---|---|
| `employee` / `employees` | `services/employees.ts`, `types/employees.d.ts` |
| `end user` / `end-users` | `services/end-users.ts`, `types/end-users.d.ts` |
| `payment term` | `services/payment-terms.ts`, `types/payment-terms.d.ts` |

Do not use Infico scoped names like `company-users` unless that is the real
API module name in this project.

### 2. Existing files — update, never duplicate

Before writing:

1. If `services/<module>.ts` **exists** → **do not create a new file**. Diff
   Swagger against current exports and **update** the same file:
   - add missing functions
   - update signatures/paths/types when the API changed
   - remove or stop generating only what the user explicitly asks to drop
2. If `types/<module>.d.ts` **exists** → **do not create a new file**. Merge
   into the same file:
   - add missing interfaces/types
   - update fields when Swagger schemas changed
   - keep unrelated existing types that are still used
3. If neither exists → create both files once.
4. Never invent parallel names (`employees.service.ts`, `employees-api.d.ts`,
   `employee.ts`) when the canonical plural file already exists.

### 3. Ask for API details

If Swagger/OpenAPI is missing, ask:

1. Swagger / OpenAPI URL (preferred), **or** pasted OpenAPI JSON / endpoint list
2. Tag / path prefix when the spec is large (e.g. `/authorized/…`)
3. Axios client when unclear — pick from the two clients below (never invent a third)

Do **not** invent endpoints. Only generate functions present in Swagger (or
explicitly pasted by the user).

### 3b. Axios clients — source of truth

Both clients live under `services/` and share `baseURL: env.apiUrl` from
`@/lib/config`. Module services **import the default export** and must **not**
set `Authorization`, read cookies, or call `process.env` themselves — the
clients own that.

| Client | File | Auth | When to use |
|---|---|---|---|
| `axiosAuth` | `services/axios-auth.ts` | `Bearer` from `accessToken` cookie; on `401` calls `refreshToken` from `services/auth`, updates cookies, retries; on refresh failure clears tokens and redirects to `/send-otp` | **Default** for protected / authorized module APIs |
| `axiosBase` | `services/axios-base.ts` | `Basic` from `btoa(\`${env.clientId}:${env.clientSecret}\`)` on every request | Public / pre-login flows (`login`, OTP, send-otp, refresh-token, and other unauthenticated auth endpoints) |

```ts
// Protected module (default)
import axiosAuth from "./axios-auth";

// Public / auth module
import axiosBase from "./axios-base";
```

Hard rules for client choice:

- Protected CRUD modules (employees, orders, …) → `axiosAuth`
- Auth / public endpoints that must not depend on a user Bearer token → `axiosBase`
- If the user does not specify and the module is not auth/public → use `axiosAuth`
- Do **not** invent Infico-style clients (`company-axios`, `product-axios`,
  `warehouse-axios`, bare `axios.ts`, etc.)
- Do **not** duplicate interceptors, refresh logic, or Basic/Bearer headers inside
  generated module services

### 4. Read Swagger — every operation

Fetch OpenAPI JSON/YAML. From **each** selected operation extract:

- HTTP method (`get` / `post` / `put` / `patch` / `delete`)
- Path + path params
- Query params / request body schema
- Success response schema (`200` / `201` / …)
- Whether the Jumbo envelope is used (`statusCode`, `status`, `message`,
  `data`, `meta`)

If the response uses the shared envelope, **type only `data`**. Service return
types are `Promise<ApiResponse<TData>>`.

### 5. Types — data + request bodies only

Create or update `types/<module>.d.ts`.

**Reuse from `types/base.d.ts` — never redeclare:**

```ts
import type { BaseParams, SortOrder } from "./base";
```

(`ApiResponse` is imported in the **service**, not re-modeled in the feature
types file.)

| Envelope field | Action |
|---|---|
| `statusCode`, `status`, `message` | Do not model — `ApiResponse<T>` |
| `meta` | Do not model — `Meta` inside `ApiResponse` |
| `data` | Model this object / array wrapper only |

Also model:

- Query params: `Get{Entities}Params extends BaseParams`
- Request bodies: `Create{Entity}Request`, `Update{Entity}Request`, …
- List/detail wrappers when the API returns them (Jumbo style):
  - `EmployeesResponse { employees: Employee[] }`
  - `EmployeeResponse { employee: Employee }`
- Root entity: singular PascalCase (`Employee`)
- Nested objects: clear domain names (`EmployeeRole`)
- Sort fields: `SortOrder` only
- Imports at the **top** of the file
- Never `any`
- Present-but-`null` → `| null`; optional `?` only when the key can be absent

Do **not** export feature-level `ApiResponse` / `Meta` interfaces.

If `types/base.d.ts` is missing, create it once with the shared envelope
(`ApiResponse`, `Meta`, `BaseParams`, `SortOrder`) before feature types — do
not inline those into the module file.

### 6. Service — transport only (all verbs)

Create or update `services/<module>.ts` following the employees pattern:

```ts
import { ApiResponse } from "@/types/base";
import {
  CreateEmployeeRequest,
  EmployeeResponse,
  EmployeesResponse,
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
```

Hard rules:

- Named exports only
- Import default `axiosAuth` from `./axios-auth` or `axiosBase` from
  `./axios-base` (see §3b) — never create a new axios instance in the module
  service
- Do not set `Authorization` / cookies / `env.*` in the module service; clients
  already attach Basic (`axiosBase`) or Bearer + refresh (`axiosAuth`)
- Use the HTTP verb Swagger specifies (`put` vs `patch`) — do not collapse them
- GET ops: optional `signal?: AbortSignal`
- Return `response.data` typed as `Promise<ApiResponse<…>>`
- Transport only — no UI, toasts, React Query, or business mapping
- Cover the full module surface from Swagger (list + detail + create + update +
  status + delete + upload + secondary GETs), not just listing
- Paths must match Swagger (often `/authorized/…` or `/auth/…` in Jumbo APIs)

### 7. After generating

- Run lints on touched files
- Tell the user:
  - whether each of service/types was **created** or **updated**
  - axios client used (`axiosAuth` from `axios-auth` vs `axiosBase` from
    `axios-base`) and why (Bearer/protected vs Basic/public)
  - methods/paths included (GET/POST/PUT/PATCH/DELETE/…)
  - next step: `/next-create-api-hooks` under `modules/<feature>/hooks/` when
    needed (out of scope for this skill)

## Do not

- Limit generation to listing/GET collection only
- Create a second service or types file when the canonical module file exists
- Create hooks, pages, modules, or UI
- Redeclare `ApiResponse`, `Meta`, `BaseParams`, or `SortOrder`
- Model envelope fields as feature types
- Invent endpoints missing from Swagger / user input
- Read `process.env` in the service — clients use `env` from `@/lib/config`
- Create extra axios instances or clients beyond `axios-auth` / `axios-base`
- Reimplement Basic auth, Bearer attachment, or refresh-token handling in
  module services (owned by `axios-base` / `axios-auth`)
- Use Infico clients (`axios.ts`, `company-axios.ts`, etc.) or Infico path
  conventions

## Worked example

See [examples.md](examples.md) (employees reference module).
