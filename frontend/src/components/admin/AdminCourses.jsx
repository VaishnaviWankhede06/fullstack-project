// import { useState, useEffect } from "react";
// import axios from "axios";

// const initialForm = {
//   title: "",
//   slug: "",
//   image: "",
//   shortDescription: "",
//   fullDescription: "",
//   ageGroup: "",
//   subjects: "",
//   schedule: "",
//   duration: "",
//   isFeatured: false,
// };

// const AdminCourses = () => {
//   const [courses, setCourses] = useState([]);
//   const [form, setForm] = useState(initialForm);
//   const [editingId, setEditingId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/courses/");
//       setCourses(res.data);
//     } catch (err) {
//       console.error("Failed to fetch courses:", err);
//     }
//   };

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const payload = {
//       ...form,
//       subjects: form.subjects.split(",").map((s) => s.trim()),
//     };

//     try {
//       if (editingId) {
//         await axios.put(`http://localhost:5000/api/courses/${editingId}`, payload);
//         alert("Course updated successfully!");
//       } else {
//         await axios.post("http://localhost:5000/api/courses", payload);
//         alert("Course added successfully!");
//       }
//       setForm(initialForm);
//       setEditingId(null);
//       fetchCourses();
//     } catch (err) {
//       console.error("Error saving course:", err);
//       alert("Something went wrong while saving the course.");
//     }
//   };

//   const handleDelete = async (id) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete this course?");
//     if (!confirmDelete) return;

//     try {
//       await axios.delete(`http://localhost:5000/api/courses/${id}`);
//       alert("Course deleted successfully.");
//       fetchCourses();
//     } catch (error) {
//       console.error("Failed to delete course:", error);
//       alert("Something went wrong while deleting the course.");
//     }
//   };

//   const handleEdit = (course) => {
//     setForm({
//       title: course.title,
//       slug: course.slug,
//       image: course.image,
//       shortDescription: course.shortDescription,
//       fullDescription: course.fullDescription,
//       ageGroup: course.ageGroup,
//       subjects: course.subjects.join(", "),
//       schedule: course.schedule,
//       duration: course.duration,
//       isFeatured: course.isFeatured,
//     });
//     setEditingId(course._id);
//   };

//   const handleCancelEdit = () => {
//     setForm(initialForm);
//     setEditingId(null);
//   };

//   const filteredCourses = courses.filter((course) =>
//     [course.title, course.slug, course.category]
//       .join(" ")
//       .toLowerCase()
//       .includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-2xl font-bold mb-4 text-[#045366]">Manage Courses</h1>

//       {/* Form */}
//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 shadow rounded"
//       >
//         {[
//           ["title", "Course Title"],
//           ["slug", "Slug (URL-friendly)"],
//           ["image", "Image URL"],
//           ["shortDescription", "Short Description"],
//           ["fullDescription", "Full Description"],
//           ["ageGroup", "Age Group"],
//           ["subjects", "Subjects (comma-separated)"],
//           ["schedule", "Schedule"],
//           ["duration", "Duration"],
//         ].map(([key, placeholder]) => (
//           <input
//             key={key}
//             type="text"
//             placeholder={placeholder}
//             value={form[key]}
//             onChange={(e) => setForm({ ...form, [key]: e.target.value })}
//             className={`p-2 border rounded ${
//               key === "fullDescription" || key === "shortDescription" ? "md:col-span-2" : ""
//             }`}
//             required={["title", "slug", "shortDescription", "subjects"].includes(key)}
//           />
//         ))}

//         <label className="flex items-center gap-2 col-span-2">
//           <input
//             type="checkbox"
//             checked={form.isFeatured}
//             onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
//           />
//           Is Featured?
//         </label>

//         <div className="flex gap-2 col-span-2">
//           <button type="submit" className="bg-[#045366] text-white px-4 py-2 rounded">
//             {editingId ? "Update Course" : "Add Course"}
//           </button>
//           {editingId && (
//             <button
//               type="button"
//               onClick={handleCancelEdit}
//               className="bg-gray-400 text-white px-4 py-2 rounded"
//             >
//               Cancel Edit
//             </button>
//           )}
//         </div>
//       </form>

//       {/* Search Bar */}
//       <div className="mt-6">
//         <input
//           type="text"
//           placeholder="Search courses by title, slug, or category..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           className="mb-4 p-2 border border-gray-300 rounded w-full md:w-1/2"
//         />
//       </div>

//       {/* Course List */}
//       <h2 className="text-lg font-semibold mb-2">All Courses</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {filteredCourses.length > 0 ? (
//           filteredCourses.map((course) => (
//             <div key={course._id} className="bg-white shadow p-4 rounded">
//               <img
//                 src={course.image}
//                 alt={course.title}
//                 className="w-full h-32 object-cover rounded mb-2"
//               />
//               <h3 className="text-lg font-bold">{course.title}</h3>
//               <p className="text-sm text-gray-500">{course.slug}</p>
//               <p className="text-sm mt-1">{course.shortDescription}</p>
//               <p className="text-xs mt-1 text-gray-600">
//                 Subjects: {course.subjects.join(", ")}
//               </p>
//               <p className="text-xs text-gray-500">Age: {course.ageGroup}</p>
//               <p className="text-xs text-gray-500">Schedule: {course.schedule}</p>
//               <p className="text-xs text-gray-500">Duration: {course.duration}</p>
//               {course.isFeatured && (
//                 <span className="text-green-600 text-sm font-semibold mt-1 block">
//                   🌟 Featured
//                 </span>
//               )}
//               <div className="flex justify-between mt-2">
//                 <button
//                   onClick={() => handleEdit(course)}
//                   className="text-blue-500"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => handleDelete(course._id)}
//                   className="text-red-500"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-center col-span-full text-gray-500">
//             No courses found.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminCourses;


  
import { useState, useEffect, useRef } from "react";
import axios from "axios";

const initialForm = {
  title: "",
  slug: "",
  image: "",
  shortDescription: "",
  fullDescription: "",
  ageGroup: "",
  subjects: "",
  schedule: "",
  duration: "",
  isFeatured: false,
};

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const formRef = useRef(null); // ✅ Reference to the form

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses/");
      setCourses(res.data);
    } catch (err) {
      console.error("Failed to fetch courses:", err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      subjects: form.subjects.split(",").map((s) => s.trim()),
    };

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/courses/${editingId}`, payload);
        alert("Course updated successfully!");
      } else {
        await axios.post("http://localhost:5000/api/courses", payload);
        alert("Course added successfully!");
      }
      setForm(initialForm);
      setEditingId(null);
      fetchCourses();
    } catch (err) {
      console.error("Error saving course:", err);
      alert("Something went wrong while saving the course.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this course?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`);
      alert("Course deleted successfully.");
      fetchCourses();
    } catch (error) {
      console.error("Failed to delete course:", error);
      alert("Something went wrong while deleting the course.");
    }
  };

  const handleEdit = (course) => {
    setForm({
      title: course.title,
      slug: course.slug,
      image: course.image,
      shortDescription: course.shortDescription,
      fullDescription: course.fullDescription,
      ageGroup: course.ageGroup,
      subjects: course.subjects.join(", "),
      schedule: course.schedule,
      duration: course.duration,
      isFeatured: course.isFeatured,
    });
    setEditingId(course._id);

    // ✅ Scroll to form
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const filteredCourses = courses.filter((course) =>
    [course.title, course.slug, course.category]
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-[#045366]">Manage Courses</h1>

      {/* Form */}
      <form
        ref={formRef} // ✅ Attach the ref here
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 shadow rounded"
      >
        {[["title", "Course Title"],
          ["slug", "Slug (URL-friendly)"],
          ["image", "Image URL"],
          ["shortDescription", "Short Description"],
          ["fullDescription", "Full Description"],
          ["ageGroup", "Age Group"],
          ["subjects", "Subjects (comma-separated)"],
          ["schedule", "Schedule"],
          ["duration", "Duration"]].map(([key, placeholder]) => (
          <input
            key={key}
            type="text"
            placeholder={placeholder}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className={`p-2 border rounded ${
              key === "fullDescription" || key === "shortDescription" ? "md:col-span-2" : ""
            }`}
            required={["title", "slug", "shortDescription", "subjects"].includes(key)}
          />
        ))}

        <label className="flex items-center gap-2 col-span-2">
          <input
            type="checkbox"
            checked={form.isFeatured}
            onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
          />
          Is Featured?
        </label>

        <div className="flex gap-2 col-span-2">
          <button type="submit" className="bg-[#045366] text-white px-4 py-2 rounded">
            {editingId ? "Update Course" : "Add Course"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {/* Search Bar */}
      <div className="mt-6">
        <input
          type="text"
          placeholder="Search courses by title, slug, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="mb-4 p-2 border border-gray-300 rounded w-full md:w-1/2"
        />
      </div>

      {/* Course List */}
      <h2 className="text-lg font-semibold mb-2">All Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course._id} className="bg-white shadow p-4 rounded">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-32 object-cover rounded mb-2"
              />
              <h3 className="text-lg font-bold">{course.title}</h3>
              <p className="text-sm text-gray-500">{course.slug}</p>
              <p className="text-sm mt-1">{course.shortDescription}</p>
              <p className="text-xs mt-1 text-gray-600">
                Subjects: {course.subjects.join(", ")}
              </p>
              <p className="text-xs text-gray-500">Age: {course.ageGroup}</p>
              <p className="text-xs text-gray-500">Schedule: {course.schedule}</p>
              <p className="text-xs text-gray-500">Duration: {course.duration}</p>
              {course.isFeatured && (
                <span className="text-green-600 text-sm font-semibold mt-1 block">
                  🌟 Featured
                </span>
              )}
              <div className="flex justify-between mt-2">
                <button
                  onClick={() => handleEdit(course)}
                  className="text-blue-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(course._id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No courses found.
          </p>
        )}
      </div>
    </div>
  );
};

export default AdminCourses;
