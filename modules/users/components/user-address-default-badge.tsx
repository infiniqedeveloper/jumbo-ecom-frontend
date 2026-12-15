import { Star } from "lucide-react";

export default function UserAddressDefaultBadge() {
  return (
    <span className="address-default-badge relative inline-flex shrink-0 items-center gap-1 overflow-hidden rounded-full bg-brand-accent/15 px-2 py-0.5 text-xs font-medium text-brand-secondary">
      <Star className="address-default-star size-3.5 fill-brand-accent text-brand-accent" />
      <span className="relative">Default</span>
      <span
        className="address-default-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent"
        aria-hidden
      />
    </span>
  );
}
