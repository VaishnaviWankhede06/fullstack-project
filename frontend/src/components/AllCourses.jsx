import axios from 'axios';
import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import FooterSection from './FooterSection';

const API_URL = 'http://localhost:5000/api/courses';

const getCourses = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

const AllCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const data = await getCourses();
      setCourses(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-10 text-[#045366] font-semibold">
        Loading...
      </p>
    );

  const filteredCourses = courses.filter((course) =>
    [course.title, course.slug, course.category?.name]
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="flex justify-center mt-48">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search Course"
          className="w-full max-w-md px-4 py-2 border border-[#D9D9D9] rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#045366]"
        />
      </div>
      <div className="bg-[#FAF1E2] min-h-screen py-6 px-4 mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-xl shadow-md border border-[#D9D9D9] p-4 hover:shadow-lg transition-all duration-300"
              >
                <img
                    src={`http://localhost:5000/${course.image}`}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-lg mb-3 border border-[#E6EBF1]"
                />
                <h2 className="text-xl font-bold text-[#1A1A1A] mb-1">
                  {course.title}
                </h2>
                <p className="text-sm text-[#555555] mb-2">
                  {course.shortDescription}
                </p>
                <p className="text-sm text-[#1A1A1A]">
                  <strong className="text-[#045366]">Age Group:</strong>{' '}
                  {course.ageGroup}
                </p>
                <p className="text-sm text-[#1A1A1A]">
                  <strong className="text-[#045366]">Schedule:</strong>{' '}
                  {course.schedule}
                </p>
                <p className="text-sm text-[#1A1A1A]">
                  <strong className="text-[#045366]">Duration:</strong>{' '}
                  {course.duration}
                </p>
                <ul className="mt-2 text-sm list-disc list-inside text-[#555555]">
                  {course.subjects.map((subject, i) => (
                    <li key={i}>{subject.name}</li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <p className="text-center col-span-full text-[#9E9E9E]">
              No courses match your search.
            </p>
          )}
        </div>
      </div>
      <FooterSection />
    </>
  );
};

export default AllCourses;
