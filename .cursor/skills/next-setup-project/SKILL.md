---
name: next-setup-project

description: >-
  Bootstraps the Next.js Jumbo project foundation: root folders, environment
  config, globals.css, constants/routes, common hooks, providers, shared
  contexts, base/auth/dashboard types, empty auth/dashboard services, auth +
  dashboard modules, public asset folders, and thin App Router foundations.
  Use when initializing a new Jumbo Next.js project or setting up the standard
  project skeleton. Does not implement feature UI, API integration,
  authentication flows, or unrelated feature modules.

---

# Setup Next.js Project

Bootstrap the standard Jumbo Next.js project foundation only.

Follow `.cursor/skills/next-create-module/SKILL.md` for module structure and
scaffold discipline.

Exact file contents are defined in `templates.md`.

---

# When to Use

- User asks to set up / bootstrap / initialize the Next.js project structure.
- User asks to scaffold auth + dashboard foundations.
- Fresh clone is missing the standard Jumbo project structure.
- User wants the standard shared hooks/providers foundation.
- User provides brand colors while setting up the project.

---

# Do Not

- Do not implement feature UI.
- Do not implement authentication flows.
- Do not implement API calls.
- Do not install packages unless the user explicitly asks.
- Do not scaffold unrelated feature modules.
- Do not create unnecessary hooks, contexts, providers, or utilities.
- Do not overwrite existing non-empty implementations.
- Do not change existing business logic.
- Do not add validation schemas.
- Do not add API endpoints.
- Do not add authentication middleware unless explicitly requested.
- Do not add speculative Auth state.
- Do not add feature-specific logic to shared files.
- Do not ignore `package-lock.json`.
- Do not ignore `.env.example`.

---

# Requested Workflow

1st step inspect the existing project and preserve correct existing files.

2nd step ensure `.gitignore`, environment config, `globals.css`, root folders,
constants, common hooks, providers, contexts, and public asset folders.

3rd step create base/auth/dashboard types and empty auth/dashboard services.

4th step create minimal auth + dashboard modules.

5th step create thin App Router auth/protected foundations if missing.

6th step verify Next.js project conventions.

7th step summarize created vs skipped files.

---

# Discover Before Editing

Check:

```text
app/
components/
components/ui/
constants/
contexts/
hooks/
lib/
modules/
providers/
public/
services/
types/

.env
.env.example
.gitignore
package.json
package-lock.json
tsconfig.json
next.config.*
eslint.config.*
postcss.config.*

app/(auth)/
app/(protected)/
```

Rules:

- Preserve existing correct files.
- Do not overwrite non-empty implementations.
- Do not change existing business logic.
- Do not replace existing project configuration unnecessarily.
- Use `templates.md` for new files.

---

# Step 1: `.gitignore`

Ensure:

```gitignore
# env files
.env*
!.env.example
```

Rules:

- `.env` must remain ignored.
- `.env.example` must remain tracked.
- `package-lock.json` must NOT be ignored.
- Do not remove unrelated existing `.gitignore` rules.

---

# Step 2: Environment + Config

Create if missing:

```text
.env
.env.example
lib/config.ts
```

Required variable:

```env
NEXT_PUBLIC_DEFAULT_PAGE_SIZE=10
```

`.env` and `.env.example` must use the same variable names.

`lib/config.ts` must export `env`.

Do not read:

```ts
process.env.NEXT_PUBLIC_DEFAULT_PAGE_SIZE
```

directly elsewhere.

Use:

```ts
import { env } from "@/lib/config";
```

---

# Step 3: Global CSS

Ensure:

```text
app/globals.css
```

exists.

The standard `globals.css` must contain these seven shared brand color
variables:

```text
brand-primary
brand-primary-hover
brand-primary-light
brand-secondary
brand-secondary-light
brand-accent
brand-accent-light
```

## Default Brand Colors

If the user does not provide brand colors, use:

```text
Primary: #e1251b
Primary Hover: #c91d15
Primary Light: #fce9e8

Secondary: #1f2937
Secondary Light: #4b5563

Accent: #f2b61d
Accent Light: #fce9b2
```

## User-Provided Brand Colors

If the user provides brand colors in the setup prompt, automatically use them.

The user may provide:

```text
Primary
Primary Hover
Primary Light
Secondary
Secondary Light
Accent
Accent Light
```

Map them to:

```css
--color-brand-primary
--color-brand-primary-hover
--color-brand-primary-light
--color-brand-secondary
--color-brand-secondary-light
--color-brand-accent
--color-brand-accent-light
```

If the user provides all seven colors, use all seven provided values.

If the user provides only:

```text
Primary
Secondary
Accent
```

use those three provided values and keep the default values for:

```text
Primary Hover
Primary Light
Secondary Light
Accent Light
```

Always define all seven variables.

Do not remove any of the seven variables.

Do not create additional brand color variables unless the user explicitly asks.

Use the exact `globals.css` template from `templates.md`.

Preserve an existing non-empty `globals.css` implementation unless the user
specifically asks to replace/update the brand colors.

Do not add component-specific styles to the brand color section.

---

# Step 4: Root Folders

Ensure:

```text
contexts/
hooks/
lib/
modules/
providers/
services/
types/
constants/
public/
```

Preserve existing:

```text
components/
components/ui/
```

Use `.gitkeep` only when needed to track an otherwise empty directory.

---

# Step 5: Constants

Create:

```text
constants/
└── routes.ts
```

Use the exact template from `templates.md`.

`constants/routes.ts` contains shared application routes.

Do not add feature-specific routes during initial setup.

---

# Step 6: Common Hooks

Create these five shared hooks:

```text
hooks/
├── use-collapsible.ts
├── use-listing-search.ts
├── use-modal.ts
├── use-pagination-params.ts
└── use-table-sorting.ts
```

Use the exact templates from `templates.md`.

Rules:

- Keep hooks generic.
- Do not add feature-specific logic.
- Feature-specific hooks belong under `modules/<feature>/hooks/`.
- Do not create additional common hooks during setup unless explicitly asked.

`use-table-sorting.ts` may depend on:

```text
@/components/common/data-table
```

Do not create a fake DataTable component only to satisfy this hook.

---

# Step 7: Providers + Contexts

Create:

```text
providers/
└── auth-provider.tsx

contexts/
└── listing-context.tsx
```

Use the exact templates from `templates.md`.

## Auth Provider

Keep Auth state minimal.

Current state:

```text
contactNo
hasToken
isAuthenticated
user
userRole
```

Current actions:

```text
setContactNo
setAuthProfile
handleLogin
handleLogout
```

Use:

```text
contactNo
```

Do not use:

```text
mobileNumber
```

Do not add future or speculative Auth variables.

Only add a new Auth field when an actual feature requires it.

## Listing Context

Use the generic listing state implementation from `templates.md`.

Do not add business-specific listing state.

Do not create additional contexts unless explicitly required.

---

# Step 8: Types

Create:

```text
types/
├── base.d.ts
├── auth.d.ts
└── dashboard.d.ts
```

## `types/base.d.ts`

Create:

- `ApiResponse`
- `Meta`
- `SortOrder`
- `BaseParams`

Use the exact template from `templates.md`.

## `types/auth.d.ts`

Create only:

```text
SendOtpRequest
VerifyOtpRequest
CompanyEmployeeRole
AuthUser
MeResponse
AuthContextType
```

Use `contactNo`.

Do not add future Auth fields.

## `types/dashboard.d.ts`

Leave empty.

---

# Step 9: Services

Create:

```text
services/
├── auth.ts
└── dashboard.ts
```

Leave both files empty.

Do not add:

- API endpoints
- axios
- fetch
- request functions
- response functions
- comments
- business logic

API services are added later using:

`.cursor/skills/next-create-service/SKILL.md`

---

# Step 10: Auth Module

Create:

```text
modules/auth/
├── components/
├── hooks/
└── helpers/
    └── validation-schemas.ts
```

Rules:

- `components/` remains empty.
- `hooks/` remains empty.
- `validation-schemas.ts` remains empty.
- Do not create `modules/auth/index.tsx`.
- Do not create OTP UI.
- Do not add validation.
- Do not add API integration.

Auth screens are created later through feature work.

---

# Step 11: Dashboard Module

Create:

```text
modules/dashboard/
├── components/
├── hooks/
├── helpers/
│   └── validation-schemas.ts
└── index.tsx
```

`index.tsx` must contain only the minimal Dashboard placeholder from
`templates.md`.

Rules:

- No dashboard UI.
- No API calls.
- No business logic.
- No charts/cards/statistics.
- `components/` remains empty.
- `hooks/` remains empty.
- `validation-schemas.ts` remains empty.

---

# Step 12: Public Assets

Ensure:

```text
public/
├── images/
└── icons/
```

Rules:

- Do not add placeholder images.
- Do not add placeholder icons.
- Do not copy assets during setup unless explicitly requested.

---

# Step 13: App Router

Ensure:

```text
app/
├── layout.tsx
├── globals.css
├── (auth)/
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── send-otp/
│   │   └── page.tsx
│   └── verify-otp/
│       └── page.tsx
└── (protected)/
    ├── layout.tsx
    ├── loading.tsx
    └── page.tsx
```

Use the exact templates from `templates.md`.

Rules:

- Route files must remain thin.
- Auth pages may contain minimal placeholders until screens exist.
- Protected home must render `@/modules/dashboard`.
- Do not wrap any `page.tsx` in `Suspense`.
- Page loading uses the group `Loading` component in `loading.tsx`.
- Do not implement OTP UI.
- Do not implement authentication guards.
- Do not add API calls.

---

# Step 14: Loading / Error / Not Found

Always create the group `Loading` components. Do not wrap pages in `Suspense`.

```text
app/(auth)/loading.tsx
app/(protected)/loading.tsx
```

Do not automatically create:

```text
error.tsx
not-found.tsx
```

Create those only when actually required.

## `loading.tsx`

Use the templates in `templates.md`.

- `app/(protected)/loading.tsx` exports `Loading` and renders `DashboardSkeleton` with `shouldLayoutExclude`.
- `app/(auth)/loading.tsx` exports `Loading` and renders `AuthSkeleton`.
- Do not add a `loading.tsx` beside each feature page. The route-group file covers every page in that group.
- Do not use `<div>Loading...</div>` or a page-level `Suspense` fallback.

## `error.tsx`

Use when route-level error boundary handling is required.

## `not-found.tsx`

Use when custom not-found handling is required.

Do not create placeholder special files just because Next.js supports them.

---

# Step 15: Middleware

Do not create:

```text
middleware.ts
```

during initial setup.

Create it only when explicitly required for:

- authentication
- redirects
- localization
- other middleware functionality

---

# Step 16: Next.js Architecture Rules

## Server Components

Use Server Components by default.

Only use:

```tsx
"use client";
```

when required for:

- React state
- React effects
- event handlers
- browser APIs
- client-only libraries
- React Context
- client-side hooks

Do not make the entire application client-side.

## API Separation

Do not put API calls directly inside:

```text
app/
components/
modules/*/components/
```

Use services.

## Feature Separation

Shared code:

```text
components/
contexts/
hooks/
providers/
constants/
lib/
utils/
types/
```

Feature code:

```text
modules/<feature>/
```

Do not move feature-specific logic into shared folders.

---

# Step 17: TypeScript Alias

Verify `tsconfig.json` supports:

```text
@/*
```

Expected:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

Do not overwrite existing `tsconfig.json`.

Prefer:

```ts
import Dashboard from "@/modules/dashboard";
```

over deep relative imports.

---

# Step 18: Existing Configuration

Inspect:

```text
package.json
package-lock.json
tsconfig.json
next.config.*
eslint.config.*
postcss.config.*
```

Do not unnecessarily modify these files.

Do not install packages.

Do not remove existing configuration.

---

# Forced Rules

- Do not overwrite existing non-empty implementations.
- Do not implement feature UI.
- Do not implement API integration.
- Do not implement authentication flows.
- Do not add validation logic.
- Do not add business logic.
- Do not add unrelated modules.
- Do not add speculative Auth state.
- Use `contactNo`, not `mobileNumber`.
- Keep services empty.
- Keep dashboard placeholder minimal.
- Keep auth module empty except required folders/files.
- Keep common hooks generic.
- Use `templates.md` for exact file contents.
- Preserve `package-lock.json`.
- Keep `.env.example` tracked.
- `app/globals.css` must define all seven brand color variables.
- If the user provides brand colors, use the provided values.
- If only base colors are provided, use default values for missing variants.
- If no brand colors are provided, use the default Jumbo values.
- Do not create additional brand color variables unless explicitly requested.
- Do not add component-specific styles to the brand color section.
- Always create `app/(protected)/loading.tsx` and `app/(auth)/loading.tsx`.
- Do not wrap `page.tsx` in `Suspense`.
- Do not automatically create `error.tsx` or `not-found.tsx`.
- Do not create `middleware.ts` during initial setup.

---

# Final Structure

```text
.
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.*
│
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   ├── send-otp/
│   │   │   └── page.tsx
│   │   └── verify-otp/
│   │       └── page.tsx
│   └── (protected)/
│       ├── layout.tsx
│       ├── loading.tsx
│       └── page.tsx
│
├── components/
│   ├── ui/
│   ├── common/
│   └── layout/
│
├── constants/
│   └── routes.ts
│
├── contexts/
│   └── listing-context.tsx
│
├── hooks/
│   ├── use-collapsible.ts
│   ├── use-listing-search.ts
│   ├── use-modal.ts
│   ├── use-pagination-params.ts
│   └── use-table-sorting.ts
│
├── lib/
│   └── config.ts
│
├── modules/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── helpers/
│   │       └── validation-schemas.ts
│   └── dashboard/
│       ├── components/
│       ├── hooks/
│       ├── helpers/
│       │   └── validation-schemas.ts
│       └── index.tsx
│
├── providers/
│   └── auth-provider.tsx
│
├── public/
│   ├── images/
│   └── icons/
│
├── services/
│   ├── auth.ts
│   └── dashboard.ts
│
└── types/
    ├── base.d.ts
    ├── auth.d.ts
    └── dashboard.d.ts
```

---

# Verification

```text
- [ ] Existing implementations were preserved
- [ ] .env exists
- [ ] .env.example exists and is not ignored
- [ ] package-lock.json is not ignored
- [ ] lib/config.ts exports env
- [ ] app/globals.css exists
- [ ] All seven brand color variables exist
- [ ] Provided brand colors were used when supplied
- [ ] Default values are used for missing brand color variants
- [ ] No additional brand color variables were added
- [ ] constants/routes.ts exists
- [ ] All five common hooks exist
- [ ] Auth provider uses contactNo
- [ ] Auth context contains only required state
- [ ] Listing context exists
- [ ] Base types exist
- [ ] Auth types exist
- [ ] Dashboard types file is empty
- [ ] Auth service is empty
- [ ] Dashboard service is empty
- [ ] Auth module has required empty structure
- [ ] Dashboard module has minimal index.tsx
- [ ] public/images exists
- [ ] public/icons exists
- [ ] Protected page renders Dashboard
- [ ] No unrelated feature modules were created
- [ ] No API integration was added
- [ ] No authentication flow was added
- [ ] No speculative Auth state was added
- [ ] No unnecessary special route files were created
```

For the copy-ready file templates, see `templates.md`.