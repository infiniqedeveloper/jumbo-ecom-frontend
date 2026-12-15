"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";

import NewBannerButton from "./new-banner-button";

interface IProps {
  onAddBanner: () => void;
}

export default function BannersHeader({ onAddBanner }: IProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb items={[{ label: "Banners" }]} />
        <PageTitle
          className="mt-2"
          title="Banners"
          description="Manage the banners shown in the app."
        />
      </div>
      <NewBannerButton onClick={onAddBanner} />
    </div>
  );
}
