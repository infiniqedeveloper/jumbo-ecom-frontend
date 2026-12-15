import EmptyValue from "@/components/common/empty-value";
import type { Banner } from "@/types/banners";

import BannerImage from "./banner-image";

interface IProps {
  banner: Banner;
}

export default function BannerCell({ banner }: IProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2 py-1.5">
      <BannerImage src={banner.image} alt={banner.name} />
      <EmptyValue
        value={banner.name}
        emptyLabel="No name"
        className="font-semibold whitespace-normal"
      />
    </div>
  );
}
