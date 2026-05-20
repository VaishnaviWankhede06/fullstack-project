


// import { NavLink, Outlet, useNavigate } from 'react-router-dom';
// import { Home, BookOpen, Users, Image, Settings, LogOut, FileText, Inbox } from 'lucide-react';

// const AdminLayout = () => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("role");
//     localStorage.removeItem("adminId");
//     localStorage.removeItem("admin");
//     navigate("/login");
//   };

//   return (
//     <div className="flex h-screen overflow-hidden">
//       {/* Sidebar */}
//       <aside className="w-64 bg-[#045366] text-white flex flex-col z-50 h-full fixed left-0 top-0">
//         <div className="p-4 text-2xl font-bold border-b border-white">
//           Admin Panel
//         </div>
//         <nav className="flex-1 overflow-y-auto p-4 space-y-2">
//           <NavLink to="/admin/dashboard" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Home size={18} /> Dashboard
//           </NavLink>
//           <NavLink to="/admin/courses" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <BookOpen size={18} /> Courses
//           </NavLink>
//           <NavLink to="/admin/admissions" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Users size={18} /> Admissions
//           </NavLink>
//           <NavLink to="/admin/inquiries" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Inbox size={18} /> Inquiries
//           </NavLink>
//           <NavLink to="/admin/gallery" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Image size={18} /> Gallery
//           </NavLink>
//           <NavLink to="/admin/about" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <FileText size={18} /> About Us
//           </NavLink>
//           <NavLink to="/admin/upload-notes" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Users size={18} /> Notes
//           </NavLink>
//           <NavLink to="/admin/exam-form" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Users size={18} /> Exam Form
//           </NavLink>
//           <NavLink to="/admin/notice" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Users size={18} /> Notice
//           </NavLink>
//           <NavLink to="/admin/settings" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Settings size={18} /> Settings
//           </NavLink>
//           <button
//             onClick={handleLogout}
//             className="flex items-center gap-2 p-2 w-full rounded hover:bg-[#af2f2f] mt-2"
//           >
//             <LogOut size={18} /> Logout
//           </button>
//         </nav>
//       </aside>

//       {/* Main content area */}
//       <div className="ml-64 w-full h-full overflow-y-auto bg-gray-50 p-6">
//         <Outlet />
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;


// import { useState } from 'react';
// import { NavLink, Outlet, useNavigate } from 'react-router-dom';
// import {
//   Home,
//   BookOpen,
//   Users,
//   Image,
//   Settings,
//   LogOut,
//   FileText,
//   Notebook,
//   Inbox,
//   CheckCircle,
//   Megaphone,
//   User,
// } from 'lucide-react';

// const AdminLayout = () => {
//   const navigate = useNavigate();
//   const [isLoggingOut, setIsLoggingOut] = useState(false);

//   const handleLogout = () => {
//     setIsLoggingOut(true);
//     setTimeout(() => {
//       localStorage.removeItem("token");
//       localStorage.removeItem("role");
//       localStorage.removeItem("adminId");
//       localStorage.removeItem("admin");
//       navigate("/login");
//     }, 1500);
//   };

//   return (
//     <div className="flex h-screen overflow-hidden">
//       {/* Sidebar */}
//       <aside className="w-64 bg-[#045366] text-white flex flex-col z-50 h-full fixed left-0 top-0">
//         <div className="p-4 text-2xl font-bold border-b border-white">
//           Admin Panel
//         </div>
//         <nav className="flex-1 overflow-y-auto p-4 space-y-2">
//           <NavLink to="/admin/dashboard" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Home size={18} /> Dashboard
//           </NavLink>
//           <NavLink to="/admin/courses" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <BookOpen size={18} /> Courses
//           </NavLink>
//           <NavLink to="/admin/admissions" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Users size={18} /> Admissions
//           </NavLink>
//           <NavLink to="/admin/inquiries" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Inbox size={18} /> Inquiries
//           </NavLink>
//           <NavLink to="/admin/gallery" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Image size={18} /> Gallery
//           </NavLink>
//           <NavLink to="/admin/about" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <User size={18} /> About Us
//           </NavLink>
//           <NavLink to="/admin/upload-notes" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Notebook size={18} /> Notes
//           </NavLink>
//           <NavLink to="/admin/exam-form" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <CheckCircle size={18} /> Exam Form
//           </NavLink>
//           <NavLink to="/admin/notice" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Megaphone size={18} /> Notice
//           </NavLink>
//           <NavLink to="/admin/settings" className="flex items-center gap-2 p-2 rounded hover:bg-[#057c93]">
//             <Settings size={18} /> Settings
//           </NavLink>
//           <button
//             onClick={handleLogout}
//             className="flex items-center gap-2 p-2 w-full rounded hover:bg-[#af2f2f] mt-2"
//           >
//             <LogOut size={18} /> Logout
//           </button>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <div className="ml-64 w-full h-full overflow-y-auto bg-gray-50 p-6">
//         <Outlet />
//       </div>

//       {/* Logout Overlay */}
//       {isLoggingOut && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
//           <div className="text-white text-xl font-semibold bg-red-600 px-6 py-4 rounded shadow-lg">
//             Logging out...
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminLayout;



import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Users,
  Image,
  Settings,
  LogOut,
  FileText,
  Notebook,
  Inbox,
  CheckCircle,
  Megaphone,
  User,
  ChevronsRight,
  ChevronsLeft,
} from 'lucide-react';

const AdminLayout = () => {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false); 
  const [isHovered, setIsHovered] = useState(false); 

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("adminId");
      localStorage.removeItem("admin");
      navigate("/login");
    }, 1500);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  // Final state: expanded if manually open OR hovered
  const isExpanded = isSidebarOpen || isHovered;

  const navItems = [
    { to: "/admin/dashboard", icon: <Home size={18} />, label: "Dashboard" },
    { to: "/admin/courses", icon: <BookOpen size={18} />, label: "Courses" },
    { to: "/admin/categories", icon: <BookOpen size={18} />, label: "Category" },
     { to: "/admin/subjects", icon: <BookOpen size={18} />, label: "Subjects" },
    { to: "/admin/admissions", icon: <Users size={18} />, label: "Admissions" },
    { to: "/admin/inquiries", icon: <Inbox size={18} />, label: "Inquiries" },
    { to: "/admin/gallery", icon: <Image size={18} />, label: "Gallery" },
    { to: "/admin/testimonial", icon: <Image size={18} />, label: "Testimonnial" },
     { to: "/admin/features", icon: <Image size={18} />, label: "Features" },
    { to: "/admin/about", icon: <User size={18} />, label: "About Us" },
    { to: "/admin/upload-notes", icon: <Notebook size={18} />, label: "Notes" },
    { to: "/admin/exam-form", icon: <CheckCircle size={18} />, label: "Exam Form" },
    { to: "/admin/notice", icon: <Megaphone size={18} />, label: "Notice" },
    { to: "/admin/settings", icon: <Settings size={18} />, label: "Settings" },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`bg-[#045366] text-white h-full fixed left-0 top-0 z-50 flex flex-col 
          ${isExpanded ? "w-64" : "w-16"} 
          transition-all duration-300 group`}
      >
        {/* Toggle button */}
        <div className="flex items-center justify-between p-2 border-b border-white relative">
          <div className="text-lg font-bold ml-2">
            {isExpanded ? "Admin Panel" : ""}
          </div>
          <button
            onClick={toggleSidebar}
            className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-white text-black rounded-full p-1 shadow"
          >
            {isExpanded ? <ChevronsLeft size={16} /> : <ChevronsRight size={16} />}
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {navItems.map((item) => (
            <NavLink
              to={item.to}
              key={item.to}
              className="flex items-center gap-3 p-2 rounded hover:bg-[#057c93] text-sm"
            >
              {item.icon}
              {isExpanded && <span>{item.label}</span>}
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-2 w-full rounded hover:bg-[#af2f2f] mt-2 text-sm"
          >
            <LogOut size={18} />
            {isExpanded && <span>Logout</span>}
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${isExpanded ? "ml-64" : "ml-16"} 
        w-full h-full overflow-y-auto bg-gray-50 p-6`}
      >
        <Outlet />
      </div>

      {/* Logout Overlay */}
      {isLoggingOut && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
          <div className="text-white text-xl font-semibold bg-red-600 px-6 py-4 rounded shadow-lg">
            Logging out...
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLayout;
