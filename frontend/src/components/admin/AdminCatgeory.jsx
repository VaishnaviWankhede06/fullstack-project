// import React, { useEffect, useState } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const API_URL = "http://localhost:5000/api/categories";

// const AdminCategory = () => {
//   const [categories, setCategories] = useState([]);
//   const [name, setName] = useState("");
//   const [editId, setEditId] = useState(null);

//   const fetchCategories = async () => {
//     try {
//       const res = await fetch(API_URL);
//       const data = await res.json();
//       setCategories(data);
//     } catch {
//       toast.error("Failed to fetch categories");
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (editId) {
//         await fetch(`${API_URL}/${editId}`, {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ name }),
//         });
//         toast.success("Category updated");
//         setEditId(null);
//       } else {
//         await fetch(API_URL, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ name }),
//         });
//         toast.success("Category added");
//       }

//       setName("");
//       fetchCategories();
//     } catch {
//       toast.error("Something went wrong");
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await fetch(`${API_URL}/${id}`, { method: "DELETE" });
//       toast.success("Category deleted");
//       fetchCategories();
//     } catch {
//       toast.error("Delete failed");
//     }
//   };

//   const handleEdit = (cat) => {
//     setName(cat.name);
//     setEditId(cat._id);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
//       <ToastContainer />

//       <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6">
//         <h2 className="text-2xl font-bold text-center mb-6">
//           📂 Category Manager
//         </h2>

//         {/* Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="flex gap-2 mb-6"
//         >
//           <input
//             type="text"
//             placeholder="Enter category name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
//             required
//           />
//           <button
//             type="submit"
//             className={`px-4 py-2 rounded-lg text-white ${
//               editId
//                 ? "bg-yellow-500 hover:bg-yellow-600"
//                 : "bg-green-500 hover:bg-green-600"
//             }`}
//           >
//             {editId ? "Update" : "Add"}
//           </button>
//         </form>

//         {/* Table */}
//         <div className="overflow-hidden rounded-lg border">
//           <table className="w-full text-center">
//             <thead className="bg-gray-800 text-white">
//               <tr>
//                 <th className="py-3">Name</th>
//                 <th className="py-3">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {categories.length > 0 ? (
//                 categories.map((cat) => (
//                   <tr
//                     key={cat._id}
//                     className="border-t hover:bg-gray-50"
//                   >
//                     <td className="py-3">{cat.name}</td>
//                     <td className="py-3 space-x-2">
//                       <button
//                         onClick={() => handleEdit(cat)}
//                         className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(cat._id)}
//                         className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="2" className="py-4 text-gray-500">
//                     No categories found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminCategory;



import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "http://localhost:5000/api/categories";

const AdminCategory = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchCategories = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setCategories(data);
    } catch {
      toast.error("Failed to fetch categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await fetch(`${API_URL}/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });
        toast.success("Category updated");
        setEditId(null);
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });
        toast.success("Category added");
      }

      setName("");
      fetchCategories();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this category?")) {
      try {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        toast.success("Category deleted");
        fetchCategories();
      } catch {
        toast.error("Delete failed");
      }
    }
  };

  const handleEdit = (cat) => {
    setName(cat.name);
    setEditId(cat._id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <ToastContainer />

      <div className="max-w-5xl mx-auto space-y-6">

        {/* Form Card */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">
            {editId ? "Edit Category" : "Add Category"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row gap-4"
          >
            <input
              type="text"
              placeholder="Enter category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
            />

            <button
              type="submit"
              className={`px-6 py-2 rounded-lg text-white transition ${
                editId
                  ? "bg-yellow-500 hover:bg-yellow-600"
                  : "bg-green-500 hover:bg-green-600"
              }`}
            >
              {editId ? "Update" : "Create"}
            </button>
          </form>
        </div>

        {/* Table Card */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Category List</h3>

          {categories.length === 0 ? (
            <p className="text-gray-500 text-center">
              No categories found
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-left text-sm uppercase text-gray-600">
                    <th className="p-3">Name</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {categories.map((cat) => (
                    <tr
                      key={cat._id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="p-3 font-medium">{cat.name}</td>

                      <td className="p-3 text-center space-x-2">
                        <button
                          onClick={() => handleEdit(cat)}
                          className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md text-sm"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(cat._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCategory;