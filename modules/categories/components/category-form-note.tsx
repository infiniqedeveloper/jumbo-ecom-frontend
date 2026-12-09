import { Info } from "lucide-react";

export default function CategoryFormNote() {
  return (
    <div className="flex gap-2 rounded-lg bg-sky-50 px-3 py-2.5 text-xs leading-5 text-sky-950">
      <Info className="mt-0.5 size-3.5 shrink-0 text-sky-500" aria-hidden="true" />
      <p>
        &quot;Add Category&quot; uses this drawer with empty fields. Variations
        (e.g. Grade 550D / 500) are defined on each product, not on the
        category.
      </p>
    </div>
  );
}
