import EmptyValue from "@/components/common/empty-value";

import ProductImageCarousel from "./product-image-carousel";

interface IProps {
  label: string;
  name?: string | null;
  description?: string | null;
  imageSources: string[];
  emptyLabel: string;
  comingSoon?: boolean;
}

export default function ProductDetailRelation({
  label,
  name,
  description,
  imageSources,
  emptyLabel,
  comingSoon = false,
}: IProps) {
  const title = name?.trim() ?? "";

  return (
    <div className="min-w-0">
      <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      {title ? (
        <div className="mt-2 flex min-w-0 items-start gap-3">
          <ProductImageCarousel sources={imageSources} alt={title} />
          <div className="min-w-0">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <p className="text-sm font-medium break-words text-foreground">
                {title}
              </p>
              {comingSoon ? (
                <span className="rounded-full bg-brand-accent/15 px-2 py-0.5 text-[11px] font-medium text-brand-secondary">
                  Coming soon
                </span>
              ) : null}
            </div>
            <EmptyValue
              value={description}
              emptyLabel="No description"
              className="mt-0.5 text-xs text-muted-foreground"
            />
          </div>
        </div>
      ) : (
        <div className="mt-1">
          <EmptyValue value="" emptyLabel={emptyLabel} className="font-medium" />
        </div>
      )}
    </div>
  );
}
