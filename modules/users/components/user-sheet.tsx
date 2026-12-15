"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, type Resolver } from "react-hook-form";

import CustomSelect from "@/components/common/custom-select";
import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { useRoles } from "@/modules/users/hooks/use-roles";
import { useSaveUser } from "@/modules/users/hooks/use-save-user";
import type { User } from "@/types/users";

import {
  userSchema,
  type UserFormValues,
} from "../helpers/validation-schemas";

interface IProps {
  setOpen: (open: boolean) => void;
  user?: User | null;
}

export default function UserSheet({ setOpen, user }: IProps) {
  const isEditing = Boolean(user?.id);
  const title = isEditing ? "Edit User" : "Add User";
  const { roles, isLoading: isRolesLoading } = useRoles(true);
  const { isLoading, saveUser } = useSaveUser(() => setOpen(false));
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: yupResolver(userSchema) as unknown as Resolver<UserFormValues>,
    defaultValues: {
      name: user?.name ?? "",
      contactNo: user?.contactNo ?? "",
      email: user?.email ?? "",
      roleId: user?.roleId ?? "",
    },
  });
  const roleOptions = roles
    .filter((role) => role.isActive || role.id === user?.roleId)
    .map((role) => ({
      label: role.name,
      value: role.id,
    }));

  const onSubmit = (values: UserFormValues) => {
    return saveUser({ userId: user?.id, values });
  };

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save User"
      isLoading={isLoading}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      onSubmit={handleSubmit(onSubmit)}
      header={
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          {user ? (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {user.name}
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
            placeholder="e.g., Rajan Mehta"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("name")}
          />
        </InputWrapper>

        <InputWrapper label="Contact *" error={errors.contactNo?.message}>
          <Input
            size="sm"
            inputMode="numeric"
            maxLength={10}
            placeholder="e.g., 9876543210"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("contactNo")}
          />
        </InputWrapper>

        <InputWrapper label="Email" error={errors.email?.message}>
          <Input
            size="sm"
            type="email"
            maxLength={100}
            placeholder="e.g., rajan.mehta@jumbo.com"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("email")}
          />
        </InputWrapper>

        <InputWrapper label="Role *" error={errors.roleId?.message}>
          <Controller
            name="roleId"
            control={control}
            render={({ field }) => (
              <CustomSelect
                size="sm"
                overlayLayer="dialog"
                isSearchable
                disabled={isRolesLoading}
                options={roleOptions}
                value={field.value || null}
                onValueChange={(value) => field.onChange(value ?? "")}
                placeholder="e.g., Store Manager"
              />
            )}
          />
        </InputWrapper>
      </div>
    </FormSheet>
  );
}
