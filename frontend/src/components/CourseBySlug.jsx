


// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import axios from 'axios';

// const CourseBySlug = () => {
//   const { slug } = useParams();
//   const [courses, setCourses] = useState([]); // 👈 treat as array
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchCourse = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/courses/slug/${slug}`);
//         setCourses(res.data); // 👈 store array directly
//         setLoading(false);
//       } catch (error) {
//         console.error('Failed to fetch course:', error);
//         setLoading(false);
//       }
//     };

//     fetchCourse();
//   }, [slug]);

//   if (loading) return <p className="p-6 text-center">Loading...</p>;
//   if (!courses.length) return <p className="p-6 text-center text-red-500">Courses not found</p>;

//   return (
//     <div className="max-w-6xl mx-auto px-6 py-10">
//       <h1 className="text-4xl font-bold text-[#045366] mb-8">Courses for: {slug.replace('-', ' ')}</h1>

//       <div className="grid md:grid-cols-2 gap-8">
//         {courses.map((course, index) => (
//           <div key={index} className="border rounded-lg p-6 shadow hover:shadow-lg transition-all">
//             <h2 className="text-2xl font-semibold text-[#045366] mb-2">{course.title}</h2>

//             <p className="text-sm text-gray-500 italic mb-4">{course.shortDescription}</p>

//             {course.image && (
//               <img
//                 src={course.image}
//                 alt={course.title}
//                 className="w-full h-48  object-cover rounded mb-4"
//               />
//             )}

//             <p className="text-gray-700 mb-3">{course.fullDescription}</p>

//             <div className="grid grid-cols-1 text-sm text-gray-600">
//               <p><strong>Duration:</strong> {course.duration}</p>
//               <p><strong>Schedule:</strong> {course.schedule}</p>
//               <p><strong>Age Group:</strong> {course.ageGroup}</p>
//               <p><strong>Subjects:</strong> {course.subjects?.join(', ')}</p>
//             </div>

//             {course.facilities?.length > 0 && (
//               <div className="mt-4">
//                 <strong>Facilities:</strong>
//                 <ul className="list-disc list-inside text-sm">
//                   {course.facilities.map((f, i) => <li key={i}>{f}</li>)}
//                 </ul>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CourseBySlug;


import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';

const CourseBySlug = () => {
  const { slug } = useParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { AOS.init({ duration: 800, once: true }); }, []);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/courses/slug/${slug}`);
        setCourses(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch course:', error);
        setLoading(false);
      }
    };

    fetchCourse();
  }, [slug]);

  if (loading) return <p className="p-6 text-center">Loading...</p>;
  if (!courses.length) return <p className="p-6 text-center text-red-500">Courses not found</p>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1
        className="text-4xl font-bold text-[#045366] mb-8 text-center"
        data-aos="fade-up"
      >
        Courses for: {slug.replace('-', ' ')}
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {courses.map((course, index) => (
          <div
            key={index}
            className="border rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow bg-white group"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <h2 className="text-2xl font-semibold text-[#045366] mb-2 group-hover:text-[#35AC81] transition-colors">
              {course.title}
            </h2>

            <p className="text-sm text-gray-500 italic mb-4">{course.shortDescription}</p>

            {course.image && (
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            )}

            <p className="text-gray-700 mb-3">{course.fullDescription}</p>

            <div className="grid grid-cols-1 text-sm text-gray-600 gap-1">
              <p><strong>Duration:</strong> {course.duration}</p>
              <p><strong>Schedule:</strong> {course.schedule}</p>
              <p><strong>Age Group:</strong> {course.ageGroup}</p>
              <p><strong>Subjects:</strong> {course.subjects?.join(', ')}</p>
            </div>

            {course.facilities?.length > 0 && (
              <div className="mt-4">
                <strong>Facilities:</strong>
                <ul className="list-disc list-inside text-sm text-gray-700 mt-1">
                  {course.facilities.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseBySlug;
