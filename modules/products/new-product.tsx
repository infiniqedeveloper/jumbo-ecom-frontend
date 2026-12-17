"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/error";
import {
  getLocalStorageItem,
  setLocalStorageItem,
} from "@/lib/local-storage";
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
  NEW_PRODUCT_ID_STORAGE_KEY,
} from "@/modules/products/helpers/product-flow-storage";
import { countVariantCombinations } from "@/modules/products/helpers/variation-attributes";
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
import type { ProductImage } from "@/types/products";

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

export default function NewProduct() {
  const router = useRouter();
  const [storageReady, setStorageReady] = useState(false);
  const [hydratedId, setHydratedId] = useState<string | null>(null);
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
  const { detail, isDetailError, detailError } = useProductFormDetail(
    productId,
    storageReady,
  );
  const stepIndex = PRODUCT_FORM_STEPS.indexOf(tab);

  useEffect(() => {
    const restoreId = window.setTimeout(() => {
      clearLegacyProductFlowStorage();
      setProductId(
        getLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY) ?? undefined,
      );
      setStorageReady(true);
    }, 0);

    return () => window.clearTimeout(restoreId);
  }, []);

  useEffect(() => {
    if (!storageReady || !productId) return;

    setLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY, productId);
  }, [productId, storageReady]);

  useEffect(() => {
    if (!detail || !productId || hydratedId === productId) return;

    const hydrateId = window.setTimeout(() => {
      setDetailsValues(detail.details);
      setAttributeValues(detail.attributes);
      setExistingImages(detail.images);
      setRemovedImageIds([]);
      setTab(detail.tab);
      setUnlockedIndex(detail.unlockedIndex);
      setProgress({ id: productId, uploadedFileKeys: [] });
      setSavedDetails(
        toSavedProductDetails(
          detail.details,
          detail.images.map((image) => image.id),
        ),
      );
      setSavedAttributes(toSavedProductAttributes(detail.attributes));
      setHydratedId(productId);
    }, 0);

    return () => window.clearTimeout(hydrateId);
  }, [detail, hydratedId, productId]);

  useEffect(() => {
    if (!isDetailError || !productId || hydratedId === productId) return;

    const clearId = window.setTimeout(() => {
      clearNewProductFlowStorage();
      setProductId(undefined);
      setProgress(null);
      setHydratedId(null);
      toast.error("Could not load product", {
        description: getErrorMessage(
          detailError,
          "The saved product could not be loaded.",
        ),
      });
    }, 0);

    return () => window.clearTimeout(clearId);
  }, [detailError, hydratedId, isDetailError, productId]);

  const rememberProduct = (next: ProductSaveProgress) => {
    setProgress(next);
    setProductId(next.id);
    setHydratedId(next.id);
    setLocalStorageItem(NEW_PRODUCT_ID_STORAGE_KEY, next.id);
  };

  const goNext = () => {
    if (stepIndex >= PRODUCT_FORM_STEPS.length - 1) return;

    const nextIndex = stepIndex + 1;

    setUnlockedIndex((current) => Math.max(current, nextIndex));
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
    Boolean(productId) && hydratedId !== productId && !isDetailError;

  if (!storageReady || isWaitingForDetail) return null;

  return (
    <div className="flex h-full min-h-full flex-col">
      <NewProductHeader
        isSaving={isSaving}
        showBack={stepIndex > 0}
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
          savedAttributes={savedAttributes}
          onSavingChange={setIsSaving}
          onSaved={(attributes) => {
            setAttributeValues(attributes);
            setSavedAttributes(toSavedProductAttributes(attributes));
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
