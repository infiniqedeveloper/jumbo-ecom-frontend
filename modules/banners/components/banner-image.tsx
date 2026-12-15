import CoolImage from "@/components/common/cool-image";

interface IProps {
  src?: string | null;
  alt: string;
}

export default function BannerImage({ src, alt }: IProps) {
  return (
    <div className="relative h-24 w-full overflow-hidden rounded-lg border border-border bg-brand-primary-light">
      <CoolImage
        src={src}
        alt={alt}
        fill
        sizes="360px"
        className="banner-image-media object-contain text-brand-primary"
      />
      <span
        className="banner-image-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
        aria-hidden
      />
    </div>
  );
}
