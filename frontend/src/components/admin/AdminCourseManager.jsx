import { useState } from "react";
import AdminCourses from "./AdminCourses";

import AdminCourseDetails from "./AdminCourseDetail";
const AdminCourseManager = () => {
  const [activeTab, setActiveTab] = useState("course"); // 'course' or 'detail'

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-[#045366]">Course Management</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          className={`px-6 py-2 rounded shadow text-white font-semibold ${
            activeTab === "course" ? "bg-[#045366]" : "bg-gray-500"
          }`}
          onClick={() => setActiveTab("course")}
        >
          Manage Courses
        </button>
        <button
          className={`px-6 py-2 rounded shadow text-white font-semibold ${
            activeTab === "detail" ? "bg-[#045366]" : "bg-gray-500"
          }`}
          onClick={() => setActiveTab("detail")}
        >
          Manage Course Details
        </button>
      </div>

      {/* Active Section */}
      <div>
        {activeTab === "course" ? <AdminCourses /> : <AdminCourseDetails />}
      </div>
    </div>
  );
};

export default AdminCourseManager;
