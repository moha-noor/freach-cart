"use client";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';

export default function SwiperComponent ( {listOfImages, sliderPerView = 1, spaceBetween = 10} :{listOfImages: string[] ; sliderPerView?: number  ; spaceBetween?: number} ) {
  return (
    <Swiper
      spaceBetween={spaceBetween}
      slidesPerView={sliderPerView}
      loop
      className='w-full '
    >


      {listOfImages.map(src => (
        <SwiperSlide key={src}>
          <img src={src} className='w-full h-[500px] ' alt={`Slide ${src}`} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};