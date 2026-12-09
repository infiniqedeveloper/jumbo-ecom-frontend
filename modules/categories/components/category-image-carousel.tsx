"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import CoolImage from "@/components/common/cool-image";

const SLIDE_INTERVAL_MS = 2500;
const SLIDE_SPEED_MS = 650;
const IMAGE_SIZE = 48;

const frameClassName =
  "relative size-12 shrink-0 overflow-hidden rounded-lg border border-border bg-brand-primary-light";

interface IProps {
  sources: string[];
  alt: string;
}

export default function CategoryImageCarousel({ sources, alt }: IProps) {
  const slideCount = sources.length;

  if (slideCount === 0) {
    return (
      <div className={frameClassName}>
        <CoolImage
          alt={alt}
          width={IMAGE_SIZE}
          height={IMAGE_SIZE}
          className="size-full object-cover text-brand-primary"
        />
      </div>
    );
  }

  if (slideCount === 1) {
    return (
      <div className={frameClassName}>
        <CoolImage
          src={sources[0]}
          alt={alt}
          width={IMAGE_SIZE}
          height={IMAGE_SIZE}
          className="size-full object-cover text-brand-primary"
        />
      </div>
    );
  }

  return (
    <div className={frameClassName}>
      <Swiper
        modules={[Autoplay]}
        direction="vertical"
        loop
        speed={SLIDE_SPEED_MS}
        allowTouchMove={false}
        autoplay={{
          delay: SLIDE_INTERVAL_MS,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        className="h-full w-full [&_.swiper-slide]:!h-full [&_.swiper-slide]:!w-full"
      >
        {sources.map((src, index) => (
          <SwiperSlide key={`${src}-${index}`}>
            <CoolImage
              src={src}
              alt={index === 0 ? alt : ""}
              width={IMAGE_SIZE}
              height={IMAGE_SIZE}
              aria-hidden={index === 0 ? undefined : true}
              className="size-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
