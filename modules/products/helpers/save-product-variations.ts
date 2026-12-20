import { saveProductVariantImages } from "@/modules/products/helpers/save-variant-images";
import { saveVariationAttributes } from "@/modules/products/helpers/save-variation-attributes";
import {
  applyVariantImageChanges,
  remapVariantFileAssignments,
} from "@/modules/products/helpers/variation-attributes";
import type { ProductAttributeFormValues } from "@/modules/products/helpers/validation-schemas";
import type { ProductVariant, ProductVariantImage } from "@/types/products";

export async function saveProductVariations({
  productId,
  attributes,
  localVariants,
  filesByVariantId,
  removedImageIds,
  shouldSaveAttributes,
}: {
  productId: string;
  attributes: ProductAttributeFormValues[];
  localVariants: ProductVariant[];
  filesByVariantId: Record<string, File[]>;
  removedImageIds: string[];
  shouldSaveAttributes: boolean;
}): Promise<{
  variants: ProductVariant[];
  uploadedImages: ProductVariantImage[];
}> {
  let variants = localVariants;

  if (shouldSaveAttributes) {
    variants = await saveVariationAttributes({
      productId,
      attributes,
    });
  }

  const remappedFiles = remapVariantFileAssignments({
    filesByVariantId,
    localVariants,
    savedVariants: variants,
  });
  const uploadedImages = await saveProductVariantImages({
    productId,
    filesByVariantId: remappedFiles,
    removedImageIds,
  });

  return {
    variants: applyVariantImageChanges({
      variants,
      uploadedImages,
      removedImageIds,
    }),
    uploadedImages,
  };
}
