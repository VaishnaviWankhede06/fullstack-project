
import { Navigate } from "react-router-dom";

const ProtectedAdminRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("adminId");

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedAdminRoute;


//       <BrowserRouter>
//   <Routes>
//     <Route path='/' element={<Home />} />
//     <Route path='/about' element={<AboutUs />} />
//     <Route path='/admissions' element={<Admissions />} />
//     <Route path='/gallery' element={<Gallery />} />
//     <Route path='/contact' element={<Contact />} />
//     <Route path='/login' element={<Login />} />
//     <Route path='courses/:slug' element={<CourseDetails />} />
//     <Route path='/register' element={<Register />} />
//     <Route path='/all-courses' element={<AllCourses />} />
//     <Route path='/student' element={<StudentCourses />} />

//     {/* ✅ Protected Admin Routes */}
//     <Route
//       path="/admin"
//       element={
//         <ProtectedAdminRoute>
//           <AdminLayout />
//         </ProtectedAdminRoute>
//       }
//     >
//       <Route path="dashboard" element={<AdminDashboard />} />
//       <Route path="courses" element={<AdminCourses />} />
//       <Route path="inquiries" element={<AdminInquiries />} />
//       <Route path="gallery" element={<AdminGallery />} />
//       <Route path="about" element={<AdminAbout />} />
//       <Route path="settings" element={<AdminSettings />} />
//       <Route path="logout" element={<Logout />} />
//       <Route path="features" element={<AdminFeatures />} />
//       <Route path="reviews" element={<AdminTestimonials />} />
//       <Route path="admissions" element={<AdminAdmissions />} />
//     </Route>
//   </Routes>
// </BrowserRouter>