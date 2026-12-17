interface IProps {
  value: string;
}

export default function ProductDetailStruckPrice({ value }: IProps) {
  return (
    <span className="product-mrp-price relative inline-block text-base leading-none text-muted-foreground sm:text-lg">
      {value}
      <span className="product-mrp-strike" aria-hidden />
    </span>
  );
}
