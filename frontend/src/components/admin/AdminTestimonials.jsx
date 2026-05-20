// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Trash2 } from "lucide-react";

// const API_URL = "http://localhost:5000/api/testimonials";

// const AdminTestimonials = () => {
//   const [testimonials, setTestimonials] = useState([]);
//   const [form, setForm] = useState({
//     name: "",
//     quote: "",
//     photo: "",
//   });

//   const fetchTestimonials = async () => {
//     try {
//       const res = await axios.get(API_URL);
//       setTestimonials(res.data);
//     } catch (err) {
//       console.error("Error fetching testimonials:", err);
//     }
//   };

//   useEffect(() => {
//     fetchTestimonials();
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post(API_URL, form);
//       setForm({ name: "", quote: "", photo: "" });
//       fetchTestimonials();
//     } catch (err) {
//       console.error("Failed to submit testimonial:", err);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this testimonial?")) {
//       try {
//         await axios.delete(`${API_URL}/${id}`);
//         fetchTestimonials();
//       } catch (err) {
//         console.error("Error deleting testimonial:", err);
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#FAF1E2] p-8">
//       <h1 className="text-3xl font-bold text-[#045366] mb-6">Manage Testimonials</h1>

//       {/* Testimonial Form */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white border border-[#D9D9D9] rounded-xl shadow-md p-6 max-w-xl mb-10"
//       >
//         <h2 className="text-xl font-semibold text-[#045366] mb-4">Add New Testimonial</h2>
//         <div className="mb-4">
//           <label className="block mb-1 text-[#1A1A1A]">Name</label>
//           <input
//             type="text"
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             required
//             className="w-full p-2 border border-[#D9D9D9] rounded-md"
//           />
//         </div>
//         <div className="mb-4">
//           <label className="block mb-1 text-[#1A1A1A]">Quote</label>
//           <textarea
//             name="quote"
//             value={form.quote}
//             onChange={handleChange}
//             required
//             className="w-full p-2 border border-[#D9D9D9] rounded-md"
//           ></textarea>
//         </div>
//         <div className="mb-4">
//           <label className="block mb-1 text-[#1A1A1A]">Photo URL</label>
//           <input
//             type="text"
//             name="photo"
//             value={form.photo}
//             onChange={handleChange}
//             required
//             className="w-full p-2 border border-[#D9D9D9] rounded-md"
//           />
//         </div>
//         <button
//           type="submit"
//           className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-6 py-2 rounded-md font-semibold"
//         >
//           Submit
//         </button>
//       </form>

//       {/* Testimonial List */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {testimonials.map((t) => (
//           <div
//             key={t._id}
//             className="bg-white border border-[#D9D9D9] rounded-xl p-6 shadow-md text-center"
//           >
//             <img
//               src={t.photo}
//               alt={t.name}
//               className="w-20 h-20 object-cover rounded-full mx-auto border-2 border-[#35AC81] mb-3"
//             />
//             <p className="italic text-gray-700">“{t.quote}”</p>
//             <h4 className="font-bold text-[#045366] mt-2">{t.name}</h4>
//             <button
//               onClick={() => handleDelete(t._id)}
//               className="mt-4 text-red-600 hover:text-red-800"
//             >
//               <Trash2 size={20} />
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminTestimonials;



import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2 } from "lucide-react";

const API_URL = "http://localhost:5000/api/testimonials";

const AdminTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);

  const [form, setForm] = useState({
    name: "",
    quote: "",
    photo: null,
  });

  const fetchTestimonials = async () => {
    try {
      const res = await axios.get(API_URL);
      setTestimonials(res.data);
    } catch (err) {
      console.error("Error fetching testimonials:", err);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo") {
      setForm({ ...form, photo: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("quote", form.quote);

      if (form.photo) {
        formData.append("photo", form.photo);
      }

      await axios.post(API_URL, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setForm({
        name: "",
        quote: "",
        photo: null,
      });

      fetchTestimonials();
    } catch (err) {
      console.error("Failed to submit testimonial:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchTestimonials();
      } catch (err) {
        console.error("Error deleting testimonial:", err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF1E2] p-8">
      <h1 className="text-3xl font-bold text-[#045366] mb-6">
        Manage Testimonials
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#D9D9D9] rounded-xl shadow-md p-6 max-w-xl mb-10"
      >
        <h2 className="text-xl font-semibold text-[#045366] mb-4">
          Add New Testimonial
        </h2>

        <div className="mb-4">
          <label className="block mb-1 text-[#1A1A1A]">Name</label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-2 border border-[#D9D9D9] rounded-md"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-[#1A1A1A]">Quote</label>

          <textarea
            name="quote"
            value={form.quote}
            onChange={handleChange}
            required
            className="w-full p-2 border border-[#D9D9D9] rounded-md"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-[#1A1A1A]">Photo</label>

          <input
            type="file"
            name="photo"
            accept="image/*"
            onChange={handleChange}
            required
            className="w-full p-2 border border-[#D9D9D9] rounded-md"
          />
        </div>

        <button
          type="submit"
          className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-6 py-2 rounded-md font-semibold"
        >
          Submit
        </button>
      </form>

      {/* Testimonial List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
            key={t._id}
            className="bg-white border border-[#D9D9D9] rounded-xl p-6 shadow-md text-center"
          >
            <img
              src={`http://localhost:5000${t.photo}`}
              alt={t.name}
              className="w-20 h-20 object-cover rounded-full mx-auto border-2 border-[#35AC81] mb-3"
            />

            <p className="italic text-gray-700">“{t.quote}”</p>

            <h4 className="font-bold text-[#045366] mt-2">{t.name}</h4>

            <button
              onClick={() => handleDelete(t._id)}
              className="mt-4 text-red-600 hover:text-red-800"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTestimonials;