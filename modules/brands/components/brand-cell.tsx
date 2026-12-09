"use client";

import { getBrandImageSources } from "@/modules/brands/helpers/brand-image";
import type { Brand } from "@/types/brands";

import BrandImageCarousel from "./brand-image-carousel";

interface IProps {
  brand: Brand;
}

export default function BrandCell({ brand }: IProps) {
  const hasDescription = Boolean(brand.description?.trim());

  return (
    <div className="flex min-w-0 items-center gap-3 py-1">
      <BrandImageCarousel sources={getBrandImageSources(brand)} alt={brand.name} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold break-words whitespace-normal text-foreground">
          {brand.name}
        </p>
        {hasDescription ? (
          <p className="text-xs break-words whitespace-normal text-muted-foreground">
            {brand.description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
