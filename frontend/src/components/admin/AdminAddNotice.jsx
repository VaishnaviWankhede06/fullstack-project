// import { useState, useEffect } from "react";
// import axios from "axios";

// const AdminAddNotice = () => {
//   const [form, setForm] = useState({
//     title: "",
//     message: "",
//     course: ""
//   });
//   const [courses, setCourses] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/courses").then((res) => {
//       setCourses(res.data);
//     });
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async () => {
//     try {
//       await axios.post("http://localhost:5000/api/notices", form);
//       alert("Notice added!");
//       setForm({ title: "", message: "", course: "" });
//     } catch  {
//       alert("Error adding notice");
//     }
//   };

//   return (
//     <div className="p-6 max-w-xl mx-auto">
//       <h2 className="text-xl font-bold mb-4">Add New Notice 📢</h2>
//       <input
//         name="title"
//         value={form.title}
//         onChange={handleChange}
//         placeholder="Title"
//         className="w-full border p-2 mb-2"
//       />
//       <textarea
//         name="message"
//         value={form.message}
//         onChange={handleChange}
//         placeholder="Message"
//         className="w-full border p-2 mb-2"
//       />
//       <select
//         name="course"
//         value={form.course}
//         onChange={handleChange}
//         className="w-full border p-2 mb-2"
//       >
//         <option value="">General Notice (All Courses)</option>
//         {courses.map((c) => (
//           <option key={c._id} value={c._id}>
//             {c.title}
//           </option>
//         ))}
//       </select>
//       <button
//         onClick={handleSubmit}
//         className="bg-blue-500 text-white px-4 py-2 rounded"
//       >
//         Add Notice
//       </button>
//     </div>
//   );
// };

// export default AdminAddNotice;


import { useState, useEffect } from "react";
import axios from "axios";
import Select from "react-select";

const AdminAddNotice = () => {
  const [form, setForm] = useState({
    title: "",
    message: "",
    courseIds: [],
  });

  const [courses, setCourses] = useState([]);

  // 🧠 Fetch & sort courses
  useEffect(() => {
    axios.get("http://localhost:5000/api/courses").then((res) => {
      const sorted = res.data.sort((a, b) =>
        a.title.localeCompare(b.title, undefined, { numeric: true })
      );
      const formatted = sorted.map((c) => ({
        value: c._id,
        label: c.title,
      }));
      setCourses(formatted);
    });
  }, []);

  // 🔄 Handle select change
  const handleCourseChange = (selectedOptions) => {
    const selectedIds = selectedOptions.map((opt) => opt.value);
    setForm((prev) => ({ ...prev, courseIds: selectedIds }));
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/api/notices", form);
      alert("Notice added!");
      setForm({ title: "", message: "", courseIds: [] });
    } catch {
      alert("Error adding notice");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Add New Notice 📢</h2>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        className="w-full border p-2 mb-2"
      />

      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Message"
        className="w-full border p-2 mb-2"
      />

      <Select
        isMulti
        name="courseIds"
        options={courses}
        className="mb-3"
        classNamePrefix="select"
        placeholder="Select courses (optional)"
        onChange={handleCourseChange}
        value={courses.filter((c) => form.courseIds.includes(c.value))}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Add Notice
      </button>
    </div>
  );
};

export default AdminAddNotice;
