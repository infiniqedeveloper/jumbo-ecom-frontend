import CoolImage from "@/components/common/cool-image";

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
        <p className="text-sm font-semibold break-words text-foreground">
          {title}
        </p>
        <p className="mt-0.5 text-xs leading-relaxed break-words text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
