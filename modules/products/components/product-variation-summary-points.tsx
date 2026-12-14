"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type TransitionEvent,
} from "react";

import { cn } from "@/lib/utils";

interface IProps {
  points: string[];
}

export default function ProductVariationSummaryPoints({ points }: IProps) {
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [height, setHeight] = useState(0);
  const [offset, setOffset] = useState(0);
  const [animate, setAnimate] = useState(true);
  const items = points.length > 1 ? [...points, points[0]] : points;
  const pointsKey = points.join("\n");

  useEffect(() => {
    if (points.length <= 1) return;

    const timer = window.setInterval(() => {
      setAnimate(true);
      setIndex((current) => current + 1);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [points.length]);

  useEffect(() => {
    if (index !== points.length) return;

    const resetId = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, 720);

    return () => window.clearTimeout(resetId);
  }, [index, points.length]);

  useLayoutEffect(() => {
    const item = itemRefs.current[index];
    const first = itemRefs.current[0];

    if (!item || !first) return;

    const updateSize = () => {
      setHeight(item.offsetHeight);
      setOffset(item.offsetTop - first.offsetTop);
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(item);

    return () => observer.disconnect();
  }, [index, points.length, pointsKey]);

  const handleTransitionEnd = (
    event: TransitionEvent<HTMLUListElement>,
  ) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "transform") return;
    if (index < points.length) return;

    setAnimate(false);
    setIndex(0);
  };

  return (
    <div
      className={cn(
        "mt-2 overflow-hidden sm:mt-3",
        animate &&
          "transition-[height] duration-700 ease-in-out motion-reduce:transition-none",
      )}
      style={{ height: height || undefined }}
      aria-live="polite"
    >
      <ul
        className={cn(
          "relative flex flex-col gap-2 text-xs text-foreground sm:text-sm",
          animate &&
            "transition-transform duration-700 ease-in-out motion-reduce:transition-none",
        )}
        style={{ transform: `translate3d(0, -${offset}px, 0)` }}
        onTransitionEnd={handleTransitionEnd}
      >
        {items.map((item, itemIndex) => (
          <li
            key={`${itemIndex}-${item}`}
            ref={(node) => {
              itemRefs.current[itemIndex] = node;
            }}
            className="flex shrink-0 gap-2"
            aria-hidden={itemIndex !== index}
          >
            <span
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-primary"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
