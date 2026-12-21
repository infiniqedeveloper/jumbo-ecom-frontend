"use client";

import { useState } from "react";

import CoolImage from "@/components/common/cool-image";
import ProductDetailGallerySlider from "@/modules/products/components/product-detail-gallery-slider";
import ProductDetailGalleryThumb from "@/modules/products/components/product-detail-gallery-thumb";
interface ProductDetailGalleryImage {
  id: string;
  filePath: string;
  originalFileName: string;
  isActive: boolean;
}

interface IProps {
  images: ProductDetailGalleryImage[];
  productName: string;
}

export default function ProductDetailGallery({ images, productName }: IProps) {
  const visibleImages = images.filter(
    (image) => image.isActive !== false && image.filePath.trim(),
  );
  const [selectedId, setSelectedId] = useState(visibleImages[0]?.id ?? "");
  const selected =
    visibleImages.find((image) => image.id === selectedId) ?? visibleImages[0];
  const selectedIndex = Math.max(
    0,
    visibleImages.findIndex((image) => image.id === selected?.id),
  );

  return (
    <section className="min-w-0 border-b border-border bg-card lg:sticky lg:top-36 lg:border-r lg:border-b-0 xl:top-40">
      <div className="bg-muted/20 p-3 sm:p-4">
        <div className="mx-auto w-full max-w-[min(100%,22rem)] sm:max-w-md lg:max-w-none">
          {visibleImages.length > 1 ? (
            <ProductDetailGallerySlider
              images={visibleImages}
              productName={productName}
              selectedIndex={selectedIndex}
              onIndexChange={(index) => {
                const nextId = visibleImages[index]?.id;
                if (nextId) setSelectedId(nextId);
              }}
            />
          ) : (
            <CoolImage
              src={selected?.filePath}
              alt={selected?.originalFileName || productName}
              width={720}
              height={720}
              className="aspect-square h-auto w-full object-contain"
            />
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4">
        <p className="text-xs font-medium text-muted-foreground">
          {visibleImages.length
            ? `${visibleImages.length} ${visibleImages.length === 1 ? "image" : "images"}`
            : "No images"}
        </p>
      </div>
      {visibleImages.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto overscroll-x-contain px-3 pb-3 sm:px-4 sm:pb-4">
          {visibleImages.map((image, index) => (
            <ProductDetailGalleryThumb
              key={image.id}
              src={image.filePath}
              alt={`${productName} image ${index + 1}`}
              selected={image.id === selected?.id}
              onSelect={() => setSelectedId(image.id)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
