interface IProps {
  title: string;
  description: string;
}

export default function ProductDetailEmpty({ title, description }: IProps) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card px-4 py-10 text-center sm:py-14">
      <p className="text-sm font-semibold break-words text-foreground">{title}</p>
      <p className="mt-1 text-sm break-words text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
