// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useParams } from "react-router-dom";
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import {Link} from 'react-router-dom';
// const CourseDetails = () => {
//   const { slug } = useParams();
//   const [course, setCourse] = useState(null);

//   useEffect(() => { AOS.init({ duration: 800, once: true }); }, []);
//   useEffect(() => {
//     axios.get(`http://localhost:5000/api/courses/details/${slug}`)
//       .then(res => setCourse(res.data))
//       .catch(err => console.log("Error:", err));
//   }, [slug]);

//   if (!course) return <div className="text-center mt-24">Loading...</div>;

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-10 mt-10 space-y-8">
//       <h1 className="text-3xl font-bold text-[#045366]" data-aos="fade-up">{course.title}</h1>

//       <div className="overflow-hidden rounded-xl shadow group" data-aos="zoom-in">
//         <img src={course.image} alt={course.title}
//           className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
//       </div>

//       <p className="text-gray-700 text-lg leading-relaxed" data-aos="fade-up">
//         {course.fullDescription}
//       </p>

//       <div className="grid sm:grid-cols-2 gap-4 text-gray-700 text-sm" data-aos="fade-up">
//         <p><b>Category:</b> {course.category}</p>
//         <p><b>Duration:</b> {course.duration}</p>
//         <p><b>Schedule:</b> {course.schedule}</p>
//         <p><b>Age Group:</b> {course.ageGroup}</p>
//         <p><b>Subjects:</b> {course.subjects?.join(", ")}</p>
//         <p><b>Facilities:</b> {course.facilities?.join(", ")}</p>
//       </div>

//       {course.shortDescription && (
//         <div className="bg-gray-100 p-4 rounded" data-aos="fade-up">
//           <h3 className="text-lg font-semibold text-[#35AC81] mb-1">Overview</h3>
//           <p>{course.shortDescription}</p>
//         </div>
//       )}

//       <div data-aos="fade-up">
//         <Link to='/admissions' className="bg-[#35AC81] px-6 py-2 rounded text-white hover:bg-[#2d9b6e] transition">
//           Get Inquire
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default CourseDetails;



// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useParams } from "react-router-dom";
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import { Link } from 'react-router-dom';

// const CourseDetails = () => {
//   const { slug } = useParams();
//   const [course, setCourse] = useState(null);
//   const [brochures, setBrochures] = useState([]);

//   useEffect(() => {
//     AOS.init({ duration: 800, once: true });
//   }, []);

//   useEffect(() => {
//     axios.get(`http://localhost:5000/api/courses/details/${slug}`)
//       .then(res => {
//         setCourse(res.data);
//         fetchBrochure(res.data._id); // Fetch brochure by course ID
//       })
//       .catch(err => console.log("Error:", err));
//   }, [slug]);

//   const fetchBrochure = async (courseId) => {
//     try {
//       const res = await axios.get(`http://localhost:5000/api/brochure/student/${courseId}`);
//       setBrochures(res.data);
//     } catch (err) {
//       console.error("Failed to fetch brochure", err);
//     }
//   };

//   if (!course) return <div className="text-center mt-24">Loading...</div>;

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-10 mt-10 space-y-8">
//       <h1 className="text-3xl font-bold text-[#045366]" data-aos="fade-up">{course.title}</h1>

//       <div className="overflow-hidden rounded-xl shadow group" data-aos="zoom-in">
//         <img
//           src={course.image}
//           alt={course.title}
//           className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
//         />
//       </div>

//       <p className="text-gray-700 text-lg leading-relaxed" data-aos="fade-up">
//         {course.fullDescription}
//       </p>

//       <div className="grid sm:grid-cols-2 gap-4 text-gray-700 text-sm" data-aos="fade-up">
//         <p><b>Category:</b> {course.category}</p>
//         <p><b>Duration:</b> {course.duration}</p>
//         <p><b>Schedule:</b> {course.schedule}</p>
//         <p><b>Age Group:</b> {course.ageGroup}</p>
//         <p><b>Subjects:</b> {course.subjects?.join(", ")}</p>
//         <p><b>Facilities:</b> {course.facilities?.join(", ")}</p>
//       </div>

//       {course.shortDescription && (
//         <div className="bg-gray-100 p-4 rounded" data-aos="fade-up">
//           <h3 className="text-lg font-semibold text-[#35AC81] mb-1">Overview</h3>
//           <p>{course.shortDescription}</p>
//         </div>
//       )}

//       {/* ✅ Brochure Download Section */}
//       {brochures.length > 0 ? (
//         <div data-aos="fade-up" className="mt-6">
//           <h3 className="text-lg font-semibold text-[#045366] mb-2">Download Brochure</h3>
//           <a
//             href={`http://localhost:5000${brochures[0].fileUrl}`}
//             target="_blank"
//             rel="noreferrer"
//             className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
//           >
//             📄 Download Brochure
//           </a>
//         </div>
//       ) : (
//         <div data-aos="fade-up" className="mt-6 text-gray-500 italic">
//           No brochure available for this course.
//         </div>
//       )}

//       <div data-aos="fade-up">
//         <Link to='/admissions' className="bg-[#35AC81] mt-8 inline-block px-6 py-2 rounded text-white hover:bg-[#2d9b6e] transition">
//           Get Inquire
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default CourseDetails;


// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useParams, Link } from "react-router-dom";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { FileDown, Send, BookOpenCheck, Clock, Users, Sparkles, School } from "lucide-react";

// const CourseDetails = () => {
//   const { slug } = useParams();
//   const [course, setCourse] = useState(null);
//   const [brochures, setBrochures] = useState([]);

//   useEffect(() => {
//     AOS.init({ duration: 800, once: true });
//   }, []);

//   useEffect(() => {
//     axios
//       .get(`http://localhost:5000/api/courses/details/${slug}`)
//       .then((res) => {
//         setCourse(res.data);
//         fetchBrochure(res.data._id);
//       })
//       .catch((err) => console.log("Error:", err));
//   }, [slug]);

//   const fetchBrochure = async (courseId) => {
//     try {
//       const res = await axios.get(`http://localhost:5000/api/brochure/student/${courseId}`);
//       setBrochures(res.data);
//     } catch (err) {
//       console.error("Failed to fetch brochure", err);
//     }
//   };

//   if (!course) return <div className="text-center mt-24 text-gray-500 text-lg">Loading...</div>;

//   return (
//     <div className="w-full mt-20">
//       {/* Hero Section */}
//       <div className="relative h-[250px] sm:h-[320px] overflow-hidden">
//         <img
//           src={course.image}
//           alt={course.title}
//           className="w-full h-full object-cover brightness-[0.6]"
//         />
//         <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
//           <h1 className="text-white text-2xl sm:text-4xl font-bold drop-shadow" data-aos="fade-up">
//             {course.title}
//           </h1>
//           <p className="text-gray-200 text-sm sm:text-base mt-1" data-aos="fade-up" data-aos-delay="150">
//             {course.category}
//           </p>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
//         {/* Description */}
//         <div className="space-y-2" data-aos="fade-up">
//           <h2 className="text-xl font-semibold text-[#045366]">Course Description</h2>
//           <p className="text-gray-700 text-[15px] leading-relaxed">{course.fullDescription}</p>
//         </div>

//         {/* Details */}
//         <div className="grid sm:grid-cols-2 gap-4" data-aos="fade-up">
//           <InfoCard icon={<Clock size={18} className="text-blue-600" />} label="Duration" value={course.duration} />
//           <InfoCard icon={<BookOpenCheck size={18} className="text-green-600" />} label="Schedule" value={course.schedule} />
//           <InfoCard icon={<Users size={18} className="text-pink-600" />} label="Age Group" value={course.ageGroup} />
//           <InfoCard icon={<School size={18} className="text-purple-600" />} label="Subjects" value={course.subjects?.join(", ")} />
//           <InfoCard icon={<Sparkles size={18} className="text-yellow-600" />} label="Facilities" value={course.facilities?.join(", ")} />
//         </div>

//         {/* Overview */}
//         {course.shortDescription && (
//           <div className="bg-gray-50 border border-gray-200 p-4 rounded-md shadow-sm" data-aos="fade-up">
//             <h3 className="text-md font-semibold text-[#35AC81] mb-1">Overview</h3>
//             <p className="text-sm text-gray-700">{course.shortDescription}</p>
//           </div>
//         )}

//         {/* Brochure + Inquiry */}
//         <div
//           className="flex flex-col sm:flex-row sm:items-center gap-6  p-4 bg-white rounded-md border border-gray-200 shadow-sm"
//           data-aos="fade-up"
//         >
//           {brochures.length > 0 ? (
//             <a
//               href={`http://localhost:5000${brochures[0].fileUrl}`}
//               target="_blank"
//               rel="noreferrer"
//               className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 text-sm rounded hover:bg-blue-700 transition"
//             >
//               <FileDown size={16} />
//               Download Brochure
//             </a>
//           ) : (
//             <p className="text-sm text-gray-500 italic">No brochure available</p>
//           )}

//           <Link
//             to="/admissions"
//             className="flex items-center gap-2 bg-[#35AC81] text-white px-4 py-2 text-sm rounded hover:bg-[#2d9b6e] transition"
//           >
//             <Send size={16} />
//             Get Inquire
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// const InfoCard = ({ icon, label, value }) => (
//   <div className="flex items-start gap-3 bg-white border border-gray-200 p-3 rounded-md shadow-sm">
//     <div>{icon}</div>
//     <div className="text-sm">
//       <strong>{label}:</strong> <br />
//       <span className="text-gray-700">{value || "—"}</span>
//     </div>
//   </div>
// );

// export default CourseDetails;


import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FileDown,
  Send,
  BookOpenCheck,
  Clock,
  Users,
  Sparkles,
  School,
} from "lucide-react";

const CourseDetails = () => {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [brochures, setBrochures] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/courses/details/${slug}`)
      .then((res) => {
        setCourse(res.data);
        fetchBrochure(res.data._id);
      })
      .catch((err) => console.log("Error:", err));
  }, [slug]);

  const fetchBrochure = async (courseId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/brochure/student/${courseId}`);
      setBrochures(res.data);
    } catch (err) {
      console.error("Failed to fetch brochure", err);
    }
  };

  if (!course) return <div className="text-center mt-24 text-gray-500 text-lg">Loading...</div>;

  return (
    <div className="w-full mt-14">
      {/* Hero Section */}
      <div className="relative h-[250px] sm:h-[320px] overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover brightness-[0.6]"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-white text-3xl sm:text-5xl font-bold drop-shadow" data-aos="fade-up">
            {course.title}
          </h1>
          <p className="text-gray-200 text-base sm:text-lg mt-2" data-aos="fade-up" data-aos-delay="150">
            {course.category}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
        {/* Description */}
        <div className="space-y-3" data-aos="fade-up">
          <h2 className="text-2xl font-semibold text-[#045366]">Course Description</h2>
          <p className="text-gray-800 text-base leading-relaxed">{course.fullDescription}</p>
        </div>

        {/* Details */}
        <div className="grid sm:grid-cols-2 gap-5" data-aos="fade-up">
          <InfoCard icon={<Clock size={20} className="text-blue-600" />} label="Duration" value={course.duration} />
          <InfoCard icon={<BookOpenCheck size={20} className="text-green-600" />} label="Schedule" value={course.schedule} />
          <InfoCard icon={<Users size={20} className="text-pink-600" />} label="Age Group" value={course.ageGroup} />
          <InfoCard icon={<School size={20} className="text-purple-600" />} label="Subjects" value={course.subjects?.join(", ")} />
          <InfoCard icon={<Sparkles size={20} className="text-yellow-600" />} label="Facilities" value={course.facilities?.join(", ")} />
        </div>

        {/* Overview */}
        {course.shortDescription && (
          <div className="bg-gray-50 border border-gray-200 p-5 rounded-md shadow-sm" data-aos="fade-up">
            <h3 className="text-xl font-semibold text-[#35AC81] mb-2">Overview</h3>
            <p className="text-base text-gray-800">{course.shortDescription}</p>
          </div>
        )}

        {/* Brochure + Inquiry */}
        <div
          className="flex flex-col sm:flex-row sm:items-center gap-5 p-5 bg-white rounded-md border border-gray-200 shadow-sm"
          data-aos="fade-up"
        >
          {brochures.length > 0 ? (
            <a
              href={`http://localhost:5000${brochures[0].fileUrl}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 text-base rounded hover:bg-blue-700 transition"
            >
              <FileDown size={18} />
              Download Brochure
            </a>
          ) : (
            <p className="text-base text-gray-500 italic">No brochure available</p>
          )}

          <Link
            to="/admissions"
            className="flex items-center gap-2 bg-[#35AC81] text-white px-5 py-2.5 text-base rounded hover:bg-[#2d9b6e] transition"
          >
            <Send size={18} />
            Get Inquire
          </Link>
        </div>
      </div>
    </div>
  );
};

const InfoCard = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 bg-white border border-gray-200 p-4 rounded-md shadow-sm">
    <div className="mt-1">{icon}</div>
    <div className="text-base leading-snug">
      <strong>{label}:</strong>
      <div className="text-gray-800 font-medium">{value || "—"}</div>
    </div>
  </div>
);

export default CourseDetails;
