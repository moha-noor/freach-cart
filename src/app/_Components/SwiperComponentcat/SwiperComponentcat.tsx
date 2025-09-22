"use client";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

import { CategoryType } from "@/app/_interfaces/producttype";

type Props = {
  categories: CategoryType[];
  sliderPerView?: number;
  spaceBetween?: number;
};

export default function SwiperComponent({
  categories,
  sliderPerView = 1,
  spaceBetween = 10,
}: Props) {
  return (
    <Swiper
      spaceBetween={spaceBetween}
      slidesPerView={sliderPerView}
      loop
      className="w-full"
    >
      {categories.map((cat) => (
        <SwiperSlide key={cat._id} className="text-center">
          <div className="flex flex-col items-center">
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-40 object-cover rounded-lg shadow"
            />
            <p className="mt-2 text-sm font-medium">{cat.name}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
