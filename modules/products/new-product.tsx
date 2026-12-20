"use client";

import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import {
  getLocalStorageItem,
  setLocalStorageItem,
} from "@/lib/local-storage";
import { queryKeys } from "@/lib/query-keys";
import NewProductHeader from "@/modules/products/components/new-product-header";
import ProductConversionForm from "@/modules/products/components/product-conversion-form";
import ProductDetailsForm from "@/modules/products/components/product-details-form";
import ProductFormTabs, {
  PRODUCT_FORM_STEPS,
  type ProductFormTab,
} from "@/modules/products/components/product-form-tabs";
import ProductVariationsForm from "@/modules/products/components/product-variations-form";
import {
  clearLegacyProductFlowStorage,
  clearNewProductFlowStorage,
  getRestoredProductFormStep,
  NEW_PRODUCT_ID_STORAGE_KEY,
  writeProductFormStep,
} from "@/modules/products/helpers/product-flow-storage";
import {
  countVariantCombinations,
  getActiveVariantImages,
} from "@/modules/products/helpers/variation-attributes";
import {
  toSavedProductAttributes,
  toSavedProductDetails,
  type SavedProductAttributes,
  type SavedProductDetails,
} from "@/modules/products/helpers/product-step-changes";
import type { ProductSaveProgress } from "@/modules/products/helpers/save-product";
import type {
  ProductAttributeFormValues,
  ProductDetailsFormValues,
} from "@/modules/products/helpers/validation-schemas";
import { useProductFormDetail } from "@/modules/products/hooks/use-product-form-detail";
import { useProductFormVariations } from "@/modules/products/hooks/use-product-form-variations";
import type {
  ProductImage,
  ProductVariant,
  ProductVariantImage,
} from "@/types/products";

interface IProps {
  productId?: string;
}

const EMPTY_DETAILS: ProductDetailsFormValues = {
  name: "",
  categoryId: "",
  brandId: "",
  customerBuyUnitId: "",
  adSellUnitId: "",
  conversionRate: null,
  rate: null,
  mrp: null,
  shortDescription: "",
  description: "",
  returnRefundPolicy: "",
  productImages: [],
  specHighlights: [],
  featureHighlights: [],
  removedFeatureHighlightIds: [],
};

export default function NewProduct({ productId: routeProductId }: IProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [storageReady, setStorageReady] = useState(false);
  const [hydratedDetailsId, setHydratedDetailsId] = useState<string | null>(
    null,
  );
  const [hydratedVariationsId, setHydratedVariationsId] = useState<
    string | null
  >(null);
  const [productId, setProductId] = useState<string | undefined>();
  const [tab, setTab] = useState<ProductFormTab>("details");
  const [unlockedIndex, setUnlockedIndex] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [progress, setProgress] = useState<ProductSaveProgress | null>(null);
  const [detailsValues, setDetailsValues] =
    useState<ProductDetailsFormValues>(EMPTY_DETAILS);
  const [attributeValues, setAttributeValues] = useState<
    ProductAttributeFormValues[]
  >([]);
  const [existingImages, setExistingImages] = useState<ProductImage[]>([]);
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [variantImages, setVariantImages] = useState<ProductVariantImage[]>([]);
  const [removedImageIds, setRemovedImageIds] = useState<string[]>([]);
  const [savedDetails, setSavedDetails] = useState<SavedProductDetails | null>(
    null,
  );
  const [savedAttributes, setSavedAttributes] = useState<
    SavedProductAttributes[] | null
  >(null);
  const handleLeave = () => {
    router.back();
  };
  const isDetailsStep = tab === "details";
  const isVariationsStep = tab === "variations";
  const { detail, isDetailError, detailError } = useProductFormDetail(
    productId,
    storageReady && isDetailsStep && hydratedDetailsId !== productId,
  );
  const { variations, isVariationsError, variationsError } =
    useProductFormVariations(
      productId,
      storageReady && isVariationsStep && hydratedVariationsId !== productId,
    );
  const stepIndex = PRODUCT_FORM_STEPS.indexOf(tab);

  useEffect(() => {
    const restoreId = window.setTimeout(() => {
      clearLegacyProductFlowStorage();
      const restoredId = routeProductId
        ? routeProductId
        : (getLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY) ?? undefined);
      const restoredStep = getRestoredProductFormStep(
        PRODUCT_FORM_STEPS.length - 1,
      );

      setProductId(restoredId);
      setTab(restoredStep);
      setUnlockedIndex(
        restoredId ? PRODUCT_FORM_STEPS.indexOf(restoredStep) : 0,
      );
      setStorageReady(true);
    }, 0);

    return () => window.clearTimeout(restoreId);
  }, [routeProductId]);

  useEffect(() => {
    if (!storageReady || !productId || routeProductId) return;

    setLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY, productId);
  }, [productId, routeProductId, storageReady]);

  useEffect(() => {
    if (!storageReady) return;

    writeProductFormStep(tab);
  }, [storageReady, tab]);

  useEffect(() => {
    if (!isDetailsStep || !detail || !productId) return;
    if (hydratedDetailsId === productId) return;

    const hydrateId = window.setTimeout(() => {
      setDetailsValues(detail.details);
      setExistingImages(detail.images);
      setRemovedImageIds([]);
      setUnlockedIndex((current) => Math.max(current, detail.unlockedIndex));
      setProgress({ id: productId, uploadedFileKeys: [] });
      setSavedDetails(
        toSavedProductDetails(
          detail.details,
          detail.images.map((image) => image.id),
        ),
      );
      setHydratedDetailsId(productId);
    }, 0);

    return () => window.clearTimeout(hydrateId);
  }, [detail, hydratedDetailsId, isDetailsStep, productId]);

  useEffect(() => {
    if (!isVariationsStep || !variations || !productId) return;
    if (hydratedVariationsId === productId) return;

    const hydrateId = window.setTimeout(() => {
      setAttributeValues(variations.attributes);
      setVariants(variations.variants);
      setVariantImages(variations.variantImages);
      setSavedAttributes(toSavedProductAttributes(variations.attributes));
      setUnlockedIndex((current) =>
        Math.max(current, variations.unlockedIndex),
      );
      setHydratedVariationsId(productId);
    }, 0);

    return () => window.clearTimeout(hydrateId);
  }, [
    hydratedVariationsId,
    isVariationsStep,
    productId,
    variations,
  ]);

  useEffect(() => {
    if (!isDetailError || !productId || !isDetailsStep) return;

    const clearId = window.setTimeout(() => {
      clearNewProductFlowStorage();
      setProductId(undefined);
      setProgress(null);
      setHydratedDetailsId(null);
      toast.error("Could not load product", {
        description: getErrorMessage(
          detailError,
          "The saved product could not be loaded.",
        ),
      });
    }, 0);

    return () => window.clearTimeout(clearId);
  }, [detailError, isDetailError, isDetailsStep, productId]);

  useEffect(() => {
    if (!isVariationsError || !productId || !isVariationsStep) return;

    const toastId = window.setTimeout(() => {
      toast.error("Could not load variations", {
        description: getErrorMessage(
          variationsError,
          "The saved variations could not be loaded.",
        ),
      });
    }, 0);

    return () => window.clearTimeout(toastId);
  }, [isVariationsError, isVariationsStep, productId, variationsError]);

  const rememberProduct = (next: ProductSaveProgress) => {
    setProgress(next);
    setProductId(next.id);
    setHydratedDetailsId(next.id);

    if (!routeProductId) {
      setLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY, next.id);
    }
  };

  const goNext = () => {
    if (stepIndex >= PRODUCT_FORM_STEPS.length - 1) return;

    const nextIndex = stepIndex + 1;

    setUnlockedIndex((current) => Math.max(current, nextIndex));
    setIsSaving(false);
    setTab(PRODUCT_FORM_STEPS[nextIndex]);
  };

  const handleBack = () => {
    setTab(PRODUCT_FORM_STEPS[Math.max(0, stepIndex - 1)]);
  };

  const handleRemoveExisting = (imageId: string) => {
    setExistingImages((current) =>
      current.filter((image) => image.id !== imageId),
    );
    setRemovedImageIds((current) =>
      current.includes(imageId) ? current : [...current, imageId],
    );
  };

  const isWaitingForDetail =
    isDetailsStep &&
    Boolean(productId) &&
    hydratedDetailsId !== productId &&
    !isDetailError;
  const isWaitingForVariations =
    isVariationsStep &&
    Boolean(productId) &&
    hydratedVariationsId !== productId &&
    !isVariationsError;

  if (!storageReady || isWaitingForDetail || isWaitingForVariations) {
    return null;
  }

  return (
    <div className="flex h-full min-h-full flex-col">
      <NewProductHeader
        isSaving={isSaving}
        showBack={stepIndex > 0}
        title={routeProductId ? "Edit Product" : "Add Product"}
        saveLabel={
          stepIndex < PRODUCT_FORM_STEPS.length - 1 ? "Save And Next" : "Save"
        }
        onCancel={handleLeave}
        onBack={handleBack}
      />
      <ProductFormTabs
        value={tab}
        unlockedIndex={unlockedIndex}
        variationsCount={countVariantCombinations(attributeValues)}
      >
      {tab === "details" ? (
        <ProductDetailsForm
          key={productId ?? "new-details"}
          productId={productId}
          progress={progress}
          values={detailsValues}
          existingImages={existingImages}
          removedImageIds={removedImageIds}
          savedDetails={savedDetails}
          onSavingChange={setIsSaving}
          onRememberProduct={rememberProduct}
          onRemoveExisting={handleRemoveExisting}
          onSaved={(next) => {
            setDetailsValues(next.values);
            setExistingImages(next.images);
            setRemovedImageIds([]);
            setSavedDetails(next.savedDetails);
            setProgress((current) =>
              current
                ? { ...current, uploadedFileKeys: [] }
                : current,
            );
            goNext();
          }}
        />
      ) : null}
      {tab === "variations" ? (
        <ProductVariationsForm
          key={productId ?? "variations"}
          productId={productId}
          values={attributeValues}
          variants={variants}
          variantImages={variantImages}
          savedAttributes={savedAttributes}
          onSavingChange={setIsSaving}
          onVariantsGenerated={(attributes, nextVariants) => {
            setAttributeValues(attributes);
            setVariants(nextVariants);
            setVariantImages(getActiveVariantImages(nextVariants));
          }}
          onSaved={(attributes, nextVariants) => {
            setAttributeValues(attributes);
            setVariants(nextVariants);
            setSavedAttributes(toSavedProductAttributes(attributes));
            setVariantImages(getActiveVariantImages(nextVariants));
            if (productId) {
              queryClient.setQueryData(
                queryKeys.products.formVariations(productId),
                {
                  attributes,
                  variants: nextVariants,
                  variantImages: getActiveVariantImages(nextVariants),
                  unlockedIndex: nextVariants.length > 0 ? 2 : 1,
                },
              );
            }
            goNext();
          }}
        />
      ) : null}
      {tab === "conversion" ? (
        <ProductConversionForm onSubmit={handleLeave} />
      ) : null}
      </ProductFormTabs>
    </div>
  );
}
