"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import {
  FormProvider,
  useForm,
  useWatch,
  type Resolver,
} from "react-hook-form";

import FormSheet from "@/components/common/form-sheet";
import ProductFilterConfigAttributes from "@/modules/product-filter-configs/components/product-filter-config-attributes";
import ProductFilterConfigFormPreview from "@/modules/product-filter-configs/components/product-filter-config-form-preview";
import ProductFilterConfigScopeFields from "@/modules/product-filter-configs/components/product-filter-config-scope-fields";
import {
  productFilterConfigSchema,
  type ProductFilterConfigFormValues,
} from "@/modules/product-filter-configs/helpers/validation-schemas";
import { useProductFilterAttributeNames } from "@/modules/product-filter-configs/hooks/use-product-filter-attribute-names";
import { useSaveProductFilterConfig } from "@/modules/product-filter-configs/hooks/use-save-product-filter-config";
import { useAuth } from "@/providers/auth-provider";
import type { ProductFilterConfig } from "@/types/product-filter-configs";

interface IProps {
  setOpen: (open: boolean) => void;
  config?: ProductFilterConfig | null;
}

export default function ProductFilterConfigSheet({ setOpen, config }: IProps) {
  const { isAuthenticated } = useAuth();
  const isEditing = Boolean(config?.id);
  const title = isEditing
    ? "Edit Filter Configuration"
    : "Add Filter Configuration";
  const { isLoading, saveProductFilterConfig } = useSaveProductFilterConfig(
    () => setOpen(false),
  );
  const form = useForm<ProductFilterConfigFormValues>({
    resolver: yupResolver(
      productFilterConfigSchema,
    ) as unknown as Resolver<ProductFilterConfigFormValues>,
    defaultValues: {
      scopeType: config?.scopeType ?? "category",
      categoryId: config?.categoryId ?? "",
      brandId: config?.brandId ?? "",
      items:
        config?.items.map((item) => ({
          attributeName: item.attributeName,
          isActive: item.isActive,
        })) ?? [],
    },
  });
  const scopeType = useWatch({ control: form.control, name: "scopeType" });
  const categoryId = useWatch({ control: form.control, name: "categoryId" });
  const brandId = useWatch({ control: form.control, name: "brandId" });
  const canLoadNames =
    isAuthenticated &&
    ((scopeType === "category" && Boolean(categoryId)) ||
      (scopeType === "brand" && Boolean(brandId)));
  const { attributeNames, isLoading: isNamesLoading } =
    useProductFilterAttributeNames(
      {
        ...(scopeType === "category" && categoryId ? { categoryId } : {}),
        ...(scopeType === "brand" && brandId ? { brandId } : {}),
      },
      canLoadNames,
    );

  const onSubmit = (values: ProductFilterConfigFormValues) => {
    return saveProductFilterConfig({
      configId: config?.id,
      values,
    });
  };

  return (
    <FormSheet
      open
      setOpen={setOpen}
      title={title}
      submitLabel="Save Configuration"
      isLoading={isLoading}
      className="data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[480px]"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FormProvider {...form}>
        <div className="flex flex-col gap-5">
          <ProductFilterConfigScopeFields
            isEditing={isEditing}
            selectedCategory={config?.category}
            selectedBrand={config?.brand}
          />
          {canLoadNames ? (
            <ProductFilterConfigAttributes
              attributeNames={attributeNames}
              isLoading={isNamesLoading}
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              Select a category or brand to load its variation attributes.
            </p>
          )}
          <ProductFilterConfigFormPreview />
        </div>
      </FormProvider>
    </FormSheet>
  );
}
