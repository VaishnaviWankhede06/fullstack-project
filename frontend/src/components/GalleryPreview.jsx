


// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const API_URL = "http://localhost:5000/api/gallery";
// const IMAGE_BASE_URL = "http://localhost:5000"; // Make sure backend is serving static files

// const getGalleryImages = async () => {
//   const res = await axios.get(API_URL);
//   return res.data;
// };

// const GalleryPreview = () => {
//   const [images, setImages] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     getGalleryImages()
//       .then((data) => setImages(data.slice(0, 6)))
//       .catch((err) => console.error("Error loading gallery preview:", err));
//   }, []);

//   return (
//     <section className="py-12 bg-[#f7f7f7] text-center">
//       <h2 className="text-3xl font-bold text-[#045366] mb-8">Campus Glimpse</h2>

//       {/* Masonry layout using CSS columns */}
//       <div className="columns-1 sm:columns-2 md:columns-3 gap-4 px-6 max-w-6xl mx-auto space-y-4">
//         {images.map((img) => (
//           <img
//             key={img._id}
//             src={`${IMAGE_BASE_URL}${img.url}`} // ✅ Correct full URL
//             alt={img.caption || "Campus Glimpse"}
//             className="w-full rounded-lg object-cover hover:opacity-90 transition-all duration-300"
//           />
//         ))}
//       </div>

//       <button
//         onClick={() => navigate("/gallery")}
//         className="mt-10 bg-[#35AC81] hover:bg-[#2d926c] text-white px-6 py-2 rounded-full text-lg font-semibold transition"
//       >
//         View Full Gallery
//       </button>
//     </section>
//   );
// };

// export default GalleryPreview;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const API_URL = "http://localhost:5000/api/gallery";
const IMAGE_BASE_URL = "http://localhost:5000"; // ✅ Make sure backend serves static

const getGalleryImages = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

const GalleryPreview = () => {
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getGalleryImages()
      .then((data) => setImages(data.slice(0, 6)))
      .catch((err) => console.error("Error loading gallery preview:", err));

    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-12 bg-[#f7f7f7] text-center" data-aos="fade-up">
      <h2 className="text-3xl font-bold text-[#045366] mb-8" data-aos="fade-down">
        Campus Glimpse
      </h2>

      {/* Masonry layout using CSS columns */}
      <div
        className="columns-1 sm:columns-2 md:columns-3 gap-4 px-6 max-w-6xl mx-auto space-y-4"
        data-aos="zoom-in-up"
      >
        {images.map((img) => (
          <img
            key={img._id}
            src={`${IMAGE_BASE_URL}${img.url}`}
            alt={img.caption || "Campus Glimpse"}
            className="w-full rounded-lg object-cover hover:scale-105 hover:opacity-90 transition-all duration-300 ease-in-out"
          />
        ))}
      </div>

      <button
        onClick={() => navigate("/gallery")}
        className="mt-10 bg-[#35AC81] hover:bg-[#2d926c] text-white px-6 py-2 rounded-full text-lg font-semibold transition-transform transform hover:scale-105"
        data-aos="fade-up"
      >
        View Full Gallery
      </button>
    </section>
  );
};

export default GalleryPreview;
