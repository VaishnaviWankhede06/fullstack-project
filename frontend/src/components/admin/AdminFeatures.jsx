// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Trash2, Pencil } from "lucide-react";

// const API_URL = "http://localhost:5000/api/features";

// const AdminFeatures = () => {
//   const [features, setFeatures] = useState([]);
//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     image: "",
//   });
//   const [editId, setEditId] = useState(null);

//   const fetchFeatures = async () => {
//     const res = await axios.get(API_URL);
//     setFeatures(res.data);
//   };

//   useEffect(() => {
//     fetchFeatures();
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (editId) {
//       await axios.put(`${API_URL}/${editId}`, form);
//     } else {
//       await axios.post(API_URL, form);
//     }
//     setForm({ title: "", description: "", image: "" });
//     setEditId(null);
//     fetchFeatures();
//   };

//   const handleEdit = (feature) => {
//     setForm({
//       title: feature.title,
//       description: feature.description,
//       image: feature.image,
//     });
//     setEditId(feature._id);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this feature?")) {
//       await axios.delete(`${API_URL}/${id}`);
//       fetchFeatures();
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#FAF1E2] p-8">
//       <h1 className="text-3xl font-bold text-[#045366] mb-6">
//         Manage Features
//       </h1>

//       {/* Form */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-md border border-[#D9D9D9] rounded-xl p-6 mb-10 max-w-xl"
//       >
//         <h2 className="text-xl font-semibold text-[#045366] mb-4">
//           {editId ? "Edit Feature" : "Add New Feature"}
//         </h2>
//         <div className="mb-4">
//           <label className="block mb-1 text-[#1A1A1A]">Title</label>
//           <input
//             type="text"
//             name="title"
//             value={form.title}
//             onChange={handleChange}
//             required
//             className="w-full p-2 border border-[#D9D9D9] rounded-md"
//           />
//         </div>
//         <div className="mb-4">
//           <label className="block mb-1 text-[#1A1A1A]">Description</label>
//           <textarea
//             name="description"
//             value={form.description}
//             onChange={handleChange}
//             required
//             className="w-full p-2 border border-[#D9D9D9] rounded-md"
//           ></textarea>
//         </div>
//         <div className="mb-4">
//           <label className="block mb-1 text-[#1A1A1A]">Image URL</label>
//           <input
//             type="text"
//             name="image"
//             value={form.image}
//             onChange={handleChange}
//             required
//             className="w-full p-2 border border-[#D9D9D9] rounded-md"
//           />
//         </div>
//         <button
//           type="submit"
//           className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-6 py-2 rounded-md font-semibold"
//         >
//           {editId ? "Update" : "Add"} Feature
//         </button>
//       </form>

//       {/* List */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {features.map((feature) => (
//           <div
//             key={feature._id}
//             className="bg-white border border-[#D9D9D9] rounded-xl p-5 shadow hover:shadow-lg transition"
//           >
//             <img
//               src={feature.image}
//               alt={feature.title}
//               className="w-20 h-20 object-contain mx-auto"
//             />
//             <h3 className="text-lg font-bold text-center text-[#045366] mt-3">
//               {feature.title}
//             </h3>
//             <p className="text-sm text-center text-[#555555] mt-2">
//               {feature.description}
//             </p>
//             <div className="flex justify-center gap-4 mt-4">
//               <button
//                 onClick={() => handleEdit(feature)}
//                 className="text-[#045366] hover:text-[#35AC81]"
//                 title="Edit"
//               >
//                 <Pencil size={20} />
//               </button>
//               <button
//                 onClick={() => handleDelete(feature._id)}
//                 className="text-red-600 hover:text-red-800"
//                 title="Delete"
//               >
//                 <Trash2 size={20} />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminFeatures;




import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Pencil } from "lucide-react";

const API_URL = "http://localhost:5000/api/features";
const IMAGE_URL = "http://localhost:5000";

const AdminFeatures = () => {
  const [features, setFeatures] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    image: null,
  });

  const [preview, setPreview] = useState("");

  const [editId, setEditId] = useState(null);

  // Fetch Features
  const fetchFeatures = async () => {
    try {
      const res = await axios.get(API_URL);
      setFeatures(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchFeatures();
  }, []);

  // Handle Text Change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Image Change
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    setForm({
      ...form,
      image: file,
    });

    // preview
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("description", form.description);

      if (form.image) {
        formData.append("image", form.image);
      }
 
        for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        await axios.post(API_URL, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      }

      // Reset
      setForm({
        title: "",
        description: "",
        image: null,
      });

      setPreview("");
      setEditId(null);

      fetchFeatures();

    } catch (error) {
      console.log(error);
    }
  };

  // Edit
  const handleEdit = (feature) => {
    setForm({
      title: feature.title,
      description: feature.description,
      image: null,
    });

    setPreview(`${IMAGE_URL}${feature.image}`);

    setEditId(feature._id);
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this feature?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchFeatures();
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF1E2] p-8">
      <h1 className="text-3xl font-bold text-[#045366] mb-6">
        Manage Features
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md border border-[#D9D9D9] rounded-xl p-6 mb-10 max-w-xl"
      >
        <h2 className="text-xl font-semibold text-[#045366] mb-4">
          {editId ? "Edit Feature" : "Add New Feature"}
        </h2>

        {/* Title */}
        <div className="mb-4">
          <label className="block mb-1 text-[#1A1A1A]">
            Title
          </label>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full p-2 border border-[#D9D9D9] rounded-md"
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block mb-1 text-[#1A1A1A]">
            Description
          </label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            className="w-full p-2 border border-[#D9D9D9] rounded-md"
          />
        </div>

        {/* Image Upload */}
        <div className="mb-4">
          <label className="block mb-1 text-[#1A1A1A]">
            Upload Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full p-2 border border-[#D9D9D9] rounded-md"
          />
        </div>

        {/* Preview */}
        {preview && (
          <div className="mb-4">
            <img
              src={preview}
              alt="Preview"
              className="w-28 h-28 object-cover rounded-lg border"
            />
          </div>
        )}

        <button
          type="submit"
          className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-6 py-2 rounded-md font-semibold"
        >
          {editId ? "Update" : "Add"} Feature
        </button>
      </form>

      {/* Features List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {features.map((feature) => (
          <div
            key={feature._id}
            className="bg-white border border-[#D9D9D9] rounded-xl p-5 shadow hover:shadow-lg transition"
          >
            <img
              src={`${IMAGE_URL}${feature.image}`}
              alt={feature.title}
              className="w-20 h-20 object-contain mx-auto"
            />

            <h3 className="text-lg font-bold text-center text-[#045366] mt-3">
              {feature.title}
            </h3>

            <p className="text-sm text-center text-[#555555] mt-2">
              {feature.description}
            </p>

            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={() => handleEdit(feature)}
                className="text-[#045366] hover:text-[#35AC81]"
                title="Edit"
              >
                <Pencil size={20} />
              </button>

              <button
                onClick={() => handleDelete(feature._id)}
                className="text-red-600 hover:text-red-800"
                title="Delete"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminFeatures;