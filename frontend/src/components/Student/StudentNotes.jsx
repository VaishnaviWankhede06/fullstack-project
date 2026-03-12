// // components/student/StudentNotes.jsx
// import { useEffect, useState } from 'react';
// import axios from 'axios';

// const StudentNotes = ({ courseId }) => {
//   const [notes, setNotes] = useState([]);

//   useEffect(() => {
//     if (courseId) {
//       axios.get(`http://localhost:5000/api/notes/student/${courseId}`)
//         .then(res => setNotes(res.data))
//         .catch(err => console.error(err));
//     }
//   }, [courseId]);

//   return (
//     <div className="space-y-4">
//       <h2 className="text-xl font-bold">Download Notes</h2>
//       {notes.length === 0 ? (
//         <p>No notes available.</p>
//       ) : (
//         <ul className="space-y-2">
//           {notes.map(note => (
//             <li key={note._id} className="flex justify-between items-center border p-2 rounded">
//               <span>{note.title}</span>
//               <a
//                 href={`http://localhost:5000${note.fileUrl}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-blue-600 underline"
//               >
//                 Download
//               </a>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default StudentNotes;


import { useEffect, useState } from "react";
import axios from "axios";

const StudentNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const student = JSON.parse(localStorage.getItem("student"));
   

    // Try both 'course' and 'courseId' in case backend has a reference field
    const courseId = student?.courseId || student?.course;

    if (!courseId) {
      console.warn("No courseId found in student data.");
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:5000/api/notes/student/${courseId}`)
      .then((res) => {
        setNotes(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch notes", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">📚 Download Notes</h2>
      {loading ? (
        <p>Loading...</p>
      ) : notes.length === 0 ? (
        <p>No notes available.</p>
      ) : (
        <ul className="space-y-4">
          {notes.map((note) => (
            <li
              key={note._id}
              className="border p-4 rounded shadow flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{note.title}</h3>
                <p className="text-sm text-gray-500">Uploaded by: {note.uploadedBy}</p>
              </div>
              <a
                href={`http://localhost:5000${note.fileUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
              >
                Get
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentNotes;











