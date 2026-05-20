// // SubjectManager.jsx
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const SubjectManager = () => {
//   const [subjects, setSubjects] = useState([]);
//   const [formData, setFormData] = useState({ name: "",  status: "active" });
//   const [editingId, setEditingId] = useState(null);

//   const API_URL = "http://localhost:5000/api/subjects"; 

//   // Fetch all subjects
//   const fetchSubjects = async () => {
//     try {
//       const res = await axios.get(API_URL);
//       setSubjects(res.data.data);
//     } catch (error) {
//       console.error("Error fetching subjects:", error);
//     }
//   };

//   useEffect(() => {
//     fetchSubjects();
//   }, []);

//   // Handle form input
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Create or update subject
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingId) {
//         await axios.put(`${API_URL}/${editingId}`, formData);
//         setEditingId(null);
//       } else {
//         await axios.post(API_URL, formData);
//       }
//       setFormData({ name: "",  status: "active" });
//       fetchSubjects();
//     } catch (error) {
//       console.error("Error saving subject:", error);
//     }
//   };

//   // Edit a subject
//   const handleEdit = (subject) => {
//     setFormData({ name: subject.name, status: subject.status });
//     setEditingId(subject._id);
//   };

//   // Delete a subject
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this subject?")) {
//       try {
//         await axios.delete(`${API_URL}/${id}`);
//         fetchSubjects();
//       } catch (error) {
//         console.error("Error deleting subject:", error);
//       }
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>{editingId ? "Edit Subject" : "Add Subject"}</h2>
//       <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Subject Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />
       
//         <select name="status" value={formData.status} onChange={handleChange}>
//           <option value="active">Active</option>
//           <option value="inactive">Inactive</option>
//         </select>
//         <button type="submit">{editingId ? "Update" : "Create"}</button>
//       </form>

//       <h3>Subjects List</h3>
//       <ul>
//         {subjects.map((subject) => (
//           <li key={subject._id} style={{ marginBottom: "10px" }}>
//             <strong>{subject.name}</strong>  - Status: {subject.status}
//             <button onClick={() => handleEdit(subject)} style={{ marginLeft: "10px" }}>Edit</button>
//             <button onClick={() => handleDelete(subject._id)} style={{ marginLeft: "5px" }}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default SubjectManager;



// SubjectManager.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const SubjectManager = () => {
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({ name: "", status: "active" });
  const [editingId, setEditingId] = useState(null);

  const API_URL = "http://localhost:5000/api/subjects";

  const fetchSubjects = async () => {
    try {
      const res = await axios.get(API_URL);
      setSubjects(res.data.data);
    } catch (error) {
      console.error("Error fetching subjects:", error);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
        setEditingId(null);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({ name: "", status: "active" });
      fetchSubjects();
    } catch (error) {
      console.error("Error saving subject:", error);
    }
  };

  const handleEdit = (subject) => {
    setFormData({ name: subject.name, status: subject.status });
    setEditingId(subject._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this subject?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchSubjects();
      } catch (error) {
        console.error("Error deleting subject:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Form Card */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? "Edit Subject" : "Add Subject"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row gap-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Enter subject name"
              value={formData.name}
              onChange={handleChange}
              required
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              {editingId ? "Update" : "Create"}
            </button>
          </form>
        </div>

        {/* Table Card */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Subjects List</h3>

          {subjects.length === 0 ? (
            <p className="text-gray-500 text-center">No subjects found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-left text-sm uppercase text-gray-600">
                    <th className="p-3">Name</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {subjects.map((subject) => (
                    <tr
                      key={subject._id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="p-3 font-medium">{subject.name}</td>

                      <td className="p-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            subject.status === "active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {subject.status}
                        </span>
                      </td>

                      <td className="p-3 text-center space-x-2">
                        <button
                          onClick={() => handleEdit(subject)}
                          className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md text-sm"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(subject._id)}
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

export default SubjectManager;