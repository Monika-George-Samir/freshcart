"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
// import 'swiper/css/pagination';
import slide1 from "@/assets/images/home-slider-1.png";
import Image from "next/image";

const basicSwiperOptions = {
  pagination: {
    clickable: true,
    // bulletClass:"swiper-pagination-bullet !w-[12px] !h-[12px] !bg-white !opacity-50 transition-all duration-300",
    // bulletActiveClass:"swiper-pagination-bullet-active !w-8 !rounded-full !opaity-100 !bg-white"
  },
  navigation: true,
  modules: [Pagination, Navigation],
  slidesPerView: 1,
};

export default function MainSlider() {
  return (
    <section>
      <Swiper {...basicSwiperOptions}>
        {[slide1, slide1, slide1].map((slide, index) => (
          <SwiperSlide key={`Home Slider ${index + 1}`}>
            <Image
              src={slide}
              alt={`Home Slider ${index + 1}`}
              className="w-full h-96 object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
