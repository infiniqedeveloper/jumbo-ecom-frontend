import EmptyValue from "@/components/common/empty-value";

interface IProps {
  updateTitle?: string | null;
  updateMessage?: string | null;
  updateBadgeLabel?: string | null;
  updateButtonLabel?: string | null;
  maintenanceTitle?: string | null;
  maintenanceMessage?: string | null;
  maintenanceRetryButtonLabel?: string | null;
  maintenanceCloseButtonLabel?: string | null;
  maintenanceEndLabel?: string | null;
  maintenanceEndAtLabel?: string | null;
}

export default function AppVersionMobilePreview({
  updateTitle,
  updateMessage,
  updateBadgeLabel,
  updateButtonLabel,
  maintenanceTitle,
  maintenanceMessage,
  maintenanceRetryButtonLabel,
  maintenanceCloseButtonLabel,
  maintenanceEndLabel,
  maintenanceEndAtLabel,
}: IProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="mx-auto w-full max-w-[280px] rounded-[28px] border border-border bg-background p-4 shadow-sm">
        <p className="text-center text-[11px] font-medium text-muted-foreground">
          Update prompt
        </p>
        <div className="mt-4 rounded-2xl border border-border bg-card p-4">
          <EmptyValue
            value={updateBadgeLabel}
            emptyLabel="No badge"
            className="text-xs font-semibold text-brand-primary"
          />
          <div className="mt-2">
            <EmptyValue
              value={updateTitle}
              emptyLabel="No title"
              className="text-sm font-semibold"
            />
          </div>
          <div className="mt-2">
            <EmptyValue
              value={updateMessage}
              emptyLabel="No message"
              className="text-xs leading-5"
            />
          </div>
          <div className="mt-4 rounded-lg bg-brand-primary px-3 py-2 text-center text-xs font-medium text-white">
            <EmptyValue
              value={updateButtonLabel}
              emptyLabel="No button label"
              className="text-xs text-white"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[280px] rounded-[28px] border border-border bg-background p-4 shadow-sm">
        <p className="text-center text-[11px] font-medium text-muted-foreground">
          Maintenance screen
        </p>
        <div className="mt-4 rounded-2xl border border-border bg-card p-4">
          <EmptyValue
            value={maintenanceTitle}
            emptyLabel="No title"
            className="text-sm font-semibold"
          />
          <div className="mt-2">
            <EmptyValue
              value={maintenanceMessage}
              emptyLabel="No message"
              className="text-xs leading-5"
            />
          </div>
          {maintenanceEndAtLabel ? (
            <p className="mt-2 text-xs text-muted-foreground">
              <EmptyValue
                value={maintenanceEndLabel}
                emptyLabel="No end label"
                className="text-xs"
              />{" "}
              {maintenanceEndAtLabel}
            </p>
          ) : null}
          <div className="mt-4 rounded-lg border border-border px-3 py-2 text-center text-xs font-medium text-foreground">
            <EmptyValue
              value={maintenanceRetryButtonLabel}
              emptyLabel="No retry label"
              className="text-xs"
            />
          </div>
          <div className="mt-2 rounded-lg border border-border px-3 py-2 text-center text-xs font-medium text-foreground">
            <EmptyValue
              value={maintenanceCloseButtonLabel}
              emptyLabel="No close label"
              className="text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
