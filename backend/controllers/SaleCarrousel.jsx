


import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import img from "../assets/images/saleImg1.avif";
import img2 from "../assets/images/saleImg2.avif";

const SaleCarrousel = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [img, img2];
  const lastIndex = slides.length - 1;

  return (
    <section className="flex bg-white h-[26rem] my-20">
      {/* Left Button */}
      <div className="flex items-center px-4">
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className={`text-black text-7xl p-3 rounded-full transition-opacity duration-200 ${
            activeIndex === 0 ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          ‹
        </button>
      </div>

      {/* Swiper Carousel */}
      <div className="w-[50vw]">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2500 }}
          loop={false}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
          }}
          className="w-full h-full"
        >
          {slides.map((src, index) => (
            <SwiperSlide key={index}>
              <img
                src={src}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover rounded-md"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Right Button */}
      <div className="flex items-center px-4">
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className={`text-black text-7xl p-3 rounded-full transition-opacity duration-200 ${
            activeIndex === lastIndex
              ? "opacity-0 pointer-events-none"
              : "opacity-100"
          }`}
        >
          ›
        </button>
      </div>

      {/* Text Section */}
      <div className="flex-1 p-10 flex flex-col justify-center">
        <h1 className="text-3xl font-bold text-[#323644] mb-4">
          I'm an image title
        </h1>
        <p className="text-lg text-[#323644]">Describe your image here.</p>
      </div>
    </section>
  );
};

export default SaleCarrousel;


