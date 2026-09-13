"use client";
import Image from "next/image";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";

interface ProductSliderProps {
  images: string[];
}

export default function ProductSlider({ images }: ProductSliderProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  if (!images || images.length === 0) return null;

  return (
    <>
      <Swiper
        className="mb-3"
        spaceBetween={10}
        thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
        modules={[FreeMode, Thumbs]}
        onSlideChange={(swiper) => {
          if (thumbsSwiper && !thumbsSwiper.destroyed) {
            thumbsSwiper.slideTo(swiper.activeIndex);
          }
        }}
      >
        {images.map((src, idx) => (
          <SwiperSlide key={src}>
           <div className="relative w-full aspect-square md:h-95"> 
               <Image
                  src={src}
                  alt={`${src}-${idx}`}
                  fill
                  priority={idx === 0}
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 400px"
            />
           </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        freeMode={false}
        modules={[FreeMode, Thumbs]}
        slideToClickedSlide={true}
        watchSlidesProgress={true}
        className="[&_.swiper-slide-thumb-active>div]:border-[#6A7282] [&_.swiper-slide-thumb-active>div]:border-4 cursor-pointer"
        breakpoints={{
          0: {
            slidesPerView: 4,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3.5,
          },
        }}
      >
        {images.map((src, idx) => (
          <SwiperSlide key={src}>
            <div className="relative w-full overflow-hidden transition-all">
              <Image
                src={src}
                alt={`${src}-${idx}`}
                width={180}
                height={190}
                className="mx-auto object-cover"
                sizes="(max-width: 768px) 25vw, 120px"
            />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
