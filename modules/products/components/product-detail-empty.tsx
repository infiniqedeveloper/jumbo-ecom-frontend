interface IProps {
  title: string;
  description: string;
}

export default function ProductDetailEmpty({ title, description }: IProps) {
  return (
    <div className="px-3 py-4 sm:px-5">
      <p className="text-sm font-medium text-muted-foreground">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
