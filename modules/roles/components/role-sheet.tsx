"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type Resolver } from "react-hook-form";

import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { useSaveRole } from "@/modules/roles/hooks/use-save-role";
import type { Role } from "@/types/roles";

import { roleSchema, type RoleFormValues } from "../helpers/validation-schemas";

interface IProps {
  setOpen: (open: boolean) => void;
  role?: Role | null;
}

export default function RoleSheet({ setOpen, role }: IProps) {
  const isEditing = Boolean(role?.id);
  const title = isEditing ? "Edit Role" : "Add Role";
  const { isLoading, saveRole } = useSaveRole(() => setOpen(false));
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RoleFormValues>({
    resolver: yupResolver(roleSchema) as unknown as Resolver<RoleFormValues>,
    defaultValues: {
      name: role?.name ?? "",
      slug: role?.slug ?? "",
    },
  });

  const onSubmit = (values: RoleFormValues) => {
    return saveRole({ roleId: role?.id, values });
  };

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save Role"
      isLoading={isLoading}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      onSubmit={handleSubmit(onSubmit)}
      header={
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          {role ? (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {role.name}
            </p>
          ) : null}
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        <InputWrapper label="Name *" error={errors.name?.message}>
          <Input
            size="sm"
            maxLength={100}
            placeholder="e.g., Platform Admin"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("name")}
          />
        </InputWrapper>

        <InputWrapper label="Slug *" error={errors.slug?.message}>
          <Input
            size="sm"
            maxLength={100}
            placeholder="e.g., platform-admin"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("slug")}
          />
        </InputWrapper>
      </div>
    </FormSheet>
  );
}
