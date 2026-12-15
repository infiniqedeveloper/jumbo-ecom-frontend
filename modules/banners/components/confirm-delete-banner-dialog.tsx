"use client";

import ActionDialog from "@/components/common/action-dialog";
import CoolImage from "@/components/common/cool-image";
import type { Banner } from "@/types/banners";

import { useDeleteBanner } from "../hooks/use-delete-banner";

interface IProps {
  banner: Banner;
  setOpen: (open: boolean) => void;
  onDeleted?: () => void;
}

export default function ConfirmDeleteBannerDialog({
  banner,
  setOpen,
  onDeleted,
}: IProps) {
  const { isLoading, deleteBanner } = useDeleteBanner(() => {
    setOpen(false);
    onDeleted?.();
  });

  return (
    <ActionDialog
      open
      setOpen={setOpen}
      title="Confirm Delete Banner"
      footerSize="sm"
      secondaryButton={{ label: "Cancel", onClick: () => setOpen(false) }}
      primaryButton={{
        label: "Delete",
        variant: "destructive",
        isLoading,
        onClick: () => {
          void deleteBanner({ id: banner.id }).catch(() => undefined);
        },
      }}
    >
      <CoolImage
        src="/icons/warning.png"
        alt="Warning"
        width={48}
        height={48}
        className="size-12 object-contain"
      />
      <h2 className="text-base font-semibold text-foreground">
        Confirm Delete Banner
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Are you sure you want to delete banner{" "}
        <span className="font-medium text-foreground">{banner.name}</span>? This
        action cannot be undone.
      </p>
    </ActionDialog>
  );
}
