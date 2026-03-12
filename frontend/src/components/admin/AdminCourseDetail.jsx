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

// const AdminCourseDetails = () => {
//   const [details, setDetails] = useState([]);
//   const [form, setForm] = useState(initialForm);
//   const [editingId, setEditingId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   const fetchCourseDetails = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/courses/details");
//       setDetails(res.data);
//     } catch (err) {
//       console.error("Failed to fetch course details:", err);
//     }
//   };

//   useEffect(() => {
//     fetchCourseDetails();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const payload = {
//       ...form,
//       subjects: form.subjects.split(",").map((s) => s.trim()),
//     };

//     try {
//       if (editingId) {
//         await axios.put(`http://localhost:5000/api/courses/details/${editingId}`, payload);
//         alert("Course detail updated!");
//       } else {
//         await axios.post("http://localhost:5000/api/courses/details", payload);
//         alert("Course detail added!");
//       }
//       setForm(initialForm);
//       setEditingId(null);
//       fetchCourseDetails();
//     } catch (err) {
//       console.error("Error saving course detail:", err);
//       alert("Something went wrong.");
//     }
//   };

//   const handleDelete = async (id) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete this?");
//     if (!confirmDelete) return;

//     try {
//       await axios.delete(`http://localhost:5000/api/courses/details/${id}`);
//       alert("Course detail deleted.");
//       fetchCourseDetails();
//     } catch (error) {
//       console.error("Failed to delete:", error);
//       alert("Something went wrong.");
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

//   const filteredDetails = details.filter((course) =>
//     [course.title, course.slug]
//       .join(" ")
//       .toLowerCase()
//       .includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-2xl font-bold mb-4 text-[#045366]">Manage Course Details</h1>

//       {/* Form */}
//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 shadow rounded"
//       >
//         {[["title", "Course Title"], ["slug", "Slug"], ["image", "Image URL"], ["shortDescription", "Short Description"], ["fullDescription", "Full Description"], ["ageGroup", "Age Group"], ["subjects", "Subjects (comma-separated)"], ["schedule", "Schedule"], ["duration", "Duration"]].map(([key, label]) => (
//           <input
//             key={key}
//             type="text"
//             placeholder={label}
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
//             {editingId ? "Update" : "Add"} Course Detail
//           </button>
//           {editingId && (
//             <button onClick={handleCancelEdit} type="button" className="bg-gray-500 text-white px-4 py-2 rounded">
//               Cancel
//             </button>
//           )}
//         </div>
//       </form>

//       {/* Search */}
//       <div className="mt-6">
//         <input
//           type="text"
//           placeholder="Search course details by title or slug..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           className="mb-4 p-2 border border-gray-300 rounded w-full md:w-1/2"
//         />
//       </div>

//       {/* Course List */}
//       <h2 className="text-lg font-semibold mb-2">Course Details List</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {filteredDetails.length > 0 ? (
//           filteredDetails.map((course) => (
//             <div key={course._id} className="bg-white shadow p-4 rounded">
//               <img src={course.image} alt={course.title} className="w-full h-32 object-cover rounded mb-2" />
//               <h3 className="text-lg font-bold">{course.title}</h3>
//               <p className="text-sm text-gray-500">{course.slug}</p>
//               <p className="text-sm">{course.shortDescription}</p>
//               <p className="text-xs mt-1 text-gray-600">Subjects: {course.subjects.join(", ")}</p>
//               <p className="text-xs text-gray-500">Age: {course.ageGroup}</p>
//               <p className="text-xs text-gray-500">Schedule: {course.schedule}</p>
//               <p className="text-xs text-gray-500">Duration: {course.duration}</p>
//               {course.isFeatured && <span className="text-green-600 text-sm font-semibold mt-1 block">🌟 Featured</span>}
//               <div className="flex justify-between mt-2">
//                 <button onClick={() => handleEdit(course)} className="text-blue-500">Edit</button>
//                 <button onClick={() => handleDelete(course._id)} className="text-red-500">Delete</button>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-center col-span-full text-gray-500">No course details found.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminCourseDetails;


// components/admin/AdminUploadBrochure.jsx
// import { useState, useEffect } from 'react';
// import axios from 'axios';

// const AdminUploadBrochure = () => {
  // // const [courses, setCourses] = useState([]);
  // // const [form, setForm] = useState({ courseId: '', title: '', file: null });

  // useEffect(() => {
  //   // Fetch available courses
  //   axios.get('http://localhost:5000/api/courses/details')
  //     .then(res => setCourses(res.data))
  //     .catch(err => console.error('Error loading courses', err));
  // }, []);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const data = new FormData();
  //   data.append('title', form.title);
  //   data.append('courseId', form.courseId);
  //   data.append('file', form.file);

  //   try {
  //     await axios.post('http://localhost:5000/api/brochure/upload', data);
  //     alert('Brochure uploaded successfully!');
  //     setForm({ courseId: '', title: '', file: null });
  //   } catch (err) {
  //     console.error(err);
  //     alert('Error uploading brochure');
  //   }
  // };

//   return (
    // <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white shadow rounded max-w-md mx-auto">
    //   <select
    //     value={form.courseId}
    //     onChange={e => setForm({ ...form, courseId: e.target.value })}
    //     className="border px-4 py-2 rounded w-full"
    //     required
    //   >
    //     <option value="">Select Course</option>
    //     {courses.map(course => (
    //       <option key={course._id} value={course._id}>{course.title}</option>
    //     ))}
    //   </select>

      

    //   <input
    //     type="file"
    //     accept=".pdf"
    //     onChange={e => setForm({ ...form, file: e.target.files[0] })}
    //     className="w-full"
    //     required
    //   />

    //   <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
    //     Upload Brochure
    //   </button>
    // </form>
//   );
// };

// export default AdminUploadBrochure;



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

// const AdminCourseDetails = () => {
//   const [details, setDetails] = useState([]);
//   const [form, setForm] = useState(initialForm);
//   const [editingId, setEditingId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [courses, setCourses] = useState([]);
//   const [brochureFile, setBrochureFile] = useState(null);
//   const [brochures, setBrochures] = useState([]);
//   const [selectedCourseId, setSelectedCourseId] = useState("");

//   useEffect(() => {
//     fetchCourseDetails();
//   }, []);

//   const fetchCourseDetails = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/courses/details");
//       setDetails(res.data);
//       setCourses(res.data);
//     } catch (err) {
//       console.error("Failed to fetch course details:", err);
//     }
//   };

//   const fetchBrochures = async (courseId) => {
//     try {
//       const res = await axios.get(`http://localhost:5000/api/brochure/student/${courseId}`);
//       setBrochures(res.data);
//     } catch (err) {
//       console.error("Failed to fetch brochures:", err);
//     }
//   };

//   const handleCourseFormSubmit = async (e) => {
//     e.preventDefault();
//     const payload = {
//       ...form,
//       subjects: form.subjects.split(",").map((s) => s.trim()),
//     };

//     try {
//       if (editingId) {
//         await axios.put(`http://localhost:5000/api/courses/details/${editingId}`, payload);
//         alert("Course updated!");
//       } else {
//         await axios.post("http://localhost:5000/api/courses/details", payload);
//         alert("Course added!");
//       }
//       setForm(initialForm);
//       setEditingId(null);
//       fetchCourseDetails();
//     } catch (err) {
//       console.error("Error saving course:", err);
//       alert("Something went wrong.");
//     }
//   };

//   const handleBrochureUpload = async (e) => {
//     e.preventDefault();
//     if (!selectedCourseId || !brochureFile) return alert("Select course and brochure file");

//     const data = new FormData();
//     data.append("courseId", selectedCourseId);
//     data.append("file", brochureFile);

//     try {
//       await axios.post("http://localhost:5000/api/brochure/brochure/upload", data);
//       alert("Brochure uploaded!");
//       setBrochureFile(null);
//       fetchBrochures(selectedCourseId);
//     } catch (err) {
//       console.error("Brochure upload failed:", err);
//       alert("Upload failed.");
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

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this course?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/courses/details/${id}`);
//       alert("Deleted.");
//       fetchCourseDetails();
//     } catch  {
//       alert("Error deleting course.");
//     }
//   };

//   const handleCancelEdit = () => {
//     setForm(initialForm);
//     setEditingId(null);
//   };

//   const filteredDetails = details.filter((course) =>
//     [course.title, course.slug].join(" ").toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-2xl font-bold mb-4 text-[#045366]">Manage Course Details</h1>

//       {/* Course Form */}
//       <form
//         onSubmit={handleCourseFormSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 shadow rounded mb-6"
//       >
//         {[
//           ["title", "Course Title"],
//           ["slug", "Slug"],
//           ["image", "Image URL"],
//           ["shortDescription", "Short Description"],
//           ["fullDescription", "Full Description"],
//           ["ageGroup", "Age Group"],
//           ["subjects", "Subjects (comma-separated)"],
//           ["schedule", "Schedule"],
//           ["duration", "Duration"],
//         ].map(([key, label]) => (
//           <input
//             key={key}
//             type="text"
//             placeholder={label}
//             value={form[key]}
//             onChange={(e) => setForm({ ...form, [key]: e.target.value })}
//             className="p-2 border rounded"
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
//             {editingId ? "Update" : "Add"} Course
//           </button>
//           {editingId && (
//             <button onClick={handleCancelEdit} type="button" className="bg-gray-500 text-white px-4 py-2 rounded">
//               Cancel
//             </button>
//           )}
//         </div>
//       </form>

//       {/* Brochure Upload */}
//       <form onSubmit={handleBrochureUpload} className="bg-white p-4 shadow rounded mb-6 max-w-md space-y-4">
//         <select
//           value={selectedCourseId}
//           onChange={(e) => {
//             setSelectedCourseId(e.target.value);
//             fetchBrochures(e.target.value);
//           }}
//           className="border px-4 py-2 rounded w-full"
//           required
//         >
//           <option value="">Select Course</option>
//           {courses.map((course) => (
//             <option key={course._id} value={course._id}>
//               {course.title}
//             </option>
//           ))}
//         </select>

//         <input
//           type="file"
//           accept=".pdf"
//           onChange={(e) => setBrochureFile(e.target.files[0])}
//           className="w-full"
//           required
//         />

//         <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
//           Upload Brochure
//         </button>

//         {brochures.length > 0 && (
//           <div>
//             <h4 className="font-semibold mb-2">Uploaded Brochures:</h4>
//             <ul className="list-disc ml-4 space-y-1 text-blue-600">
//               {brochures.map((b) => (
//                 <li key={b._id}>
//                   <a href={`http://localhost:5000${b.fileUrl}`} target="_blank" rel="noreferrer">
//                     {b.fileUrl.split("/").pop()}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </form>

//       {/* Search Bar */}
//       <input
//         type="text"
//         placeholder="Search by title or slug..."
//         value={searchQuery}
//         onChange={(e) => setSearchQuery(e.target.value)}
//         className="mb-4 p-2 border border-gray-300 rounded w-full md:w-1/2"
//       />

//       {/* Course List */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {filteredDetails.length > 0 ? (
//           filteredDetails.map((course) => (
//             <div key={course._id} className="bg-white shadow p-4 rounded">
//               <img src={course.image} alt={course.title} className="w-full h-32 object-cover rounded mb-2" />
//               <h3 className="text-lg font-bold">{course.title}</h3>
//               <p className="text-sm text-gray-500">{course.slug}</p>
//               <p className="text-sm">{course.shortDescription}</p>
//               <p className="text-xs mt-1 text-gray-600">Subjects: {course.subjects.join(", ")}</p>
//               <p className="text-xs text-gray-500">Age: {course.ageGroup}</p>
//               <p className="text-xs text-gray-500">Schedule: {course.schedule}</p>
//               <p className="text-xs text-gray-500">Duration: {course.duration}</p>
//               {course.isFeatured && <span className="text-green-600 text-sm font-semibold mt-1 block">🌟 Featured</span>}
//               <div className="flex justify-between mt-2">
//                 <button onClick={() => handleEdit(course)} className="text-blue-500">Edit</button>
//                 <button onClick={() => handleDelete(course._id)} className="text-red-500">Delete</button>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-center col-span-full text-gray-500">No courses found.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminCourseDetails;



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

const AdminCourseDetails = () => {
  const [details, setDetails] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [courses, setCourses] = useState([]);
  const [brochureFile, setBrochureFile] = useState(null);
  const [brochures, setBrochures] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState("");

  const formRef = useRef(null); // ✅ Form ref

  useEffect(() => {
    fetchCourseDetails();
  }, []);

  const fetchCourseDetails = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses/details");
      setDetails(res.data);
      setCourses(res.data);
    } catch (err) {
      console.error("Failed to fetch course details:", err);
    }
  };

  const fetchBrochures = async (courseId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/brochure/student/${courseId}`);
      setBrochures(res.data);
    } catch (err) {
      console.error("Failed to fetch brochures:", err);
    }
  };

  const handleCourseFormSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      subjects: form.subjects.split(",").map((s) => s.trim()),
    };

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/courses/details/${editingId}`, payload);
        alert("Course updated!");
      } else {
        await axios.post("http://localhost:5000/api/courses/details", payload);
        alert("Course added!");
      }
      setForm(initialForm);
      setEditingId(null);
      fetchCourseDetails();
    } catch (err) {
      console.error("Error saving course:", err);
      alert("Something went wrong.");
    }
  };

  const handleBrochureUpload = async (e) => {
    e.preventDefault();
    if (!selectedCourseId || !brochureFile) return alert("Select course and brochure file");

    const data = new FormData();
    data.append("courseId", selectedCourseId);
    data.append("file", brochureFile);

    try {
      await axios.post("http://localhost:5000/api/brochure/brochure/upload", data);
      alert("Brochure uploaded!");
      setBrochureFile(null);
      fetchBrochures(selectedCourseId);
    } catch (err) {
      console.error("Brochure upload failed:", err);
      alert("Upload failed.");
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

    // ✅ Scroll to the course form
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/courses/details/${id}`);
      alert("Deleted.");
      fetchCourseDetails();
    } catch {
      alert("Error deleting course.");
    }
  };

  const handleCancelEdit = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const filteredDetails = details.filter((course) =>
    [course.title, course.slug].join(" ").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-[#045366]">Manage Course Details</h1>

      {/* Course Form */}
      <form
        ref={formRef} // ✅ Ref to scroll to
        onSubmit={handleCourseFormSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 shadow rounded mb-6"
      >
        {[
          ["title", "Course Title"],
          ["slug", "Slug"],
          ["image", "Image URL"],
          ["shortDescription", "Short Description"],
          ["fullDescription", "Full Description"],
          ["ageGroup", "Age Group"],
          ["subjects", "Subjects (comma-separated)"],
          ["schedule", "Schedule"],
          ["duration", "Duration"],
        ].map(([key, label]) => (
          <input
            key={key}
            type="text"
            placeholder={label}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className="p-2 border rounded"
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
            {editingId ? "Update" : "Add"} Course
          </button>
          {editingId && (
            <button onClick={handleCancelEdit} type="button" className="bg-gray-500 text-white px-4 py-2 rounded">
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Brochure Upload */}
      <form onSubmit={handleBrochureUpload} className="bg-white p-4 shadow rounded mb-6 max-w-md space-y-4">
        <select
          value={selectedCourseId}
          onChange={(e) => {
            setSelectedCourseId(e.target.value);
            fetchBrochures(e.target.value);
          }}
          className="border px-4 py-2 rounded w-full"
          required
        >
          <option value="">Select Course</option>
          {courses.map((course) => (
            <option key={course._id} value={course._id}>
              {course.title}
            </option>
          ))}
        </select>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setBrochureFile(e.target.files[0])}
          className="w-full"
          required
        />

        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
          Upload Brochure
        </button>

        {brochures.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2">Uploaded Brochures:</h4>
            <ul className="list-disc ml-4 space-y-1 text-blue-600">
              {brochures.map((b) => (
                <li key={b._id}>
                  <a href={`http://localhost:5000${b.fileUrl}`} target="_blank" rel="noreferrer">
                    {b.fileUrl.split("/").pop()}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </form>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by title or slug..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="mb-4 p-2 border border-gray-300 rounded w-full md:w-1/2"
      />

      {/* Course List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredDetails.length > 0 ? (
          filteredDetails.map((course) => (
            <div key={course._id} className="bg-white shadow p-4 rounded">
              <img src={course.image} alt={course.title} className="w-full h-32 object-cover rounded mb-2" />
              <h3 className="text-lg font-bold">{course.title}</h3>
              <p className="text-sm text-gray-500">{course.slug}</p>
              <p className="text-sm">{course.shortDescription}</p>
              <p className="text-xs mt-1 text-gray-600">Subjects: {course.subjects.join(", ")}</p>
              <p className="text-xs text-gray-500">Age: {course.ageGroup}</p>
              <p className="text-xs text-gray-500">Schedule: {course.schedule}</p>
              <p className="text-xs text-gray-500">Duration: {course.duration}</p>
              {course.isFeatured && (
                <span className="text-green-600 text-sm font-semibold mt-1 block">🌟 Featured</span>
              )}
              <div className="flex justify-between mt-2">
                <button onClick={() => handleEdit(course)} className="text-blue-500">
                  Edit
                </button>
                <button onClick={() => handleDelete(course._id)} className="text-red-500">
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No courses found.</p>
        )}
      </div>
    </div>
  );
};

export default AdminCourseDetails;
