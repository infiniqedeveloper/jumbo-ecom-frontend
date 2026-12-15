"use client";

import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, type Resolver } from "react-hook-form";

import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import BannerImageField from "@/modules/banners/components/banner-image-field";
import { type SaveBannerInput } from "@/modules/banners/helpers/save-banner";
import {
  bannerSchema,
  type BannerFormValues,
} from "@/modules/banners/helpers/validation-schemas";
import { useSaveBanner } from "@/modules/banners/hooks/use-save-banner";
import type { Banner } from "@/types/banners";

interface IProps {
  setOpen: (open: boolean) => void;
  banner?: Banner | null;
}

export default function BannerSheet({ setOpen, banner }: IProps) {
  const isEditing = Boolean(banner?.id);
  const title = isEditing ? "Edit Banner" : "Add Banner";
  const { isLoading, saveBanner } = useSaveBanner(() => setOpen(false));
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BannerFormValues>({
    resolver: yupResolver(bannerSchema) as unknown as Resolver<BannerFormValues>,
    defaultValues: {
      name: banner?.name ?? "",
      image: null,
      hasExistingImage: Boolean(banner?.image?.trim()),
      sortOrder:
        typeof banner?.sortOrder === "number" ? String(banner.sortOrder) : "",
    },
  });
  const [keepExistingImage, setKeepExistingImage] = useState(
    Boolean(banner?.image?.trim()),
  );

  const onSubmit = (values: BannerFormValues) => {
    const input: SaveBannerInput = {
      bannerId: banner?.id,
      currentSortOrder: banner?.sortOrder,
      values,
    };

    return saveBanner(input);
  };

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save Banner"
      isLoading={isLoading}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      onSubmit={handleSubmit(onSubmit)}
      header={
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          {banner ? (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {banner.name}
            </p>
          ) : null}
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        <InputWrapper label="Banner name *" error={errors.name?.message}>
          <Input
            size="sm"
            placeholder="e.g., Home Hero"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("name")}
          />
        </InputWrapper>

        <InputWrapper
          label="Order"
          helperText="Leave empty to place this banner last."
          error={errors.sortOrder?.message}
        >
          <Input
            size="sm"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            placeholder="e.g., 0"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("sortOrder")}
          />
        </InputWrapper>

        <InputWrapper
          label="Banner image *"
          error={
            typeof errors.image?.message === "string"
              ? errors.image.message
              : undefined
          }
        >
          <Controller
            name="image"
            control={control}
            render={({ field }) => (
              <BannerImageField
                file={field.value}
                imageUrl={keepExistingImage ? (banner?.image ?? "") : ""}
                name={banner?.name ?? ""}
                disabled={isLoading}
                onFileChange={field.onChange}
                onRemoveExisting={() => {
                  setKeepExistingImage(false);
                  setValue("hasExistingImage", false, { shouldValidate: true });
                  setValue("image", null, { shouldValidate: true });
                }}
              />
            )}
          />
        </InputWrapper>
      </div>
    </FormSheet>
  );
}
