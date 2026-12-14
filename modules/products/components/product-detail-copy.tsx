import RichTextContent from "@/components/common/rich-text-content";

interface IProps {
  description: string | null;
  returnRefundPolicy: string | null;
}

export default function ProductDetailCopy({
  description,
  returnRefundPolicy,
}: IProps) {
  return (
    <div className="grid min-w-0 items-stretch md:grid-cols-2">
      <section className="min-w-0 border-b border-border bg-card md:border-r md:border-b-0">
        <div className="border-b border-border px-3 py-3 sm:px-5">
          <h2 className="text-sm font-semibold text-foreground">Description</h2>
        </div>
        <div className="min-w-0 px-3 py-4 sm:px-5">
          <RichTextContent
            html={description}
            emptyFallback="No description added."
            className="max-w-full overflow-x-auto text-sm leading-relaxed break-words text-foreground [&_img]:h-auto [&_img]:max-w-full [&_pre]:overflow-x-auto [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto"
          />
        </div>
      </section>
      <section className="min-w-0 bg-card">
        <div className="border-b border-border px-3 py-3 sm:px-5">
          <h2 className="text-sm font-semibold text-foreground">
            Return & Refund Policy
          </h2>
        </div>
        <div className="min-w-0 px-3 py-4 sm:px-5">
          <RichTextContent
            html={returnRefundPolicy}
            emptyFallback="No return or refund policy added."
            className="max-w-full overflow-x-auto text-sm leading-relaxed break-words text-foreground [&_img]:h-auto [&_img]:max-w-full [&_pre]:overflow-x-auto [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto"
          />
        </div>
      </section>
    </div>
  );
}
