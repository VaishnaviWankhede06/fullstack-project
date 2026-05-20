import './App.css'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import Admissions from './components/Admissions';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Login from './components/Login';
// import CourseDetails from './components/CourseDetails';
import Register from './components/Register';
import RegisterAdmin from './components/RegisterAdmin';

//admin routes
import AdminDashboard from './components/admin/AdminDashboard';
import AdminLayout from './components/admin/AdminLayout';

import AdminInquiries from './components/admin/AdminInquiries';
import AdminGallery from './components/admin/AdminGallery';
import AdminAbout from './components/admin/AdminAbout';
import AdminSettings from './components/admin/AdminSetting';
import Logout from './components/admin/Logout';
import AllCourses from './components/AllCourses';
import AdminFeatures from './components/admin/AdminFeatures';
import AdminTestimonials from './components/admin/AdminTestimonials';
import AdminAdmissions from './components/admin/AdminAdmissions';


import ProtectedAdminRoute from './components/admin/ProtectedRoute';
import ProtectedStudentRoute from './components/Student/ProtectedStudentRoute';
import CoursePage from './components/CoursePage';
import ScrollToTop from './components/ScrollToTop';

import AdminCourseManager from './components/admin/AdminCourseManager';
import AdminUploadNotes from './components/admin/AdminUploadNotes';
import StudentNotes from './components/Student/StudentNotes';
import StudentSidebar from './components/Student/StudentSidebar';
import StudentDashboard from './components/Student/StudentCourses';
import StudentPayment from './components/Student/StudentPayment';
import Studentsannouncements from './components/Student/Studentsannouncements';
import AdminAddNotice from './components/admin/AdminAddNotice';
import StudentExamForm from './components/Student/StudentExamForm';
import AdminExamForms from './components/admin/AdminExamForms';
import GoogleAuthSuccess from './components/GoogleAuthSuccess';
import AdminCategory from './components/admin/AdminCatgeory';
import SubjectManager from './components/admin/SubjectManager';

// import CourseBySlug from './components/CourseBySlug';
function App() {
  

  return (
    <>
     <BrowserRouter>
      <ScrollToTop/>
  <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/about' element={<AboutUs />} />
    <Route path='/admissions' element={<Admissions />} />
    <Route path='/gallery' element={<Gallery />} />
    <Route path='/contact' element={<Contact />} />
    <Route path='/login' element={<Login />} />
    <Route path='/register' element={<Register />} />
     <Route path='/register-admin' element={<RegisterAdmin />} />
    <Route path='/all-courses' element={<AllCourses />} />
    <Route path='courses/:categoryId' element={<CoursePage/>}/>
    <Route path="/google-auth-success" element={<GoogleAuthSuccess />} />
    
   
    
  
    {/* ✅ Protected Admin Routes */}
    <Route
      path="/admin"
      element={
        <ProtectedAdminRoute>
          <AdminLayout />
        </ProtectedAdminRoute>
      }
    >
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path='courses' element={<AdminCourseManager/>}/>
      <Route path='categories' element={<AdminCategory/>}/>
       <Route path='subjects' element={<SubjectManager/>}/>
      <Route path="inquiries" element={<AdminInquiries />} />
      <Route path="gallery" element={<AdminGallery />} />
      <Route path="testimonial" element={<AdminTestimonials />} />
       <Route path="features" element={<AdminFeatures />} />
      <Route path="about" element={<AdminAbout />} />
      <Route path="settings" element={<AdminSettings />} />
      <Route path="logout" element={<Logout />} />
      <Route path="features" element={<AdminFeatures />} />
      <Route path="reviews" element={<AdminTestimonials />} />
      <Route path="admissions" element={<AdminAdmissions />} />
      <Route path="upload-notes" element={<AdminUploadNotes/>}/>
      <Route path='notice' element={<AdminAddNotice/>}/>
      <Route path='exam-form' element={<AdminExamForms/>}/>
    </Route>

    <Route path='/student' element={
      <ProtectedStudentRoute>
      <StudentSidebar/>
      </ProtectedStudentRoute>}>
    <Route path='dashboard' element={<StudentDashboard/>}/>
    <Route path='notes' element={<StudentNotes/>}/>
    <Route path='payment' element={<StudentPayment/>}/>
    <Route path='announcements' element={<Studentsannouncements/>}/>
    <Route path='exam-form' element={<StudentExamForm/>}/>

    </Route>

  </Routes>
</BrowserRouter>
      
    </>
  )
}

export default App
