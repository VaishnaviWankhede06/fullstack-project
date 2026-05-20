


  
// import { useState, useEffect, useRef } from "react";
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
//   const formRef = useRef(null); // ✅ Reference to the form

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

//     // ✅ Scroll to form
//     formRef.current?.scrollIntoView({ behavior: "smooth" });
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
//         ref={formRef} // ✅ Attach the ref here
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 shadow rounded"
//       >
//         {[["title", "Course Title"],
//           ["slug", "Slug (URL-friendly)"],
//           ["image", "Image URL"],
//           ["shortDescription", "Short Description"],
//           ["fullDescription", "Full Description"],
//           ["ageGroup", "Age Group"],
//           ["subjects", "Subjects (comma-separated)"],
//           ["schedule", "Schedule"],
//           ["duration", "Duration"]].map(([key, placeholder]) => (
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





// import { useState, useEffect, useRef } from "react";
// import axios from "axios";

// const initialForm = {
//   title: "",
//   image: null,
//   shortDescription: "",
//   fullDescription: "",
//   category: "",
//   subjects: [],
//   price: "",
//   duration: "",
//   facilities: "",
//   startDate: "",
//   endDate: "",
//   certificateAvailable: false,
//   status: "active",
//   isFeatured: false,
// };

// const AdminCourses = () => {
//   const [courses, setCourses] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [subjectsList, setSubjectsList] = useState([]);
//   const [form, setForm] = useState(initialForm);
//   const [editingId, setEditingId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const formRef = useRef(null);

//   // 🔹 Fetch courses
//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/courses");
//       setCourses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // 🔹 Fetch categories & subjects
//   const fetchMeta = async () => {
//     try {
//       const catRes = await axios.get("http://localhost:5000/api/categories");
//       const subRes = await axios.get("http://localhost:5000/api/subjects");

//       setCategories(catRes.data);
//       setSubjectsList(subRes.data.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchCourses();
//     fetchMeta();
//   }, []);

//   // 🔹 Submit form
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formData = new FormData();

//     Object.keys(form).forEach((key) => {
//       if (key === "subjects") {
//         form.subjects.forEach((s) => formData.append("subjects", s));
//       } else if (key === "facilities") {
//         form.facilities
//           .split(",")
//           .map((f) => f.trim())
//           .forEach((f) => formData.append("facilities", f));
//       } else {
//         formData.append(key, form[key]);
//       }
//     });

//       for (let pair of formData.entries()) {
//     console.log(pair[0], pair[1]);
//   }


//     try {
//       if (editingId) {
//         await axios.put(
//           `http://localhost:5000/api/courses/${editingId}`,
//           formData,
//           { headers: { "Content-Type": "multipart/form-data" } }
//         );
//         alert("Course updated");
//       } else {
//         await axios.post(
//           "http://localhost:5000/api/courses",
//           formData,
//           { headers: { "Content-Type": "multipart/form-data" } }
//         );
//         alert("Course created");
//       }

//       setForm(initialForm);
//       setEditingId(null);
//       fetchCourses();
//     } catch (err) {
//       console.error(err);
//       alert("Error saving course");
//     }
//   };

//   // 🔹 Delete
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this course?")) return;

//     try {
//       await axios.delete(`http://localhost:5000/api/courses/${id}`);
//       fetchCourses();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // 🔹 Edit
//   const handleEdit = (course) => {
//     setForm({
//       title: course.title || "",
//       image: null,
//       shortDescription: course.shortDescription || "",
//       fullDescription: course.fullDescription || "",
//       category: course.category?._id || "",
//       subjects: course.subjects?.map((s) => s._id) || [],
//       price: course.price || "",
//       duration: course.duration || "",
//       facilities: course.facilities?.join(", ") || "",
//       startDate: course.startDate?.slice(0, 10) || "",
//       endDate: course.endDate?.slice(0, 10) || "",
//       certificateAvailable: course.certificateAvailable || false,
//       status: course.status || "active",
//       isFeatured: course.isFeatured || false,
//     });

//     setEditingId(course._id);
//     formRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   // 🔹 Search filter
//   const filteredCourses = courses.filter((c) =>
//     `${c.title} ${c.category?.name}`
//       .toLowerCase()
//       .includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-2xl font-bold mb-4">Manage Courses</h1>

//       {/* FORM */}
//       <form
//         ref={formRef}
//         onSubmit={handleSubmit}
//         className="grid md:grid-cols-2 gap-4 bg-white p-4 shadow rounded"
//       >
//         <input
//           placeholder="Title"
//           value={form.title}
//           onChange={(e) => setForm({ ...form, title: e.target.value })}
//           required
//         />

//         <input
//           type="file"
//           onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
//         />

//         <textarea
//           placeholder="Short Description"
//           value={form.shortDescription}
//           onChange={(e) =>
//             setForm({ ...form, shortDescription: e.target.value })
//           }
//         />

//         <textarea
//           placeholder="Full Description"
//           value={form.fullDescription}
//           onChange={(e) =>
//             setForm({ ...form, fullDescription: e.target.value })
//           }
//         />

//         {/* CATEGORY */}
//         <select
//           value={form.category}
//           onChange={(e) => setForm({ ...form, category: e.target.value })}
//           required
//         >
//           <option value="">Select Category</option>
//           {categories.map((cat) => (
//             <option key={cat._id} value={cat._id}>
//               {cat.name}
//             </option>
//           ))}
//         </select>

//         {/* SUBJECTS */}
//         <select
//           multiple
//           value={form.subjects}
//           onChange={(e) =>
//             setForm({
//               ...form,
//               subjects: Array.from(
//                 e.target.selectedOptions,
//                 (opt) => opt.value
//               ),
//             })
//           }
//         >
//           {subjectsList.map((sub) => (
//             <option key={sub._id} value={sub._id}>
//               {sub.name}
//             </option>
//           ))}
//         </select>

//         <input
//           placeholder="Price"
//           value={form.price}
//           onChange={(e) => setForm({ ...form, price: e.target.value })}
//         />

//         <input
//           placeholder="Duration"
//           value={form.duration}
//           onChange={(e) => setForm({ ...form, duration: e.target.value })}
//         />

//         <input
//           placeholder="Facilities (comma separated)"
//           value={form.facilities}
//           onChange={(e) => setForm({ ...form, facilities: e.target.value })}
//         />

//         <input
//           type="date"
//           value={form.startDate}
//           onChange={(e) => setForm({ ...form, startDate: e.target.value })}
//         />

//         <input
//           type="date"
//           value={form.endDate}
//           onChange={(e) => setForm({ ...form, endDate: e.target.value })}
//         />

//         <select
//           value={form.status}
//           onChange={(e) => setForm({ ...form, status: e.target.value })}
//         >
//           <option value="active">Active</option>
//           <option value="inactive">Inactive</option>
//         </select>

//         <label>
//           <input
//             type="checkbox"
//             checked={form.certificateAvailable}
//             onChange={(e) =>
//               setForm({ ...form, certificateAvailable: e.target.checked })
//             }
//           />
//           Certificate Available
//         </label>

//         <label>
//           <input
//             type="checkbox"
//             checked={form.isFeatured}
//             onChange={(e) =>
//               setForm({ ...form, isFeatured: e.target.checked })
//             }
//           />
//           Featured
//         </label>

//         <button className="bg-blue-600 text-white p-2 rounded col-span-2">
//           {editingId ? "Update Course" : "Add Course"}
//         </button>
//       </form>

//       {/* SEARCH */}
//       <input
//         className="mt-6 p-2 border w-full"
//         placeholder="Search..."
//         value={searchQuery}
//         onChange={(e) => setSearchQuery(e.target.value)}
//       />

//       {/* LIST */}
//       <div className="grid md:grid-cols-3 gap-4 mt-4">
//         {filteredCourses.map((c) => (
//           <div key={c._id} className="bg-white p-4 shadow rounded">
//             <img
//               src={`http://localhost:5000/${c.image}`}
//               alt=""
//               className="h-32 w-full object-cover"
//             />

//             <h3>{c.title}</h3>
//             <p>{c.category?.name}</p>
//             <p>₹{c.price}</p>

//             <button onClick={() => handleEdit(c)}>Edit</button>
//             <button onClick={() => handleDelete(c._id)}>Delete</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminCourses;





// import { useState, useEffect, useRef } from "react";
// import axios from "axios";

// const initialForm = {
//   title: "",
//   image: null,
//   shortDescription: "",
//   fullDescription: "",
//   category: "",
//   subjects: [],
//   price: "",
//   duration: "",
//   facilities: "",
//   startDate: "",
//   endDate: "",
//   certificateAvailable: false,
//   status: "active",
//   isFeatured: false,
// };

// const AdminCourses = () => {
//   const [courses, setCourses] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [subjectsList, setSubjectsList] = useState([]);
//   const [form, setForm] = useState(initialForm);
//   const [editingId, setEditingId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const formRef = useRef(null);

//   // 🔹 Fetch courses
//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/courses");
//       setCourses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // 🔹 Fetch categories & subjects
//   const fetchMeta = async () => {
//     try {
//       const catRes = await axios.get("http://localhost:5000/api/categories");
//       const subRes = await axios.get("http://localhost:5000/api/subjects");

//       setCategories(catRes.data);
//       setSubjectsList(subRes.data.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchCourses();
//     fetchMeta();
//   }, []);

//   // 🔹 Handle checkbox change
//   const handleSubjectChange = (id) => {
//     if (form.subjects.includes(id)) {
//       setForm({
//         ...form,
//         subjects: form.subjects.filter((s) => s !== id),
//       });
//     } else {
//       setForm({
//         ...form,
//         subjects: [...form.subjects, id],
//       });
//     }
//   };

//   // 🔹 Submit form
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formData = new FormData();

//     formData.append("title", form.title);
//     formData.append("shortDescription", form.shortDescription);
//     formData.append("fullDescription", form.fullDescription);
//     formData.append("category", form.category);
//     formData.append("price", form.price);
//     formData.append("duration", form.duration);
//     formData.append("startDate", form.startDate);
//     formData.append("endDate", form.endDate);
//     formData.append("status", form.status);
//     formData.append("certificateAvailable", form.certificateAvailable);
//     formData.append("isFeatured", form.isFeatured);

//     // ✅ send subjects as JSON
//     formData.append("subjects", JSON.stringify(form.subjects));

//     // ✅ facilities array
//     const facilitiesArray = form.facilities
//       .split(",")
//       .map((f) => f.trim())
//       .filter((f) => f);

//     formData.append("facilities", JSON.stringify(facilitiesArray));

//     if (form.image) {
//       formData.append("image", form.image);
//     }

//     try {
//       if (editingId) {
//         await axios.put(
//           `http://localhost:5000/api/courses/${editingId}`,
//           formData
//         );
//         alert("Course updated");
//       } else {
//         await axios.post(
//           "http://localhost:5000/api/courses",
//           formData
//         );
//         alert("Course created");
//       }

//       setForm(initialForm);
//       setEditingId(null);
//       fetchCourses();
//     } catch (err) {
//       console.error(err);
//       alert("Error saving course");
//     }
//   };

//   // 🔹 Delete
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this course?")) return;

//     try {
//       await axios.delete(`http://localhost:5000/api/courses/${id}`);
//       fetchCourses();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // 🔹 Edit
//   const handleEdit = (course) => {
//     setForm({
//       title: course.title || "",
//       image: null,
//       shortDescription: course.shortDescription || "",
//       fullDescription: course.fullDescription || "",
//       category: course.category?._id || "",
//       subjects: course.subjects?.map((s) => s._id) || [],
//       price: course.price || "",
//       duration: course.duration || "",
//       facilities: course.facilities?.join(", ") || "",
//       startDate: course.startDate?.slice(0, 10) || "",
//       endDate: course.endDate?.slice(0, 10) || "",
//       certificateAvailable: course.certificateAvailable || false,
//       status: course.status || "active",
//       isFeatured: course.isFeatured || false,
//     });

//     setEditingId(course._id);
//     formRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   // 🔹 Search
//   const filteredCourses = courses.filter((c) =>
//     `${c.title} ${c.category?.name}`
//       .toLowerCase()
//       .includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-2xl font-bold mb-4">Manage Courses</h1>

//       {/* FORM */}
//       <form
//         ref={formRef}
//         onSubmit={handleSubmit}
//         className="grid md:grid-cols-2 gap-4 bg-white p-4 shadow rounded"
//       >
//         <input
//           placeholder="Title"
//           value={form.title}
//           onChange={(e) => setForm({ ...form, title: e.target.value })}
//           required
//         />

//         <input
//           type="file"
//           onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
//         />

//         <textarea
//           placeholder="Short Description"
//           value={form.shortDescription}
//           onChange={(e) =>
//             setForm({ ...form, shortDescription: e.target.value })
//           }
//         />

//         <textarea
//           placeholder="Full Description"
//           value={form.fullDescription}
//           onChange={(e) =>
//             setForm({ ...form, fullDescription: e.target.value })
//           }
//         />

//         {/* CATEGORY */}
//         <select
//           value={form.category}
//           onChange={(e) => setForm({ ...form, category: e.target.value })}
//           required
//         >
//           <option value="">Select Category</option>
//           {categories.map((cat) => (
//             <option key={cat._id} value={cat._id}>
//               {cat.name}
//             </option>
//           ))}
//         </select>

//         {/* 🔥 SUBJECT CHECKBOXES */}
//         <div className="border p-3 rounded max-h-40 overflow-y-auto">
//           <p className="font-semibold mb-2">Select Subjects:</p>

//           {subjectsList.map((sub) => (
//             <label key={sub._id} className="block">
//               <input
//                 type="checkbox"
//                 checked={form.subjects.includes(sub._id)}
//                 onChange={() => handleSubjectChange(sub._id)}
//               />
//               <span className="ml-2">{sub.name}</span>
//             </label>
//           ))}

//           <p className="text-sm mt-2 text-gray-600">
//             Selected: {form.subjects.length}
//           </p>
//         </div>

//         <input
//           placeholder="Price"
//           value={form.price}
//           onChange={(e) => setForm({ ...form, price: e.target.value })}
//         />

//         <input
//           placeholder="Duration"
//           value={form.duration}
//           onChange={(e) => setForm({ ...form, duration: e.target.value })}
//         />

//         <input
//           placeholder="Facilities (comma separated)"
//           value={form.facilities}
//           onChange={(e) => setForm({ ...form, facilities: e.target.value })}
//         />

//         <input
//           type="date"
//           value={form.startDate}
//           onChange={(e) => setForm({ ...form, startDate: e.target.value })}
//         />

//         <input
//           type="date"
//           value={form.endDate}
//           onChange={(e) => setForm({ ...form, endDate: e.target.value })}
//         />

//         <select
//           value={form.status}
//           onChange={(e) => setForm({ ...form, status: e.target.value })}
//         >
//           <option value="active">Active</option>
//           <option value="inactive">Inactive</option>
//         </select>

//         <label>
//           <input
//             type="checkbox"
//             checked={form.certificateAvailable}
//             onChange={(e) =>
//               setForm({ ...form, certificateAvailable: e.target.checked })
//             }
//           />
//           Certificate Available
//         </label>

//         <label>
//           <input
//             type="checkbox"
//             checked={form.isFeatured}
//             onChange={(e) =>
//               setForm({ ...form, isFeatured: e.target.checked })
//             }
//           />
//           Featured
//         </label>

//         <button className="bg-blue-600 text-white p-2 rounded col-span-2">
//           {editingId ? "Update Course" : "Add Course"}
//         </button>
//       </form>

//       {/* SEARCH */}
//       <input
//         className="mt-6 p-2 border w-full"
//         placeholder="Search..."
//         value={searchQuery}
//         onChange={(e) => setSearchQuery(e.target.value)}
//       />

//       {/* LIST */}
//       <div className="grid md:grid-cols-3 gap-4 mt-4">
//         {filteredCourses.map((c) => (
//           <div key={c._id} className="bg-white p-4 shadow rounded">
//             <img
//               src={`http://localhost:5000/${c.image}`}
//               alt=""
//               className="h-32 w-full object-cover"
//             />

//             <h3 className="font-bold">{c.title}</h3>
//             <p>{c.category?.name}</p>
//             <p>₹{c.price}</p>
//             <p>Subjects: {c.subjects?.length}</p>

//             <button onClick={() => handleEdit(c)} className="mr-2 text-blue-600">
//               Edit
//             </button>
//             <button
//               onClick={() => handleDelete(c._id)}
//               className="text-red-600"
//             >
//               Delete
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminCourses;



import { useState, useEffect, useRef } from "react";
import axios from "axios";

const initialForm = {
  title: "",
  image: null,
  shortDescription: "",
  fullDescription: "",
  category: "",
  subjects: [],
  price: "",
  duration: "",
  facilities: "",
  startDate: "",
  endDate: "",
  certificateAvailable: false,
  status: "active",
  isFeatured: false,
};

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subjectsList, setSubjectsList] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const formRef = useRef(null);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses");
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMeta = async () => {
    try {
      const catRes = await axios.get("http://localhost:5000/api/categories");
      const subRes = await axios.get("http://localhost:5000/api/subjects");

      setCategories(catRes.data);
      setSubjectsList(subRes.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchMeta();
  }, []);

  const handleSubjectChange = (id) => {
    setForm((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(id)
        ? prev.subjects.filter((s) => s !== id)
        : [...prev.subjects, id],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (key === "subjects") {
        formData.append("subjects", JSON.stringify(value));
      } else if (key === "facilities") {
        const facilitiesArray = value
          .split(",")
          .map((f) => f.trim())
          .filter(Boolean);
        formData.append("facilities", JSON.stringify(facilitiesArray));
      } else if (key === "image") {
        if (value) formData.append("image", value);
      } else {
        formData.append(key, value);
      }
    });

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/courses/${editingId}`,
          formData
        );
        alert("Course updated");
      } else {
        await axios.post("http://localhost:5000/api/courses", formData);
        alert("Course created");
      }

      setForm(initialForm);
      setEditingId(null);
      fetchCourses();
    } catch (err) {
      console.error(err);
      alert("Error saving course");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`);
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (course) => {
    setForm({
      title: course.title || "",
      image: null,
      shortDescription: course.shortDescription || "",
      fullDescription: course.fullDescription || "",
      category: course.category?._id || "",
      subjects: course.subjects?.map((s) => s._id) || [],
      price: course.price || "",
      duration: course.duration || "",
      facilities: course.facilities?.join(", ") || "",
      startDate: course.startDate?.slice(0, 10) || "",
      endDate: course.endDate?.slice(0, 10) || "",
      certificateAvailable: course.certificateAvailable || false,
      status: course.status || "active",
      isFeatured: course.isFeatured || false,
    });

    setEditingId(course._id);
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredCourses = courses.filter((c) =>
    `${c.title} ${c.category?.name}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-semibold mb-6">Course Management</h1>

      {/* FORM */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md space-y-4"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Title</label>
            <input
              className="input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="label">Image</label>
            <input
              type="file"
              className="input"
              onChange={(e) =>
                setForm({ ...form, image: e.target.files[0] })
              }
            />
          </div>

          <div>
            <label className="label">Category</label>
            <select
              className="input"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Price</label>
            <input
              className="input"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label">Duration</label>
            <input
              className="input"
              value={form.duration}
              onChange={(e) =>
                setForm({ ...form, duration: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label">Facilities</label>
            <input
              className="input"
              placeholder="comma separated"
              value={form.facilities}
              onChange={(e) =>
                setForm({ ...form, facilities: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label">Start Date</label>
            <input
              type="date"
              className="input"
              value={form.startDate}
              onChange={(e) =>
                setForm({ ...form, startDate: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label">End Date</label>
            <input
              type="date"
              className="input"
              value={form.endDate}
              onChange={(e) =>
                setForm({ ...form, endDate: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className="label">Short Description</label>
          <textarea
            className="input"
            value={form.shortDescription}
            onChange={(e) =>
              setForm({ ...form, shortDescription: e.target.value })
            }
          />
        </div>

        <div>
          <label className="label">Full Description</label>
          <textarea
            className="input"
            value={form.fullDescription}
            onChange={(e) =>
              setForm({ ...form, fullDescription: e.target.value })
            }
          />
        </div>

        {/* SUBJECTS */}
        <div className="border rounded-lg p-4 max-h-40 overflow-y-auto">
          <p className="font-medium mb-2">Subjects</p>
          {subjectsList.map((sub) => (
            <label key={sub._id} className="block text-sm">
              <input
                type="checkbox"
                className="mr-2"
                checked={form.subjects.includes(sub._id)}
                onChange={() => handleSubjectChange(sub._id)}
              />
              {sub.name}
            </label>
          ))}
        </div>

        <div className="flex gap-6">
          <label>
            <input
              type="checkbox"
              checked={form.certificateAvailable}
              onChange={(e) =>
                setForm({
                  ...form,
                  certificateAvailable: e.target.checked,
                })
              }
            />{" "}
            Certificate
          </label>

          <label>
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) =>
                setForm({ ...form, isFeatured: e.target.checked })
              }
            />{" "}
            Featured
          </label>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
          {editingId ? "Update Course" : "Add Course"}
        </button>
      </form>

      {/* SEARCH */}
      <input
        className="mt-6 p-3 w-full border rounded-lg"
        placeholder="Search courses..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* COURSE LIST */}
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {filteredCourses.map((c) => (
          <div
            key={c._id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={`http://localhost:5000/${c.image}`}
              className="h-40 w-full object-cover rounded-t-xl"
              alt=""
            />

            <div className="p-4 space-y-2">
              <h3 className="font-semibold text-lg">{c.title}</h3>
              <p className="text-sm text-gray-500">
                {c.category?.name}
              </p>
              <p className="font-bold text-blue-600">₹{c.price}</p>

              <div className="flex justify-between text-sm mt-3">
                <button
                  onClick={() => handleEdit(c)}
                  className="text-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(c._id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tailwind helpers */}
      <style>{`
        .input {
          width: 100%;
          border: 1px solid #ddd;
          padding: 10px;
          border-radius: 8px;
          outline: none;
        }
        .input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 1px #2563eb;
        }
        .label {
          display: block;
          font-size: 14px;
          margin-bottom: 4px;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default AdminCourses;