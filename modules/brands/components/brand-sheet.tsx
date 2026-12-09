"use client";

import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, type Resolver } from "react-hook-form";

import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import BrandImageField from "@/modules/brands/components/brand-image-field";
import {
  type BrandSaveProgress,
  type SaveBrandInput,
} from "@/modules/brands/helpers/save-brand";
import {
  brandSchema,
  type BrandFormValues,
} from "@/modules/brands/helpers/validation-schemas";
import { useSaveBrand } from "@/modules/brands/hooks/use-save-brand";
import type { Brand } from "@/types/brands";

interface IProps {
  setOpen: (open: boolean) => void;
  brand?: Brand | null;
}

export default function BrandSheet({ setOpen, brand }: IProps) {
  const isEditing = Boolean(brand?.id);
  const title = isEditing ? "Edit Brand" : "Add Brand";
  const [progress, setProgress] = useState<BrandSaveProgress | null>(
    brand
      ? {
          id: brand.id,
          name: brand.name,
          deletedImageIds: [],
          uploadedFileKeys: [],
        }
      : null,
  );
  const [removedImageIds, setRemovedImageIds] = useState<string[]>([]);
  const { isLoading, saveBrand } = useSaveBrand(() => setOpen(false));
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<BrandFormValues>({
    resolver: yupResolver(brandSchema) as unknown as Resolver<BrandFormValues>,
    defaultValues: {
      name: brand?.name ?? "",
      description: brand?.description ?? "",
      images: [],
    },
  });
  const hiddenImageIds = new Set([
    ...removedImageIds,
    ...(progress?.deletedImageIds ?? []),
  ]);
  const existingImages = (brand?.images ?? []).filter(
    (image) => !hiddenImageIds.has(image.id),
  );

  const onSubmit = (values: BrandFormValues) => {
    const input: SaveBrandInput = {
      brandId: progress?.id,
      savedName: progress?.name ?? "",
      values,
      imageIdsToDelete: removedImageIds,
      deletedImageIds: progress?.deletedImageIds ?? [],
      uploadedFileKeys: progress?.uploadedFileKeys ?? [],
      onProgress: setProgress,
    };

    return saveBrand(input);
  };

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save Brand"
      isLoading={isLoading}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      onSubmit={handleSubmit(onSubmit)}
      header={
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          {brand ? (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {brand.name}
            </p>
          ) : null}
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        <InputWrapper label="Brand name *" error={errors.name?.message}>
          <Input
            size="sm"
            maxLength={100}
            placeholder="e.g., Jumbo TMT"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("name")}
          />
        </InputWrapper>

        <InputWrapper label="Description" error={errors.description?.message}>
          <Textarea
            size="sm"
            className="min-h-14 resize-y px-2 py-1 text-xs sm:min-h-16 sm:px-3 sm:py-1.5 sm:text-sm"
            placeholder="e.g., Explore all products"
            {...register("description")}
          />
        </InputWrapper>

        <InputWrapper
          label="Brand image"
          error={
            typeof errors.images?.message === "string"
              ? errors.images.message
              : undefined
          }
        >
          <Controller
            name="images"
            control={control}
            render={({ field }) => (
              <BrandImageField
                files={field.value}
                onFilesChange={field.onChange}
                existingImages={existingImages}
                onRemoveExisting={(imageId) =>
                  setRemovedImageIds((current) =>
                    current.includes(imageId) ? current : [...current, imageId],
                  )
                }
                disabled={isLoading}
              />
            )}
          />
        </InputWrapper>
      </div>
    </FormSheet>
  );
}
