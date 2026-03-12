



// import { useState, useEffect } from 'react';
// import axios from 'axios';

// const AdminAdmissions = () => {
//   const [form, setForm] = useState({
//     fullName: '',
//     guardianName: '',
//     contactNumber: '',
//     email: '',
//     address: '',
//     course: '', // store course _id, not title
//     paymentMode: '',
//     feeAmount: '',
//     feeStatus: 'Pending',
//     documentsSubmitted: [],
//     remarks: ''
//   });

//   const [admissions, setAdmissions] = useState([]);
//   const [courses, setCourses] = useState([]);

//   // Fetch all admissions
//   const fetchAdmissions = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/admissions');
//       setAdmissions(res.data);
//     } catch (error) {
//       console.error("Error fetching admissions:", error);
//     }
//   };

//   // Fetch all courses
//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/courses');
//       setCourses(res.data);
//     } catch (error) {
//       console.error("Error fetching courses:", error);
//     }
//   };

//   // Load data on mount
//   useEffect(() => {
//     fetchAdmissions();
//     fetchCourses();
//   }, []);

//   // Form field change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   };

//   // Submit form
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post('http://localhost:5000/api/admissions', form);
//       setForm({
//         fullName: '',
//         guardianName: '',
//         contactNumber: '',
//         email: '',
//         address: '',
//         course: '',
//         paymentMode: '',
//         feeAmount: '',
//         feeStatus: 'Pending',
//         documentsSubmitted: [],
//         remarks: ''
//       });
//       fetchAdmissions();
//     } catch (error) {
//       console.error("Error adding admission:", error);
//     }
//   };

//   // Delete admission
//   const handleDelete = async (id) => {
//     if (window.confirm("Delete this admission?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/admissions/${id}`);
//         fetchAdmissions();
//       } catch (error) {
//         console.error("Error deleting admission:", error);
//       }
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">📄 Offline Admissions</h2>

//       {/* === Admission Form === */}
//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded shadow"
//       >
//         {['fullName', 'guardianName', 'contactNumber', 'email', 'address', 'paymentMode', 'feeAmount', 'remarks'].map(field => (
//           <input
//             key={field}
//             name={field}
//             value={form[field]}
//             onChange={handleChange}
//             placeholder={field}
//             className="border p-2 rounded"
//             required={field !== 'remarks'} // make all required except remarks
//           />
//         ))}

//         {/* === Course Dropdown === */}
//         <select
//           name="course"
//           value={form.course}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         >
//           <option value="">Select Course</option>
//           {courses.map(course => (
//             <option key={course._id} value={course._id}>
//               {course.title}
//             </option>
//           ))}
//         </select>

//         {/* === Fee Status Dropdown === */}
//         <select
//           name="feeStatus"
//           value={form.feeStatus}
//           onChange={handleChange}
//           className="border p-2 rounded"
//         >
//           <option value="Paid">Paid</option>
//           <option value="Pending">Pending</option>
//         </select>

//         <button
//           type="submit"
//           className="col-span-full bg-[#045366] text-white py-2 rounded"
//         >
//           Add Admission
//         </button>
//       </form>

//       {/* === Admissions Table === */}
//       <div className="mt-6">
//         <h3 className="text-lg font-semibold mb-2">📋 Admission Records</h3>
//         <table className="w-full bg-white shadow rounded">
//           <thead>
//             <tr className="bg-gray-100">
//               <th className="p-2">Name</th>
//               <th>Course</th>
//               <th>Email</th>
//               <th>Date</th>
//               <th>Phone</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {admissions.map(a => (
//               <tr key={a._id} className="border-t">
//                 <td className="p-2">{a.fullName}</td>

//                 {/* Match course _id to show course title */}
//                 <td>
//                   {courses.find(c => c._id === a.course)?.title || 'N/A'}
//                 </td>

//                 <td>{a.email}</td>
//                 <td>{new Date(a.admissionDate).toLocaleDateString()}</td>
//                 <td>{a.contactNumber}</td>
//                 <td>{a.feeStatus}</td>
//                 <td>
//                   <button
//                     onClick={() => handleDelete(a._id)}
//                     className="text-red-600"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {admissions.length === 0 && (
//               <tr>
//                 <td colSpan="7" className="text-center py-4 text-gray-500">
//                   No admissions yet.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminAdmissions;



// import { useState, useEffect } from 'react';
// import axios from 'axios';

// const AdminAdmissions = () => {
//   const [form, setForm] = useState({
//     fullName: '',
//     guardianName: '',
//     contactNumber: '',
//     email: '',
//     address: '',
//     course: '', // store course _id
//     paymentMode: '',
//     feeAmount: '',
//     amountPaid: '',           // ✅ New field
//     dueDate: '',              // ✅ New field
//     feeStatus: 'Pending',
//     documentsSubmitted: [],
//     remarks: ''
//   });

//   const [admissions, setAdmissions] = useState([]);
//   const [courses, setCourses] = useState([]);

//   const fetchAdmissions = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/admissions');
//       setAdmissions(res.data);
//     } catch (error) {
//       console.error("Error fetching admissions:", error);
//     }
//   };

//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/courses');
//       setCourses(res.data);
//     } catch (error) {
//       console.error("Error fetching courses:", error);
//     }
//   };

//   useEffect(() => {
//     fetchAdmissions();
//     fetchCourses();
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post('http://localhost:5000/api/admissions', form);
//       setForm({
//         fullName: '',
//         guardianName: '',
//         contactNumber: '',
//         email: '',
//         address: '',
//         course: '',
//         paymentMode: '',
//         feeAmount: '',
//         amountPaid: '',         // ✅ Reset
//         dueDate: '',            // ✅ Reset
//         feeStatus: 'Pending',
//         documentsSubmitted: [],
//         remarks: ''
//       });
//       fetchAdmissions();
//     } catch (error) {
//       console.error("Error adding admission:", error);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Delete this admission?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/admissions/${id}`);
//         fetchAdmissions();
//       } catch (error) {
//         console.error("Error deleting admission:", error);
//       }
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">📄 Offline Admissions</h2>

//       {/* === Admission Form === */}
//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded shadow"
//       >
//         {['fullName', 'guardianName', 'contactNumber', 'email', 'address', 'paymentMode', 'feeAmount', 'amountPaid', 'remarks'].map(field => (
//           <input
//             key={field}
//             name={field}
//             value={form[field]}
//             onChange={handleChange}
//             placeholder={field === 'amountPaid' ? 'Amount Paid' : field}
//             className="border p-2 rounded"
//             required={field !== 'remarks'}
//             type={field === 'feeAmount' || field === 'amountPaid' ? 'number' : 'text'}
//           />
//         ))}

//         {/* === Due Date Field === */}
//         <input
//           name="dueDate"
//           type="date"
//           value={form.dueDate}
//           onChange={handleChange}
//           className="border p-2 rounded"
//         />

//         {/* === Course Dropdown === */}
//         <select
//           name="course"
//           value={form.course}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         >
//           <option value="">Select Course</option>
//           {courses.map(course => (
//             <option key={course._id} value={course._id}>
//               {course.title}
//             </option>
//           ))}
//         </select>

//         {/* === Fee Status Dropdown === */}
//         <select
//           name="feeStatus"
//           value={form.feeStatus}
//           onChange={handleChange}
//           className="border p-2 rounded"
//         >
//           <option value="Paid">Paid</option>
//           <option value="Pending">Pending</option>
//         </select>

//         <button
//           type="submit"
//           className="col-span-full bg-[#045366] text-white py-2 rounded"
//         >
//           Add Admission
//         </button>
//       </form>

//       {/* === Admissions Table === */}
//       <div className="mt-6">
//         <h3 className="text-lg font-semibold mb-2">📋 Admission Records</h3>
//         <table className="w-full bg-white shadow rounded">
//           <thead>
//             <tr className="bg-gray-100">
//               <th className="p-2">Name</th>
//               <th>Course</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Paid</th>
//               <th>Due</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {admissions.map(a => (
//               <tr key={a._id} className="border-t text-center">
//                 <td className="p-2">{a.fullName}</td>
//                 <td>{a.course?.title || 'N/A'}</td>
//                 <td>{a.email}</td>
//                 <td>{a.contactNumber}</td>
//                 <td>₹{a.amountPaid || 0}</td>
//                 <td>{a.dueDate ? new Date(a.dueDate).toLocaleDateString() : '-'}</td>
//                 <td>{a.feeStatus}</td>
//                 <td>
//                   <button
//                     onClick={() => handleDelete(a._id)}
//                     className="text-red-600"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {admissions.length === 0 && (
//               <tr>
//                 <td colSpan="8" className="text-center py-4 text-gray-500">
//                   No admissions yet.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminAdmissions;



// import { useState, useEffect } from 'react';
// import axios from 'axios';

// const AdminAdmissions = () => {
//   const [form, setForm] = useState({
//     fullName: '',
//     guardianName: '',
//     contactNumber: '',
//     email: '',
//     address: '',
//     course: '', // store course _id
//     paymentMode: '',
//     feeAmount: '',
//     amountPaid: '',           // ✅ New field
//     dueDate: '',              // ✅ New field
//     feeStatus: 'Pending',
//     documentsSubmitted: [],
//     remarks: ''
//   });

//   const [admissions, setAdmissions] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
  
//   const fetchAdmissions = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/admissions');
//       setAdmissions(res.data);
//     } catch (error) {
//       console.error("Error fetching admissions:", error);
//     }
//   };

//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/courses');
//       setCourses(res.data);
//     } catch (error) {
//       console.error("Error fetching courses:", error);
//     }
//   };

//   useEffect(() => {
//     fetchAdmissions();
//     fetchCourses();
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post('http://localhost:5000/api/admissions', form);
//       setForm({
//         fullName: '',
//         guardianName: '',
//         contactNumber: '',
//         email: '',
//         address: '',
//         course: '',
//         paymentMode: '',
//         feeAmount: '',
//         amountPaid: '',         // ✅ Reset
//         dueDate: '',            // ✅ Reset
//         feeStatus: 'Pending',
//         documentsSubmitted: [],
//         remarks: ''
//       });
//       fetchAdmissions();
//     } catch (error) {
//       console.error("Error adding admission:", error);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Delete this admission?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/admissions/${id}`);
//         fetchAdmissions();
//       } catch (error) {
//         console.error("Error deleting admission:", error);
//       }
//     }
//   };

//   const handleSearch = async () => {
//       if(!searchQuery.trim()){
//         fetchAdmissions();
//         return;
//       }

//       try{
//         const res = await axios.get(`http://localhost:5000/api/admissions/search`,{
//           params: {query: searchQuery}
//         });
//         setAdmissions(res.data);
//       }catch (error) {
//     console.error("Search error:", error);
//   }
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">📄 Offline Admissions</h2>

//       {/* === Admission Form === */}
//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded shadow"
//       >
//         {['fullName', 'guardianName', 'contactNumber', 'email', 'address', 'paymentMode', 'feeAmount', 'amountPaid', 'remarks'].map(field => (
//           <input
//             key={field}
//             name={field}
//             value={form[field]}
//             onChange={handleChange}
//             placeholder={field === 'amountPaid' ? 'Amount Paid' : field}
//             className="border p-2 rounded"
//             required={field !== 'remarks'}
//             type={field === 'feeAmount' || field === 'amountPaid' ? 'number' : 'text'}
//           />
//         ))}

//         {/* === Due Date Field === */}
//         <input
//           name="dueDate"
//           type="date"
//           value={form.dueDate}
//           onChange={handleChange}
//           className="border p-2 rounded"
//         />

//         {/* === Course Dropdown === */}
//         <select
//           name="course"
//           value={form.course}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         >
//           <option value="">Select Course</option>
//           {courses.map(course => (
//             <option key={course._id} value={course._id}>
//               {course.title}
//             </option>
//           ))}
//         </select>

//         {/* === Fee Status Dropdown === */}
//         <select
//           name="feeStatus"
//           value={form.feeStatus}
//           onChange={handleChange}
//           className="border p-2 rounded"
//         >
//           <option value="Paid">Paid</option>
//           <option value="Pending">Pending</option>
//         </select>

//         <button
//           type="submit"
//           className="col-span-full bg-[#045366] text-white py-2 rounded"
//         >
//           Add Admission
//         </button>
//       </form>


//       <div className="flex items-center gap-2 mb-4">
//   <input
//     type="text"
//     placeholder="Search by name, email or course"
//     value={searchQuery}
//     onChange={(e) => setSearchQuery(e.target.value)}
//     className="border p-2 rounded w-full max-w-xs"
//   />
//   <button
//     onClick={handleSearch}
//     className="bg-blue-600 text-white px-4 py-2 rounded"
//   >
//     Search
//   </button>
//   <button
//     onClick={() => {
//       setSearchQuery("");
//       fetchAdmissions();
//     }}
//     className="bg-gray-300 text-black px-4 py-2 rounded"
//   >
//     Reset
//   </button>
// </div>


//       {/* === Admissions Table === */}
//       <div className="mt-6">
//         <h3 className="text-lg font-semibold mb-2">📋 Admission Records</h3>
//         <table className="w-full bg-white shadow rounded">
//           <thead>
//             <tr className="bg-gray-100">
//               <th className="p-2">Name</th>
//               <th>Course</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Paid</th>
//               <th>Due</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {admissions.map(a => (
//               <tr key={a._id} className="border-t text-center">
//                 <td className="p-2">{a.fullName}</td>
//                 <td>{a.course?.title || 'N/A'}</td>
//                 <td>{a.email}</td>
//                 <td>{a.contactNumber}</td>
//                 <td>₹{a.amountPaid || 0}</td>
//                 <td>{a.dueDate ? new Date(a.dueDate).toLocaleDateString() : '-'}</td>
//                 <td>{a.feeStatus}</td>
//                 <td>
//                   <button
//                     onClick={() => handleDelete(a._id)}
//                     className="text-red-600"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {admissions.length === 0 && (
//               <tr>
//                 <td colSpan="8" className="text-center py-4 text-gray-500">
//                   No admissions yet.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminAdmissions;



import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminAdmissions = () => {
  const [form, setForm] = useState({
    fullName: '',
    guardianName: '',
    contactNumber: '',
    email: '',
    address: '',
    course: '',
    paymentMode: '',
    feeAmount: '',
    amountPaid: '',
    dueDate: '',
    feeStatus: 'Pending',
    documentsSubmitted: [],
    remarks: ''
  });

  const [admissions, setAdmissions] = useState([]);
  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchAdmissions = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admissions');
      setAdmissions(res.data);
    } catch (error) {
      console.error("Error fetching admissions:", error);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/courses');
      setCourses(res.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  useEffect(() => {
    fetchAdmissions();
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admissions', form);
      setForm({
        fullName: '',
        guardianName: '',
        contactNumber: '',
        email: '',
        address: '',
        course: '',
        paymentMode: '',
        feeAmount: '',
        amountPaid: '',
        dueDate: '',
        feeStatus: 'Pending',
        documentsSubmitted: [],
        remarks: ''
      });
      fetchAdmissions();
    } catch (error) {
      console.error("Error adding admission:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this admission?")) {
      try {
        await axios.delete(`http://localhost:5000/api/admissions/${id}`);
        fetchAdmissions();
      } catch (error) {
        console.error("Error deleting admission:", error);
      }
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchAdmissions();
      return;
    }
    try {
      const res = await axios.get(`http://localhost:5000/api/admissions/search`, {
        params: { query: searchQuery }
      });
      setAdmissions(res.data);
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">📄 Offline Admissions</h2>

      {/* === Admission Form === */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded shadow"
      >
        {['fullName', 'guardianName', 'contactNumber', 'email', 'address', 'paymentMode', 'feeAmount', 'amountPaid', 'remarks'].map(field => (
          <input
            key={field}
            name={field}
            value={form[field]}
            onChange={handleChange}
            placeholder={field === 'amountPaid' ? 'Amount Paid' : field}
            className="border p-2 rounded"
            required={field !== 'remarks'}
            type={field === 'feeAmount' || field === 'amountPaid' ? 'number' : 'text'}
          />
        ))}

        <input
          name="dueDate"
          type="date"
          value={form.dueDate}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <select
          name="course"
          value={form.course}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Course</option>
          {courses.map(course => (
            <option key={course._id} value={course._id}>
              {course.title}
            </option>
          ))}
        </select>

        <select
          name="feeStatus"
          value={form.feeStatus}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>

        <button
          type="submit"
          className="col-span-full bg-[#045366] text-white py-2 rounded hover:bg-[#033845] transition"
        >
          Add Admission
        </button>
      </form>

      {/* === Search Section === */}
      <div className="flex items-center gap-2 mb-6 mt-6">
        <input
          type="text"
          placeholder="Search by name, email or course"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border p-2 rounded w-full max-w-xs"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
        <button
          onClick={() => {
            setSearchQuery("");
            fetchAdmissions();
          }}
          className="bg-gray-300 text-black px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>

      {/* === Admissions Table === */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">📋 Admission Records</h3>
        <div className="overflow-x-auto rounded shadow">
          <table className="w-full text-sm text-left border border-gray-300 border-collapse bg-white">
            <thead className="bg-[#045366] text-white">
              <tr>
                <th className="p-3 font-semibold border border-gray-300">Name</th>
                <th className="p-3 font-semibold border border-gray-300">Course</th>
                <th className="p-3 font-semibold border border-gray-300">Email</th>
                <th className="p-3 font-semibold border border-gray-300">Phone</th>
                <th className="p-3 font-semibold border border-gray-300 text-center">Paid</th>
                <th className="p-3 font-semibold border border-gray-300 text-center">Due Date</th>
                <th className="p-3 font-semibold border border-gray-300 text-center">Status</th>
                <th className="p-3 font-semibold border border-gray-300 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admissions.length > 0 ? (
                admissions.map((a) => (
                  <tr
                    key={a._id}
                    className="hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="p-3 border border-gray-300">{a.fullName}</td>
                    <td className="p-3 border border-gray-300">{a.course?.title || 'N/A'}</td>
                    <td className="p-3 border border-gray-300">{a.email}</td>
                    <td className="p-3 border border-gray-300">{a.contactNumber}</td>
                    <td className="p-3 border border-gray-300 text-center">₹{a.amountPaid || 0}</td>
                    <td className="p-3 border border-gray-300 text-center">
                      {a.dueDate
                        ? new Date(a.dueDate).toLocaleDateString()
                        : '—'}
                    </td>
                    <td className="p-3 border border-gray-300 text-center">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          a.feeStatus === 'Paid'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {a.feeStatus}
                      </span>
                    </td>
                    <td className="p-3 border border-gray-300 text-center">
                      <button
                        onClick={() => handleDelete(a._id)}
                        className="text-red-600 hover:underline text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-6 text-gray-500 border border-gray-300">
                    No admissions yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAdmissions;
