# React Hook Form + Yup scaffold (basics only)

## `modules/<feature>/helpers/validation-schemas.ts`

```ts
import * as yup from "yup";

export const {formName}Schema = yup.object({
  // define schema fields here
});
```

## Form component setup

```tsx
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

return (
  <form onSubmit={handleSubmit(onSubmit)}>
    {/* existing UI unchanged — no field register yet */}
  </form>
);
```

## Example: send-otp style (`modules/auth/`)

```ts
import { yupResolver } from "@hookform/resolvers/yup";
import { FieldValues, useForm } from "react-hook-form";

import { sendOtpSchema } from "./helpers/validation-schemas";

const {
  handleSubmit,
  formState: { errors },
  register,
} = useForm({
  resolver: yupResolver(sendOtpSchema),
});

const onSubmit = async (data: FieldValues) => {
  // ...
};
```

```tsx
<form onSubmit={handleSubmit(onSubmit)}>{/* ... */}</form>
```
