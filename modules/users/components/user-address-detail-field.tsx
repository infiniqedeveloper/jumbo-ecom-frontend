interface IProps {
  label: string;
  value?: string | null;
  emptyLabel: string;
}

export default function UserAddressDetailField({
  label,
  value,
  emptyLabel,
}: IProps) {
  const text = value?.trim();

  return (
    <div className="min-w-0">
      <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <p
        className={
          text
            ? "mt-1 text-sm break-words text-foreground"
            : "mt-1 text-sm text-muted-foreground"
        }
      >
        {text || emptyLabel}
      </p>
    </div>
  );
}
