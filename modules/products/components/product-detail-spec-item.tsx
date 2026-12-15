import EmptyValue from "@/components/common/empty-value";

interface IProps {
  label: string;
  value: string;
}

export default function ProductDetailSpecItem({ label, value }: IProps) {
  return (
    <div className="flex flex-col gap-1 border-b border-border px-3 py-3 last:border-b-0 sm:px-5 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
      <p className="min-w-0 text-sm break-words text-muted-foreground">{label}</p>
      <EmptyValue
        value={value}
        emptyLabel="No value"
        className="font-medium lg:text-right"
      />
    </div>
  );
}
