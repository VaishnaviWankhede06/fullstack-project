// // import  { useEffect, useState } from "react";
// // import axios from "axios";
// // import Navbar from "./Navbar";
// // import FooterSection from "./FooterSection";

// // //const API_URL = "http://192.168.1.12:5000/api/gallery";
// //  const API_URL = "http://localhost:5000/api/gallery";

// // const getGalleryImages = async () => {
// //   const res = await axios.get(API_URL);
// //   return res.data;
// // };

// // const Gallery = () => {
// //   const [images, setImages] = useState([]);

// //   useEffect(() => {
// //     getGalleryImages().then(setImages);
// //   }, []);

// //   return (
// //     <>
// //       <Navbar />
// //       <div className="min-h-screen py-12 px-6 bg-white mt-[5rem]">
// //         <h2 className="text-3xl font-bold text-center mb-10 text-[#045366]">
// //           Full Gallery
// //         </h2>

        
// //         <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 max-w-7xl mx-auto gap-4">
// //           {images.map((img) => (
// //             <div
// //               key={img._id}
// //               className="break-inside-avoid overflow-hidden rounded-xl shadow-md mb-4"
// //             >
// //               <img
// //                 src={img.url}
// //                 alt={img.caption}
// //                 className="w-full object-cover rounded-t-xl"
// //               />
// //               {img.caption && (
// //                 <div className="p-2 bg-[#FAF1E2] text-sm text-center text-[#045366]">
// //                   {img.caption}
// //                 </div>
// //               )}
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //       <FooterSection/>
// //     </>
// //   );
// // };

// // export default Gallery;


// import { useEffect, useState } from "react";
// import axios from "axios";
// import Navbar from "./Navbar";
// import FooterSection from "./FooterSection";

// // ✅ Backend base URL
// const API_URL = "http://localhost:5000/api/gallery";
// const IMAGE_BASE_URL = "http://localhost:5000"; // 👈️ Used to prefix image URLs

// const getGalleryImages = async () => {
//   const res = await axios.get(API_URL);
//   return res.data;
// };

// const Gallery = () => {
//   const [images, setImages] = useState([]);

//   useEffect(() => {
//     getGalleryImages().then(setImages).catch((err) => {
//       console.error("Error fetching gallery:", err);
//     });
//   }, []);

//   return (
//     <>
//       <Navbar />

//       <div className="min-h-screen py-12 px-6 bg-white mt-[5rem]">
//         <h2 className="text-3xl font-bold text-center mb-10 text-[#045366]">
//           📸 Full Gallery
//         </h2>

//         {/* Gallery Grid */}
//         <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 max-w-7xl mx-auto gap-4">
//           {images.map((img) => (
//             <div
//               key={img._id}
//               className="break-inside-avoid overflow-hidden rounded-xl shadow-md mb-4"
//             >
//               <img
//                 src={`${IMAGE_BASE_URL}${img.url}`} // ✅ Correct image URL
//                 alt={img.caption || "Gallery Image"}
//                 className="w-full object-cover rounded-t-xl"
//               />
//               {img.caption && (
//                 <div className="p-2 bg-[#FAF1E2] text-sm text-center text-[#045366]">
//                   {img.caption}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
        
//         {images.length === 0 && (
//           <p className="text-center text-gray-500 mt-8">No images found.</p>
//         )}
//       </div>

//       <FooterSection />
//     </>
//   );
// };

// export default Gallery;


import { useEffect, useState } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./Navbar";
import FooterSection from "./FooterSection";

// ✅ Backend base URL
const API_URL = "http://localhost:5000/api/gallery";
const IMAGE_BASE_URL = "http://localhost:5000"; // 👈️ Used to prefix image URLs

const getGalleryImages = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

const Gallery = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    getGalleryImages().then(setImages).catch((err) => {
      console.error("Error fetching gallery:", err);
    });
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen py-12 px-6 bg-white mt-[5rem]">
        <h2
          className="text-3xl font-bold text-center mb-10 text-[#045366]"
          data-aos="fade-down"
        >
          📸 Full Gallery
        </h2>

        {/* Gallery Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 max-w-7xl mx-auto gap-4">
          {images.map((img) => (
            <div
              key={img._id}
              data-aos="zoom-in"
              className="break-inside-avoid overflow-hidden rounded-xl shadow-md mb-4 hover:scale-105 hover:shadow-lg transition duration-300 ease-in-out"
            >
              <img
                src={`${IMAGE_BASE_URL}${img.url}`}
                alt={img.caption || "Gallery Image"}
                className="w-full object-cover rounded-t-xl"
              />
              {img.caption && (
                <div className="p-2 bg-[#FAF1E2] text-sm text-center text-[#045366]">
                  {img.caption}
                </div>
              )}
            </div>
          ))}
        </div>

        {images.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No images found.</p>
        )}
      </div>

      <FooterSection />
    </>
  );
};

export default Gallery;
