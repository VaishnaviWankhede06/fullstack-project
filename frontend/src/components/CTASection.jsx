// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { ArrowRight } from "lucide-react";

// const CTASection = () => {
//   const navigate = useNavigate();

//   return (
//     <section className="bg-gradient-to-r from-[#045366] to-[#02303A] text-white py-16 px-6 rounded-2xl shadow-xl text-center my-10 mx-4 sm:mx-12">
//       <h2 className="text-4xl font-bold mb-3">Admissions Open for 2025!</h2>
//       <p className="text-lg text-gray-100 mb-6">
//         Apply now for 11–12th, JEE, NEET, Polytechnic, and more.
//       </p>
//       <button
//         onClick={() => navigate("/admissions")}
//         className="bg-[#35AC81] hover:bg-[#2d926c] text-white px-6 py-3 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition"
//       >
//         Apply Now <ArrowRight className="w-5 h-5" />
//       </button>
//     </section>
//   );
// };

// export default CTASection;


import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const CTASection = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="bg-gradient-to-r from-[#045366] to-[#02303A] text-white py-16 px-6 rounded-2xl shadow-xl text-center my-10 mx-4 sm:mx-12"
      data-aos="zoom-in-up"
    >
      <h2 className="text-4xl font-bold mb-3 hover:scale-105 transition-transform duration-300">
        Admissions Open for 2025!
      </h2>
      <p className="text-lg text-gray-100 mb-6 hover:opacity-90 transition-opacity duration-300">
        Apply now for 11–12th, JEE, NEET, Polytechnic, and more.
      </p>
      <button
        onClick={() => navigate("/admissions")}
        className="bg-[#35AC81] hover:bg-[#2d926c] hover:scale-105 text-white px-6 py-3 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-transform duration-300"
      >
        Apply Now <ArrowRight className="w-5 h-5" />
      </button>
    </section>
  );
};

export default CTASection;
