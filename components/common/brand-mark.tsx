import Image from "next/image";

export default function BrandMark({ src }: { src: string }) {
  if (!src) {
    return null;
  }

  return (
    <Image
      src={src}
      alt="Logo"
      width={160}
      height={48}
      className="mb-4 h-12 w-auto max-w-40 object-contain"
    />
  );
}
