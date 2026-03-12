// import { NavLink, Outlet } from "react-router-dom";
// import {
//   BookOpenCheck,

//   Download,
//   CreditCard,
//   Megaphone,
//   ClipboardEdit,
//   LogOut,
// } from "lucide-react";

// const menuItems = [
//   { name: "My Courses", path: "/student/dashboard", icon: <BookOpenCheck size={18} /> },
//   { name: "Download Notes", path: "/student/notes", icon: <Download size={18} /> },
  
//   { name: "Payment", path: "/student/payment", icon: <CreditCard size={18} /> },
//   { name: "Announcements", path: "/student/announcements", icon: <Megaphone size={18} /> },
//   {name: "ExamForm", path:"/student/exam-form",icon: <ClipboardEdit size={18} /> }
// ];

// const StudentSidebar = () => {
//   const handleLogout = () => {
//     localStorage.removeItem("student");
//     window.location.href = "/login";
//   };

//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <aside className="bg-white shadow-lg w-64 h-screen fixed top-0 left-0 z-10">
//         <div className="p-4 border-b font-bold text-xl text-blue-700">
//           🎓 Student Panel
//         </div>
//         <nav className="flex flex-col p-4 gap-2">
//           {menuItems.map((item, idx) => (
//             <NavLink
//               key={idx}
//               to={item.path}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 px-3 py-2 rounded-md font-medium ${
//                   isActive
//                     ? "bg-blue-100 text-blue-600"
//                     : "text-gray-700 hover:bg-gray-100"
//                 }`
//               }
//             >
//               {item.icon}
//               {item.name}
//             </NavLink>
//           ))}

//           <button
//             className="flex items-center gap-3 px-3 py-2 mt-6 text-red-600 hover:bg-red-100 rounded-md"
//             onClick={handleLogout}
//           >
//             <LogOut size={18} />
//             Logout
//           </button>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="ml-64 w-full p-6 min-h-screen bg-gray-50">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default StudentSidebar;

import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  BookOpenCheck,
  Download,
  CreditCard,
  Megaphone,
  ClipboardEdit,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: "My Courses", path: "/student/dashboard", icon: <BookOpenCheck size={18} /> },
  { name: "Download Notes", path: "/student/notes", icon: <Download size={18} /> },
  { name: "Payment", path: "/student/payment", icon: <CreditCard size={18} /> },
  { name: "Announcements", path: "/student/announcements", icon: <Megaphone size={18} /> },
  { name: "ExamForm", path: "/student/exam-form", icon: <ClipboardEdit size={18} /> },
];

const StudentSidebar = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      localStorage.removeItem("student");
      window.location.href = "/login";
    }, 1500);
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="bg-white shadow-lg w-64 h-screen fixed top-0 left-0 z-10">
        <div className="p-4 border-b font-bold text-xl text-blue-700">
          🎓 Student Panel
        </div>
        <nav className="flex flex-col p-4 gap-2">
          {menuItems.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md font-medium ${
                  isActive
                    ? "bg-blue-100 text-blue-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}

          <button
            className="flex items-center gap-3 px-3 py-2 mt-6 text-red-600 hover:bg-red-100 rounded-md"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 w-full p-6 min-h-screen bg-gray-50">
        <Outlet />
      </main>

      {/* Logout Overlay */}
      {isLoggingOut && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
          <div className="text-white text-xl font-semibold bg-blue-600 px-6 py-4 rounded shadow-lg">
            Logging out...
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentSidebar;
