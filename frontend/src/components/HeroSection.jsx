import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const videoSlides = [
  {
    videoUrl: "/videos/hero4.mp4",
    title: "Your Academic Journey Begins Here — From Basics to Brilliance!",
    description: "Get expert guidance with structured classroom programs.",
  },
  {
    videoUrl: "/videos/hero1.mp4",
    title: "Personal Guidence from Qualified tutors by one to one teaching",
  },
];

const HeroSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="w-full lg:h-[85vh] h-[50vh] relative mt-[6rem]">
      <Swiper
        pagination={{ clickable: true }}
        modules={[Pagination, Navigation, Autoplay]}
        navigation={true}
        loop={true}
        className="h-full"
        autoplay={{
          delay: 8000,
          disableOnInteraction: false,
        }}
      >
        {videoSlides.map((slide, index) => (
          <SwiperSlide key={index} className="relative">
            {/* Background Video */}
            <video
              src={slide.videoUrl}
              autoPlay
              muted
              loop
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <div
              className="lg:w-[50%] h-full lg:h-[80%] absolute inset-0 bg-gray-300/60 flex flex-col text-white text-4xl md:text-5xl p-6"
              data-aos="fade-up"
            >
              <div className="pt-12 pb-4">
                <h2 className="text-4xl md:text-5xl font-bold mb-3 text-[#045366] hover:scale-105 transition-transform duration-500 ease-in-out">
                  {slide.title}
                </h2>
              </div>

              {slide.description && (
                <p className="text-lg md:text-lg max-w-2xl text-green-700 font-bold hidden lg:block">
                  {slide.description}
                </p>
              )}

              <div className="mt-8 flex gap-4">
                <Link
                  to="/all-courses"
                  className="bg-[#35AC81] text-sm text-white px-6 py-2 rounded shadow hover:bg-[#2a9f6e] hover:scale-105 transition-transform duration-300"
                >
                  View Courses
                </Link>
                <Link
                  to="/admissions"
                  className="bg-[#4169E1] border border-white text-sm text-white px-6 py-2 rounded hover:bg-white hover:text-[#045366] hover:scale-105 transition-transform duration-300"
                >
                  Enroll Now
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSection;
