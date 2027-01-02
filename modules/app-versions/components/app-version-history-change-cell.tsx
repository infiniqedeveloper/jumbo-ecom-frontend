import EmptyValue from "@/components/common/empty-value";
import { formatHistoryChanges } from "@/modules/app-versions/helpers/history-display";
import type { AppVersionHistoryItem } from "@/types/app-versions";

interface IProps {
  item: AppVersionHistoryItem;
}

export default function AppVersionHistoryChangeCell({ item }: IProps) {
  const lines = formatHistoryChanges(item);

  if (lines.length === 0) {
    return <EmptyValue emptyLabel="No changes" />;
  }

  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      {lines.map((line) => (
        <span key={line} className="text-sm break-words text-foreground">
          {line}
        </span>
      ))}
    </div>
  );
}
