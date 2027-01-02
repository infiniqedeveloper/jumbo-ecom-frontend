import EmptyValue from "@/components/common/empty-value";

interface IProps {
  storeUrl: string | null;
}

export default function AppVersionStoreUrlCell({ storeUrl }: IProps) {
  const href = storeUrl?.trim();

  if (!href) {
    return <EmptyValue emptyLabel="No store URL" />;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      title={href}
      className="block max-w-[220px] cursor-pointer truncate text-sm text-brand-primary underline-offset-2 hover:underline"
    >
      {href}
    </a>
  );
}
