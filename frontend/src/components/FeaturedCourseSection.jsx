import React, { useEffect, useState,  } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";

import AOS from "aos";
import "aos/dist/aos.css";

const BASE_URL = "http://localhost:5000/api/courses";
// const BASE_URL = "http://192.168.1.12:5000/api/courses";


const getFeaturedCourses = async () => {
  const res = await axios.get(`${BASE_URL}/featured`);
  return res.data;
};

const CourseCard = ({ title, image, shortDescription, duration, slug }) => {
  const navigate = useNavigate();

const handleClick =  () =>{
  navigate(`/courses/${slug}`);
};
return(
  <div
    className="bg-[#FAF1E2] border border-[#D9D9D9] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 w-full max-w-xs mx-auto"
    data-aos="zoom-in"
  >
    <div className="relative">
      <img
          src={`http://localhost:5000/${image}`}
        alt={title}
        className="w-full h-40 object-cover transition-transform duration-300 hover:scale-105"
      />
      <div className="absolute bottom-0 left-0 h-1 w-full bg-[#35AC81]"></div>
    </div>
    <div className="p-4 text-left">
      <h3 className="text-xl font-bold text-[#1A1A1A]">{title}</h3>
      <p className="text-sm text-[#555555] mb-2">{duration}</p>
      <p className="text-sm text-[#1A1A1A] bg-white p-2 rounded-md shadow-inner">
        {shortDescription}
      </p>
      <button type="button" className="bg-[#35AC81] px-5 py-1 text-white rounded-lg" onClick={handleClick}>View Details</button>
    </div>
  </div>
)
};

const FeaturedCourseSection = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getFeaturedCourses();
      setCourses(data);
    };
    fetchData();
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-6 relative bg-[#E6EBF1]">
      <h2
        className="text-center text-2xl font-bold mb-4 text-[#045366]"
        data-aos="fade-down"
      >
        Popular Courses
      </h2>

      <Swiper
        key={courses.length}
        modules={[Navigation, Autoplay]}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: ".custom-swiper-button-next",
          prevEl: ".custom-swiper-button-prev",
        }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="px-4"
      >
        {courses.map((course) => (
          <SwiperSlide key={course._id}>
            <CourseCard {...course} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom navigation buttons */}
      <div className="custom-swiper-button-prev absolute left-2 top-1/2 -translate-y-1/2 z-10 text-[#045366] bg-white border border-gray-300 rounded-full w-10 h-10 flex items-center justify-center shadow hover:bg-[#E6F4F1] cursor-pointer transition-all duration-300">
        &#10094;
      </div>
      <div className="custom-swiper-button-next absolute right-2 top-1/2 -translate-y-1/2 z-10 text-[#045366] bg-white border border-gray-300 rounded-full w-10 h-10 flex items-center justify-center shadow hover:bg-[#E6F4F1] cursor-pointer transition-all duration-300">
        &#10095;
      </div>

      <div className="text-center mt-6" data-aos="fade-up">
        <Link
          to="/all-courses"
          className="text-blue-600 underline font-medium hover:text-blue-800 transition duration-200"
        >
          View All Courses
        </Link>
      </div>
    </section>
  );
};

export default FeaturedCourseSection;
