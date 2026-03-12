// import { useEffect, useState } from "react";
// import axios from "axios";
// import { FolderDown } from 'lucide-react';
// import { Trash2 } from 'lucide-react';

// const AdminInquiries = () => {
//     const [inquiries, setInquiries] = useState([]);

//     const fetchInquiries = async () =>{
//         try{
//             const res = await axios.get('http://localhost:5000/api/inquiries');
//             console.log(res.data);
//             setInquiries(res.data)
//         }catch (err) {
//       console.error('Error fetching inquiries', err);
//     }
//     };

     

//   const deleteInquiry = async (id) => {
//     if (window.confirm('Are you sure you want to delete this inquiry?')) {
//       await axios.delete(`http://localhost:5000/api/inquiries/${id}`);
//       fetchInquiries();
//     }
//   }; 
//    useEffect(() => {
//          fetchInquiries();
//   }, []);

//   return (
//      <div className="p-6 bg-gray-100 min-h-screen">
//       <h1 className="text-2xl font-bold mb-4 text-[#045366] flex items-center gap-4">
//         <FolderDown className="w-[2.5rem] h-[2.5rem] text-red-600" /> Inquiries</h1>
//       {inquiries.length === 0 ? (
//         <p className="text-gray-600">No inquiries submitted yet.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white rounded shadow">
//             <thead className="bg-[#045366] text-white">
//               <tr>
//                 <th className="py-2 px-4">Name</th>
//                 <th className="py-2 px-4">Email</th>
//                 <th className="py-2 px-4">Phone</th>
//                 <th className="py-2 px-4">Course</th>
//                 <th className="py-2 px-4">Message</th>
//                 <th className="py-2 px-4">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {inquiries.map((inq) => (
//                 <tr key={inq._id} className="border-b hover:bg-gray-50">
//                   <td className="py-2 px-4">{inq.fullName}</td>
//                   <td className="py-2 px-4 whitespace-normal break-words align-top max-w-xs">{inq.email}</td>
//                   <td className="py-2 px-4">{inq.phone}</td>
//                   <td className="py-2 px-4">{inq.courseInterested}</td>
//                   <td className="py-2 px-4 whitespace-normal break-words align-top max-w-xs">{inq.message}</td>
//                   <td className="py-2 px-4 text-center">
//                     <button
//                       onClick={() => deleteInquiry(inq._id)}
//                       className="text-red-600 hover:text-red-800 flex gap-2 items-center"
//                     >
//                      <Trash2 size={17} className="text-black" />  Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   )
// }

// export default AdminInquiries


import { useEffect, useState } from "react";
import axios from "axios";
import { FolderDown, Trash2 } from 'lucide-react';

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);

  const fetchInquiries = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/inquiries');
      setInquiries(res.data);
    } catch (err) {
      console.error('Error fetching inquiries', err);
    }
  };

  const deleteInquiry = async (id) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      await axios.delete(`http://localhost:5000/api/inquiries/${id}`);
      fetchInquiries();
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-[#045366] flex items-center gap-4">
        <FolderDown className="w-[2.5rem] h-[2.5rem] text-red-600" />
        Inquiries
      </h1>

      {inquiries.length === 0 ? (
        <p className="text-gray-600">No inquiries submitted yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300 shadow-sm rounded">
            <thead className="bg-[#045366] text-white">
              <tr>
                <th className="py-3 px-4 border border-gray-300">Name</th>
                <th className="py-3 px-4 border border-gray-300">Email</th>
                <th className="py-3 px-4 border border-gray-300">Phone</th>
                <th className="py-3 px-4 border border-gray-300">Course</th>
                <th className="py-3 px-4 border border-gray-300">Message</th>
                <th className="py-3 px-4 border border-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inq) => (
                <tr key={inq._id} className="hover:bg-gray-50">
                  <td className="py-3 px-4 border border-gray-300">{inq.fullName}</td>
                  <td className="py-3 px-4 border border-gray-300 break-words max-w-xs">{inq.email}</td>
                  <td className="py-3 px-4 border border-gray-300">{inq.phone}</td>
                  <td className="py-3 px-4 border border-gray-300">{inq.courseInterested}</td>
                  <td className="py-3 px-4 border border-gray-300 break-words max-w-xs">{inq.message}</td>
                  <td className="py-3 px-4 border border-gray-300 text-center">
                    <button
                      onClick={() => deleteInquiry(inq._id)}
                      className="text-red-600 hover:text-red-800 flex gap-2 items-center justify-center"
                    >
                      <Trash2 size={17} /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminInquiries;
