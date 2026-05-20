import React, { useState, useEffect } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";

const API_URL = "http://localhost:5000/api/features";
// const API_URL = "http://192.168.1.12:5000/api/features";
const IMAGE_URL = "http://localhost:5000";

const getFeatures = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

const FeatureCard = ({ image, title, description }) => (
  <div
    className="bg-[#FAF1E2] shadow-md border border-[#D9D9D9] p-6 rounded-2xl text-center hover:shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out"
    data-aos="fade-up"
  >
    <img
      src={`${IMAGE_URL}${image}`}
      className="w-24 h-24 mx-auto object-contain transition-transform duration-300 hover:scale-110"
      alt={title}
    />
    <h3 className="font-bold text-lg sm:text-xl mt-4 text-[#045366]">{title}</h3>
    <p className="text-sm text-[#555555] mt-2">{description}</p>
  </div>
);

const FeatureSection = () => {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getFeatures();
      setFeatures(data);
    };
    fetchData();

    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="py-12 bg-[#F7F7F7]">
      <h2
        className="text-3xl sm:text-4xl font-bold text-center text-[#045366] mb-10"
        data-aos="fade-down"
      >
        Our Features
      </h2>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 sm:px-6 md:px-8 max-w-screen-lg mx-auto">
        {features.map((feature) => (
          <FeatureCard key={feature._id} {...feature} />
        ))}
      </section>
    </div>
  );
};

export default FeatureSection;
