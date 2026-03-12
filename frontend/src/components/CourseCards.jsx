import { useState , useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const CourseDetails = () => {

    const {slug} = useParams();
    const [course , setCourse] = useState(null);

    useEffect(()=>{
        axios
        .get(`http://localhost:5000/api/courses/details/${slug}`)
        .then((res) => setCourse(res.data))
        .catch((err) => console.log("Error Loading Course",err))    
    },[slug]);
    
    if (!course) return <div>Loading...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-[#045366] mb-4">{course.title}</h1>
      <img src={course.image} alt={course.title} className="w-full h-64 object-cover rounded-lg mb-4" />
      <p className="text-lg text-gray-700 mb-4">{course.fullDescription}</p>

      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
        <p><strong>Duration:</strong> {course.duration}</p>
        <p><strong>Age Group:</strong> {course.ageGroup}</p>
        <p><strong>Schedule:</strong> {course.schedule}</p>
        <p><strong>Subjects:</strong> {course.subjects?.join(", ")}</p>
      </div>

      <button className="mt-6 bg-[#35AC81] px-6 py-2 rounded text-white hover:bg-[#2d9b6e]">
        Apply for Admission
      </button>
    </div>
  )
}

export default CourseDetails