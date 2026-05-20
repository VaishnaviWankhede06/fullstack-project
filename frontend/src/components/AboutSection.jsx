// import { useEffect, useState } from 'react';
// import axios from 'axios';

// const API_URL = "http://localhost:5000/api/about";

// const getAbout = async () => {
//   const res = await axios.get(API_URL);
//   return res.data;
// };

// const AboutSection = () => {
//   const [about, setAbout] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const data = await getAbout();
//         setAbout(data);
//       } catch (error) {
//         console.error("Error fetching about info:", error);
//       }
//     };
//     fetchData();
//   }, []);

//   if (!about) return <div className="text-center py-12 text-xl text-gray-600">Loading...</div>;

//   return (
//     <section className="bg-white py-20 px-6 md:px-12 mt-[5rem]" >
//       <div className="max-w-6xl mx-auto space-y-24">

//         {/* About Section - Image on Right */}
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           {/* Text */}
//           <div>
//             <h2 className="text-4xl font-bold text-[#045366] mb-6">About Us</h2>
//             <p className="text-gray-700 text-lg mb-6 leading-relaxed">
//               <strong>{about.name}</strong> is located in <strong>{about.location}</strong>.{" "}
//               {about.description}
//             </p>

//             <h3 className="text-2xl font-semibold text-[#35AC81] mb-4">Our Services</h3>
//             <ul className="list-disc pl-6 text-gray-700 text-base space-y-2">
//               {about.services.map((service, index) => (
//                 <li key={index}>{service}</li>
//               ))}
//             </ul>
//           </div>

//           {/* Image */}
//           <div className="w-full">
//             <img
//               src={about.image}
//               alt="About Institute"
//               className="rounded-2xl shadow-xl w-full object-cover max-h-[400px]"
//             />
//           </div>
//         </div>

//         {/* Mission Section - Image on Left */}
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           {/* Image */}
//           <div className="w-full">
//             <img
//               src={about.image1}
//               alt="Our Mission"
//               className="rounded-2xl shadow-xl w-full object-cover max-h-[400px]"
//             />
//           </div>

//           {/* Text */}
//           <div>
//             <h2 className="text-3xl font-bold text-[#045366] mb-4">Our Mission</h2>
//             <p className="text-lg text-gray-700 leading-relaxed">
//               {about.mission}
//             </p>
//           </div>
//         </div>

//         {/* Vision Section - Image on Right */}
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           {/* Text */}
//           <div>
//             <h2 className="text-3xl font-bold text-[#045366] mb-4">Our Vision</h2>
//             <ul className="list-disc pl-6 text-gray-700 text-base space-y-2">
//               {about.vision.map((vision, index) => (
//                 <li key={index}>{vision}</li>
//               ))}
//             </ul>
//           </div>

//           {/* Image */}
//           <div className="w-full">
//             <img
//               src={about.image2}
//               alt="Our Vision"
//               className="rounded-2xl shadow-xl w-full object-cover max-h-[400px]"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;


// import { useEffect, useState } from 'react';
// import axios from 'axios';
// import AOS from 'aos';
// import 'aos/dist/aos.css';

// const API_URL = "http://localhost:5000/api/about";

// const getAbout = async () => {
//   const res = await axios.get(API_URL);
//   return res.data;
// };

// const AboutSection = () => {
//   const [about, setAbout] = useState(null);

//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//   }, []);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const data = await getAbout();
//         setAbout(data);
//       } catch (error) {
//         console.error("Error fetching about info:", error);
//       }
//     };
//     fetchData();
//   }, []);

//   if (!about) return <div className="text-center py-12 text-xl text-gray-600">Loading...</div>;

//   return (
//     <section className="bg-white py-20 px-6 md:px-12 mt-[5rem] overflow-x-hidden">
//       <div className="max-w-6xl mx-auto space-y-24">

//         {/* About Section - Image on Right */}
//         <div className="grid md:grid-cols-2 gap-12 items-center" data-aos="fade-up">
//           {/* Text */}
//           <div>
//             <h2 className="text-4xl font-bold text-[#045366] mb-6">About Us</h2>
//             <p className="text-gray-700 text-lg mb-6 leading-relaxed">
//               <strong>{about.name}</strong> is located in <strong>{about.location}</strong>.{" "}
//               {about.description}
//             </p>

//             <h3 className="text-2xl font-semibold text-[#35AC81] mb-4">Our Services</h3>
//             <ul className="list-disc pl-6 text-gray-700 text-base space-y-2">
//               {about.services.map((service, index) => (
//                 <li key={index}>{service}</li>
//               ))}
//             </ul>
//           </div>

//           {/* Image */}
//           <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl group hover:shadow-2xl transition-shadow duration-300">
//             <img
//               src={about.image}
//               alt="About Institute"
//               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//             />
//           </div>
//         </div>

//         {/* Mission Section - Image on Left */}
//         <div className="grid md:grid-cols-2 gap-12 items-center" data-aos="fade-left">
//           {/* Image */}
//           <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl group hover:shadow-2xl transition-shadow duration-300">
//             <img
//               src={about.image1}
//               alt="Our Mission"
//               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//             />
//           </div>

//           {/* Text */}
//           <div>
//             <h2 className="text-3xl font-bold text-[#045366] mb-4">Our Mission</h2>
//             <p className="text-lg text-gray-700 leading-relaxed">
//               {about.mission}
//             </p>
//           </div>
//         </div>

//         {/* Vision Section - Image on Right */}
//         <div className="grid md:grid-cols-2 gap-12 items-center" data-aos="fade-right">
//           {/* Text */}
//           <div>
//             <h2 className="text-3xl font-bold text-[#045366] mb-4">Our Vision</h2>
//             <ul className="list-disc pl-6 text-gray-700 text-base space-y-2">
//               {about.vision.map((vision, index) => (
//                 <li key={index}>{vision}</li>
//               ))}
//             </ul>
//           </div>

//           {/* Image */}
//           <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl group hover:shadow-2xl transition-shadow duration-300">
//             <img
//               src={about.image2}
//               alt="Our Vision"
//               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//             />
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default AboutSection;




import { useEffect, useState } from 'react';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';

const API_URL = "http://localhost:5000/api/about";
const BASE_URL = "http://localhost:5000"; // 👈 important

const getAbout = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

const AboutSection = () => {
  const [about, setAbout] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAbout();
        setAbout(data);
      } catch (error) {
        console.error("Error fetching about info:", error);
      }
    };
    fetchData();
  }, []);

  if (!about) return <div className="text-center py-12 text-xl text-gray-600">Loading...</div>;

  return (
    <section className="bg-white py-20 px-6 md:px-12 mt-[5rem] overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-24">

        {/* About Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center" data-aos="fade-up">
          <div>
            <h2 className="text-4xl font-bold text-[#045366] mb-6">About Us</h2>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              <strong>{about.name}</strong> is located in <strong>{about.location}</strong>.{" "}
              {about.description}
            </p>

            <h3 className="text-2xl font-semibold text-[#35AC81] mb-4">Our Services</h3>
            <ul className="list-disc pl-6 text-gray-700 text-base space-y-2">
              {about.services?.map((service, index) => (
                <li key={index}>{service}</li>
              ))}
            </ul>
          </div>

          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
            <img
              src={`${BASE_URL}/uploads/${about.image}`}
              alt="About Institute"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-12 items-center" data-aos="fade-left">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
            <img
              src={`${BASE_URL}/uploads/${about.image1}`}
              alt="Mission"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-[#045366] mb-4">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {about.mission}
            </p>
          </div>
        </div>

        {/* Vision */}
        <div className="grid md:grid-cols-2 gap-12 items-center" data-aos="fade-right">
          <div>
            <h2 className="text-3xl font-bold text-[#045366] mb-4">Our Vision</h2>
            <ul className="list-disc pl-6 text-gray-700 text-base space-y-2">
              {about.vision?.map((v, index) => (
                <li key={index}>{v}</li>
              ))}
            </ul>
          </div>

          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
            <img
              src={`${BASE_URL}/uploads/${about.image2}`}
              alt="Vision"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;