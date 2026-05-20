import axios from "axios";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Testimonial.css";
import "swiper/css";
import "swiper/css/pagination";

const API_URL = "http://localhost:5000/api/testimonials";
// const API_URL = "http://192.168.1.12:5000/api/testimonials";

const getTestimonials = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

const TestimonialCard = ({ name, quote, photo }) => (
  <div
    className="bg-white shadow-md rounded-2xl p-6 text-center max-w-md mx-auto h-full flex flex-col justify-center hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out"
    data-aos="zoom-in"
  >
    <img
       src={`http://localhost:5000/${photo}`}
      alt={name}
      className="w-20 h-20 object-cover rounded-full mx-auto mb-4 border-2 border-[#35AC81] hover:scale-110 transition-transform duration-300"
    />
    <p className="text-gray-700 italic mb-2">“{quote}”</p>
    <h4 className="text-[#045366] font-bold mt-2">{name}</h4>
  </div>
);

const TestimonialSection = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    getTestimonials().then(setTestimonials);
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-10 bg-[#FAF1E2] text-center" data-aos="fade-up">
      <h2
        className="text-3xl font-bold mb-6 text-[#045366]"
        data-aos="fade-down"
      >
        What Our Students Say
      </h2>

      <div className="max-w-4xl mx-auto px-4">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4000 }}
          pagination={{ clickable: true }}
          loop={true}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
          }}
          className="testimonial-swiper"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t._id}>
              <TestimonialCard {...t} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialSection;
