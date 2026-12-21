"use client";

import { useEffect, useRef } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";

import CoolImage from "@/components/common/cool-image";
const SLIDE_INTERVAL_MS = 3000;
const SLIDE_SPEED_MS = 650;

interface ProductDetailGallerySliderImage {
  id: string;
  filePath: string;
  originalFileName: string;
}

interface IProps {
  images: ProductDetailGallerySliderImage[];
  productName: string;
  selectedIndex: number;
  onIndexChange: (index: number) => void;
}

export default function ProductDetailGallerySlider({
  images,
  productName,
  selectedIndex,
  onIndexChange,
}: IProps) {
  const swiperRef = useRef<SwiperClass | null>(null);

  useEffect(() => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;
    if (swiper.realIndex === selectedIndex) return;

    swiper.slideToLoop(selectedIndex);
  }, [selectedIndex]);

  return (
    <Swiper
      modules={[Autoplay]}
      loop
      speed={SLIDE_SPEED_MS}
      autoplay={{
        delay: SLIDE_INTERVAL_MS,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
      }}
      onSlideChange={(swiper) => {
        onIndexChange(swiper.realIndex);
      }}
      className="w-full overflow-hidden"
    >
      {images.map((image, index) => (
        <SwiperSlide key={image.id}>
          <CoolImage
            src={image.filePath}
            alt={image.originalFileName || `${productName} image ${index + 1}`}
            width={720}
            height={720}
            className="aspect-square h-auto w-full object-contain"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
