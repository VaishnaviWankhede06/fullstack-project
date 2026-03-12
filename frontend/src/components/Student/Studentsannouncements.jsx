import { useEffect, useState } from "react";
import axios from "axios";

const StudentNotices = () => {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const student = JSON.parse(localStorage.getItem("student"));
    const courseId = student?.course?._id;

    const url = courseId
      ? `http://localhost:5000/api/notices/${courseId}`
      : `http://localhost:5000/api/notices`;

    axios
      .get(url)
      .then((res) => setNotices(res.data))
      .catch((err) => console.error("Error fetching notices", err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">📢 Notices</h2>
      {notices.length === 0 ? (
        <p>No notices available.</p>
      ) : (
        <ul className="space-y-3">
          {notices.map((notice) => (
            <li
              key={notice._id}
              className="p-4 border rounded shadow-sm bg-gray-50"
            >
              <h3 className="font-semibold text-lg">{notice.title}</h3>
              <p className="text-sm text-gray-600">{notice.message}</p>
              <p className="text-xs text-gray-400">
                Date: {new Date(notice.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentNotices;
