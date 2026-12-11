interface IProps {
  count: number;
  singular: string;
  plural: string;
}

export default function CountLabelCell({ count, singular, plural }: IProps) {
  return (
    <span className="inline-flex items-center rounded-md border border-brand-primary/20 bg-brand-primary-light px-2 py-0.5 text-xs font-semibold tabular-nums text-brand-primary">
      {count} {count === 1 ? singular : plural}
    </span>
  );
}
