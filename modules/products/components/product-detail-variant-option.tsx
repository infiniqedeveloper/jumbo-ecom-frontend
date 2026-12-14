interface IProps {
  attributeName: string;
  value: string;
}

export default function ProductDetailVariantOption({
  attributeName,
  value,
}: IProps) {
  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs text-foreground">
      <span className="break-words text-muted-foreground">{attributeName}</span>
      <span className="font-medium break-words">{value}</span>
    </span>
  );
}
