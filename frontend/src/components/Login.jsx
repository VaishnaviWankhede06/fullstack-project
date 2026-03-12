


// //////////////////////for protected routes
// import { useState } from "react";
// import axios from "axios";
// import { useNavigate, Link } from "react-router-dom";

// const Login = () => {
//   const [email , setEmail] = useState('');
//   const [password , setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });

//       // ✅ Save everything to localStorage
//       localStorage.setItem('token', res.data.token);
//       localStorage.setItem('role', res.data.user.role);
//       localStorage.setItem('adminId', res.data.user._id); // 👈 Needed for admin protection
//       localStorage.setItem('admin', JSON.stringify(res.data.user));
//       localStorage.setItem("userId", res.data.user._id);
//       if (res.data.user.role === 'admin') {
//         navigate('/admin/dashboard');
//       } else {
//         navigate('/student/dashboard');
//       }
//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 px-4">
//       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
//         <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">Welcome Back</h2>
//         <p className="text-center text-sm text-gray-500 mb-6">Please login to your account</p>

//         <div className="space-y-4">
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           <button
//             onClick={handleLogin}
//             className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             Login
//           </button>
//         </div>

//         <div className="text-center text-sm text-gray-500 mt-4">
//           Don't have an account?{" "}
//           <Link to="/register" className="text-blue-600 hover:underline">
//             Register
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import { useState } from "react";
// import axios from "axios";
// import { useNavigate, Link } from "react-router-dom";

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       const res = await axios.post('http://localhost:5000/api/auth/login', {
//         email,
//         password,
//       });

//       const user = res.data.user;
//       const token = res.data.token;

//       // ✅ Store all required data
//       localStorage.setItem('token', token);
//       localStorage.setItem('role', user.role);
//       localStorage.setItem('userId', user._id);
//       localStorage.setItem('adminId', user._id);
//       localStorage.setItem('admin', JSON.stringify(user));

//       if (user.role === 'admin') {
//         navigate('/admin/dashboard');
//       } else {
//         // ✅ This is required to fetch student courses
//         localStorage.setItem('student', JSON.stringify(user));
//         navigate('/student/dashboard');
//       }
//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 px-4">
//       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
//         <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">Welcome Back</h2>
//         <p className="text-center text-sm text-gray-500 mb-6">Please login to your account</p>

//         <div className="space-y-4">
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           <button
//             onClick={handleLogin}
//             className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             Login
//           </button>
//         </div>

//         <div className="text-center text-sm text-gray-500 mt-4">
//           Don&apos;t have an account?{" "}
//           <Link to="/register" className="text-blue-600 hover:underline">
//             Register
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      const user = res.data.user;
      const token = res.data.token;
 console.log("🧾 user from login:", user);
      // Store token, role, and IDs
      localStorage.setItem('token', token);
      localStorage.setItem('role', user.role);
      localStorage.setItem('userId', user._id);
     
      if (user.role === 'admin') {
        localStorage.setItem('adminId', user._id);
        localStorage.setItem('admin', JSON.stringify(user));
        navigate('/admin/dashboard');
      } else {
        // ✅ Store courseId inside student object
        const studentData = {
          ...user,
          courseId: user.courseId || null
        };
        localStorage.setItem('student', JSON.stringify(studentData));

        navigate('/student/dashboard');
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">Welcome Back</h2>
        <p className="text-center text-sm text-gray-500 mb-6">Please login to your account</p>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
          <button
    onClick={() => window.location.href = 'http://localhost:5000/api/auth/google'}
    className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
  >
    Sign in with Google
  </button>
        </div>

        <div className="text-center text-sm text-gray-500 mt-4">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
