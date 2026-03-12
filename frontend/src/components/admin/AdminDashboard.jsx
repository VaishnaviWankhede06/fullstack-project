import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminDashboardCharts from "./AdminDashboardCharts";
const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalInquiries: 0,
    totalStudents: 0,
    totalAdmissions: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/dashboard");
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      }
    };
    fetchData();
  }, []);

  const featureCards = [
    { title: "Features", path: "/admin/features" },
    { title: "Contact Us", path: "/admin/contact" },
    { title: "Reviews", path: "/admin/reviews" },
  ];

  const [admissionsStats, setAdmissionsStats] = useState({ paid: 0, pending: 0 });
  const [courseStats, setCourseStats] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await axios.get('http://localhost:5000/api/dashboard/stats');
      setAdmissionsStats(res.data.admissionsStats);
      setCourseStats(res.data.courseStats);
    };
    fetchStats();
  }, []);

  return (
    <>
      <div className="p-8 bg-[#FAF1E2] min-h-screen">
        <h1 className="text-3xl font-bold mb-6 text-[#045366]">
          Welcome Admin 🎓
        </h1>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white shadow rounded-lg p-5 text-center">
            <h2 className="text-lg text-gray-600">Total Courses</h2>
            <p className="text-2xl font-bold text-[#045366]">
              {stats.totalCourses}
            </p>
          </div>
          <div className="bg-white shadow rounded-lg p-5 text-center">
            <h2 className="text-lg text-gray-600">Total Admissions</h2>
            <p className="text-2xl font-bold text-[#045366]">
              {stats.totalAdmissions}
            </p>
          </div>
          <div className="bg-white shadow rounded-lg p-5 text-center">
            <h2 className="text-lg text-gray-600">Total Inquiries</h2>
            <p className="text-2xl font-bold text-[#045366]">
              {stats.totalInquiries}
            </p>
          </div>
          <div className="bg-white shadow rounded-lg p-5 text-center">
            <h2 className="text-lg text-gray-600">Total Students</h2>
            <p className="text-2xl font-bold text-[#045366]">
              {stats.totalStudents}
            </p>
          </div>
        </div>
           <AdminDashboardCharts admissionsStats={admissionsStats} courseStats={courseStats} />
        {/* Navigation Cards Section */}
        <h2 className="text-2xl font-semibold text-[#045366] mb-4 mt-10">
          Quick Links
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featureCards.map((card, i) => (
            <div
              key={i}
              onClick={() => navigate(card.path)}
              className="cursor-pointer bg-white hover:bg-[#E6EBF1] shadow-md rounded-xl p-6 text-center transition-all duration-200 border border-[#D9D9D9]"
            >
              <h3 className="text-xl font-semibold text-[#1A1A1A]">
                {card.title}
              </h3>
              <p className="text-sm text-[#555555] mt-2">
                Manage {card.title.toLowerCase()} section
              </p>
            </div>
          ))}
        </div>
      </div>
</>
  );
};

export default AdminDashboard;
