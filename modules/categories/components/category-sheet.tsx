"use client";

import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm, type Resolver } from "react-hook-form";

import FormSheet from "@/components/common/form-sheet";
import InputWrapper from "@/components/common/input-wrapper";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import CategoryComingSoonField from "@/modules/categories/components/category-coming-soon-field";
import CategoryFormNote from "@/modules/categories/components/category-form-note";
import CategoryImageField from "@/modules/categories/components/category-image-field";
import {
  type CategorySaveProgress,
  type SaveCategoryInput,
} from "@/modules/categories/helpers/save-category";
import {
  categorySchema,
  type CategoryFormValues,
} from "@/modules/categories/helpers/validation-schemas";
import { useSaveCategory } from "@/modules/categories/hooks/use-save-category";
import type { Category } from "@/types/categories";

interface IProps {
  setOpen: (open: boolean) => void;
  category?: Category | null;
}

export default function CategorySheet({ setOpen, category }: IProps) {
  const isEditing = Boolean(category?.id);
  const title = isEditing ? "Edit Category" : "Add Category";
  const [progress, setProgress] = useState<CategorySaveProgress | null>(
    category
      ? {
          id: category.id,
          name: category.name,
          deletedImageIds: [],
          uploadedFileKeys: [],
        }
      : null,
  );
  const [removedImageIds, setRemovedImageIds] = useState<string[]>([]);
  const { isLoading, saveCategory } = useSaveCategory(() => setOpen(false));
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: yupResolver(
      categorySchema,
    ) as unknown as Resolver<CategoryFormValues>,
    defaultValues: {
      name: category?.name ?? "",
      description: category?.description ?? "",
      isComingSoon: category?.isComingSoon ?? false,
      images: [],
    },
  });
  const hiddenImageIds = new Set([
    ...removedImageIds,
    ...(progress?.deletedImageIds ?? []),
  ]);
  const existingImages = (category?.images ?? []).filter(
    (image) => !hiddenImageIds.has(image.id),
  );

  const onSubmit = (values: CategoryFormValues) => {
    const input: SaveCategoryInput = {
      categoryId: progress?.id,
      savedName: progress?.name ?? "",
      values,
      imageIdsToDelete: removedImageIds,
      deletedImageIds: progress?.deletedImageIds ?? [],
      uploadedFileKeys: progress?.uploadedFileKeys ?? [],
      onProgress: setProgress,
    };

    return saveCategory(input);
  };

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save Category"
      isLoading={isLoading}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[420px]"
      onSubmit={handleSubmit(onSubmit)}
      header={
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-foreground">
            {title}
          </p>
          {category ? (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {category.name}
            </p>
          ) : null}
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        <InputWrapper label="Category name *" error={errors.name?.message}>
          <Input
            size="sm"
            maxLength={100}
            placeholder="e.g., TMT"
            className="h-7 min-h-7 px-2 text-xs sm:h-8 sm:min-h-8 sm:px-3 sm:text-sm"
            {...register("name")}
          />
        </InputWrapper>

        <InputWrapper label="Description" error={errors.description?.message}>
          <Textarea
            size="sm"
            className="min-h-14 resize-y px-2 py-1 text-xs sm:min-h-16 sm:px-3 sm:py-1.5 sm:text-sm"
            placeholder="e.g., TMT bars, sold by size"
            {...register("description")}
          />
        </InputWrapper>

        <InputWrapper
          label="Coming soon"
          helperText="When on, this category is shown as coming soon."
          error={errors.isComingSoon?.message}
        >
          <Controller
            name="isComingSoon"
            control={control}
            render={({ field }) => (
              <CategoryComingSoonField
                checked={Boolean(field.value)}
                disabled={isLoading}
                onCheckedChange={field.onChange}
              />
            )}
          />
        </InputWrapper>

        <InputWrapper
          label="Category image"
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
              <CategoryImageField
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
