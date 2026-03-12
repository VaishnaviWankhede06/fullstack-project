import { useEffect, useState } from "react";
import axios from "axios";

const AdminExamForms = () => {
  const [forms, setForms] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/exam-forms")
      .then((res) => setForms(res.data))
      .catch((err) => console.error("Error fetching exam forms", err));
  }, []);

  return (
    <div className="p-6 overflow-x-auto">
      <h2 className="text-xl font-bold mb-4">📋 Submitted Exam Forms</h2>
      <table className="min-w-full border text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-3 py-2">Name</th>
            <th className="border px-3 py-2">Email</th>
            <th className="border px-3 py-2">Course</th>
            <th className="border px-3 py-2">Exam Type</th>
            <th className="border px-3 py-2">Preferred Date</th>
            <th className="border px-3 py-2">Message</th>
            <th className="border px-3 py-2">Submitted On</th>
          </tr>
        </thead>
        <tbody>
          {forms.map((form) => (
            <tr key={form._id}>
              <td className="border px-3 py-2">{form.studentName}</td>
              <td className="border px-3 py-2">{form.email}</td>
              <td className="border px-3 py-2">{form.course?.title}</td>
              <td className="border px-3 py-2">{form.examType}</td>
              <td className="border px-3 py-2">{new Date(form.preferredDate).toLocaleDateString()}</td>
              <td className="border px-3 py-2">{form.message}</td>
              <td className="border px-3 py-2">{new Date(form.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminExamForms;
