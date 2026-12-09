export const DATE_RANGE_CALENDAR_CLASS_NAME =
  "bg-background p-0 [&_button]:rounded-md [&_button]:border-0 [&_button]:shadow-none [&_button]:ring-0! [&_[data-focused=true]_button]:border-0! [&_[data-focused=true]_button]:ring-0! [&_button[data-range-end=true]]:rounded-md [&_button[data-range-end=true]]:bg-brand-primary [&_button[data-range-end=true]]:text-white [&_button[data-range-middle=true]]:bg-brand-primary/10 [&_button[data-range-start=true]]:rounded-md [&_button[data-range-start=true]]:bg-brand-primary [&_button[data-range-start=true]]:text-white [&_button[data-selected-single=true]]:rounded-md [&_button[data-selected-single=true]]:bg-brand-primary [&_button[data-selected-single=true]]:text-white";

export const DATE_RANGE_CALENDAR_CLASS_NAMES = {
  day: "group/day relative aspect-square h-full w-full rounded-md p-0 text-center select-none",
  range_start: "relative isolate z-0 rounded-md bg-transparent",
  range_middle: "rounded-none bg-brand-primary/10",
  range_end: "relative isolate z-0 rounded-md bg-transparent",
  today: "rounded-md bg-transparent text-foreground",
};
