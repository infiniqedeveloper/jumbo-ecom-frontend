---
name: next-integrate-react-hook-form-yup
description: >-
  Sets up React Hook Form + Yup basics only: empty module schema in
  helpers/validation-schemas.ts, untyped useForm with yupResolver, onSubmit with
  FieldValues, and form onSubmit={handleSubmit(onSubmit)}. Does not add schema
  fields, register inputs, Controller, FormValues types, or useForm generics.
  Use when the user asks to integrate react-hook-form + yup, set up form basics,
  create schema placeholder, or wire handleSubmit.
---

# Integrate React Hook Form + Yup

Set up React Hook Form + Yup **basics only**. Do not add schema fields, do not
register inputs, do not add Controller, do not type `useForm`.

Follow project layout from `.cursor/skills/next-create-module/SKILL.md`:
schemas live under `modules/<feature>/helpers/validation-schemas.ts`.

## Packages

If missing, install (only when integrating forms):

```bash
npm install react-hook-form yup @hookform/resolvers
```

## Requested workflow (verbatim)

1st step create schema in module wise helpers/validation-schemas.ts
also add comment inside define schema fields here

2nd step create
integrate react hook form with defined schema
and onSubmit function

3rd step also integrate
also sync form submission + react hook form submission with submit

## Forced rules

- **No** `useForm<...>` generic
- **No** `type FormValues = yup.InferType<...>`
- **No** schema field definitions (leave schema empty except the comment)
- **No** `{...register(...)}` / `Controller` / field wiring unless the user
  explicitly asks later
- Force this exact `useForm` shape:

```ts
const {
  handleSubmit,
  formState: { errors },
  register,
} = useForm({
  resolver: yupResolver({formName}Schema),
});
```

## Discover before editing

1. Locate the form component and its module root under `modules/`.
2. Use or create `{moduleRoot}/helpers/validation-schemas.ts`.
3. Preserve existing UI and business logic; only add RHF + Yup setup.
4. Do not put schemas under Infico-style `modules/<scope>/` trees — features are
   flat (`modules/auth/`, `modules/dashboard/`, …).

## Step 1: empty schema in helpers/validation-schemas.ts

```ts
import * as yup from "yup";

export const {formName}Schema = yup.object({
  // define schema fields here
});
```

Rules:

- File name is **`validation-schemas.ts`** (plural) — match create-module.
- Include the literal comment `// define schema fields here`.
- Leave the object **empty** — do not add any field validators.
- Export lower camelCase: `sendOtpSchema`, `userSchema`.
- Do not replace unrelated helpers/schemas already in the file.
- Multiple form schemas may coexist in the same file (e.g. `sendOtpSchema`,
  `verifyOtpSchema`).

## Step 2: useForm + onSubmit (forced shape)

```ts
import { yupResolver } from "@hookform/resolvers/yup";
import { FieldValues, useForm } from "react-hook-form";

import { {formName}Schema } from "../helpers/validation-schemas";

const {
  handleSubmit,
  formState: { errors },
  register,
} = useForm({
  resolver: yupResolver({formName}Schema),
});

const onSubmit = async (data: FieldValues) => {
  // wire API / side effects later
};
```

Rules:

- Always destructure `handleSubmit`, `errors`, and `register` even if unused yet.
- `onSubmit` takes `data: FieldValues` — no InferType.
- Keep `onSubmit` body minimal unless the form already has submit logic to move in.
- Import path is relative to the form file (often `../helpers/validation-schemas`
  from `modules/<feature>/…`, or `./helpers/validation-schemas` from module root).

## Step 3: sync form submit

```tsx
<form onSubmit={handleSubmit(onSubmit)}>
```

Rules:

- Exactly one `handleSubmit` boundary.
- Submit button stays `type="submit"`.
- Remove manual `event.preventDefault()` if it is replaced by RHF.
- Do not also submit from button `onClick`.

## Verification

```text
- [ ] Schema in helpers/validation-schemas.ts with only // define schema fields here
- [ ] No schema field validators added
- [ ] useForm has no generic type
- [ ] No FormValues / InferType
- [ ] useForm matches forced handleSubmit / errors / register shape
- [ ] onSubmit uses FieldValues
- [ ] form uses onSubmit={handleSubmit(onSubmit)}
- [ ] No register/Controller field wiring unless user asked
```

For the copy-ready scaffold, see [templates.md](templates.md).
