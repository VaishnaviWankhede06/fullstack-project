// import { useState, useEffect } from 'react';
// import axios from 'axios';

// const StudentDashboard = ({ studentEmail }) => {
//   const [enrollments, setEnrollments] = useState([]);
//   const [loading, setLoading] = useState(true);
// console.log("Student email:", studentEmail);
//   // Fetch enrolled courses for the student
//   useEffect(() => {
//     const fetchCourses = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/students/${studentEmail}/courses`);
//         setEnrollments(res.data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching enrolled courses:", error);
//         setLoading(false);
//       }
//     };

//     if (studentEmail) {
//       fetchCourses();
//     }
//   }, [studentEmail]);

//   if (loading) return <div className="p-6">Loading your courses...</div>;

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-semibold mb-4">🎓 My Enrolled Courses</h2>
      
//       {enrollments.length === 0 ? (
//         <p>No courses enrolled yet.</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {enrollments.map((admission) => (
//             <div key={admission._id} className="bg-white shadow rounded p-4 border">
//               <img
//                 src={admission.course.image}
//                 alt={admission.course.title}
//                 className="w-full h-40 object-cover rounded mb-2"
//               />
//               <h3 className="text-lg font-bold">{admission.course.title}</h3>
//               <p className="text-sm text-gray-600 mb-1">{admission.course.schedule}</p>
//               <p className="text-sm mb-1">⏳ Duration: {admission.course.duration}</p>
//               <p className="text-sm mb-1">💰 Fee: ₹{admission.feeAmount}</p>
//               <p className="text-sm mb-1">📌 Fee Status: <strong>{admission.feeStatus}</strong></p>
//               <button className="mt-2 px-4 py-1 bg-[#045366] text-white rounded">
//                 View Details
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default StudentDashboard;


import { useState, useEffect } from 'react';
import axios from 'axios';

const StudentDashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  const studentEmail = JSON.parse(localStorage.getItem('student'))?.email;

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        if (!studentEmail) {
          console.warn("Student email missing");
          setLoading(false);
          return;
        }

        const res = await axios.get(`http://localhost:5000/api/students/${studentEmail}/courses`);
        console.log("Fetched courses:", res.data);
        setEnrollments(res.data);
      } catch (err) {
        console.error("Failed to fetch courses:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [studentEmail]);

  if (loading) return <div className="p-6">Loading your courses...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">🎓 My Enrolled Courses</h2>
      {enrollments.length === 0 ? (
        <p>No courses enrolled yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {enrollments.map((a) => (
            <div key={a._id} className="bg-white p-4 rounded shadow border">
              <img src={a.course.image} alt={a.course.title} className="w-full h-40 object-cover rounded" />
              <h3 className="text-lg font-bold mt-2">{a.course.title}</h3>
              <p className="text-sm text-gray-600">{a.course.schedule}</p>
              <p className="text-sm">Fee: ₹{a.feeAmount}</p>
              <p className="text-sm">Status: {a.feeStatus}</p>
              <button className="mt-2 bg-[#045366] text-white px-4 py-1 rounded">View Details</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
