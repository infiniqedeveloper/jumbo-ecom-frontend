import CoolImage from "@/components/common/cool-image";
import EmptyValue from "@/components/common/empty-value";

interface IProps {
  icon: string;
  title: string;
  description: string;
}

export default function ProductDetailFeatureItem({
  icon,
  title,
  description,
}: IProps) {
  return (
    <div className="flex min-w-0 items-start gap-3 border-b border-border px-3 py-3 last:border-b-0 sm:px-5">
      <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden bg-muted/30 sm:size-11">
        <CoolImage
          src={icon}
          alt={title}
          width={44}
          height={44}
          className="size-10 object-cover sm:size-11"
        />
      </div>
      <div className="min-w-0">
        <EmptyValue
          value={title}
          emptyLabel="No title"
          className="block font-semibold"
        />
        <EmptyValue
          value={description}
          emptyLabel="No description"
          className="mt-0.5 block text-xs leading-relaxed text-muted-foreground"
        />
      </div>
    </div>
  );
}
